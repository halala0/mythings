import { computeRestockList } from '../components/restock'
import { symbol } from '../components/symbols'
import { QUICK_NL_PROMPTS } from '../nlsearch'
import { due, esc, icon, timeGreeting } from '../utils'
import { itemImageSrc } from '../viewer'

const actions = [
  ['homeQuickAdd', 'camera', '快速记录', '拍照识别物品'],
  ['homeBatchCapture', 'photos', '批量入库', '一次添加多张'],
  ['enterRoom3dHome', 'cube', '3D 房间', '走进收藏空间'],
  ['homeRestockBtn', 'cart', '补货清单', '查看低库存'],
  ['homeReportBtn', 'chart', '年度报告', '回顾我的收藏']
]

export function homeHeader(query, promptIndex) {
  const now = new Date()
  const dateText = now.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })
  const night = now.getHours() >= 18 || now.getHours() < 6
  return `<div class="homeHero">
    <div class="heroIntro">
      <div class="heroMeta">${symbol(night ? 'moon' : 'sun')}${timeGreeting()}<i></i>${dateText}</div>
      <h1>今天想找什么<span>？</span></h1>
    </div>
    <div class="homeSearch search">
      ${icon(4)}
      <input type="search" id="homeSearchInput" aria-label="搜索物品或提问" placeholder="搜索物品、位置，或问「耳机在哪？」" value="${esc(query)}" autocomplete="off" enterkeyhint="search">
      <button type="button" id="resetSearch" aria-label="清空搜索" ${query ? '' : 'hidden'}>${icon(7)}</button>
      <kbd aria-hidden="true">/</kbd>
      <button type="button" class="voiceBtn" id="homeVoiceBtn" aria-label="语音搜索" title="语音搜索">${symbol('mic')}</button>
    </div>
    <div class="nlPrompts">${promptButtons(promptIndex)}</div>
    <button class="heroDeck" type="button" data-page="0" aria-label="打开全部收藏卡">
      <img src="icons/collection.svg" alt="" fetchpriority="high">
    </button>
  </div>
  <div id="homeContent"></div>`
}

export function promptButtons(index) {
  const prompts = [0, 1, 2].map(i => QUICK_NL_PROMPTS[(index + i) % QUICK_NL_PROMPTS.length])
  return `<span>试试</span>${prompts.map(p => `<button data-nl-prompt="${esc(p)}">${esc(p)}</button>`).join('')}
    <button id="nextPrompt" aria-label="换一组问题" title="换一组问题">${symbol('refresh')}</button>`
}

function panelHeader(page, label, count, image) {
  return `<button class="panelHeading" data-page="${page}">
    ${icon(image)}<b>${label}</b><span>${count}</span>${symbol('right')}
  </button>`
}

export function homeOverview(state, soon, favorites, cardHtml) {
  const notes = state.notes.filter(n => !n.done)
    .sort((a, b) => (a.when || 'z').localeCompare(b.when || 'z'))
  const special = state.items.filter(i => i.status === 'lent' || i.status === 'lost')
  const restock = computeRestockList(state)
  const displayed = favorites ? state.items.filter(it => it.fav) : state.items
  const spaces = state.spaces.filter(s => !s.parentId).slice(0, 6)

  return `<div class="shortcutStrip">
    ${actions.map(([id, key, title, sub]) => `<button type="button" id="${id}">
      <span class="actionSymbol ${key}">${symbol(key)}</span>
      <span>${title}<small>${key === 'cart' && restock.needCount ? `${restock.needCount} 件待补货` : sub}</small></span>
    </button>`).join('')}
  </div>
  <div class="homeLayout">
    <div class="shelf">
      <div class="shelfHead">
        <div role="group" aria-label="收藏展示">
          <button data-shelf="recent" aria-pressed="${!favorites}">最近收藏</button>
          <button data-shelf="favorites" aria-pressed="${favorites}">特别收藏</button>
        </div>
        <button class="goAll" data-page="0">全部 ${state.items.length} 件 ${symbol('right')}</button>
      </div>
      ${displayed.length ? `<div class="grid recentCards">${displayed.slice(0, 8).map(cardHtml).join('')}</div>` :
        favorites ? `<div class="shelfEmpty">${icon(5)}点击卡片上的爱心，即可加入特别收藏。</div>` :
          `<div class="shelfEmpty">${symbol('photos')}还没有收藏卡<button id="firstQuickAdd" class="primary">拍照记录第一件物品</button></div>`}
    </div>
    <aside class="homeRail" aria-label="提醒和备忘">
      <div class="railPanel expires">
        ${panelHeader(1, '到期提醒', soon.length, 1)}
        <div class="railItems">
          ${soon.length ? soon.slice(0, 3).map(({ item, exp, diff }) => `<button data-show="${item.id}" class="dueRow">
            <img src="${itemImageSrc(item)}" alt="">
            <span>${esc(item.name)}<small>${esc(item.loc)}</small></span>
            <em class="${diff <= 3 ? 'urgent' : ''}">${exp.source === 'pao' ? '开封 · ' : ''}${due(exp.date)}</em>
          </button>`).join('') : '<p>暂无临期或过期物品</p>'}
        </div>
      </div>
      <div class="railPanel tasks">
        ${panelHeader(2, '待办备忘', notes.length, 2)}
        <div class="railItems">
          ${notes.length ? notes.slice(0, 3).map(n => `<div class="todoRow">
            <button class="finishNote" aria-label="完成备忘 ${esc(n.text)}" data-toggle="${n.id}"></button>
            <button data-note="${n.id}"><span>${esc(n.text)}<small>${esc(n.when?.replace('T', ' ') || '')}</small></span></button>
          </div>`).join('') : '<p>暂时没有待办事项</p>'}
          <button id="homeNewNote">${icon(3)}新建备忘</button>
        </div>
      </div>
    </aside>
  </div>
  ${special.length ? `<div class="homeBlock"><h3>借出与待寻找</h3>
    <div class="subSpaceChips">${special.map(it => `<button class="spaceChip" data-show="${it.id}">
      ${symbol('compass')}<b>${esc(it.name)}</b><small>${it.status === 'lent' ?
        (it.lentTo ? `借给 ${esc(it.lentTo)}` : '已借出') : '找不到'}</small>
    </button>`).join('')}</div></div>` : ''}
  <div class="homeBlock spaceOverview">
    <div class="row between"><h3>我的空间</h3><button class="goAll" data-page="spaces">管理空间 ${symbol('right')}</button></div>
    <div class="subSpaceChips">${spaces.map(s => `<button class="spaceChip" data-jump-space="${esc(s.id)}">
      <span>${esc(s.icon)}</span><b>${esc(s.name)}</b></button>`).join('')}</div>
  </div>`
}
