import { date, days, due, getEffectiveExpiry } from './utils'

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
 * Pure schedule builder shared by native Capacitor LocalNotifications, Web notifications,
 * and the Settings upcoming-reminders preview.
 */
export function buildNotificationSchedule(state, baseDate = date()) {
  const events = []
  const nowMs = Date.parse(baseDate + 'T09:00:00')

  for (const item of state.items || []) {
    const st = item.status || 'normal'
    if (st === 'used' || st === 'archived') continue
    const exp = getEffectiveExpiry(item, state.dueThreshold || 30)
    if (exp.date) {
      const diff = days(exp.date, baseDate)
      const iconEmoji = item.cat === '药品' ? '💊' : item.cat === '美妆' ? '🧴' : '⏳'
      const kind = exp.source === 'pao' ? '开封使用期' : '有效期'
      if (diff <= exp.threshold) {
        events.push({
          id: 100000 + Number(item.id),
          kind: 'expiry',
          at: `${baseDate}T09:00`,
          title: diff < 0 ? `${iconEmoji} 物品已过期` : `${iconEmoji} 物品即将过期`,
          body: `${item.name}（${kind}）${due(exp.date, baseDate)}\n存放位置：${item.loc}`,
          itemId: item.id,
          urgent: diff <= 7
        })
      } else if (exp.remindDate && exp.remindDate > baseDate) {
        events.push({
          id: 100000 + Number(item.id),
          kind: 'expiry',
          at: `${exp.remindDate}T09:00`,
          title: `${iconEmoji} 物品即将过期`,
          body: `${item.name}（${kind}）将于 ${exp.date} 到期\n存放位置：${item.loc}`,
          itemId: item.id,
          urgent: false
        })
      }
    }

    if (st === 'lent' && item.returnBy) {
      const diff = days(item.returnBy, baseDate)
      if (diff <= 3) {
        events.push({
          id: 200000 + Number(item.id),
          kind: 'lent',
          at: `${item.returnBy >= baseDate ? item.returnBy : baseDate}T10:00`,
          title: '🟡 借出归还提醒',
          body: `${item.name}（借给 ${item.lentTo || '朋友'}）预计 ${item.returnBy} 归还`,
          itemId: item.id,
          urgent: diff <= 0
        })
      }
    }
  }

  for (const note of state.notes || []) {
    if (note.done || !note.when) continue
    const ts = Date.parse(note.when)
    if (!Number.isFinite(ts)) continue
    if (ts < nowMs - 86400000 * 30) continue
    const linked = (state.items || []).find(a => a.id === note.link)
    events.push({
      id: 300000 + (Math.abs(Number(note.id)) % 90000),
      kind: 'note',
      at: note.when,
      repeat: note.repeat || 'none',
      title: '📝 mythings 备忘提醒',
      body: linked ? `${note.text}\n关联物品：${linked.name}（${linked.loc}）` : note.text,
      noteId: note.id,
      urgent: ts <= nowMs + 86400000
    })
  }

  return events.sort((a, b) => a.at.localeCompare(b.at))
}

export async function syncNativeLocalNotifications(state) {
  const plugin = window.Capacitor?.Plugins?.LocalNotifications
  if (!plugin) return { mode: 'web', scheduled: 0 }

  try {
    const pending = await plugin.getPending()
    if (pending?.notifications?.length) {
      await plugin.cancel({ notifications: pending.notifications.map(n => ({ id: n.id })) })
    }
    if (!state.notificationsEnabled) return { mode: 'native', scheduled: 0 }

    const perm = await plugin.requestPermissions()
    if (perm?.display !== 'granted') return { mode: 'native', scheduled: 0, denied: true }

    const schedule = buildNotificationSchedule(state)
    const now = Date.now()
    const payload = schedule
      .map(ev => {
        const atDate = new Date(ev.at)
        if (!Number.isFinite(atDate.getTime())) return null
        const fireAt = atDate.getTime() <= now ? new Date(now + 15000) : atDate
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
          schedule: { at: fireAt, allowWhileIdle: true, ...repeats }
        }
      })
      .filter(Boolean)
      .slice(0, 60)

    if (payload.length) {
      await plugin.schedule({ notifications: payload })
    }
    return { mode: 'native', scheduled: payload.length }
  } catch {
    return { mode: 'native', scheduled: 0, error: true }
  }
}
