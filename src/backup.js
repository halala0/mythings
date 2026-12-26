import { sanitizeAiConfigForBackup } from './cloudai'
import { sanitizeSyncConfigForBackup } from './sync'
import {
  commitSnapshot,
  getMediaKey,
  getRawRecord,
  normalizeState,
  replaceEntireDatabase
} from './db'
import {
  DEFAULT_CATS,
  blobToDataUrl,
  createThumbnailBlob,
  dataUrlToBlob,
  date,
  defaultSpaces,
  getEffectiveExpiry,
  getRepeatMeta,
  remapPins
} from './utils'

const SUPPORTED_BACKUP_VERSIONS = new Set([1, 2, 3])

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer)
  const chunks = []
  const step = 0x8000
  for (let i = 0; i < bytes.length; i += step) {
    chunks.push(String.fromCharCode(...bytes.subarray(i, i + step)))
  }
  return btoa(chunks.join(''))
}

function base64ToArrayBuffer(b64) {
  if (typeof b64 !== 'string' || !b64.length) {
    throw Error('3D 模型编码数据为空')
  }
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  if (bytes.byteLength < 12 || new DataView(bytes.buffer).getUint32(0) !== 0x676c5446) {
    throw Error('3D 模型二进制头校验失败')
  }
  return bytes.buffer
}

function validateImageDataUrl(value, label) {
  if (typeof value !== 'string' || !/^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/.test(value)) {
    throw Error(`备份媒体文件损坏（${label}）`)
  }
  const blob = dataUrlToBlob(value)
  if (!blob || blob.size === 0) throw Error(`无法解码备份图片（${label}）`)
  return blob
}

export async function buildBackupPayload(state, { includeMeshes = false, pendingMedia = new Map() } = {}) {
  // Read the same media overlay that will be committed after a successful PUT.
  const read = key => pendingMedia.has(key) ? pendingMedia.get(key) : getRawRecord(key)
  const media = {}
  const spaceMedia = {}
  let mediaCount = 0
  let meshCount = 0

  for (const item of state.items) {
    const entry = {}
    if (item.hasPhoto) {
      const photo = await read(getMediaKey('photo', item.id))
      if (photo instanceof Blob) {
        entry.photo = await blobToDataUrl(photo)
        mediaCount++
      }
    }
    if (item.hasCut) {
      const cut = await read(getMediaKey('cut', item.id))
      if (cut instanceof Blob) {
        entry.cut = await blobToDataUrl(cut)
        mediaCount++
      }
    }
    if (item.hasExtra) {
      const extra = await read(getMediaKey('extra', item.id))
      if (extra instanceof Blob) {
        entry.extra = await blobToDataUrl(extra)
        mediaCount++
      }
    }
    if (includeMeshes) {
      const mesh = await read(getMediaKey('mesh', item.id))
      if (mesh instanceof ArrayBuffer) {
        entry.mesh = arrayBufferToBase64(mesh)
        meshCount++
      }
    }
    if (Object.keys(entry).length) media[String(item.id)] = entry
  }

  for (const sp of state.spaces || []) {
    if (!sp.hasPhoto) continue
    const photo = await read(getMediaKey('space-photo', sp.id))
    if (photo instanceof Blob) {
      spaceMedia[String(sp.id)] = await blobToDataUrl(photo)
      mediaCount++
    }
  }

  const safeState = {
    ...state,
    aiConfig: sanitizeAiConfigForBackup(state.aiConfig),
    syncConfig: sanitizeSyncConfigForBackup(state.syncConfig)
  }

  return {
    format: 'mythings-backup',
    version: 3,
    exportedAt: new Date().toISOString(),
    meta: {
      itemCount: state.items.length,
      noteCount: state.notes.length,
      spaceCount: (state.spaces || []).length,
      mediaCount,
      meshCount
    },
    state: safeState,
    media,
    spaceMedia
  }
}

