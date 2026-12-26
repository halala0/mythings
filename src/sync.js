import { buildBackupPayload, validateBackupData } from './backup'
import {
  commitSnapshot,
  getMediaKey,
  getRawRecord,
  normalizeState
} from './db'
import { loadLocalKey } from './local3d'
import { createThumbnailBlob, dataUrlToBlob, defaultSpaces, remapPins } from './utils'

export const DEFAULT_SYNC_CONFIG = {
  mode: 'lan', // 'lan' | 'webdav' | 'custom'
  url: 'http://127.0.0.1:47831/sync/snapshot',
  username: '',
  password: '',
  token: '',
  includeMeshes: false,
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
    includeMeshes: Boolean(cfg.includeMeshes),
    lastSyncAt: String(cfg.lastSyncAt || '')
  }
}

function parseTs(ts) {
  const v = Date.parse(ts || '')
  return Number.isFinite(v) ? v : 0
}

function newerTs(a, b) {
  return parseTs(a) >= parseTs(b) ? a : b
}

function isDeletedAfter(tombstones, uid, updatedAt) {
  const delAt = tombstones?.[uid]
  if (!delAt) return false
  return parseTs(delAt) >= parseTs(updatedAt)
}

/**
 * Commutative tombstone union: always retains the MAX (newest) deletion timestamp
 * regardless of merge order (merge(A, B) === merge(B, A)), with a deterministic
 * entry cap to prevent unbounded state bloat.
 */
export function mergeTombstoneMap(localMap, remoteMap, maxAgeDays = Infinity, maxEntries = 10000) {
  const cutoff = Date.now() - maxAgeDays * 86400000
  const entries = []
  const allKeys = new Set([
    ...Object.keys(localMap || {}),
    ...Object.keys(remoteMap || {})
  ])
  for (const key of allKeys) {
    const a = localMap?.[key]
    const b = remoteMap?.[key]
    const best = a && b ? newerTs(a, b) : a || b
    if (best && parseTs(best) >= cutoff) {
      entries.push([key, best])
    }
  }
  if (entries.length > maxEntries) {
    entries.sort((a, b) => parseTs(b[1]) - parseTs(a[1]) || a[0].localeCompare(b[0]))
    entries.length = maxEntries
  }
  const merged = {}
  for (const [k, v] of entries) merged[k] = v
  return merged
}

function base64ToGlbBuffer(b64) {
  if (typeof b64 !== 'string' || !b64.length) return null
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  if (bytes.byteLength < 12 || new DataView(bytes.buffer).getUint32(0) !== 0x676c5446) {
    return null
  }
  return bytes.buffer
}

/**
 * Deterministic, commutative Last-Write-Wins (LWW) bidirectional merge
 * for items, notes, AND spaces (renames, deletions, photos, pins) with conflict reporting.
 */
