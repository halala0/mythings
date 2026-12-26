import {
  DEFAULT_CATS,
  ITEM_STATUSES,
  REPEAT_OPTIONS,
  createThumbnailBlob,
  dataUrlToBlob,
  defaultSpaces,
  date,
  getEffectiveExpiry,
  seedState,
  remapPins
} from './utils'

const DB_NAME = 'mythings-v1'
const STORE = 'data'
const ROLLBACK_KEY = 'rollback:last'
const SYNC_CHANNEL = 'mythings-sync-v1'

let db = null
let channel = null
const tabId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
const urlCache = new Map() // key -> objectURL
const syncListeners = new Set()

const VALID_STATUS_KEYS = new Set(ITEM_STATUSES.map(s => s.key))
const VALID_REPEAT_KEYS = new Set(REPEAT_OPTIONS.map(r => r.key))

function reqPromise(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

function txDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve()
    tx.onabort = () => reject(tx.error || Error('Transaction aborted'))
    tx.onerror = () => reject(tx.error || Error('Transaction failed'))
  })
}

function ensureChannel() {
  if (channel || typeof BroadcastChannel === 'undefined') return channel
  try {
    channel = new BroadcastChannel(SYNC_CHANNEL)
    channel.onmessage = ({ data }) => {
      if (!data || data.sender === tabId) return
      for (const fn of syncListeners) fn(data)
    }
  } catch {
    channel = null
  }
  return channel
}

export function broadcastSync(rev) {
  const ch = ensureChannel()
  try {
    ch?.postMessage({ sender: tabId, rev, at: Date.now() })
  } catch {
    // ignore
  }
}

export function subscribeSync(listener) {
  ensureChannel()
  syncListeners.add(listener)
  return () => syncListeners.delete(listener)
}

export async function openDatabase() {
  if (db) return db
  const request = indexedDB.open(DB_NAME, 1)
  request.onupgradeneeded = () => {
    if (!request.result.objectStoreNames.contains(STORE)) {
      request.result.createObjectStore(STORE)
    }
  }
  db = await reqPromise(request)
  return db
}

export function getMediaKey(kind, id) {
  return `${kind}:${id}`
}

export function getCachedUrl(kind, id) {
  return urlCache.get(getMediaKey(kind, id)) || ''
}

export function setCachedUrl(kind, id, blob) {
  const key = getMediaKey(kind, id)
  const prev = urlCache.get(key)
  if (prev) URL.revokeObjectURL(prev)
  if (blob instanceof Blob) {
    const url = URL.createObjectURL(blob)
    urlCache.set(key, url)
    return url
  }
  urlCache.delete(key)
  return ''
}

export function clearItemCachedUrls(id) {
  for (const kind of ['photo', 'cut', 'thumb', 'extra']) {
    const key = getMediaKey(kind, id)
    const prev = urlCache.get(key)
    if (prev) {
      URL.revokeObjectURL(prev)
      urlCache.delete(key)
    }
  }
}

export function clearSpaceCachedUrl(spaceId) {
  const key = getMediaKey('space-photo', spaceId)
  const prev = urlCache.get(key)
  if (prev) {
    URL.revokeObjectURL(prev)
    urlCache.delete(key)
  }
}

export function clearAllCachedUrls() {
  for (const url of urlCache.values()) URL.revokeObjectURL(url)
  urlCache.clear()
}

export async function getRawRecord(key) {
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readonly')
  return reqPromise(tx.objectStore(STORE).get(key))
}

export async function putRawRecord(key, value) {
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readwrite')
  tx.objectStore(STORE).put(value, key)
  await txDone(tx)
}

