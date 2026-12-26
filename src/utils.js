export const DEFAULT_CATS = ['数码', '美妆', '日用', '药品', '其他']

export const PRESET_NAMES = [
  '头戴式耳机',
  '玫瑰香水',
  '复古相机',
  '游戏手柄',
  '运动手表',
  '备用钥匙',
  '旅行背包',
  '维生素 C'
]

export const PRESET_CAT_INDEX = [0, 1, 0, 0, 0, 2, 2, 3]

export const COLORS = [
  'e8eff9 f6f9fc',
  'eef1f6 f9fafc',
  'dce9f8 f0f6fd',
  'e4eaf3 f4f6fa',
  'dfebf7 f2f7fc',
  'ebeff4 f8f9fb',
  'e2e8f0 f2f5f9',
  'e4eefb f5f9fe'
]

export const FINISH_KEYS = ['prism', 'ice', 'rose', 'gold']
export const FINISH_NAMES = ['霜白', '晴蓝', '液银', '曜黑']

export const ITEM_STATUSES = [
  { key: 'normal', label: '正常', badge: '🟢', desc: '正在使用或存放' },
  { key: 'lent', label: '借出', badge: '🟡', desc: '记录借给谁与归还日期' },
  { key: 'idle', label: '闲置', badge: '🔵', desc: '暂时不用' },
  { key: 'used', label: '已用完', badge: '⚪', desc: '保留历史记录' },
  { key: 'archived', label: '已归档', badge: '📦', desc: '收入历史收藏册' },
  { key: 'lost', label: '找不到', badge: '❓', desc: '标记遗失物品' }
]

export const SPACE_ICONS = ['🏠', '🛏️', '🛋️', '📚', '🍳', '🚪', '👗', '🛁', '📦', '🗄️', '🧰', '💊']

export const PAO_PRESETS = [
  { value: 0, label: '未设置' },
  { value: 3, label: '3 个月 (3M)' },
  { value: 6, label: '6 个月 (6M)' },
  { value: 9, label: '9 个月 (9M)' },
  { value: 12, label: '12 个月 (12M)' },
  { value: 18, label: '18 个月 (18M)' },
  { value: 24, label: '24 个月 (24M)' }
]

export const REPEAT_OPTIONS = [
  { key: 'none', label: '不重复', rrule: '' },
  { key: 'daily', label: '每天', rrule: 'FREQ=DAILY' },
  { key: 'weekly', label: '每周', rrule: 'FREQ=WEEKLY' },
  { key: 'monthly', label: '每月', rrule: 'FREQ=MONTHLY' },
  { key: 'yearly', label: '每年', rrule: 'FREQ=YEARLY' }
]

export function getRepeatMeta(key) {
  return REPEAT_OPTIONS.find(r => r.key === key) || REPEAT_OPTIONS[0]
}

export function addMonthsIso(isoDate, months) {
  if (!isoDate || !months || months <= 0) return ''
  const m = String(isoDate).match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return ''
  const y = Number(m[1])
  const mo = Number(m[2]) - 1
  const d = Number(m[3])
  const targetTotalMonths = y * 12 + mo + Math.round(Number(months))
  const targetY = Math.floor(targetTotalMonths / 12)
  const targetMo = targetTotalMonths % 12
  const maxDay = new Date(Date.UTC(targetY, targetMo + 1, 0)).getUTCDate()
  const clampedDay = Math.min(d, maxDay)
  return `${targetY}-${String(targetMo + 1).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`
}

export function addDaysIso(isoDate, deltaDays) {
  if (!isoDate) return ''
  const ts = Date.parse(isoDate)
  if (!Number.isFinite(ts)) return ''
  const next = new Date(ts + deltaDays * 86400000)
  return next.toISOString().slice(0, 10)
}

export function advanceRepeatDateTime(whenStr, repeatKey, fallbackBaseDate = date()) {
  if (!repeatKey || repeatKey === 'none') return ''
  const hasTime = typeof whenStr === 'string' && whenStr.includes('T')
  const baseDate =
    typeof whenStr === 'string' && /^\d{4}-\d{2}-\d{2}/.test(whenStr)
      ? whenStr.slice(0, 10)
      : fallbackBaseDate
  const timePart = hasTime ? whenStr.slice(10) : 'T09:00'

  let nextDate = baseDate
  if (repeatKey === 'daily') nextDate = addDaysIso(baseDate, 1)
  else if (repeatKey === 'weekly') nextDate = addDaysIso(baseDate, 7)
  else if (repeatKey === 'monthly') nextDate = addMonthsIso(baseDate, 1)
  else if (repeatKey === 'yearly') nextDate = addMonthsIso(baseDate, 12)
  return nextDate ? nextDate + timePart : ''
}

