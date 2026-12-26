/**
 * O(1) indexed state lookups and global runtime crash recovery boundary.
 */
export function buildStateIndexes(state) {
  const itemsById = new Map()
  const notesByItemId = new Map()
  const spacesById = new Map()

  for (const it of state?.items || []) {
    itemsById.set(it.id, it)
  }
  for (const n of state?.notes || []) {
    if (!n.link) continue
    let list = notesByItemId.get(n.link)
    if (!list) {
      list = []
      notesByItemId.set(n.link, list)
    }
    list.push(n)
  }
  for (const sp of state?.spaces || []) {
    spacesById.set(sp.id, sp)
  }

  return { itemsById, notesByItemId, spacesById }
}

export function installGlobalErrorBoundary({ onEmergencyBackup } = {}) {
  if (typeof window === 'undefined') return
  let bannerShown = false

  const showRecoveryBar = message => {
    if (bannerShown || !document.body) return
    bannerShown = true
    const bar = document.createElement('div')
    bar.id = 'crashRecoveryBar'
    bar.className = 'crashBar'
    bar.setAttribute('role', 'alert')
    bar.innerHTML = `
      <span>⚠️ 页面遇到意外错误（${String(message || '未知异常').slice(0, 80)}），你的本地数据仍安全保存在 IndexedDB 中。</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="crashExportBtn">导出紧急备份</button>
        <button type="button" class="primary slim" id="crashReloadBtn">刷新恢复</button>
        <button type="button" class="soft slim" id="crashDismissBtn">忽略</button>
      </div>`
    document.body.prepend(bar)
    bar.querySelector('#crashReloadBtn').onclick = () => location.reload()
    bar.querySelector('#crashDismissBtn').onclick = () => {
      bar.remove()
      bannerShown = false
    }
    bar.querySelector('#crashExportBtn').onclick = async () => {
      try {
        await onEmergencyBackup?.()
      } catch {
        // fallback already handled
      }
    }
  }

  window.addEventListener('error', event => {
    const msg = event?.message || event?.error?.message || ''
    if (!msg || /ResizeObserver/i.test(msg)) return
    showRecoveryBar(msg)
  })

  window.addEventListener('unhandledrejection', event => {
    const msg = event?.reason?.message || String(event?.reason || '')
    if (!msg || /AbortError/i.test(msg)) return
    showRecoveryBar(msg)
  })
}