export async function hydrateMediaUrls(items, spaces = []) {
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readonly')
  const store = tx.objectStore(STORE)
  const jobs = []
  for (const item of items) {
    if (!item.hasPhoto && !item.hasCut) continue
    for (const kind of ['thumb', 'cut', 'photo']) {
      if (kind === 'cut' && !item.hasCut) continue
      const key = getMediaKey(kind, item.id)
      if (urlCache.has(key)) continue
      jobs.push(
        reqPromise(store.get(key))
          .then(val => {
            if (val instanceof Blob) setCachedUrl(kind, item.id, val)
          })
          .catch(() => {})
      )
    }
  }
  for (const sp of spaces) {
    if (!sp.hasPhoto) continue
    const key = getMediaKey('space-photo', sp.id)
    if (urlCache.has(key)) continue
    jobs.push(
      reqPromise(store.get(key))
        .then(val => {
          if (val instanceof Blob) setCachedUrl('space-photo', sp.id, val)
        })
        .catch(() => {})
    )
  }
  await Promise.all(jobs)
}

export async function ensureMediaUrl(kind, id) {
  const existing = getCachedUrl(kind, id)
  if (existing) return existing
  const blob = await getRawRecord(getMediaKey(kind, id))
  if (blob instanceof Blob) return setCachedUrl(kind, id, blob)
  return ''
}

