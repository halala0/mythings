import {
  commitSnapshot,
  getMediaKey,
  getRawRecord,
  normalizeState
} from './db'
import { blobToDataUrl, createThumbnailBlob, dataUrlToBlob, date, remapPins } from './utils'

export const NOTE_VISIBILITY_OPTIONS = [
  { key: 'private', label: '🔒 仅自己可见' },
  { key: 'family', label: '👨‍👩‍👧 家庭共享' },
  { key: 'member', label: '👤 指定成员可见' }
]

const allUidPairs = items => (items || []).map(it => [it.id, it.uid || `item-${it.id}`])

export function filterShareableFamilyData(state, { targetMember = '' } = {}) {
  const allItems = state.items || []
  const allNotes = state.notes || []

  const sharedItems = allItems.filter(it => it.shared !== false)
  const excludedPrivateItems = allItems.length - sharedItems.length
  const sharedIds = new Set(sharedItems.map(it => it.id))

  // Privacy-first: ONLY export notes explicitly marked 'family' or 'member' (matching recipient),
  // AND if linked to a private item, never export it!
  const sharedNotes = allNotes.filter(n => {
    const addressed = n.visibility === 'member' && targetMember && n.visibleTo === targetMember
    if (n.visibility !== 'family' && !addressed) return false
    if (n.link && !sharedIds.has(n.link)) return false
    return true
  })
  const excludedPrivateNotes = allNotes.length - sharedNotes.length

  return {
    sharedItems,
    sharedNotes,
    excludedPrivateItems,
    excludedPrivateNotes
  }
}