export function validateBackupData(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw Error('备份文件格式无效（非 JSON 对象）')
  }
  if (parsed.format !== 'mythings-backup') {
    throw Error('不是有效的 mythings 备份文件（format 不匹配）')
  }
  if (typeof parsed.version !== 'number' || !SUPPORTED_BACKUP_VERSIONS.has(parsed.version)) {
    throw Error(`不支持的备份版本：${String(parsed.version ?? '缺失')}（仅支持 v1～v3）`)
  }
  if (!parsed.state || typeof parsed.state !== 'object' || Array.isArray(parsed.state)) {
    throw Error('备份中缺少 state 数据')
  }
  if (!Array.isArray(parsed.state.items)) {
    throw Error('备份中缺少物品列表 items')
  }

  // Strict per-item validation: never silently drop broken entries!
  const items = parsed.state.items.map((x, idx) => {
    if (!x || typeof x !== 'object' || Array.isArray(x)) {
      throw Error(`备份数据损坏：第 ${idx + 1} 条物品不是有效对象`)
    }
    const id = Number(x.id)
    if (!Number.isInteger(id) || id <= 0) {
      throw Error(`备份数据不完整：第 ${idx + 1} 条物品缺少有效 id`)
    }
    if (typeof x.name !== 'string' || !x.name.trim()) {
      throw Error(`备份数据不完整：第 ${idx + 1} 条物品缺少名称`)
    }
    if (typeof x.loc !== 'string') {
      throw Error(`备份数据不完整：第 ${idx + 1} 条物品缺少位置字段`)
    }
    return { ...x, id }
  })

  if (parsed.state.notes !== undefined && !Array.isArray(parsed.state.notes)) {
    throw Error('备份中 notes 字段格式无效')
  }
  const notes = (parsed.state.notes || []).map((n, idx) => {
    if (!n || typeof n !== 'object' || typeof n.text !== 'string') {
      throw Error(`备份数据不完整：第 ${idx + 1} 条备忘格式错误`)
    }
    return { ...n }
  })

  if (parsed.state.spaces !== undefined && !Array.isArray(parsed.state.spaces)) {
    throw Error('备份中 spaces 字段格式无效')
  }
  const spaces = Array.isArray(parsed.state.spaces)
    ? parsed.state.spaces.map((s, idx) => {
        if (!s || typeof s !== 'object' || !s.id || typeof s.name !== 'string') {
          throw Error(`备份数据不完整：第 ${idx + 1} 个空间格式错误`)
        }
        return { ...s }
      })
    : null

  if (parsed.state.groups !== undefined && !Array.isArray(parsed.state.groups)) {
    throw Error('备份中 groups 字段格式无效')
  }
  const groups = Array.isArray(parsed.state.groups)
    ? parsed.state.groups.map((g, idx) => {
        if (!g || typeof g !== 'object' || !g.id || typeof g.name !== 'string') {
          throw Error(`备份数据不完整：第 ${idx + 1} 个组合格式错误`)
        }
        return { ...g, itemUids: Array.isArray(g.itemUids) ? [...g.itemUids] : [] }
      })
    : []

  if (parsed.meta && typeof parsed.meta === 'object') {
    if (typeof parsed.meta.itemCount === 'number' && parsed.meta.itemCount !== items.length) {
      throw Error(`备份完整性校验失败：声明 ${parsed.meta.itemCount} 件物品，实际为 ${items.length} 件`)
    }
    if (typeof parsed.meta.noteCount === 'number' && parsed.meta.noteCount !== notes.length) {
      throw Error(`备份完整性校验失败：声明 ${parsed.meta.noteCount} 条备忘，实际为 ${notes.length} 条`)
    }
  }

  if (parsed.media !== undefined && (typeof parsed.media !== 'object' || Array.isArray(parsed.media))) {
    throw Error('备份中 media 字段格式无效')
  }
  const media = parsed.media || {}
  let imageCount = 0
  let meshCount = 0
  for (const [id, bundle] of Object.entries(media)) {
    if (!bundle || typeof bundle !== 'object') throw Error(`备份媒体索引 #${id} 损坏`)
    if (bundle.photo !== undefined) {
      validateImageDataUrl(bundle.photo, `物品#${id}原图`)
      imageCount++
    }
    if (bundle.cut !== undefined) {
      validateImageDataUrl(bundle.cut, `物品#${id}抠图`)
      imageCount++
    }
    if (bundle.extra !== undefined) {
      validateImageDataUrl(bundle.extra, `物品#${id}附图`)
      imageCount++
    }
    if (bundle.mesh !== undefined) {
      base64ToArrayBuffer(bundle.mesh)
      meshCount++
    }
  }

  const spaceMedia = parsed.spaceMedia && typeof parsed.spaceMedia === 'object' ? parsed.spaceMedia : {}
  for (const [sid, dataUrl] of Object.entries(spaceMedia)) {
    validateImageDataUrl(dataUrl, `空间#${sid}照片`)
    imageCount++
  }

  const categories =
    Array.isArray(parsed.state.categories) && parsed.state.categories.length
      ? [...new Set(parsed.state.categories.map(c => String(c).trim()).filter(Boolean))]
      : [...DEFAULT_CATS]

  return {
    version: parsed.version,
    exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : '',
    items,
    notes,
    spaces,
    groups,
    family: parsed.state.family || null,
    defaultShared: parsed.state.defaultShared === true,
    reminderTime: parsed.state.reminderTime,
    tombstones: parsed.state.tombstones || { items: {}, notes: {} },
    categories,
    dueThreshold: Number(parsed.state.dueThreshold) || 30,
    media,
    spaceMedia,
    summary: {
      itemCount: items.length,
      noteCount: notes.length,
      spaceCount: spaces ? spaces.length : 0,
      imageCount,
      meshCount,
      sampleNames: items.slice(0, 5).map(i => i.name)
    }
  }
}

