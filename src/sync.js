import {
  buildBackupPayload,
  validateBackupData
} from './backup'
import {
  broadcastSync,
  getMediaKey,
  hydrateMediaUrls,
  normalizeState,
  openDatabase,
  replaceEntireDatabase
} from './db'
import { loadLocalKey } from './local3d'
import { createThumbnailBlob, dataUrlToBlob, defaultSpaces } from './utils'

export const DEFAULT_SYNC_CONFIG = {
  mode: 'lan', // 'lan' | 'webdav' | 'custom'
  url: 'http://127.0.0.1:47831/sync/snapshot',
  username: '',
  password: '',
  token: '',
  lastSyncAt: ''
}

export function sanitizeSyncConfigForBackup(cfg) {
  if (!cfg || typeof cfg !== 'object') return { ...DEFAULT_SYNC_CONFIG }
  return {
    mode: ['lan', 'webdav', 'custom'].includes(cfg.mode) ? cfg.mode : 'lan',
    url: String(cfg.url || DEFAULT_SYNC_CONFIG.url),
    username: String(cfg.username || ''),
    password: '', // Never leak passwords or bearer tokens into backup files
    token: '',
    lastSyncAt: String(cfg.lastSyncAt || '')
  }
}

function newerTs(a, b) {
  const ta = Date.parse(a || '') || 0
  const tb = Date.parse(b || '') || 0
  return ta > tb ? a : b
}

function isDeletedAfter(tombstones, uid, updatedAt) {
  const delAt = tombstones?.[uid]
  if (!delAt) return false
  return (Date.parse(delAt) || 0) >= (Date.parse(updatedAt || '') || 0)
}

function pruneOldTombstones(map, maxAgeDays = 90) {
  const cutoff = Date.now() - maxAgeDays * 86400000
  const out = {}
  for (const [k, v] of Object.entries(map || {})) {
    const t = Date.parse(v)
    if (Number.isFinite(t) && t >= cutoff) out[k] = v
  }
  return out
}

/**
 * Last-Write-Wins (LWW) bidirectional merge with tombstone awareness.
 * Deterministic and safe for multi-device sync without dropping concurrent edits.
 */