export function normalizeState(raw) {
  const categories =
    Array.isArray(raw.categories) && raw.categories.length
      ? [...new Set(raw.categories.map(c => String(c).trim()).filter(Boolean))]
      : [...DEFAULT_CATS]
  const dueThreshold =
    Number.isFinite(Number(raw.dueThreshold)) && Number(raw.dueThreshold) > 0
      ? Math.min(365, Math.max(1, Math.round(Number(raw.dueThreshold))))
      : 30
  const spaces =
    Array.isArray(raw.spaces) && raw.spaces.length
      ? raw.spaces.map(s => ({
          id: String(s.id),
          name: String(s.name || '未命名空间'),
          icon: String(s.icon || '📦'),
          parentId: s.parentId ? String(s.parentId) : null,
          hasPhoto: Boolean(s.hasPhoto),
          updatedAt: String(s.updatedAt || '2026-01-01T00:00:00.000Z'),
          pins: Array.isArray(s.pins)
            ? s.pins.map(p => ({
                id: String(p.id),
                x: Math.max(0, Math.min(1, Number.isFinite(Number(p.x)) ? Number(p.x) : 0.5)),
                y: Math.max(0, Math.min(1, Number.isFinite(Number(p.y)) ? Number(p.y) : 0.5)),
                label: String(p.label || ''),
                childSpaceId: p.childSpaceId ? String(p.childSpaceId) : '',
                itemUid: String(p.itemUid || ''),
                itemId: Number(p.itemId) || 0
              }))
            : []
        }))
      : defaultSpaces()

  const items = Array.isArray(raw.items)
    ? raw.items.map(item => ({
        ...item,
        uid: String(item.uid || `item-${item.id}`),
        updatedAt: String(item.updatedAt || '2026-01-01T00:00:00.000Z'),
        owner: String(item.owner || '我'),
        shared: item.shared !== false,
        finish: item.finish || 'prism',
        status: VALID_STATUS_KEYS.has(item.status) ? item.status : 'normal',
        lentTo: String(item.lentTo || ''),
        returnBy: String(item.returnBy || ''),
        spaceId: item.spaceId ? String(item.spaceId) : '',
        statusHistory: Array.isArray(item.statusHistory) ? item.statusHistory : [],
        locHistory: Array.isArray(item.locHistory) ? item.locHistory.slice(-30) : [],
        qty: Number.isFinite(Number(item.qty)) && Number(item.qty) >= 0 ? Number(item.qty) : 1,
        unit: String(item.unit || ''),
        minQty: Math.max(0, Math.min(9999, Math.round(Number(item.minQty) || 0))),
        price: item.price ?? '',
        memo: item.memo ?? '',
        buy: item.buy || '',
        end: item.end || '',
        opened: Boolean(item.opened),
        openedAt: String(item.openedAt || ''),
        paoMonths: Math.max(0, Math.min(120, Math.round(Number(item.paoMonths) || 0))),
        remindDays: Math.max(0, Math.min(365, Math.round(Number(item.remindDays) || 0))),
        hasPhoto: Boolean(item.hasPhoto || item.photo),
        hasCut: Boolean(item.hasCut || item.cut),
        hasExtra: Boolean(item.hasExtra),
        useCut: Boolean(item.useCut && (item.hasCut || item.cut)),
        photoRev: Number(item.photoRev) || 0
      }))
    : []
  const notes = Array.isArray(raw.notes)
    ? raw.notes.map(n => ({
        ...n,
        uid: String(n.uid || `note-${n.id}`),
        updatedAt: String(n.updatedAt || '2026-01-01T00:00:00.000Z'),
        repeat: VALID_REPEAT_KEYS.has(n.repeat) ? n.repeat : 'none',
        visibility: ['private', 'family', 'member'].includes(n.visibility) ? n.visibility : 'private',
        visibleTo: String(n.visibleTo || ''),
        spawnedNoteUid: String(n.spawnedNoteUid || '')
      }))
    : []
  const theme = raw.theme === 'dark' || raw.theme === 'light' ? raw.theme : 'auto'
  const album = {
    title: String(raw.album?.title || '我的收藏'),
    subtitle: String(raw.album?.subtitle || '把日常物品变成可把玩的 3D 闪卡'),
    cover: String(raw.album?.cover || 'aurora')
  }
  const aiConfig = {
    mode: raw.aiConfig?.mode === 'cloud' ? 'cloud' : 'local',
    endpoint: String(raw.aiConfig?.endpoint || 'https://api.openai.com/v1/chat/completions'),
    model: String(raw.aiConfig?.model || 'gpt-4o-mini'),
    apiKey: String(raw.aiConfig?.apiKey || '')
  }
  const syncConfig = {
    mode: ['lan', 'webdav', 'custom'].includes(raw.syncConfig?.mode) ? raw.syncConfig.mode : 'lan',
    url: String(raw.syncConfig?.url || 'http://127.0.0.1:47831/sync/snapshot'),
    username: String(raw.syncConfig?.username || ''),
    password: String(raw.syncConfig?.password || ''),
    token: String(raw.syncConfig?.token || ''),
    includeMeshes: Boolean(raw.syncConfig?.includeMeshes),
    lastSyncAt: String(raw.syncConfig?.lastSyncAt || '')
  }
  const familyMembers =
    Array.isArray(raw.family?.members) && raw.family.members.length
      ? [...new Set(raw.family.members.map(m => String(m).trim()).filter(Boolean))]
      : ['我', '家人']
  const family = {
    name: String(raw.family?.name || '我的家'),
    activeMember: String(raw.family?.activeMember || familyMembers[0] || '我'),
    members: familyMembers
  }
  const tombstones = {
    items: raw.tombstones?.items && typeof raw.tombstones.items === 'object' ? { ...raw.tombstones.items } : {},
    notes: raw.tombstones?.notes && typeof raw.tombstones.notes === 'object' ? { ...raw.tombstones.notes } : {},
    spaces: raw.tombstones?.spaces && typeof raw.tombstones.spaces === 'object' ? { ...raw.tombstones.spaces } : {},
    groups: raw.tombstones?.groups && typeof raw.tombstones.groups === 'object' ? { ...raw.tombstones.groups } : {}
  }
  const sourceIds = new Map(items.map(it => [it.id, it.uid]))
  const targetIds = new Map(items.map(it => [it.uid, it.id]))
  const claimedGroupUids = new Set()
  const groups = Array.isArray(raw.groups)
    ? raw.groups
        .filter(g => g && typeof g === 'object' && g.id)
        .map(g => {
          const itemUids = []
          for (const rawUid of Array.isArray(g.itemUids) ? g.itemUids : []) {
            const u = String(rawUid || '')
            if (!u || !targetIds.has(u) || claimedGroupUids.has(u)) continue
            claimedGroupUids.add(u)
            itemUids.push(u)
          }
          return {
            id: String(g.id),
            name: String(g.name || '未命名组合').trim().slice(0, 30) || '未命名组合',
            desc: String(g.desc || '').trim().slice(0, 80),
            itemUids,
            updatedAt: String(g.updatedAt || '2026-01-01T00:00:00.000Z')
          }
        })
        .filter(g => g.itemUids.length > 0)
    : []
  const maxId = items.reduce((m, it) => Math.max(m, Number(it.id) || 0), 0)
  return {
    version: 3,
    rev: Math.max(1, Number(raw.rev) || 1),
    next: Math.max(Number(raw.next) || 1, maxId + 1),
    categories,
    dueThreshold,
    notificationsEnabled: Boolean(raw.notificationsEnabled),
    privacyMode: raw.privacyMode === 'cloud' ? 'cloud' : 'local',
    reminderTime: /^([01]\d|2[0-3]):[0-5]\d$/.test(raw.reminderTime) ? raw.reminderTime : '09:00',
    defaultShared: raw.defaultShared === true,
    theme,
    album,
    aiConfig,
    syncConfig,
    family,
    tombstones,
    spaces: spaces.map(sp => remapPins(sp, sourceIds, targetIds)),
    groups,
    items,
    notes
  }
}