export function mergeSyncStates(localState, remoteState) {
  const itemTombs = mergeTombstoneMap(localState.tombstones?.items, remoteState.tombstones?.items)
  const noteTombs = mergeTombstoneMap(localState.tombstones?.notes, remoteState.tombstones?.notes)
  const spaceTombs = mergeTombstoneMap(localState.tombstones?.spaces, remoteState.tombstones?.spaces)
  const groupTombs = mergeTombstoneMap(localState.tombstones?.groups, remoteState.tombstones?.groups)

  const localIds = new Map((localState.items || []).map(i => [i.id, i.uid || `item-${i.id}`]))
  const remoteIds = new Map((remoteState.items || []).map(i => [i.id, i.uid || `item-${i.id}`]))
  const lastSyncMs = parseTs(localState.syncConfig?.lastSyncAt)

  let nextId =
    Math.max(
      Number(localState.next) || 1,
      ...(localState.items || []).map(i => Number(i.id) || 0),
      0
    ) + 1

  const localByUid = new Map((localState.items || []).map(i => [i.uid || `item-${i.id}`, i]))
  const remoteByUid = new Map((remoteState.items || []).map(i => [i.uid || `item-${i.id}`, i]))
  const allItemUids = new Set([...localByUid.keys(), ...remoteByUid.keys()])

  const mergedItems = []
  const remoteIdToMergedId = new Map()
  const remoteMediaToCopy = []
  const conflicts = []
  const stats = {
    addedItems: 0,
    updatedItems: 0,
    deletedItems: 0,
    addedNotes: 0,
    updatedNotes: 0,
    updatedSpaces: 0,
    deletedSpaces: 0,
    conflicts: 0
  }

  for (const uid of allItemUids) {
    const loc = localByUid.get(uid)
    const rem = remoteByUid.get(uid)

    if (loc && rem) {
      const latestTs = newerTs(loc.updatedAt, rem.updatedAt)
      if (isDeletedAfter(itemTombs, uid, latestTs)) {
        stats.deletedItems++
        continue
      }
      const locMs = parseTs(loc.updatedAt)
      const remMs = parseTs(rem.updatedAt)
      if (
        lastSyncMs > 0 &&
        locMs > lastSyncMs &&
        remMs > lastSyncMs &&
        (loc.name !== rem.name || loc.loc !== rem.loc || loc.status !== rem.status)
      ) {
        conflicts.push({ uid, localName: loc.name, remoteName: rem.name, winner: remMs > locMs ? 'remote' : 'local' })
      }
      // Deterministic tie-breaker when timestamps equal: lexicographical comparison on name+loc
      const remWins =
        remMs > locMs ||
        (remMs === locMs && `${rem.name}|${rem.loc}` > `${loc.name}|${loc.loc}`)
      if (remWins) {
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

  mergedItems.sort(
    (a, b) => parseTs(b.updatedAt) - parseTs(a.updatedAt) || b.id - a.id
  )

  // Notes LWW merge
  const targetIds = new Map(mergedItems.map(i => [i.uid, i.id]))
  const keptIds = new Set(targetIds.values())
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
      const locMs = parseTs(loc.updatedAt)
      const remMs = parseTs(rem.updatedAt)
      const remWins =
        remMs > locMs ||
        (remMs === locMs &&
          `${rem.text || ''}|${rem.when || ''}|${rem.done ? 1 : 0}` >
            `${loc.text || ''}|${loc.when || ''}|${loc.done ? 1 : 0}`)
      if (remWins) {
        chosen = { ...rem, id: loc.id, uid, link: remoteIdToMergedId.get(rem.link) || 0 }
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
      if (!keptIds.has(chosen.link)) chosen.link = 0
      if (usedNoteIds.has(chosen.id)) chosen.id = noteSeed++
      usedNoteIds.add(chosen.id)
      mergedNotes.push(chosen)
    }
  }

  // Spaces LWW merge: handles renames, icons, parent changes, pins, photos, AND deletions!
  const localSpacesById = new Map((localState.spaces || defaultSpaces()).map(s => [s.id, s]))
  const remoteSpacesById = new Map((remoteState.spaces || []).map(s => [s.id, s]))
  const allSpaceIds = new Set([...localSpacesById.keys(), ...remoteSpacesById.keys()])
  const mergedSpaces = []
  const remoteSpacePhotosToCopy = []

  for (const sid of allSpaceIds) {
    const loc = localSpacesById.get(sid)
    const rem = remoteSpacesById.get(sid)
    if (loc && rem) {
      const latestTs = newerTs(loc.updatedAt, rem.updatedAt)
      if (isDeletedAfter(spaceTombs, sid, latestTs)) {
        stats.deletedSpaces++
        continue
      }
      const locMs = parseTs(loc.updatedAt)
      const remMs = parseTs(rem.updatedAt)
      const remWins = remMs > locMs || (remMs === locMs && rem.name > loc.name)
      if (remWins) {
        mergedSpaces.push(remapPins(rem, remoteIds, targetIds))
        remoteSpacePhotosToCopy.push(sid)
        stats.updatedSpaces++
      } else {
        mergedSpaces.push(remapPins(loc, localIds, targetIds))
      }
    } else if (loc) {
      if (isDeletedAfter(spaceTombs, sid, loc.updatedAt)) {
        stats.deletedSpaces++
        continue
      }
      mergedSpaces.push(remapPins(loc, localIds, targetIds))
    } else if (rem) {
      if (isDeletedAfter(spaceTombs, sid, rem.updatedAt)) continue
      mergedSpaces.push(remapPins(rem, remoteIds, targetIds))
      remoteSpacePhotosToCopy.push(sid)
      stats.updatedSpaces++
    }
  }

  // Groups (card combos) LWW merge
  const localGroupsById = new Map((localState.groups || []).map(g => [g.id, g]))
  const remoteGroupsById = new Map((remoteState.groups || []).map(g => [g.id, g]))
  const allGroupIds = new Set([...localGroupsById.keys(), ...remoteGroupsById.keys()])
  const mergedGroupsRaw = []
  for (const gid of allGroupIds) {
    const loc = localGroupsById.get(gid)
    const rem = remoteGroupsById.get(gid)
    let chosen = null
    if (loc && rem) {
      const latestTs = newerTs(loc.updatedAt, rem.updatedAt)
      if (isDeletedAfter(groupTombs, gid, latestTs)) continue
      const locMs = parseTs(loc.updatedAt)
      const remMs = parseTs(rem.updatedAt)
      const remWins =
        remMs > locMs ||
        (remMs === locMs &&
          `${rem.name || ''}|${(rem.itemUids || []).join(',')}` >
            `${loc.name || ''}|${(loc.itemUids || []).join(',')}`)
      chosen = remWins ? rem : loc
    } else if (loc) {
      if (isDeletedAfter(groupTombs, gid, loc.updatedAt)) continue
      chosen = loc
    } else if (rem) {
      if (isDeletedAfter(groupTombs, gid, rem.updatedAt)) continue
      chosen = rem
    }
    if (chosen) mergedGroupsRaw.push(chosen)
  }
  mergedGroupsRaw.sort((a, b) => parseTs(b.updatedAt) - parseTs(a.updatedAt) || a.id.localeCompare(b.id))
  const claimedUids = new Set()
  const mergedGroups = mergedGroupsRaw
    .map(g => ({
      ...g,
      itemUids: (g.itemUids || []).filter(u => {
        if (!targetIds.has(u) || claimedUids.has(u)) return false
        claimedUids.add(u)
        return true
      })
    }))
    .filter(g => g.itemUids.length > 0)

  stats.conflicts = conflicts.length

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
    spaces: mergedSpaces.length ? mergedSpaces : defaultSpaces(),
    groups: mergedGroups,
    family: {
      ...(localState.family || { name: '我的家', activeMember: '我' }),
      members: familyMembers
    },
    tombstones: { items: itemTombs, notes: noteTombs, spaces: spaceTombs, groups: groupTombs },
    items: mergedItems,
    notes: mergedNotes
  }

  return { state: mergedState, remoteMediaToCopy, remoteSpacePhotosToCopy, conflicts, stats }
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
      const bytes = new TextEncoder().encode(`${config.username}:${config.password}`)
      let binary = ''
      for (const b of bytes) binary += String.fromCharCode(b)
      headers.Authorization = 'Basic ' + btoa(binary)
    }
  } else if (config.mode === 'custom' && config.token) {
    headers.Authorization = `Bearer ${config.token}`
  }
  return headers
}

