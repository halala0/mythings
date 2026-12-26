import { addDaysIso, date, days, due, getEffectiveExpiry, nextRepeatOccurrence } from './utils'

const MAX_NATIVE_NOTIFICATIONS = 60
let deferredInstallPrompt = null
const installListeners = new Set()

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault()
    deferredInstallPrompt = e
    for (const fn of installListeners) fn(true)
  })
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null
    for (const fn of installListeners) fn(false)
  })
}

export function getRuntimePlatform() {
  if (typeof window === 'undefined') return 'node'
  const cap = window.Capacitor
  if (cap && typeof cap.getPlatform === 'function') {
    const p = cap.getPlatform()
    if (p === 'android' || p === 'ios') return p
  }
  if (
    typeof matchMedia === 'function' &&
    (matchMedia('(display-mode: standalone)').matches || window.navigator?.standalone)
  ) {
    return 'pwa'
  }
  return location.protocol === 'file:' ? 'file' : 'web'
}

export function isNativeCapacitor() {
  const p = getRuntimePlatform()
  return p === 'android' || p === 'ios'
}

export function canInstallPwa() {
  return Boolean(deferredInstallPrompt)
}

export function onInstallPromptChange(listener) {
  installListeners.add(listener)
  return () => installListeners.delete(listener)
}

export async function promptInstallPwa() {
  if (!deferredInstallPrompt) return 'unavailable'
  deferredInstallPrompt.prompt()
  const choice = await deferredInstallPrompt.userChoice
  deferredInstallPrompt = null
  for (const fn of installListeners) fn(false)
  return choice?.outcome || 'dismissed'
}

export function hapticTap(style = 'light') {
  try {
    const capHaptics = window.Capacitor?.Plugins?.Haptics
    if (capHaptics?.impact) {
      capHaptics.impact({ style: style === 'medium' ? 'MEDIUM' : 'LIGHT' })
      return
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(style === 'medium' ? 18 : 10)
    }
  } catch {
    // ignore unsupported environments
  }
}

export function registerNativeBackButton(handler) {
  try {
    const capApp = window.Capacitor?.Plugins?.App
    if (capApp?.addListener) {
      return capApp.addListener('backButton', handler)
    }
  } catch {
    // ignore
  }
  return null
}

export async function registerPwaServiceWorker() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null
  if (location.protocol !== 'http:' && location.protocol !== 'https:') return null
  if (isNativeCapacitor()) return null
  try {
    return await navigator.serviceWorker.register('./sw.js', { scope: './' })
  } catch {
    return null
  }
}

/**
 * Deterministic collision-free positive 32-bit integer notification ID generator.
 * Uses FNV-1a 32-bit hashing + linear probing against `usedIds` Set to guarantee
 * zero collisions across arbitrarily many items/memos on Android & iOS.
 */
export function allocateNotificationId(uniqueKey, usedIds) {
  let hash = 0x811c9dc5
  const str = String(uniqueKey)
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  // Keep strictly within positive signed 32-bit int range [1, 2147483646]
  let id = ((hash >>> 0) % 2147483000) + 1
  while (usedIds.has(id)) {
    id = id >= 2147483000 ? 1 : id + 1
  }
  usedIds.add(id)
  return id
}

/**
 * Pure schedule builder shared by native Capacitor LocalNotifications, Web notifications,
 * and the Reminder Management Center.
 * - Collision-free int32 IDs
 * - Includes ALL lent items with `returnBy` (even > 3 days out!)
 * - Marks status (`scheduled` / `deferred` / `past`) so past reminders never re-fire on reschedule
 */