export function mergeSyncStates(localState, remoteState) {
  const itemTombs = pruneOldTombstones({
    ...(localState.tombstones?.items || {}),
    ...(remoteState.tombstones?.items || {})
  })
  for (const [uid, ts] of Object.entries(remoteState.tombstones?.items || {})) {
    if (itemTombs[uid]) itemTombs[uid] = newerTs(itemTombs[uid], ts)
  }

  const noteTombs = pruneOldTombstones({
    ...(localState.tombstones?.notes || {}),
    ...(remoteState.tombstones?.notes || {})
  })
  for (const [uid, ts] of Object.entries(remoteState.tombstones?.notes || {})) {
    if (noteTombs[uid]) noteTombs[uid] = newerTs(noteTombs[uid], ts)
  }

  let nextId =
    Math.max(
      Number(localState.next) || 1,
      ...(localState.items || []).map(i => Number(i.id) || 0),
      0
    ) + 1

  const localByUid = new Map((localState.items || []).map(i => [i.uid || `legacy-${i.id}`, i]))
  const remoteByUid = new Map((remoteState.items || []).map(i => [i.uid || `legacy-${i.id}`, i]))
  const allItemUids = new Set([...localByUid.keys(), ...remoteByUid.keys()])

  const mergedItems = []
  const remoteIdToMergedId = new Map()
  const remoteMediaToCopy = [] // [{ remoteId, targetId }]
  const stats = { addedItems: 0, updatedItems: 0, deletedItems: 0, addedNotes: 0, updatedNotes: 0 }

  for (const uid of allItemUids) {
    const loc = localByUid.get(uid)
    const rem = remoteByUid.get(uid)

    if (loc && rem) {
      const latestTs = newerTs(loc.updatedAt, rem.updatedAt)
      if (isDeletedAfter(itemTombs, uid, latestTs)) {
        stats.deletedItems++
        continue
      }
      const remIsNewer = (Date.parse(rem.updatedAt || '') || 0) > (Date.parse(loc.updatedAt || '') || 0)
      if (remIsNewer) {
        mergedItems.push({ ...rem, id: loc.id, uid })
        remoteIdToMergedId.set(rem.id, loc.id)
        remoteMediaToCopy.push({ remoteId: rem.id, targetId: loc.id })
        stats.updatedItems++
      } else {
        mergedItems.push({ ...loc, uid })
        remoteIdToMergedId.set(rem.id, loc.id)
      }
    } else if (loc) {
      if (isDeletedAfter(itemTombs, uid, loc.updatedAt)) {
        stats.deletedItems++
        continue
      }
      mergedItems.push({ ...loc, uid })
    } else if (rem) {
      if (isDeletedAfter(itemTombs, uid, rem.updatedAt)) {
        continue
      }
      const assignedId = nextId++
      mergedItems.push({ ...rem, id: assignedId, uid, demo: false })
      remoteIdToMergedId.set(rem.id, assignedId)
      remoteMediaToCopy.push({ remoteId: rem.id, targetId: assignedId })
      stats.addedItems++
    }
  }

  // Keep newest items first (by updatedAt desc, then id desc)
  mergedItems.sort(
    (a, b) =>
      (Date.parse(b.updatedAt || '') || 0) - (Date.parse(a.updatedAt || '') || 0) || b.id - a.id
  )

  const localNotesByUid = new Map((localState.notes || []).map(n => [n.uid || `note-${n.id}`, n]))
  const remoteNotesByUid = new Map((remoteState.notes || []).map(n => [n.uid || `note-${n.id}`, n]))
  const allNoteUids = new Set([...localNotesByUid.keys(), ...remoteNotesByUid.keys()])
  const mergedNotes = []
  let noteSeed = Date.now()
  const usedNoteIds = new Set()

  for (const uid of allNoteUids) {
    const loc = localNotesByUid.get(uid)
    const rem = remoteNotesByUid.get(uid)
    let chosen = null
    if (loc && rem) {
      const latestTs = newerTs(loc.updatedAt, rem.updatedAt)
      if (isDeletedAfter(noteTombs, uid, latestTs)) continue
      const remIsNewer = (Date.parse(rem.updatedAt || '') || 0) > (Date.parse(loc.updatedAt || '') || 0)
      if (remIsNewer) {
        chosen = { ...rem, id: loc.id, uid, link: remoteIdToMergedId.get(rem.link) || loc.link || 0 }
        stats.updatedNotes++
      } else {
        chosen = { ...loc, uid }
      }
    } else if (loc) {
      if (isDeletedAfter(noteTombs, uid, loc.updatedAt)) continue
      chosen = { ...loc, uid }
    } else if (rem) {
      if (isDeletedAfter(noteTombs, uid, rem.updatedAt)) continue
      let nid = rem.id
      if (!nid || usedNoteIds.has(nid)) nid = noteSeed++
      chosen = { ...rem, id: nid, uid, link: remoteIdToMergedId.get(rem.link) || 0 }
      stats.addedNotes++
    }
    if (chosen) {
      if (usedNoteIds.has(chosen.id)) chosen.id = noteSeed++
      usedNoteIds.add(chosen.id)
      mergedNotes.push(chosen)
    }
  }

  // Merge spaces by id
  const spaceMap = new Map()
  for (const sp of localState.spaces || defaultSpaces()) spaceMap.set(sp.id, sp)
  for (const sp of remoteState.spaces || []) {
    if (!spaceMap.has(sp.id)) spaceMap.set(sp.id, sp)
  }

  const categories = [...new Set([...(localState.categories || []), ...(remoteState.categories || [])])]
  const familyMembers = [
    ...new Set([
      ...(localState.family?.members || ['我', '家人']),
      ...(remoteState.family?.members || [])
    ])
  ]

  const mergedState = {
    ...localState,
    version: 3,
    next: nextId,
    categories,
    spaces: [...spaceMap.values()],
    family: {
      ...(localState.family || { name: '我的家', activeMember: '我' }),
      members: familyMembers
    },
    tombstones: { items: itemTombs, notes: noteTombs },
    items: mergedItems,
    notes: mergedNotes
  }

  return { state: mergedState, remoteMediaToCopy, stats }
}

