import { computeRestockList } from '../components/restock'
import { previewNotifications } from '../native'
import { sendTestNotification, syncAllNotifications } from '../notify'
import { days, due, esc } from '../utils'
import { itemImageSrc } from '../viewer'

export function renderRemindersPage(container, soon, ctx) {
  const { state, onOpenSettings, onOpenRestock, toast } = ctx
  const expired = soon.filter(x => x.diff < 0)
  const urgent = soon.filter(x => x.diff >= 0 && x.diff <= 7)
  const upcoming = soon.filter(x => x.diff > 7)
  const lentDue = state.items
    .filter(a => a.status === 'lent' && a.returnBy)
    .map(a => ({ item: a, diff: days(a.returnBy) }))
    .sort((a, b) => a.diff - b.diff)
  const restock = computeRestockList(state)

  const renderGroup = (title, tone, entries) =>
    entries.length
      ? `<div class="reminderGroup ${tone}">
          <h3>${title}（${entries.length}）</h3>
          ${entries
            .map(
              ({ item: a, exp }) => `<div class="entry">
                <button data-show="${a.id}">
                  <img loading="lazy" decoding="async" src="${itemImageSrc(a)}">
                  <span>${esc(a.name)}<small>${esc(a.loc)} · ${
                    exp.source === 'pao'
                      ? `开封到期 ${exp.date} (${a.paoMonths}M)`
                      : `包装到期 ${exp.date}`
                  }</small></span>
                </button>
                <span class="danger">${due(exp.date)}</span>
                <button type="button" class="soft slim" data-mark-used="${a.id}" title="标记为已用完并移出过期提醒">已用完</button>
              </div>`
            )
            .join('')}
        </div>`
      : ''

  const lentHtml = lentDue.length
    ? `<div class="reminderGroup lent">
        <h3>🟡 借出归还跟踪（${lentDue.length}）</h3>
        ${lentDue
          .map(
            ({ item: a }) => `<div class="entry">
              <button data-show="${a.id}">
                <img loading="lazy" decoding="async" src="${itemImageSrc(a)}">
                <span>${esc(a.name)}<small>借给 ${esc(a.lentTo || '未填写')} · 预计 ${a.returnBy} 归还</small></span>
              </button>
              <span class="danger">${due(a.returnBy)}</span>
              <button type="button" class="soft slim" data-mark-returned="${a.id}">已归还</button>
            </div>`
          )
          .join('')}
      </div>`
    : ''

  const queue = previewNotifications(state)
  const scheduled = queue.filter(e => e.scheduleState === 'scheduled')
  const deferred = queue.filter(e => e.scheduleState === 'deferred')
  const reminderCenterHtml = `
    <details class="reminderCenter">
      <summary>
        <span>🔔 提醒管理中心 · 计划提醒 <b>${scheduled.length}</b> 条${
          deferred.length ? `（另有 ${deferred.length} 条顺延）` : ''
        }${restock.needCount ? ` · 🛒 需补货 ${restock.needCount} 件` : ''}</span>
      </summary>
      <div class="reminderCenterBody">
        <div class="row wrapRow" style="margin:0 0 10px">
          <button type="button" class="soft slim" id="resyncNotifyBtn">重新同步提醒队列</button>
          <button type="button" class="soft slim" id="centerTestNotify">发送测试通知</button>
          <button type="button" class="soft slim" id="centerRestockBtn">🛒 补货购物清单 (${restock.needCount})</button>
          <button type="button" class="soft slim" id="openNotifySettings">通知设置</button>
        </div>
        ${
          queue.length
            ? queue
                .slice(0, 12)
                .map(ev => {
                  const tag =
                    ev.scheduleState === 'scheduled'
                      ? '计划提醒'
                      : ev.scheduleState === 'deferred'
                      ? '⏳ 顺延'
                      : '已过点'
                  return `<div class="field" style="padding:7px 0"><span>${esc(ev.title)} · ${esc(
                    ev.body.split('\n')[0].slice(0, 32)
                  )} <small>[${tag}]</small></span><b>${esc(ev.at.replace('T', ' '))}</b></div>`
                })
                .join('')
            : '<p class="hint">当前没有待触发的提醒计划</p>'
        }
      </div>
    </details>`

  const content =
    reminderCenterHtml +
    renderGroup('🔴 已过期', 'expired', expired) +
    renderGroup('🟠 7 天内紧急处理', 'urgent', urgent) +
    renderGroup('🟡 即将到期', 'upcoming', upcoming) +
    lentHtml

  container.innerHTML = content || '<p class="hint">暂无临期、过期或待归还物品</p>'

  const resyncBtn = container.querySelector('#resyncNotifyBtn')
  if (resyncBtn) {
    resyncBtn.onclick = async () => {
      const r = await syncAllNotifications(state)
      toast(!state.notificationsEnabled ? '通知未开启，请先在设置中开启'
        : r.denied ? '系统未授予通知权限'
        : r.error ? '系统提醒排程失败，请重试'
        : r.mode === 'native' ? `已向系统提交 ${r.scheduled} 条提醒`
        : `页面已发送 ${r.dispatched} 条提醒，请保持页面运行`)
    }
  }
  const testBtn = container.querySelector('#centerTestNotify')
  if (testBtn) {
    testBtn.onclick = async () => {
      if (await sendTestNotification()) toast('已发送测试通知')
      else toast('请在「数据与设置」中先开启通知权限（需 127.0.0.1 或原生 App）')
    }
  }
  const restockBtn = container.querySelector('#centerRestockBtn')
  if (restockBtn) restockBtn.onclick = () => onOpenRestock()
  const openSetBtn = container.querySelector('#openNotifySettings')
  if (openSetBtn) openSetBtn.onclick = () => onOpenSettings()
}