/**
 * Computes the first repeating occurrence strictly after `afterMs` directly from
 * the original anchor date in O(1) steps without month-end day drift (e.g. Jan 31 -> Feb 28 -> Mar 31).
 */
export function nextRepeatOccurrence(anchorWhen, repeatKey, afterMs) {
  if (!anchorWhen || !repeatKey || repeatKey === 'none') return anchorWhen || ''
  const anchorMs = Date.parse(anchorWhen)
  if (!Number.isFinite(anchorMs) || anchorMs > afterMs) return anchorWhen

  const hasTime = typeof anchorWhen === 'string' && anchorWhen.includes('T')
  const baseDate =
    typeof anchorWhen === 'string' && /^\d{4}-\d{2}-\d{2}/.test(anchorWhen)
      ? anchorWhen.slice(0, 10)
      : ''
  if (!baseDate) return anchorWhen
  const timePart = hasTime ? anchorWhen.slice(10) : 'T09:00'

  if (repeatKey === 'daily' || repeatKey === 'weekly') {
    const stepDays = repeatKey === 'daily' ? 1 : 7
    const diffDays = Math.floor((afterMs - anchorMs) / 86400000)
    let steps = Math.max(1, Math.floor(diffDays / stepDays) - 1)
    let cand = addDaysIso(baseDate, steps * stepDays) + timePart
    while (Date.parse(cand) <= afterMs && steps < 1e7) {
      steps++
      cand = addDaysIso(baseDate, steps * stepDays) + timePart
    }
    return cand
  }

  if (repeatKey === 'monthly' || repeatKey === 'yearly') {
    const stepMonths = repeatKey === 'monthly' ? 1 : 12
    const [ay, am] = baseDate.split('-').map(Number)
    const afterDate = new Date(afterMs)
    const monthsDiff = (afterDate.getFullYear() - ay) * 12 + (afterDate.getMonth() + 1 - am)
    let steps = Math.max(1, Math.floor(monthsDiff / stepMonths) - 1)
    let cand = addMonthsIso(baseDate, steps * stepMonths) + timePart
    while (Date.parse(cand) <= afterMs && steps < 1e5) {
      steps++
      cand = addMonthsIso(baseDate, steps * stepMonths) + timePart
    }
    return cand
  }

  return anchorWhen
}

export function getItemThreshold(item, globalThreshold = 30) {
  const custom = Number(item?.remindDays)
  if (Number.isFinite(custom) && custom > 0) return Math.min(365, Math.round(custom))
  return Math.max(1, Number(globalThreshold) || 30)
}

/**
 * Computes effective expiry combining package expiry (`end`) and
 * Period-After-Opening (`opened` + `openedAt` + `paoMonths`), picking whichever is earlier.
 */
export function getEffectiveExpiry(item, globalThreshold = 30) {
  const packageEnd = item?.end || ''
  const paoMonths = Number(item?.paoMonths) || 0
  const paoEnd = item?.opened && item?.openedAt && paoMonths > 0 ? addMonthsIso(item.openedAt, paoMonths) : ''

  let effectiveDate = ''
  let source = ''
  if (packageEnd && paoEnd) {
    if (paoEnd <= packageEnd) {
      effectiveDate = paoEnd
      source = 'pao'
    } else {
      effectiveDate = packageEnd
      source = 'package'
    }
  } else if (paoEnd) {
    effectiveDate = paoEnd
    source = 'pao'
  } else if (packageEnd) {
    effectiveDate = packageEnd
    source = 'package'
  }

  const threshold = getItemThreshold(item, globalThreshold)
  const remindDate = effectiveDate ? addDaysIso(effectiveDate, -threshold) : ''
  return { date: effectiveDate, source, packageEnd, paoEnd, threshold, remindDate }
}

export function getStatusMeta(statusKey) {
  return ITEM_STATUSES.find(s => s.key === statusKey) || ITEM_STATUSES[0]
}

export function getEffectiveStatus(item, dueThreshold = 30, baseDate = date()) {
  const raw = item.status || 'normal'
  const exp = getEffectiveExpiry(item, dueThreshold)
  if (raw !== 'used' && raw !== 'archived' && exp.date) {
    const d = days(exp.date, baseDate)
    if (d < 0) return { key: 'expired', label: exp.source === 'pao' ? '开封已过期' : '已过期', badge: '🔴', raw, exp }
    if (d <= exp.threshold) {
      return {
        key: 'expiring',
        label: exp.source === 'pao' ? '开封临期' : '即将过期',
        badge: '🟠',
        raw,
        exp
      }
    }
  }
  const meta = getStatusMeta(raw)
  return { ...meta, raw, exp }
}