export function buildNotificationSchedule(
  state,
  baseDate = date(),
  nowMs = date() === baseDate ? Date.now() : Date.parse(`${baseDate}T00:00:00`),
  booked = {},
  native = true
) {
  const clock = state.reminderTime || '09:00'
  const todayAt = (day, key) => {
    const target = `${day}T${clock}`
    if (!native || day !== baseDate || Date.parse(target) > nowMs) return target
    // Keep a previously booked time stable across edits, including after delivery.
    if (booked[key]?.day === day) return booked[key].at
    const soon = new Date(nowMs + 60000)
    return new Date(+soon - soon.getTimezoneOffset() * 60000).toISOString().slice(0, 19)
  }
  const events = []
  const usedIds = new Set()
  const itemsById = new Map((state.items || []).map(it => [it.id, it]))

  for (const item of state.items || []) {
    const st = item.status || 'normal'
    if (st === 'used' || st === 'archived') continue
    const uid = item.uid || `item-${item.id}`
    const exp = getEffectiveExpiry(item, state.dueThreshold || 30)

    if (exp.date) {
      const diff = days(exp.date, baseDate)
      const iconEmoji = item.cat === '药品' ? '💊' : item.cat === '美妆' ? '🧴' : '⏳'
      const kind = exp.source === 'pao' ? '开封使用期' : '有效期'
      const targetDay = diff <= exp.threshold ? baseDate : exp.remindDate || exp.date
      const atStr = diff < 0 ? `${exp.date}T${clock}` : todayAt(targetDay, `expiry:${uid}:${exp.date}`)
      const isPast = diff < 0 || Date.parse(atStr) <= nowMs
      events.push({
        id: allocateNotificationId(`expiry:${uid}:${exp.date}`, usedIds),
        key: `expiry:${uid}:${exp.date}`,
        kind: 'expiry',
        at: atStr,
        title: diff < 0 ? `${iconEmoji} 物品已过期` : `${iconEmoji} 物品即将过期`,
        body: `${item.name}（${kind}）${due(exp.date, targetDay)}\n存放位置：${item.loc}`,
        itemId: item.id,
        urgent: diff <= 7,
        isPast
      })
    }

    // Schedule ALL lent items with a return date (pre-reminder 3 days prior or on return date)
    if (st === 'lent' && item.returnBy) {
      const diff = days(item.returnBy, baseDate)
      const preDay = addDaysIso(item.returnBy, -3)
      const fireDay = diff > 3 ? preDay : diff < 0 ? item.returnBy : baseDate
      const at = todayAt(fireDay, `lent:${uid}:${item.returnBy}`)
      events.push({
        id: allocateNotificationId(`lent:${uid}:${item.returnBy}`, usedIds),
        key: `lent:${uid}:${item.returnBy}`,
        kind: 'lent',
        at,
        title: '🟡 借出归还提醒',
        body: `${item.name}（借给 ${item.lentTo || '朋友'}）预计 ${item.returnBy} 归还`,
        itemId: item.id,
        urgent: diff <= 3,
        isPast: diff < 0 || Date.parse(at) <= nowMs
      })
    }
  }

  for (const note of state.notes || []) {
    if (note.done || !note.when) continue
    const ts = Date.parse(note.when)
    if (!Number.isFinite(ts)) continue
    const nUid = note.uid || `note-${note.id}`
    const linked = note.link ? itemsById.get(note.link) : null
    let at = note.when
    if (Date.parse(at) <= nowMs && note.repeat && note.repeat !== 'none') {
      at = nextRepeatOccurrence(note.when, note.repeat, nowMs)
    }
    const isPast = Date.parse(at) <= nowMs
    events.push({
      id: allocateNotificationId(`note:${nUid}:${note.when}`, usedIds),
      key: `note:${nUid}:${note.when}`,
      kind: 'note',
      at,
      repeat: note.repeat || 'none',
      title: '📝 mythings 备忘提醒',
      body: linked ? `${note.text}\n关联物品：${linked.name}（${linked.loc}）` : note.text,
      noteId: note.id,
      urgent: Date.parse(at) <= nowMs + 86400000,
      isPast
    })
  }

  events.sort((a, b) => Number(a.isPast) - Number(b.isPast) || a.at.localeCompare(b.at))

  // Tag first 60 active (non-past) reminders as `scheduled`, any overflow as `deferred`
  let activeCount = 0
  for (const ev of events) {
    if (ev.isPast) {
      ev.scheduleState = 'past'
    } else if (!native || activeCount < MAX_NATIVE_NOTIFICATIONS) {
      ev.scheduleState = 'scheduled'
      activeCount++
    } else {
      ev.scheduleState = 'deferred'
    }
  }
  return events
}