export async function loadAndMigrateState() {
  const database = await openDatabase()
  const raw = await getRawRecord(1)
  if (!raw) {
    const initial = normalizeState(seedState())
    await putRawRecord(1, initial)
    return initial
  }

  let needsMigration = raw.version !== 3
  const mediaToWrite = []
  const migratedItems = []

  for (const item of raw.items || []) {
    const copy = { ...item }
    if (typeof copy.photo === 'string' && copy.photo.startsWith('data:')) {
      needsMigration = true
      const photoBlob = dataUrlToBlob(copy.photo)
      if (photoBlob) {
        mediaToWrite.push([getMediaKey('photo', copy.id), photoBlob])
        const thumbBlob = await createThumbnailBlob(photoBlob).catch(() => null)
        if (thumbBlob) mediaToWrite.push([getMediaKey('thumb', copy.id), thumbBlob])
        copy.hasPhoto = true
      }
      delete copy.photo
    } else if ('photo' in copy) {
      needsMigration = true
      delete copy.photo
    }

    if (typeof copy.cut === 'string' && copy.cut.startsWith('data:')) {
      needsMigration = true
      const cutBlob = dataUrlToBlob(copy.cut)
      if (cutBlob) {
        mediaToWrite.push([getMediaKey('cut', copy.id), cutBlob])
        copy.hasCut = true
      }
      delete copy.cut
    } else if ('cut' in copy) {
      needsMigration = true
      delete copy.cut
    }

    migratedItems.push(copy)
  }

  const normalized = normalizeState({ ...raw, items: migratedItems })

  if (needsMigration) {
    const tx = database.transaction(STORE, 'readwrite')
    const store = tx.objectStore(STORE)
    for (const [key, blob] of mediaToWrite) {
      store.put(blob, key)
    }
    store.put(normalized, 1)
    await txDone(tx)
    for (const [key, blob] of mediaToWrite) {
      const [kind, id] = key.split(':')
      setCachedUrl(kind, Number(id), blob)
    }
  }

  await hydrateMediaUrls(normalized.items, normalized.spaces)
  return normalized
}

export async function reloadIfChanged(localRev) {
  const raw = await getRawRecord(1)
  if (!raw) return null
  const latest = normalizeState(raw)
  if (latest.rev <= localRev) return null
  clearAllCachedUrls()
  await hydrateMediaUrls(latest.items, latest.spaces)
  return latest
}

/**
 * Atomic read-modify-write inside a single IndexedDB transaction.
 * Prevents multi-tab overwrites by reading the latest committed state
 * directly inside the transaction before applying the synchronous `mutator`.
 */
