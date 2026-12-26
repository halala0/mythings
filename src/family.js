import {
  broadcastSync,
  getMediaKey,
  getRawRecord,
  hydrateMediaUrls,
  normalizeState,
  openDatabase
} from './db'
import { blobToDataUrl, createThumbnailBlob, dataUrlToBlob, date } from './utils'

export async function buildFamilyShareBundle(state, { sharedBy = '' } = {}) {
  const familyName = state.family?.name || '我的家'
  const sender = sharedBy || state.family?.activeMember || '我'
  const sharedItems = (state.items || []).filter(it => it.shared !== false)
  const sharedIds = new Set(sharedItems.map(it => it.id))
  const sharedNotes = (state.notes || []).filter(n => !n.link || sharedIds.has(n.link))

  const media = {}
  for (const item of sharedItems) {
    const entry = {}
    if (item.hasPhoto) {
      const photo = await getRawRecord(getMediaKey('photo', item.id))
      if (photo instanceof Blob) entry.photo = await blobToDataUrl(photo)
    }
    if (item.hasCut) {
      const cut = await getRawRecord(getMediaKey('cut', item.id))
      if (cut instanceof Blob) entry.cut = await blobToDataUrl(cut)
    }
    if (Object.keys(entry).length) media[String(item.id)] = entry
  }

  return {
    format: 'mythings-family-share',
    version: 1,
    exportedAt: new Date().toISOString(),
    familyName,
    sharedBy: sender,
    members: state.family?.members || ['我', '家人'],
    spaces: state.spaces || [],
    categories: state.categories || [],
    items: sharedItems,
    notes: sharedNotes,
    media
  }
}

export function validateFamilyShareBundle(parsed) {
  if (!parsed || typeof parsed !== 'object' || parsed.format !== 'mythings-family-share') {
    throw Error('不是有效的 mythings 家庭共享包')
  }
  if (parsed.version !== 1) {
    throw Error(`不支持的家庭共享包版本：${parsed.version}`)
  }
  if (!Array.isArray(parsed.items)) {
    throw Error('家庭共享包缺少物品列表')
  }
  for (const [idx, it] of parsed.items.entries()) {
    if (!it || typeof it !== 'object' || !it.name || typeof it.loc !== 'string') {
      throw Error(`家庭共享包第 ${idx + 1} 件物品数据不完整`)
    }
  }
  return parsed
}

/**
 * Idempotent family share merge: matches shared items by stable `uid`
 * so repeated exchanges update items in place without duplicating them,
 * and NEVER touches local private (`shared === false`) items.
 */
export function mergeFamilyBundleIntoState(localState, bundle) {
  const valid = validateFamilyShareBundle(bundle)
  let nextId =
    Math.max(
      Number(localState.next) || 1,
      ...(localState.items || []).map(i => Number(i.id) || 0),
      0
    ) + 1

  const mergedItems = [...(localState.items || [])]
  const indexByUid = new Map(mergedItems.map((it, idx) => [it.uid || `legacy-${it.id}`, idx]))
  const idMap = new Map()
  const mediaJobs = []
  let added = 0
  let updated = 0

  for (const rawItem of valid.items) {
    const uid = rawItem.uid || `family-${valid.sharedBy}-${rawItem.id}`
    const existingIdx = indexByUid.get(uid)
    const incomingOwner = rawItem.owner || valid.sharedBy || '家人'

    if (existingIdx !== undefined) {
      const localItem = mergedItems[existingIdx]
      // Never overwrite a locally marked private item
      if (localItem.shared === false) continue
      const remTs = Date.parse(rawItem.updatedAt || '') || 0
      const locTs = Date.parse(localItem.updatedAt || '') || 0
      idMap.set(rawItem.id, localItem.id)
      if (remTs >= locTs) {
        mergedItems[existingIdx] = {
          ...rawItem,
          id: localItem.id,
          uid,
          owner: incomingOwner,
          shared: true,
          demo: false
        }
        mediaJobs.push({ remoteId: rawItem.id, targetId: localItem.id })
        updated++
      }
    } else {
      const assignedId = nextId++
      indexByUid.set(uid, mergedItems.length)
      mergedItems.unshift({
        ...rawItem,
        id: assignedId,
        uid,
        owner: incomingOwner,
        shared: true,
        demo: false
      })
      // Re-index after unshift
      indexByUid.clear()
      mergedItems.forEach((it, idx) => indexByUid.set(it.uid || `legacy-${it.id}`, idx))
      idMap.set(rawItem.id, assignedId)
      mediaJobs.push({ remoteId: rawItem.id, targetId: assignedId })
      added++
    }
  }

  const localSpaces = new Map((localState.spaces || []).map(s => [s.id, s]))
  for (const sp of valid.spaces || []) {
    if (sp?.id && !localSpaces.has(sp.id)) localSpaces.set(sp.id, sp)
  }

  const noteUids = new Set((localState.notes || []).map(n => n.uid || `note-${n.id}`))
  const mergedNotes = [...(localState.notes || [])]
  let noteSeed = Date.now()
  for (const n of valid.notes || []) {
    const nUid = n.uid || `fnote-${n.id}`
    if (noteUids.has(nUid)) continue
    noteUids.add(nUid)
    mergedNotes.unshift({
      ...n,
      id: noteSeed++,
      uid: nUid,
      link: n.link && idMap.has(n.link) ? idMap.get(n.link) : 0
    })
  }

  const members = [
    ...new Set([
      ...(localState.family?.members || ['我', '家人']),
      ...(valid.members || []),
      valid.sharedBy
    ].filter(Boolean))
  ]

  return {
    state: {
      ...localState,
      version: 3,
      next: nextId,
      categories: [...new Set([...(localState.categories || []), ...(valid.categories || [])])],
      spaces: [...localSpaces.values()],
      family: {
        name: localState.family?.name || valid.familyName || '我的家',
        activeMember: localState.family?.activeMember || '我',
        members
      },
      items: mergedItems,
      notes: mergedNotes
    },
    mediaJobs,
    stats: { added, updated, sharedBy: valid.sharedBy || '家人' }
  }
}

export async function importFamilyShareText(localState, jsonText) {
  const parsed = JSON.parse(jsonText)
  const valid = validateFamilyShareBundle(parsed)
  const { state: merged, mediaJobs, stats } = mergeFamilyBundleIntoState(localState, valid)

  const mediaEntries = []
  for (const { remoteId, targetId } of mediaJobs) {
    const bundle = valid.media?.[String(remoteId)]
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
  }

  const finalState = normalizeState({ ...merged, rev: (localState.rev || 1) + 1 })
  const database = await openDatabase()
  const tx = database.transaction('data', 'readwrite')
  const store = tx.objectStore('data')
  for (const [k, v] of mediaEntries) store.put(v, k)
  store.put(finalState, 1)
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve
    tx.onabort = () => reject(tx.error || Error('导入家庭共享包失败'))
    tx.onerror = () => reject(tx.error || Error('导入家庭共享包失败'))
  })
  await hydrateMediaUrls(finalState.items, finalState.spaces)
  broadcastSync(finalState.rev)
  return { state: finalState, stats }
}

export function defaultFamilyShareFilename(state) {
  return `mythings-family-${date()}.json`
}