export async function runBidirectionalSync(fallbackState, config, { includeMeshes } = {}) {
  const url = String(config?.url || '').trim()
  if (!url) throw Error('请先配置同步地址')
  const withMeshes = includeMeshes !== undefined ? Boolean(includeMeshes) : Boolean(config.includeMeshes)
  const headers = await buildSyncHeaders(config)

  // Re-read both sides after a conflicting revision, including edits made during PUT.
  for (let attempt = 0; attempt < 3; attempt++) {
    const result = await syncAttempt(fallbackState, config, url, headers, withMeshes)
    if (result) return result
  }
  throw Error('同步期间数据持续变更，已保留本地修改。请稍后重试')
}

async function syncAttempt(fallbackState, config, url, headers, withMeshes) {
  let remoteIncoming = null
  const getRes = await fetch(url, {
    method: 'GET',
    cache: 'no-store',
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

  // 2. Re-read FRESHEST local state from IndexedDB so concurrent local edits during GET are never lost!
  const freshRaw = await getRawRecord(1)
  const freshLocal = freshRaw ? normalizeState(freshRaw) : fallbackState

  // 3. Compute merge & pre-decode all remote media/meshes in memory before writing
  //    (Rollback snapshot is written atomically inside commitSnapshot ONLY after PUT succeeds.)
  let mergedState = freshLocal
  let stats = {
    addedItems: 0,
    updatedItems: 0,
    deletedItems: 0,
    addedNotes: 0,
    updatedNotes: 0,
    updatedSpaces: 0,
    deletedSpaces: 0,
    conflicts: 0
  }
  const pending = new Map()
  const put = (kind, id, value) => pending.set(getMediaKey(kind, id), value)
  const clearItem = id => {
    for (const kind of ['photo','cut','extra','thumb','mesh']) put(kind, id, null)
  }

  if (remoteIncoming) {
    const merged = mergeSyncStates(freshLocal, {
      ...remoteIncoming,
      items: remoteIncoming.items,
      notes: remoteIncoming.notes,
      spaces: remoteIncoming.spaces || [],
      groups: remoteIncoming.groups || [],
      tombstones: remoteIncoming.tombstones || { items: {}, notes: {}, spaces: {}, groups: {} }
    })
    mergedState = merged.state
    stats = merged.stats

    const items = new Map(mergedState.items.map(i => [i.id, i]))
    const spaces = new Map(mergedState.spaces.map(sp => [sp.id, sp]))
    const previous = new Map(freshLocal.items.map(i => [i.id, i]))
    for (const item of freshLocal.items) if (!items.has(item.id)) clearItem(item.id)
    for (const sp of freshLocal.spaces) if (!spaces.has(sp.id)) put('space-photo', sp.id, null)

    for (const { remoteId, targetId } of merged.remoteMediaToCopy) {
      const bundle = remoteIncoming.media[String(remoteId)] || {}
      const item = items.get(targetId)
      const old = previous.get(targetId)
      for (const [kind, flag] of [['photo','hasPhoto'],['cut','hasCut'],['extra','hasExtra']]) {
        const blob = item[flag] ? dataUrlToBlob(bundle[kind]) : null
        if (item[flag] && !blob) throw Error(`远端「${item.name}」缺少图片，已停止同步`)
        put(kind, targetId, blob)
        if (kind === 'photo') put('thumb', targetId, blob ? await createThumbnailBlob(blob) : null)
      }
      if (withMeshes && bundle.mesh) {
        put('mesh', targetId, base64ToGlbBuffer(bundle.mesh))
      } else if (!old || old.photoRev !== item.photoRev || !item.hasPhoto ||
                 old.hasCut !== item.hasCut || old.hasPhoto !== item.hasPhoto) {
        put('mesh', targetId, null)
      } else {
        // Different devices can independently reach the same numeric photoRev.
        const kind = item.hasCut ? 'cut' : 'photo'
        const cached = await getRawRecord(getMediaKey('mesh', targetId))
        if (cached) {
          const source = await getRawRecord(getMediaKey(kind, targetId))
          const replacement = pending.get(getMediaKey(kind, targetId))
          if (!await sameBlob(source, replacement)) put('mesh', targetId, null)
        }
      }
    }

    for (const sid of merged.remoteSpacePhotosToCopy) {
      const photo = spaces.get(sid)?.hasPhoto
      const blob = photo ? dataUrlToBlob(remoteIncoming.spaceMedia[sid]) : null
      if (photo && !blob) throw Error('远端空间照片缺失，已停止同步')
      put('space-photo', sid, blob)
    }
  }

  // 5. Push merged snapshot to remote BEFORE stamping lastSyncAt as succeeded!
  const candidateState = normalizeState({
    ...mergedState,
    rev: (freshLocal.rev || 1) + 1,
    syncConfig: { ...config, includeMeshes: withMeshes }
  })

  const payload = await buildBackupPayload(candidateState, { includeMeshes: withMeshes, pendingMedia: pending })
  if ((await getRawRecord(1))?.rev !== freshLocal.rev) return null

  const conditions = {}
  const etag = getRes.headers?.get('ETag')
  if (etag && !etag.startsWith('W/')) conditions['If-Match'] = etag
  else if (getRes.status === 404) conditions['If-None-Match'] = '*'
  const serializedPayload = JSON.stringify(payload)
  let putRes = await fetch(url, {
    method: 'PUT',
    headers: { ...headers, ...conditions },
    body: serializedPayload,
    signal: AbortSignal.timeout(45000)
  })
  // Some WebDAV servers reject If-None-Match: * on initial upload with 400/501.
  if (
    config.mode === 'webdav' &&
    conditions['If-None-Match'] === '*' &&
    (putRes.status === 400 || putRes.status === 501)
  ) {
    putRes = await fetch(url, {
      method: 'PUT',
      headers,
      body: serializedPayload,
      signal: AbortSignal.timeout(45000)
    })
  }
  if (putRes.status === 412) return null
  if (!putRes.ok) {
    throw Error(`上传同步快照失败（HTTP ${putRes.status}），本地同步时间未更新`)
  }

  // 6. PUT succeeded! Atomically save rollback point & commit merged state + media + lastSyncAt.
  const finalState = normalizeState({
    ...candidateState,
    syncConfig: { ...config, includeMeshes: withMeshes, lastSyncAt: new Date().toISOString() }
  })

  if (!await commitSnapshot(freshLocal.rev, finalState, pending, { saveRollback: Boolean(remoteIncoming) })) {
    return null
  }
  return { state: finalState, stats, createdRemote: !remoteIncoming }
}

async function sameBlob(a, b) {
  if (!a || !b || a.size !== b.size) return false
  const x = new Uint8Array(await a.arrayBuffer())
  const y = new Uint8Array(await b.arrayBuffer())
  return x.every((value, i) => value === y[i])
}