export async function mutateState(mutator, options = {}) {
  const { mediaChanges = null, spaceMediaChange = null, allowStatusHistoryOverride = false } = options
  const database = await openDatabase()

  const result = await new Promise((resolve, reject) => {
    const tx = database.transaction(STORE, 'readwrite')
    const store = tx.objectStore(STORE)
    let committedState = null
    let removedItemIds = []
    let removedSpaceIds = []

    tx.oncomplete = () => resolve({ state: committedState, removedItemIds, removedSpaceIds })
    tx.onabort = () => reject(tx.error || Error('Transaction aborted'))
    tx.onerror = () => reject(tx.error || Error('Transaction failed'))

    const readReq = store.get(1)
    readReq.onsuccess = () => {
      try {
        const latest = readReq.result ? normalizeState(readReq.result) : seedState()
        const mutated = mutator(latest)
        const next = normalizeState({ ...mutated, rev: (latest.rev || 0) + 1 })

        const nowIso = new Date().toISOString()
        const nextItemsById = new Map(next.items.map(x => [x.id, x]))
        const nextNoteIds = new Set(next.notes.map(n => n.id))
        const nextSpaceIds = new Set(next.spaces.map(s => s.id))

        // A later stock edit must not rewrite the original purchase quantity or the year of use.
        const previous = new Map(latest.items.map(it => [it.uid, it]))
        const today = date()
        for (const item of next.items) {
          const before = previous.get(item.uid)
          if (!before && !item.createdAt) continue // Restored legacy record
          if (before?.createdAt) item.createdAt = before.createdAt
          if (item.buy && item.purchaseQty == null) {
            item.purchaseQty = before?.purchaseQty ?? (before?.buy ? before.qty : item.qty)
          }
          const history = allowStatusHistoryOverride && Array.isArray(item.statusHistory)
            ? item.statusHistory
            : Array.isArray(before?.statusHistory)
            ? before.statusHistory
            : item.statusHistory || []
          item.statusHistory = history
          if (!allowStatusHistoryOverride && item.status !== before?.status && ['used', 'archived'].includes(item.status)) {
            item.statusHistory = [...history, {
              date: today, status: item.status, hadExpiry: Boolean(getEffectiveExpiry(item, next.dueThreshold).date)
            }]
          }
        }

        for (const oldItem of latest.items) {
          const updated = nextItemsById.get(oldItem.id)
          if (!updated) {
            removedItemIds.push(oldItem.id)
            if (oldItem.uid) next.tombstones.items[oldItem.uid] = nowIso
            store.delete(getMediaKey('photo', oldItem.id))
            store.delete(getMediaKey('cut', oldItem.id))
            store.delete(getMediaKey('thumb', oldItem.id))
            store.delete(getMediaKey('extra', oldItem.id))
            store.delete(getMediaKey('mesh', oldItem.id))
          } else if (
            oldItem.photoRev !== updated.photoRev ||
            oldItem.hasPhoto !== updated.hasPhoto ||
            oldItem.hasCut !== updated.hasCut
          ) {
            store.delete(getMediaKey('mesh', oldItem.id))
          }
        }
        for (const oldNote of latest.notes) {
          if (!nextNoteIds.has(oldNote.id) && oldNote.uid) {
            next.tombstones.notes[oldNote.uid] = nowIso
          }
        }

        for (const oldSpace of latest.spaces) {
          if (!nextSpaceIds.has(oldSpace.id)) {
            removedSpaceIds.push(oldSpace.id)
            next.tombstones.spaces[oldSpace.id] = nowIso
            store.delete(getMediaKey('space-photo', oldSpace.id))
          }
        }

        const nextGroupIds = new Set((next.groups || []).map(g => g.id))
        for (const oldGroup of latest.groups || []) {
          if (!nextGroupIds.has(oldGroup.id)) {
            next.tombstones.groups[oldGroup.id] = nowIso
          }
        }

        if (mediaChanges && mediaChanges.id != null) {
          const { id, photo, cut, thumb, extra } = mediaChanges
          if (photo === null) store.delete(getMediaKey('photo', id))
          else if (photo instanceof Blob) store.put(photo, getMediaKey('photo', id))

          if (cut === null) store.delete(getMediaKey('cut', id))
          else if (cut instanceof Blob) store.put(cut, getMediaKey('cut', id))

          if (thumb === null) store.delete(getMediaKey('thumb', id))
          else if (thumb instanceof Blob) store.put(thumb, getMediaKey('thumb', id))

          if (extra === null) store.delete(getMediaKey('extra', id))
          else if (extra instanceof Blob) store.put(extra, getMediaKey('extra', id))
        }

        if (spaceMediaChange && spaceMediaChange.spaceId) {
          const { spaceId, photo } = spaceMediaChange
          if (photo === null) store.delete(getMediaKey('space-photo', spaceId))
          else if (photo instanceof Blob) store.put(photo, getMediaKey('space-photo', spaceId))
        }

        store.put(next, 1)
        committedState = next
      } catch (err) {
        tx.abort()
        reject(err)
      }
    }
  })

  for (const id of result.removedItemIds) clearItemCachedUrls(id)
  for (const sid of result.removedSpaceIds) clearSpaceCachedUrl(sid)

  if (mediaChanges && mediaChanges.id != null) {
    const { id, photo, cut, thumb, extra } = mediaChanges
    if (photo !== undefined) setCachedUrl('photo', id, photo)
    if (cut !== undefined) setCachedUrl('cut', id, cut)
    if (thumb !== undefined) setCachedUrl('thumb', id, thumb)
    if (extra !== undefined) setCachedUrl('extra', id, extra)
  }

  if (spaceMediaChange && spaceMediaChange.spaceId) {
    const { spaceId, photo } = spaceMediaChange
    if (photo !== undefined) setCachedUrl('space-photo', spaceId, photo)
  }

  await hydrateMediaUrls(result.state.items, result.state.spaces)
  broadcastSync(result.state.rev)
  return result.state
}