export function parseAndPreviewBackup(text) {
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw Error('备份文件不是合法的 JSON 文本')
  }
  return validateBackupData(parsed)
}

export function mergeBackupRecords(currentState, incoming) {
  let nextId =
    Math.max(
      currentState.next || 1,
      ...currentState.items.map(i => Number(i.id) || 0),
      0
    ) + 1

  const idMap = new Map()
  const newItems = []
  const usedUids = new Set(currentState.items.map(it => it.uid || `item-${it.id}`))
  const noteUids = new Set(currentState.notes.map(n => n.uid || `note-${n.id}`))
  // Merge imports append a copy. A second copy must not collapse into the original on sync.
  const unique = (set, original, id) => {
    let uid = original
    while (set.has(uid)) uid += `-copy-${id}`
    set.add(uid)
    return uid
  }
  for (const item of incoming.items) {
    const newId = nextId++
    idMap.set(item.id, newId)
    newItems.push({ ...item, uid: unique(usedUids, item.uid || `item-${item.id}`, newId), id: newId, demo: false })
  }

  const sourceIds = new Map(incoming.items.map(it => [it.id, it.uid || `item-${it.id}`]))
  const targetIds = new Map([...sourceIds].map(([id, uid]) => [uid, idMap.get(id)]))
  const copiedUids = new Map(newItems.map(it => [it.id, it.uid]))
  const existingNoteIds = new Set(currentState.notes.map(n => n.id))
  let noteSeed = Date.now()
  const newNotes = incoming.notes.map(n => {
    let id = n.id
    if (!id || existingNoteIds.has(id)) id = noteSeed++
    existingNoteIds.add(id)
    return {
      ...n,
      id,
      uid: unique(noteUids, n.uid || `note-${n.id}`, id),
      link: n.link && idMap.has(n.link) ? idMap.get(n.link) : 0
    }
  })

  const currentSpaces = currentState.spaces || defaultSpaces()
  const existingSpaceIds = new Set(currentSpaces.map(s => s.id))
  const mergedSpaces = [...currentSpaces]
  const addedSpaceIds = []
  for (const sp of incoming.spaces || []) {
    if (!existingSpaceIds.has(sp.id)) {
      const copy = remapPins(sp, sourceIds, targetIds)
      for (const pin of copy.pins) if (pin.itemId) pin.itemUid = copiedUids.get(pin.itemId)
      mergedSpaces.push(copy)
      existingSpaceIds.add(sp.id)
      addedSpaceIds.push(sp.id)
    }
  }

  const categories = [...new Set([...currentState.categories, ...incoming.categories])]
  const oldUidToNewUid = new Map()
  for (const oldItem of incoming.items) {
    const newId = idMap.get(oldItem.id)
    const oldUid = oldItem.uid || `item-${oldItem.id}`
    const newUid = copiedUids.get(newId)
    if (oldUid && newUid) oldUidToNewUid.set(oldUid, newUid)
  }
  const existingGroupIds = new Set((currentState.groups || []).map(g => g.id))
  const mergedGroups = [...(currentState.groups || [])]
  for (const g of incoming.groups || []) {
    const remappedUids = (g.itemUids || []).map(u => oldUidToNewUid.get(u)).filter(Boolean)
    if (!remappedUids.length) continue
    let gid = String(g.id)
    while (existingGroupIds.has(gid)) gid = `${gid}-copy-${nextId++}`
    existingGroupIds.add(gid)
    mergedGroups.push({
      ...g,
      id: gid,
      itemUids: remappedUids,
      updatedAt: g.updatedAt || new Date().toISOString()
    })
  }
  return {
    state: {
      ...currentState,
      version: 3,
      next: nextId,
      categories,
      spaces: mergedSpaces,
      groups: mergedGroups,
      items: [...newItems, ...currentState.items],
      notes: [...newNotes, ...currentState.notes]
    },
    idMap,
    addedSpaceIds
  }
}

