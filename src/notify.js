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
  const mode = getRuntimePlatform()
  if (state?.notificationsEnabled && getNotificationPermission() !== 'granted') {
    return { mode, dispatched: 0, denied: true }
  }
  try {
    return { mode, dispatched: checkAndDispatchNotifications(state) }
  } catch {
    return { mode, dispatched: 0, error: true }
  }
}

function getSentStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(SENT_KEY) || '{}')
    const persistent = new Set(Array.isArray(raw.persistent) ? raw.persistent.slice(-500) : [])
    const daily = raw.day === date() && Array.isArray(raw.ids) ? new Set(raw.ids) : new Set()
    return { daily, persistent }
  } catch {
    return { daily: new Set(), persistent: new Set() }
  }
}

function saveSentStore(store) {
  try {
    localStorage.setItem(
      SENT_KEY,
      JSON.stringify({
        day: date(),
        ids: [...store.daily].slice(-500),
        persistent: [...store.persistent].slice(-500)
      })
    )
  } catch {
    // ignore storage restrictions
  }
}

export async function sendTestNotification() {
  if (isNativeCapacitor()) {
    try {
      const plugin = window.Capacitor?.Plugins?.LocalNotifications
      if (!plugin || (await plugin.requestPermissions()).display !== 'granted') return false
      await plugin.schedule({ notifications: [{ id: 2147483647, title: 'mythings 提醒测试', body: '系统通知已开启' }] })
      return true
    } catch { return false }
  }
  if (!isNotificationSupported() || Notification.permission !== 'granted') return false
  try {
    new Notification('mythings 提醒测试', {
      body: '桌面提醒已开启！页面运行时将自动推送物品到期与备忘提醒。'
    })
    return true
  } catch { return false }
}

export function checkAndDispatchNotifications(state) {
  if (isNativeCapacitor() || !state?.notificationsEnabled) return 0
  if (!isNotificationSupported() || Notification.permission !== 'granted') return 0

  const sent = getSentStore()
  const now = new Date()
  const clockPassed = +now >= Date.parse(`${date()}T${state.reminderTime || '09:00'}`)
  let dispatched = 0

  // 1. Expiring / expired items (expired & overdue items notify once persistently, not every day)
  for (const item of state.items || []) {
    const st = item.status || 'normal'
    if (st === 'used' || st === 'archived') continue
    if (!clockPassed) break
    if (st === 'lent' && item.returnBy) {
      const lentDiff = days(item.returnBy)
      if (lentDiff <= 3) {
        const lentKey = `lent:${item.uid || item.id}:${item.returnBy}`
        const bucket = lentDiff < 0 ? sent.persistent : sent.daily
        if (!bucket.has(lentKey)) {
          new Notification('🟡 借出归还提醒', {
            body: `${item.name}（借给 ${item.lentTo || '朋友'}）预计 ${item.returnBy} 归还`
          })
          bucket.add(lentKey)
          dispatched++
        }
      }
    }
    const exp = getEffectiveExpiry(item, state.dueThreshold || 30)
    if (!exp.date) continue
    const diff = days(exp.date)
    if (diff > exp.threshold) continue
    const key = diff < 0 ? `item-expired:${item.uid || item.id}:${exp.date}` : `item:${item.uid || item.id}:${exp.date}`
    const bucket = diff < 0 ? sent.persistent : sent.daily
    if (bucket.has(key)) continue
    bucket.add(key)
    const iconEmoji = item.cat === '药品' ? '💊' : item.cat === '美妆' ? '🧴' : '⏳'
    const title = diff < 0 ? `${iconEmoji} 物品已过期` : `${iconEmoji} 物品即将过期`
    const kindText = exp.source === 'pao' ? '开封使用期' : '有效期'
    new Notification(title, {
      body: `${item.name}（${kindText}）${due(exp.date)}\n存放位置：${item.loc}`
    })
    dispatched++
  }

  // 2. Due memos (one-shot overdue memos notify once persistently instead of re-nagging daily)
  for (const note of state.notes || []) {
    if (note.done || !note.when) continue
    const targetTime = Date.parse(note.when)
    if (!Number.isFinite(targetTime) || targetTime > now.getTime()) continue
    const key = `note:${note.uid || note.id}:${note.when}`
    const isRepeating = Boolean(note.repeat && note.repeat !== 'none')
    const bucket = isRepeating ? sent.daily : sent.persistent
    if (bucket.has(key)) continue
    bucket.add(key)
    const linked = (state.items || []).find(a => a.id === note.link)
    new Notification('📝 mythings 备忘提醒', {
      body: linked ? `${note.text}\n关联物品：${linked.name}（${linked.loc}）` : note.text
    })
    dispatched++
  }

  if (dispatched > 0) saveSentStore(sent)
  return dispatched
}