export async function snapshotItemBundle(id) {
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readonly')
  const store = tx.objectStore(STORE)
  const [photo, cut, thumb, extra, mesh] = await Promise.all([
    reqPromise(store.get(getMediaKey('photo', id))),
    reqPromise(store.get(getMediaKey('cut', id))),
    reqPromise(store.get(getMediaKey('thumb', id))),
    reqPromise(store.get(getMediaKey('extra', id))),
    reqPromise(store.get(getMediaKey('mesh', id)))
  ])
  return { photo, cut, thumb, extra, mesh }
}

export async function restoreItemsWithBundles(
  itemsToRestore,
  noteLinkMap,
  bundles,
  removedPins = new Map(),
  removedGroups = []
) {
  const database = await openDatabase()
  const committed = await new Promise((resolve, reject) => {
    const tx = database.transaction(STORE, 'readwrite')
    const store = tx.objectStore(STORE)
    let nextState = null
    let restoredIds = new Set()
    tx.oncomplete = () => resolve({ nextState, restoredIds })
    tx.onabort = () => reject(tx.error || Error('Restore aborted'))
    tx.onerror = () => reject(tx.error || Error('Restore failed'))

    const readReq = store.get(1)
    readReq.onsuccess = () => {
      const latest = readReq.result ? normalizeState(readReq.result) : seedState()
      const existingIds = new Set(latest.items.map(i => i.id))
      const existingUids = new Set(latest.items.map(i => i.uid))
      const candidates = itemsToRestore.filter(i => !existingIds.has(i.id) && !existingUids.has(i.uid))
      restoredIds = new Set(candidates.map(i => i.id))
      const stamp = new Date(candidates.reduce((t, item) =>
        Math.max(t, (Date.parse(latest.tombstones.items[item.uid]) || 0) + 1), Date.now())).toISOString()
      const restored = candidates.map(i => ({ ...i, updatedAt: stamp }))
      const notes = latest.notes.map(n =>
        restoredIds.has(noteLinkMap.get(n.id)) && !n.link
          ? { ...n, link: noteLinkMap.get(n.id), updatedAt: stamp } : n
      )
      const spaces = latest.spaces.map(sp => {
        const pins = (removedPins.get(sp.id) || []).filter(p =>
          restoredIds.has(p.itemId) && !sp.pins.some(existing => existing.id === p.id))
        return pins.length ? { ...sp, pins: [...sp.pins, ...pins], updatedAt: stamp } : sp
      })
      const restoredUids = new Set(restored.map(i => i.uid))
      const groupsById = new Map((latest.groups || []).map(g => [g.id, { ...g, itemUids: [...g.itemUids] }]))
      for (const snap of removedGroups || []) {
        const backUids = (snap.itemUids || []).filter(u => restoredUids.has(u))
        if (!backUids.length) continue
        const existing = groupsById.get(snap.id)
        if (existing) {
          const merged = [...existing.itemUids]
          for (const u of backUids) {
            if (!merged.includes(u)) merged.push(u)
          }
          existing.itemUids = merged
          existing.updatedAt = stamp
        } else {
          groupsById.set(snap.id, { ...snap, itemUids: backUids, updatedAt: stamp })
        }
      }
      nextState = normalizeState({
        ...latest,
        rev: (latest.rev || 0) + 1,
        items: [...restored, ...latest.items],
        spaces,
        groups: [...groupsById.values()],
        notes
      })
      for (const [id, bundle] of bundles) {
        if (!restoredIds.has(id)) continue
        if (bundle.photo instanceof Blob) store.put(bundle.photo, getMediaKey('photo', id))
        if (bundle.cut instanceof Blob) store.put(bundle.cut, getMediaKey('cut', id))
        if (bundle.thumb instanceof Blob) store.put(bundle.thumb, getMediaKey('thumb', id))
        if (bundle.extra instanceof Blob) store.put(bundle.extra, getMediaKey('extra', id))
        if (bundle.mesh instanceof ArrayBuffer) store.put(bundle.mesh, getMediaKey('mesh', id))
      }
      store.put(nextState, 1)
    }
  })

  for (const [id, bundle] of bundles) {
    if (!committed.restoredIds.has(id)) continue
    if (bundle.photo instanceof Blob) setCachedUrl('photo', id, bundle.photo)
    if (bundle.cut instanceof Blob) setCachedUrl('cut', id, bundle.cut)
    if (bundle.thumb instanceof Blob) setCachedUrl('thumb', id, bundle.thumb)
    if (bundle.extra instanceof Blob) setCachedUrl('extra', id, bundle.extra)
  }
  broadcastSync(committed.nextState.rev)
  return committed.nextState
}