const BOOKED_KEY = 'mythings-native-booked-v1'
let lastBookings = null
function readBookings() {
  try {
    return JSON.parse(localStorage.getItem(BOOKED_KEY)) || {}
  } catch {
    return lastBookings || {}
  }
}
function saveBookings(booked) {
  lastBookings = booked
  try { localStorage.setItem(BOOKED_KEY, JSON.stringify(booked)) } catch { /* In-memory fallback */ }
}

export function previewNotifications(state) {
  const native = isNativeCapacitor()
  return buildNotificationSchedule(state, date(), Date.now(), native ? readBookings() : {}, native)
}

let notificationQueue = Promise.resolve()
export function syncNativeLocalNotifications(state) {
  notificationQueue = notificationQueue.then(() => applyNativeSchedule(state), () => applyNativeSchedule(state))
  return notificationQueue
}

async function applyNativeSchedule(state) {
  const plugin = window.Capacitor?.Plugins?.LocalNotifications
  const booked = readBookings()
  let deferredCount = 0
  let schedule = []
  if (!plugin) return { mode: 'native', scheduled: 0, error: true }

  try {
    const pending = await plugin.getPending()
    const cancel = async notifications => {
      if (notifications.length) await plugin.cancel({ notifications: notifications.map(n => ({ id: n.id })) })
    }
    const existing = pending?.notifications || []
    if (!state.notificationsEnabled) {
      await cancel(existing)
      saveBookings({})
      return { mode: 'native', scheduled: 0, deferred: 0, total: schedule.length }
    }

    const perm = await plugin.requestPermissions()
    const now = Date.now()
    schedule = buildNotificationSchedule(state, date(), now, booked)
    const schedulable = schedule.filter(ev => ev.scheduleState === 'scheduled')
    deferredCount = schedule.filter(ev => ev.scheduleState === 'deferred').length
    if (perm?.display !== 'granted') {
      return { mode: 'native', scheduled: 0, deferred: deferredCount, total: schedule.length, denied: true }
    }

    const nextBookings = {}
    for (const ev of schedule) {
      if (ev.isPast && booked[ev.key]?.day === date()) nextBookings[ev.key] = booked[ev.key]
    }
    const payload = schedulable
      .map(ev => {
        const atDate = new Date(ev.at)
        if (!Number.isFinite(atDate.getTime())) return null
        if (atDate.getTime() <= now) return null
        if (ev.kind !== 'note') nextBookings[ev.key] = { day: ev.at.slice(0, 10), at: ev.at }
        const repeats =
          ev.repeat === 'daily'
            ? { every: 'day' }
            : ev.repeat === 'weekly'
            ? { every: 'week' }
            : ev.repeat === 'monthly'
            ? { every: 'month' }
            : ev.repeat === 'yearly'
            ? { every: 'year' }
            : {}
        return {
          id: ev.id,
          title: ev.title,
          body: ev.body,
          schedule: { at: atDate, allowWhileIdle: true, ...repeats }
        }
      })
      .filter(Boolean)

    const activeIds = new Set(payload.map(n => n.id))
    await cancel(existing.filter(n => !activeIds.has(n.id)))
    if (payload.length) {
      await plugin.schedule({ notifications: payload })
    }
    saveBookings(nextBookings)
    return {
      mode: 'native',
      scheduled: payload.length,
      deferred: deferredCount,
      total: schedule.length
    }
  } catch {
    return { mode: 'native', scheduled: 0, deferred: deferredCount, total: schedule.length, error: true }
  }
}
