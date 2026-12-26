import {
  getRuntimePlatform,
  isNativeCapacitor,
  syncNativeLocalNotifications
} from './native'
import { date, days, due, getEffectiveExpiry } from './utils'

const SENT_KEY = 'mythings-notified-v1'

export function isNotificationSupported() {
  if (isNativeCapacitor()) return Boolean(window.Capacitor?.Plugins?.LocalNotifications)
  return typeof Notification !== 'undefined' && location.protocol !== 'file:'
}

export function getNotificationPermission() {
  if (isNativeCapacitor()) return 'native'
  if (!isNotificationSupported()) return 'unsupported'
  return Notification.permission
}

export async function requestNotificationPermission() {
  if (isNativeCapacitor()) {
    const plugin = window.Capacitor?.Plugins?.LocalNotifications
    const perm = await plugin?.requestPermissions?.()
    return perm?.display === 'granted' ? 'granted' : 'denied'
  }
  if (!isNotificationSupported()) return 'unsupported'
  if (Notification.permission === 'granted') return 'granted'
  return Notification.requestPermission()
}

export async function syncAllNotifications(state) {
  if (isNativeCapacitor()) {
    return syncNativeLocalNotifications(state)
  }
  const sent = checkAndDispatchNotifications(state)
  return { mode: getRuntimePlatform(), dispatched: sent }
}

function getSentSet() {
  try {
    const raw = JSON.parse(localStorage.getItem(SENT_KEY) || '{}')
    if (raw.day !== date()) return new Set()
    return new Set(Array.isArray(raw.ids) ? raw.ids : [])
  } catch {
    return new Set()
  }
}

function saveSentSet(set) {
  try {
    localStorage.setItem(SENT_KEY, JSON.stringify({ day: date(), ids: [...set] }))
  } catch {
    // ignore storage restrictions
  }
}

export function sendTestNotification() {
  if (!isNotificationSupported() || Notification.permission !== 'granted') return false
  new Notification('mythings 提醒测试', {
    body: '桌面提醒已开启！页面运行时将自动推送物品到期与备忘提醒。'
  })
  return true
}

export function checkAndDispatchNotifications(state) {
  if (!state?.notificationsEnabled) return 0
  if (!isNotificationSupported() || Notification.permission !== 'granted') return 0

  const sent = getSentSet()
  const now = new Date()
  let dispatched = 0

  // 1. Expiring / expired items (using effective package/PAO date & per-item threshold)
  for (const item of state.items || []) {
    const st = item.status || 'normal'
    if (st === 'used' || st === 'archived') continue
    const exp = getEffectiveExpiry(item, state.dueThreshold || 30)
    if (!exp.date) continue
    const diff = days(exp.date)
    if (diff > exp.threshold) continue
    const key = `item:${item.id}:${exp.date}`
    if (sent.has(key)) continue
    sent.add(key)
    const iconEmoji = item.cat === '药品' ? '💊' : item.cat === '美妆' ? '🧴' : '⏳'
    const title = diff < 0 ? `${iconEmoji} 物品已过期` : `${iconEmoji} 物品即将过期`
    const kindText = exp.source === 'pao' ? '开封使用期' : '有效期'
    new Notification(title, {
      body: `${item.name}（${kindText}）${due(exp.date)}\n存放位置：${item.loc}`
    })
    dispatched++
  }

  // 2. Due memos
  for (const note of state.notes || []) {
    if (note.done || !note.when) continue
    const targetTime = Date.parse(note.when)
    if (!Number.isFinite(targetTime) || targetTime > now.getTime()) continue
    const key = `note:${note.id}:${note.when}`
    if (sent.has(key)) continue
    sent.add(key)
    const linked = (state.items || []).find(a => a.id === note.link)
    new Notification('📝 mythings 备忘提醒', {
      body: linked ? `${note.text}\n关联物品：${linked.name}（${linked.loc}）` : note.text
    })
    dispatched++
  }

  if (dispatched > 0) saveSentSet(sent)
  return dispatched
}