export async function applyValidatedBackup(currentState, incoming, mode = 'merge') {
  // Pre-decode ALL media before touching IndexedDB (import failure protection)
  const mediaEntries = []

  const decodeItemMedia = async (oldId, targetId) => {
    const bundle = incoming.media[String(oldId)]
    if (!bundle) return
    if (bundle.photo) {
      const blob = validateImageDataUrl(bundle.photo, `物品#${oldId}原图`)
      mediaEntries.push([getMediaKey('photo', targetId), blob])
      const thumb = await createThumbnailBlob(blob).catch(() => null)
      if (thumb) mediaEntries.push([getMediaKey('thumb', targetId), thumb])
    }
    if (bundle.cut) {
      mediaEntries.push([getMediaKey('cut', targetId), validateImageDataUrl(bundle.cut, `物品#${oldId}抠图`)])
    }
    if (bundle.extra) {
      mediaEntries.push([getMediaKey('extra', targetId), validateImageDataUrl(bundle.extra, `物品#${oldId}附图`)])
    }
    if (bundle.mesh) {
      mediaEntries.push([getMediaKey('mesh', targetId), base64ToArrayBuffer(bundle.mesh)])
    }
  }

  if (mode === 'replace') {
    if (incoming.items.length === 0 && currentState.items.length > 0) {
      throw Error('拒绝用空物品备份覆盖现有数据，请检查备份文件')
    }
    for (const item of incoming.items) {
      await decodeItemMedia(item.id, item.id)
    }
    for (const [sid, dataUrl] of Object.entries(incoming.spaceMedia || {})) {
      mediaEntries.push([getMediaKey('space-photo', sid), validateImageDataUrl(dataUrl, `空间#${sid}`)])
    }
    const maxId = incoming.items.reduce((m, it) => Math.max(m, Number(it.id) || 0), 0)
    const nextState = {
      version: 3,
      next: maxId + 1,
      tombstones: incoming.tombstones,
      family: incoming.family,
      defaultShared: incoming.defaultShared,
      reminderTime: incoming.reminderTime,
      categories: incoming.categories,
      dueThreshold: incoming.dueThreshold,
      spaces: incoming.spaces || defaultSpaces(),
      groups: incoming.groups || [],
      items: incoming.items,
      notes: incoming.notes
    }
    const replaced = await replaceEntireDatabase(nextState, mediaEntries, { saveRollback: true })
    return {
      state: replaced,
      importedItems: incoming.items.length,
      importedNotes: incoming.notes.length
    }
  }

  // Merge mode against latest committed state in IndexedDB
  const latestRaw = await getRawRecord(1)
  const baseState = latestRaw ? normalizeState(latestRaw) : currentState
  const { state: mergedState, idMap, addedSpaceIds } = mergeBackupRecords(baseState, incoming)

  for (const [oldId, newId] of idMap.entries()) {
    await decodeItemMedia(oldId, newId)
  }
  for (const sid of addedSpaceIds) {
    const dataUrl = incoming.spaceMedia?.[sid]
    if (dataUrl) {
      mediaEntries.push([getMediaKey('space-photo', sid), validateImageDataUrl(dataUrl, `空间#${sid}`)])
    }
  }

  const finalState = normalizeState({ ...mergedState, rev: (baseState.rev || 1) + 1 })
  if (!await commitSnapshot(baseState.rev || 1, finalState, mediaEntries)) {
    throw Error('本地数据已更新，请重新合并备份')
  }
  return {
    state: finalState,
    importedItems: incoming.items.length,
    importedNotes: incoming.notes.length
  }
}