async function buildSyncHeaders(config) {
  const headers = { 'Content-Type': 'application/json' }
  if (config.mode === 'lan') {
    if (config.token) {
      headers.Authorization = `Bearer ${config.token}`
    } else {
      const key = await loadLocalKey().catch(() => '')
      if (key) headers['X-Mythings'] = key
    }
  } else if (config.mode === 'webdav') {
    if (config.username || config.password) {
      headers.Authorization = 'Basic ' + btoa(unescape(encodeURIComponent(`${config.username}:${config.password}`)))
    }
  } else if (config.mode === 'custom' && config.token) {
    headers.Authorization = `Bearer ${config.token}`
  }
  return headers
}

export async function runBidirectionalSync(localState, config, { includeMeshes = false } = {}) {
  const url = String(config?.url || '').trim()
  if (!url) throw Error('请先配置同步地址')
  const headers = await buildSyncHeaders(config)

  // 1. Pull remote snapshot
  let remoteIncoming = null
  const getRes = await fetch(url, {
    method: 'GET',
    headers,
    signal: AbortSignal.timeout(25000)
  })
  if (getRes.status === 200) {
    const text = await getRes.text()
    if (text.trim()) {
      const parsed = JSON.parse(text)
      remoteIncoming = validateBackupData(parsed)
    }
  } else if (getRes.status !== 404) {
    throw Error(`拉取远端同步数据失败（HTTP ${getRes.status}）`)
  }

  // 2. Merge if remote snapshot exists
  let workingState = localState
  let stats = { addedItems: 0, updatedItems: 0, deletedItems: 0, addedNotes: 0, updatedNotes: 0 }

  if (remoteIncoming) {
    const merged = mergeSyncStates(localState, {
      ...remoteIncoming,
      items: remoteIncoming.items,
      notes: remoteIncoming.notes,
      spaces: remoteIncoming.spaces || [],
      tombstones: remoteIncoming.tombstones || { items: {}, notes: {} }
    })
    stats = merged.stats

    const mediaEntries = []
    for (const { remoteId, targetId } of merged.remoteMediaToCopy) {
      const bundle = remoteIncoming.media?.[String(remoteId)]
      if (!bundle) continue
      if (bundle.photo) {
        const blob = dataUrlToBlob(bundle.photo)
        if (blob) {
          mediaEntries.push([getMediaKey('photo', targetId), blob])
          const thumb = await createThumbnailBlob(blob).catch(() => null)
          if (thumb) mediaEntries.push([getMediaKey('thumb', targetId), thumb])
        }
      }
      if (bundle.cut) {
        const blob = dataUrlToBlob(bundle.cut)
        if (blob) mediaEntries.push([getMediaKey('cut', targetId), blob])
      }
      if (bundle.extra) {
        const blob = dataUrlToBlob(bundle.extra)
        if (blob) mediaEntries.push([getMediaKey('extra', targetId), blob])
      }
    }

    const syncedAt = new Date().toISOString()
    workingState = normalizeState({
      ...merged.state,
      rev: (localState.rev || 1) + 1,
      syncConfig: { ...config, lastSyncAt: syncedAt }
    })

    const database = await openDatabase()
    const tx = database.transaction('data', 'readwrite')
    const store = tx.objectStore('data')
    for (const [k, v] of mediaEntries) store.put(v, k)
    store.put(workingState, 1)
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve
      tx.onabort = () => reject(tx.error || Error('同步写入本地失败'))
      tx.onerror = () => reject(tx.error || Error('同步写入本地失败'))
    })
    await hydrateMediaUrls(workingState.items, workingState.spaces)
    broadcastSync(workingState.rev)
  } else {
    workingState = normalizeState({
      ...localState,
      rev: (localState.rev || 1) + 1,
      syncConfig: { ...config, lastSyncAt: new Date().toISOString() }
    })
    const database = await openDatabase()
    const tx = database.transaction('data', 'readwrite')
    tx.objectStore('data').put(workingState, 1)
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve
      tx.onabort = reject
    })
    broadcastSync(workingState.rev)
  }

  // 3. Push merged snapshot back to remote
  const payload = await buildBackupPayload(workingState, { includeMeshes })
  const putRes = await fetch(url, {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(40000)
  })
  if (!putRes.ok) {
    throw Error(`上传同步快照失败（HTTP ${putRes.status}）`)
  }

  return { state: workingState, stats, createdRemote: !remoteIncoming }
}