export async function buildFamilyShareBundle(state, { sharedBy = '', targetMember = '' } = {}) {
  const familyName = state.family?.name || '我的家'
  const sender = sharedBy || state.family?.activeMember || '我'
  const { sharedItems, sharedNotes } = filterShareableFamilyData(state, { targetMember })

  const sourceIds = new Map(allUidPairs(state.items))
  const allowed = new Map(allUidPairs(sharedItems).map(([id, uid]) => [uid, id]))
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
    targetMember: targetMember || '',
    members: state.family?.members || ['我', '家人'],
    spaces: (state.spaces || []).map(sp => ({ ...remapPins(sp, sourceIds, allowed), hasPhoto: false })),
    groups: (state.groups || [])
      .map(g => ({ ...g, itemUids: (g.itemUids || []).filter(u => allowed.has(u)) }))
      .filter(g => g.itemUids.length >= 2),
    categories: state.categories || [],
    items: sharedItems.map(it => ({ ...it, hasExtra: false })),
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
 * and NEVER touches local private (`shared === false`) items or private notes.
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
    if (rawItem.shared === false) continue
    const uid = rawItem.uid || `family-${valid.sharedBy}-${rawItem.id}`
    const existingIdx = indexByUid.get(uid)
    const incomingOwner = rawItem.owner || valid.sharedBy || '家人'

    if (existingIdx !== undefined) {
      const localItem = mergedItems[existingIdx]
      if (localItem.shared === false) continue
      const remTs = Date.parse(rawItem.updatedAt || '') || 0
      const locTs = Date.parse(localItem.updatedAt || '') || 0
      idMap.set(rawItem.id, localItem.id)
      if (remTs > locTs) {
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
      mergedItems.unshift({
        ...rawItem,
        id: assignedId,
        uid,
        owner: incomingOwner,
        shared: true,
        demo: false
      })
      indexByUid.clear()
      mergedItems.forEach((it, idx) => indexByUid.set(it.uid || `legacy-${it.id}`, idx))
      idMap.set(rawItem.id, assignedId)
      mediaJobs.push({ remoteId: rawItem.id, targetId: assignedId })
      added++
    }
  }

  const sourceIds = new Map(allUidPairs(valid.items))
  const allowed = new Map([...idMap].map(([id, target]) => [sourceIds.get(id), target]))
  const localSpaces = new Map((localState.spaces || []).map(s => [s.id, s]))
  for (const sp of valid.spaces || []) {
    if (sp?.id && !localSpaces.has(sp.id)) {
      localSpaces.set(sp.id, { ...remapPins(sp, sourceIds, allowed), hasPhoto: false })
    }
  }

  const mergedNotes = [...(localState.notes || [])]
  const noteIdxByUid = new Map(mergedNotes.map((n, idx) => [n.uid || `note-${n.id}`, idx]))
  const newNotes = []
  let noteSeed = Date.now()
  for (const n of filterShareableFamilyData(valid, { targetMember: valid.targetMember }).sharedNotes) {
    if (n.link && !idMap.has(n.link)) continue
    const nUid = n.uid || `fnote-${n.id}`
    const mappedLink = n.link && idMap.has(n.link) ? idMap.get(n.link) : 0
    const nextVis = n.visibility === 'member' ? 'member' : 'family'
    const existingIdx = noteIdxByUid.get(nUid)
    if (existingIdx !== undefined) {
      if (existingIdx < 0) continue
      const localNote = mergedNotes[existingIdx]
      if (localNote.visibility === 'private') continue
      const remTs = Date.parse(n.updatedAt || '') || 0
      const locTs = Date.parse(localNote.updatedAt || '') || 0
      if (remTs > locTs) {
        mergedNotes[existingIdx] = {
          ...localNote,
          ...n,
          id: localNote.id,
          uid: nUid,
          visibility: nextVis,
          link: mappedLink
        }
      }
      continue
    }
    noteIdxByUid.set(nUid, -1)
    newNotes.push({
      ...n,
      id: noteSeed++,
      uid: nUid,
      visibility: nextVis,
      link: mappedLink
    })
  }
  const finalNotes = newNotes.length ? [...newNotes.reverse(), ...mergedNotes] : mergedNotes

  const members = [
    ...new Set(
      [...(localState.family?.members || ['我', '家人']), ...(valid.members || []), valid.sharedBy].filter(Boolean)
    )
  ]

  const localGroups = new Map((localState.groups || []).map(g => [g.id, g]))
  const localItemSharedByUid = new Map(mergedItems.map(it => [it.uid, it.shared !== false]))
  const claimedInLocal = new Set(
    (localState.groups || []).flatMap(g => g.itemUids || [])
  )
  for (const g of valid.groups || []) {
    if (!g?.id) continue
    const safeUids = (g.itemUids || []).filter(u => localItemSharedByUid.get(u) === true)
    if (safeUids.length < 2) continue
    const existing = localGroups.get(g.id)
    if (existing) {
      const remTs = Date.parse(g.updatedAt || '') || 0
      const locTs = Date.parse(existing.updatedAt || '') || 0
      if (remTs > locTs) {
        const preservedPrivate = (existing.itemUids || []).filter(u => localItemSharedByUid.get(u) === false)
        localGroups.set(g.id, { ...g, itemUids: [...new Set([...safeUids, ...preservedPrivate])] })
      }
    } else {
      const unclaimed = safeUids.filter(u => !claimedInLocal.has(u))
      if (unclaimed.length >= 2) {
        unclaimed.forEach(u => claimedInLocal.add(u))
        localGroups.set(g.id, { ...g, itemUids: unclaimed })
      }
    }
  }

  return {
    state: {
      ...localState,
      version: 3,
      next: nextId,
      categories: [...new Set([...(localState.categories || []), ...(valid.categories || [])])],
      spaces: [...localSpaces.values()],
      groups: [...localGroups.values()],
      family: {
        name: localState.family?.name || valid.familyName || '我的家',
        activeMember: localState.family?.activeMember || '我',
        members
      },
      items: mergedItems,
      notes: finalNotes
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
  const items = new Map(merged.items.map(item => [item.id, item]))
  const localItems = new Map(localState.items.map(item => [item.id, item]))
  for (const { remoteId, targetId } of mediaJobs) {
    for (const kind of ['photo', 'thumb', 'cut', 'mesh']) {
      mediaEntries.push([getMediaKey(kind, targetId), null])
    }
    const bundle = valid.media?.[String(remoteId)] || {}
    const item = items.get(targetId)
    if (item.hasPhoto && !bundle.photo || item.hasCut && !bundle.cut) {
      throw Error(`共享包中「${item.name}」的照片不完整，未导入`)
    }
    item.hasExtra = Boolean(localItems.get(targetId)?.hasExtra)
    if (bundle.photo) {
      const blob = dataUrlToBlob(bundle.photo)
      if (!blob) throw Error('共享包照片无效')
      mediaEntries.push([getMediaKey('photo', targetId), blob])
      const thumb = await createThumbnailBlob(blob).catch(() => null)
      if (thumb) mediaEntries.push([getMediaKey('thumb', targetId), thumb])
    }
    if (bundle.cut) {
      const blob = dataUrlToBlob(bundle.cut)
      if (!blob) throw Error('共享包抠图无效')
      mediaEntries.push([getMediaKey('cut', targetId), blob])
    }
  }

  const finalState = normalizeState({ ...merged, rev: (localState.rev || 1) + 1 })
  if (!await commitSnapshot(localState.rev || 1, finalState, mediaEntries)) {
    throw Error('本地数据已更新，请重新导入家庭共享包')
  }
  return { state: finalState, stats }
}

export function defaultFamilyShareFilename() {
  return `mythings-family-${date()}.json`
}