export async function cachedMesh(id) {
  return getRawRecord(getMediaKey('mesh', id))
}

export async function saveMeshIfCurrent(item, bytes) {
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readwrite')
  const store = tx.objectStore(STORE)
  const currentState = await reqPromise(store.get(1))
  const current = currentState?.items?.find(x => x.id === item.id)
  if (!current || current.photoRev !== item.photoRev || !current.hasPhoto) {
    tx.abort()
    throw Error('照片已更换或物品已删除')
  }
  store.put(bytes, getMediaKey('mesh', item.id))
  await txDone(tx)
}

export async function getStorageStats() {
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readonly')
  const store = tx.objectStore(STORE)
  const keys = await reqPromise(store.getAllKeys())
  let photoBytes = 0
  let photoCount = 0
  let meshBytes = 0
  let meshCount = 0
  for (const key of keys) {
    if (typeof key !== 'string' || key === ROLLBACK_KEY) continue
    const val = await reqPromise(store.get(key))
    if (key.startsWith('mesh:') && val instanceof ArrayBuffer) {
      meshCount++
      meshBytes += val.byteLength
    } else if (val instanceof Blob) {
      photoCount++
      photoBytes += val.size
    }
  }
  return { photoCount, photoBytes, meshCount, meshBytes }
}

export async function clearAllMeshes() {
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readwrite')
  const store = tx.objectStore(STORE)
  const keys = await reqPromise(store.getAllKeys())
  let removed = 0
  for (const key of keys) {
    if (typeof key === 'string' && key.startsWith('mesh:')) {
      store.delete(key)
      removed++
    }
  }
  await txDone(tx)
  return removed
}