export function defaultSpaces() {
  return [
    { id: 'sp-bedroom', name: '卧室', icon: '🛏️', parentId: null, hasPhoto: false, pins: [] },
    { id: 'sp-nightstand', name: '床头柜', icon: '🗄️', parentId: 'sp-bedroom', hasPhoto: false, pins: [] },
    { id: 'sp-vanity', name: '梳妆台', icon: '🗄️', parentId: 'sp-bedroom', hasPhoto: false, pins: [] },
    { id: 'sp-living', name: '客厅', icon: '🛋️', parentId: null, hasPhoto: false, pins: [] },
    { id: 'sp-tvstand', name: '电视柜', icon: '🗄️', parentId: 'sp-living', hasPhoto: false, pins: [] },
    { id: 'sp-medbox', name: '药箱', icon: '💊', parentId: 'sp-living', hasPhoto: false, pins: [] },
    { id: 'sp-study', name: '书房', icon: '📚', parentId: null, hasPhoto: false, pins: [] },
    { id: 'sp-showcase', name: '展示柜', icon: '🗄️', parentId: 'sp-study', hasPhoto: false, pins: [] },
    { id: 'sp-entry', name: '玄关', icon: '🚪', parentId: null, hasPhoto: false, pins: [] },
    { id: 'sp-entry-d1', name: '第一层抽屉', icon: '📦', parentId: 'sp-entry', hasPhoto: false, pins: [] },
    { id: 'sp-closet', name: '衣帽间', icon: '👗', parentId: null, hasPhoto: false, pins: [] },
    { id: 'sp-closet-top', name: '顶层', icon: '📦', parentId: 'sp-closet', hasPhoto: false, pins: [] }
  ]
}

export function getSpacePath(spaces, spaceId) {
  if (!spaceId || !Array.isArray(spaces)) return ''
  const byId = new Map(spaces.map(s => [s.id, s]))
  const chain = []
  let cur = byId.get(spaceId)
  const seen = new Set()
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id)
    chain.unshift(cur.name)
    cur = cur.parentId ? byId.get(cur.parentId) : null
  }
  return chain.join(' · ')
}

export function getSpaceDescendantIds(spaces, spaceId) {
  const ids = new Set([spaceId])
  let grew = true
  while (grew) {
    grew = false
    for (const s of spaces || []) {
      if (s.parentId && ids.has(s.parentId) && !ids.has(s.id)) {
        ids.add(s.id)
        grew = true
      }
    }
  }
  return ids
}

export function itemBelongsToSpace(item, spaces, spaceId) {
  if (!spaceId) return true
  const subtree = getSpaceDescendantIds(spaces, spaceId)
  if (item.spaceId && subtree.has(item.spaceId)) return true
  const targetPath = getSpacePath(spaces, spaceId)
  if (!targetPath) return false
  const normLoc = String(item.loc || '').replace(/\s*·\s*/g, ' · ').trim()
  return normLoc === targetPath || normLoc.startsWith(targetPath + ' · ')
}

const ICON_SHAPES = [
  'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z', // 0 grid / gallery
  'M5 10a7 7 0 0 1 14 0q0 6 2 7H3q2-1 2-7M10 21h4', // 1 bell / due
  'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5', // 2 notes
  'M12 4v16M4 12h16', // 3 plus
  'M18 18l4 4M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0', // 4 search
  'M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8q0 6-10 13Z', // 5 heart
  'M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0', // 6 pin
  'M5 5l14 14M19 5 5 19', // 7 close
  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-2.1a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V19a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H5a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V5a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H19a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z', // 8 settings
  'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z', // 9 home
  'M3 7.5 12 3l9 4.5-9 4.5-9-4.5Zm0 4.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5' // 10 spaces
]

export function icon(i) {
  return `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${ICON_SHAPES[i]}"/></svg>`
}

export function esc(s) {
  return String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function date(n = 0) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function days(d, baseDate = date()) {
  if (!d) return Infinity
  return Math.round((Date.parse(d) - Date.parse(baseDate)) / 86400000)
}

export function due(d, baseDate = date()) {
  const diff = days(d, baseDate)
  if (!Number.isFinite(diff)) return ''
  if (diff < 0) return `已过期 ${Math.abs(diff)} 天`
  if (diff === 0) return '今天到期'
  return `${diff} 天后到期`
}

export function timeGreeting(hour = new Date().getHours()) {
  if (hour < 6) return '夜深了'
  if (hour < 11) return '早上好'
  if (hour < 14) return '中午好'
  if (hour < 18) return '下午好'
  return '晚上好'
}

export function sanitizeFilename(name, fallback = 'model') {
  const cleaned = String(name ?? '')
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\.+$/, '')
    .slice(0, 80)
  return cleaned || fallback
}