export async function importBackupFile(currentState, text, mode = 'merge') {
  const incoming = parseAndPreviewBackup(text)
  return applyValidatedBackup(currentState, incoming, mode)
}

function escapeIcsText(s) {
  return String(s ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

export function buildIcsCalendar(state) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//mythings//Local Inventory//ZH',
    'CALSCALE:GREGORIAN'
  ]
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')

  for (const item of state.items) {
    const st = item.status || 'normal'
    if (st === 'used' || st === 'archived') continue
    const exp = getEffectiveExpiry(item, state.dueThreshold || 30)
    if (!exp.date) continue
    const dt = exp.date.replace(/-/g, '')
    const tag = exp.source === 'pao' ? '[开封到期]' : '[到期]'
    lines.push(
      'BEGIN:VEVENT',
      `UID:mythings-item-${item.id}@local`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `SUMMARY:${escapeIcsText(`${tag} ${item.name}`)}`,
      `LOCATION:${escapeIcsText(item.loc)}`,
      `DESCRIPTION:${escapeIcsText(`分类：${item.cat}${exp.source === 'pao' ? `\n开封日期：${item.openedAt}（${item.paoMonths}个月）` : ''}${item.memo ? '\n备注：' + item.memo : ''}`)}`,
      'END:VEVENT'
    )
  }

  const itemsById = new Map((state.items || []).map(a => [a.id, a]))
  for (const note of state.notes) {
    if (note.done || !note.when) continue
    const clean = note.when.replace(/[-:]/g, '') + '00'
    const linked = note.link ? itemsById.get(note.link) : null
    const repeat = getRepeatMeta(note.repeat)
    lines.push(
      'BEGIN:VEVENT',
      `UID:mythings-note-${note.id}@local`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${clean}`,
      ...(repeat.rrule ? [`RRULE:${repeat.rrule}`] : []),
      `SUMMARY:${escapeIcsText(`[备忘] ${note.text}`)}`,
      ...(linked ? [`LOCATION:${escapeIcsText(linked.loc)}`] : []),
      `DESCRIPTION:${escapeIcsText(linked ? `关联物品：${linked.name}` : 'mythings 备忘')}`,
      'END:VEVENT'
    )
  }

  lines.push('END:VCALENDAR')
  return lines.join('\r\n') + '\r\n'
}

export function triggerDownload(blob, filename) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}

export function defaultBackupFilename() {
  return `mythings-backup-${date()}.json`
}