async function captureDatabaseSnapshot() {
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readonly')
  const store = tx.objectStore(STORE)
  const keys = await reqPromise(store.getAllKeys())
  const media = []
  let state = null
  for (const key of keys) {
    if (key === ROLLBACK_KEY) continue
    const val = await reqPromise(store.get(key))
    if (key === 1) state = val
    else if (typeof key === 'string') media.push([key, val])
  }
  return {
    savedAt: new Date().toISOString(),
    state,
    media
  }
}

export async function saveRollbackSnapshotNow() {
  const snap = await captureDatabaseSnapshot()
  if (snap && snap.state) {
    await putRawRecord(ROLLBACK_KEY, snap)
  }
  return snap
}

export async function getRollbackInfo() {
  const snap = await getRawRecord(ROLLBACK_KEY)
  if (!snap || !snap.state) return null
  return {
    savedAt: snap.savedAt,
    itemCount: snap.state.items?.length || 0,
    noteCount: snap.state.notes?.length || 0
  }
}

export async function replaceEntireDatabase(nextState, mediaEntries, { saveRollback = true } = {}) {
  const rollbackSnap = saveRollback ? await captureDatabaseSnapshot() : null
  const database = await openDatabase()
  const currentRaw = await getRawRecord(1)
  const nextRev = Math.max(Number(currentRaw?.rev) || 1, Number(nextState.rev) || 1) + 1
  const cleanState = normalizeState({ ...nextState, rev: nextRev })

  const tx = database.transaction(STORE, 'readwrite')
  const store = tx.objectStore(STORE)
  const atWrite = await reqPromise(store.get(1))
  if (atWrite?.rev !== currentRaw?.rev || (rollbackSnap?.state && rollbackSnap.state.rev !== currentRaw?.rev)) {
    throw Error('数据发生变化，请重新确认恢复')
  }
  const existingKeys = await reqPromise(store.getAllKeys())
  for (const key of existingKeys) {
    if (key !== ROLLBACK_KEY) store.delete(key)
  }
  if (rollbackSnap && rollbackSnap.state) {
    store.put(rollbackSnap, ROLLBACK_KEY)
  }
  for (const [key, value] of mediaEntries) {
    store.put(value, key)
  }
  store.put(cleanState, 1)
  await txDone(tx)

  clearAllCachedUrls()
  await hydrateMediaUrls(cleanState.items, cleanState.spaces)
  broadcastSync(cleanState.rev)
  return cleanState
}

export async function restoreFromRollback() {
  const snap = await getRawRecord(ROLLBACK_KEY)
  if (!snap || !snap.state) throw Error('没有可回滚的自动备份')
  return replaceEntireDatabase(snap.state, snap.media || [], { saveRollback: false })
}

// A network or decoding await must never allow an older snapshot to replace a newer one.
export async function commitSnapshot(expectedRev, next, entries, { saveRollback = false } = {}) {
  const rollbackSnap = saveRollback ? await captureDatabaseSnapshot() : null
  const database = await openDatabase()
  const tx = database.transaction(STORE, 'readwrite')
  const store = tx.objectStore(STORE)
  const current = await reqPromise(store.get(1))
  if (
    (current?.rev || 1) !== expectedRev ||
    (rollbackSnap?.state && (rollbackSnap.state.rev || 1) !== expectedRev)
  ) {
    await txDone(tx)
    return false
  }
  const done = txDone(tx)
  try {
    if (rollbackSnap?.state) store.put(rollbackSnap, ROLLBACK_KEY)
    for (const [key, value] of entries) {
      if (value == null) store.delete(key)
      else store.put(value, key)
    }
    store.put(next, 1)
  } catch (error) {
    tx.abort()
    await done.catch(() => {})
    throw error
  }
  await done
  for (const [key, value] of entries) {
    const i = key.indexOf(':')
    if (i > 0 && !key.startsWith('mesh:')) setCachedUrl(key.slice(0, i), key.slice(i + 1), value)
  }
  broadcastSync(next.rev)
  await hydrateMediaUrls(next.items, next.spaces)
  return true
}