export function formatBytes(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function seedState() {
  const locs = [
    ['卧室 · 床头柜', 'sp-nightstand'],
    ['卧室 · 梳妆台', 'sp-vanity'],
    ['书房 · 展示柜', 'sp-showcase'],
    ['客厅 · 电视柜', 'sp-tvstand'],
    ['卧室 · 床头柜', 'sp-nightstand'],
    ['玄关 · 第一层抽屉', 'sp-entry-d1'],
    ['衣帽间 · 顶层', 'sp-closet-top'],
    ['客厅 · 药箱', 'sp-medbox']
  ]
  return {
    version: 3,
    rev: 1,
    next: 9,
    categories: [...DEFAULT_CATS],
    dueThreshold: 30,
    spaces: defaultSpaces(),
    groups: [
      {
        id: 'grp-demo-edc',
        name: '随身数码顺子',
        desc: '耳机 · 相机 · 手表',
        itemUids: ['item-1', 'item-3', 'item-5'],
        updatedAt: '2026-01-01T00:00:00.000Z'
      }
    ],
    notes: [],
    items: PRESET_NAMES.map((name, k) => ({
      id: k + 1,
      uid: `item-${k + 1}`,
      k,
      name,
      cat: DEFAULT_CATS[PRESET_CAT_INDEX[k]],
      loc: locs[k][0],
      spaceId: locs[k][1],
      status: 'normal',
      lentTo: '',
      returnBy: '',
      locHistory: [],
      fav: k === 0 || k === 2,
      end: k === 1 ? date(12) : k === 7 ? date(5) : '',
      buy: '',
      opened: false,
      openedAt: '',
      paoMonths: k === 1 ? 12 : 0,
      remindDays: 0,
      qty: 1,
      price: '',
      memo: '',
      finish: ['gold', 'prism', 'ice', 'rose', 'ice', 'rose', 'gold', 'prism'][k] || 'prism',
      hasPhoto: false,
      hasCut: false,
      hasExtra: false,
      useCut: false,
      photoRev: 0,
      demo: true
    }))
  }
}

export function dataUrlToBlob(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') return null
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/)
  if (!match) return null
  const binary = atob(match[2])
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return new Blob([bytes], { type: match[1] })
}

export function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

export async function canvasToBlob(canvas, type = 'image/webp', quality = 0.9) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => {
        if (blob) resolve(blob)
        else reject(Error('Canvas export failed'))
      },
      type,
      quality
    )
  })
}

export async function createThumbnailBlob(source, maxDim = 420, quality = 0.85) {
  let bitmap
  try {
    if (source instanceof Blob) {
      bitmap = await createImageBitmap(source)
    } else if (source instanceof HTMLCanvasElement || source instanceof HTMLImageElement) {
      const w = source.naturalWidth || source.width
      const h = source.naturalHeight || source.height
      const ratio = Math.min(1, maxDim / Math.max(w, h, 1))
      const c = document.createElement('canvas')
      c.width = Math.max(1, Math.round(w * ratio))
      c.height = Math.max(1, Math.round(h * ratio))
      c.getContext('2d').drawImage(source, 0, 0, c.width, c.height)
      return await canvasToBlob(c, 'image/webp', quality)
    } else {
      return null
    }
    const ratio = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height, 1))
    const c = document.createElement('canvas')
    c.width = Math.max(1, Math.round(bitmap.width * ratio))
    c.height = Math.max(1, Math.round(bitmap.height * ratio))
    c.getContext('2d').drawImage(bitmap, 0, 0, c.width, c.height)
    return await canvasToBlob(c, 'image/webp', quality)
  } finally {
    bitmap?.close()
  }
}

// Resolve old numeric pins on the source device before applying a new local id.
export function remapPins(space, sourceItems, targetItems) {
  const pins = []
  for (const pin of space.pins || []) {
    if (!pin.itemId && !pin.itemUid) {
      pins.push(pin)
      continue
    }
    const uid = pin.itemUid || sourceItems.get(Number(pin.itemId))
    const itemId = uid && targetItems.get(uid)
    if (itemId) pins.push({ ...pin, itemId, itemUid: uid })
  }
  return { ...space, pins }
}
