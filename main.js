import { computeAchievements, getAlbumTheme } from './src/achievements'
import {
  buildBackupPayload,
  defaultBackupFilename,
  triggerDownload
} from './src/backup'
import { openBatchCaptureModal } from './src/components/batchCapture'
import {
  assignItemToGroup,
  buildCollectionDisplayEntries,
  openComboEditorModal,
  openComboFanModal,
  renderComboStackCard,
  resolveComboMembers
} from './src/components/combos'
import {
  bindComboStageSwipes,
  bindDeckSwipe,
  bindGridCardDragMerge,
  suggestComboName
} from './src/components/gestures'
import { openItemFinderModal } from './src/components/finder'
import { openItemEditorModal } from './src/components/itemEditor'
import { openQuickAddModal } from './src/components/quickAdd'
import { openRestockModal } from './src/components/restock'
import { buildStateIndexes, installGlobalErrorBoundary } from './src/core/perf'
import {
  loadAndMigrateState,
  mutateState,
  reloadIfChanged,
  restoreItemsWithBundles,
  snapshotItemBundle,
  subscribeSync
} from './src/db'
import {
  hapticTap,
  isNativeCapacitor,
  registerNativeBackButton,
  registerPwaServiceWorker
} from './src/native'
import { QUICK_NL_PROMPTS, answerInventoryQuery, isNaturalLanguageQuery } from './src/nlsearch'
import { syncAllNotifications } from './src/notify'
import { openNoteEditorModal, renderNotesPage } from './src/pages/notes'
import { homeHeader, homeOverview, promptButtons } from './src/pages/home'
import { symbol } from './src/components/symbols'
import { renderRemindersPage } from './src/pages/reminders'
import { openAnnualReportModal } from './src/report'
import { openSettingsModal } from './src/settings'
import {
  destroyActiveRoom3D,
  openSpaceFormModal,
  renderSpacesPage,
  setActiveSpace,
  setSpaceViewMode
} from './src/spaces'
import {
  DEFAULT_CATS,
  ITEM_STATUSES,
  advanceRepeatDateTime,
  date,
  days,
  esc,
  getEffectiveExpiry,
  getEffectiveStatus,
  getSpacePath,
  icon
} from './src/utils'
import { bindShine, itemTheme, openCardViewer, renderArt } from './src/viewer'
import { isVoiceSupported, startVoiceSearch } from './src/voice'

const $ = q => document.querySelector(q)
const modal = $('dialog')
const main = $('main')
const toastEl = $('#toast')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const coarsePointer = matchMedia('(pointer: coarse)')
const colorSchemeDark = matchMedia('(prefers-color-scheme: dark)')

const NAV_TABS = [
  { id: 'home', label: '首页', iconIndex: 9 },
  { id: '0', label: '收藏册', iconIndex: 0 },
  { id: 'spaces', label: '空间', iconIndex: 10 },
  { id: '1', label: '到期提醒', iconIndex: 1 },
  { id: '2', label: '备忘录', iconIndex: 2 }
]

const PAGE_CHUNK = 60

let state = null
let indexes = buildStateIndexes(null)
let page = 'home' // 'home' | 0 | 'spaces' | 1 | 2
let filter = '全部'
let statusFilter = '全部状态'
let scopeFilter = '全部范围'
let locFilter = '全部位置'
let locMenuOpen = false
let sortBy = 'recent'
let galleryView = 'grid' // 'grid' | 'deck' | 'timeline'
let galleryGroupMode = 'mixed' // 'single' | 'mixed' | 'groups'
let deckIndex = 0
let visibleLimit = PAGE_CHUNK
const groupActiveIndex = new Map()
let query = ''
let showHomeFavorites = false
let promptIndex = 2
let noteQuery = ''
let noteOnlyTodo = false
let batchMode = false
let migrationBannerDismissed = false
const selectedIds = new Set()
let toastTimer = null
let pendingUndo = null
let stopVoice = null

function updateStateRef(next) {
  state = next
  indexes = buildStateIndexes(next)
}

function hideToast() {
  pendingUndo = null
  toastEl.replaceChildren()
  if (toastEl.parentNode !== document.body) document.body.append(toastEl)
}

function toast(message, undoAction = null) {
  clearTimeout(toastTimer)
  pendingUndo = undoAction
  toastEl.replaceChildren()
  if (!message) {
    hideToast()
    return
  }
  const host = modal.open ? modal : document.body
  if (toastEl.parentNode !== host) host.append(toastEl)
  const span = document.createElement('span')
  span.textContent = message
  toastEl.append(span)
  if (undoAction) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'undoBtn'
    btn.textContent = '撤销'
    btn.onclick = async e => {
      e.stopPropagation()
      const fn = pendingUndo
      clearTimeout(toastTimer)
      hideToast()
      if (fn) await fn()
    }
    toastEl.append(btn)
  }
  toastTimer = setTimeout(hideToast, undoAction ? 6500 : 2800)
}

function findItem(id) {
  return indexes.itemsById.get(Number(id))
}

function getAllLocations() {
  const fromItems = state.items.map(a => a.loc.trim()).filter(Boolean)
  const fromSpaces = (state.spaces || []).map(s => getSpacePath(state.spaces, s.id)).filter(Boolean)
  return [...new Set([...fromItems, ...fromSpaces])].sort((a, b) => a.localeCompare(b, 'zh-CN'))
}

function openModal(title, html) {
  if (toastEl.parentNode === modal) document.body.append(toastEl)
  if (modal.open && (modal.classList.contains('viewer') || modal.classList.contains('comboViewer'))) {
    modal.onclose?.()
  }
  modal.onclose = null
  modal.classList.remove('viewer', 'comboViewer')
  modal.innerHTML = `<div class="row between"><h2>${esc(title)}</h2><button aria-label="关闭" id="close">${icon(7)}</button></div>${html}`
  $('#close').onclick = () => modal.close()
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}

modal.addEventListener('close', () => {
  if (toastEl.parentNode === modal) document.body.append(toastEl)
})

modal.addEventListener('click', e => {
  if (e.target === modal) modal.close()
})

async function commitMutate(mutator, message = '', options = {}) {
  const {
    added = false,
    mediaChanges = null,
    spaceMediaChange = null,
    allowStatusHistoryOverride = false,
    keepModal = false,
    undoAction = null
  } = options
  try {
    updateStateRef(await mutateState(mutator, { mediaChanges, spaceMediaChange, allowStatusHistoryOverride }))
    if (!keepModal && modal.open) modal.close()
    render()
    if (added) playArriveAnimation()
    if (message) toast(message, undoAction)
    syncAllNotifications(state)
    return state
  } catch (err) {
    toast('保存失败，请检查浏览器存储空间：' + (err?.message || ''))
    return null
  }
}

function playArriveAnimation() {
  const first = $('.card')
  if (!first) return
  if (first.getBoundingClientRect().top < 0) window.scrollTo(0, 0)
  if (motion.matches) return
  first.classList.add('arrive')
  first.addEventListener('animationend', e => {
    if (e.animationName === 'arrive') first.classList.remove('arrive')
  })
}

function itemMatchesSearch(item, q) {
  if (!q) return true
  const linkedNotes = indexes.notesByItemId.get(item.id)
  const noteText = linkedNotes ? linkedNotes.map(n => n.text).join(' ') : ''
  return [item.name, item.loc, item.cat, item.memo || '', item.lentTo || '', noteText]
    .join(' ')
    .toLowerCase()
    .includes(q)
}

function matchesCurrentGalleryFilter(item) {
  const catOk = filter === '全部' || item.cat === filter || (filter === '特别收藏' && item.fav)
  const locOk = locFilter === '全部位置' || item.loc === locFilter
  if (!catOk || !locOk) return false
  if (statusFilter !== '全部状态') {
    const eff = getEffectiveStatus(item, state.dueThreshold || 30)
    if (statusFilter === 'expiring' || statusFilter === 'expired') {
      if (eff.key !== statusFilter) return false
    } else if ((item.status || 'normal') !== statusFilter) {
      return false
    }
  }
  if (scopeFilter === 'shared' && item.shared === false) return false
  if (scopeFilter === 'private' && item.shared !== false) return false
  if (scopeFilter.startsWith('owner:') && (item.owner || '我') !== scopeFilter.slice(6)) return false
  return itemMatchesSearch(item, query.trim().toLowerCase())
}

function sortItems(list) {
  const copy = [...list]
  if (sortBy === 'due') {
    copy.sort(
      (a, b) =>
        days(getEffectiveExpiry(a, state.dueThreshold).date) -
        days(getEffectiveExpiry(b, state.dueThreshold).date)
    )
  } else if (sortBy === 'name') {
    copy.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
  } else if (sortBy === 'loc') {
    copy.sort((a, b) => a.loc.localeCompare(b.loc, 'zh-CN') || a.name.localeCompare(b.name, 'zh-CN'))
  } else if (sortBy === 'cat') {
    copy.sort((a, b) => a.cat.localeCompare(b.cat, 'zh-CN') || a.name.localeCompare(b.name, 'zh-CN'))
  }
  return copy
}

function applyTheme() {
  const pref = state?.theme || 'auto'
  const resolved = pref === 'auto' ? (colorSchemeDark.matches ? 'dark' : 'light') : pref
  document.documentElement.dataset.theme = resolved
  const btn = $('#themeBtn')
  if (btn) {
    btn.innerHTML = symbol(resolved === 'dark' ? 'sun' : 'moon')
    btn.title = resolved === 'dark' ? '切换浅色模式' : '切换深色模式'
    btn.setAttribute('aria-label', btn.title)
  }
}

colorSchemeDark.addEventListener('change', () => applyTheme())

function cardHtml(a, position = 0) {
  const checked = selectedIds.has(a.id)
  const isBatch = batchMode && page === 0
  const combo = page === 0 && !isBatch && galleryGroupMode === 'single' ? indexes.groupByItemUid.get(a.uid) : null
  return `<article class="card ${a.finish || 'prism'} ${isBatch && checked ? 'picked' : ''}" style="${itemTheme(a)}">
    <div class="face">
      <button class="open" data-show="${a.id}">
        <div class="serial">${symbol('sparkle')} #${String(a.id).padStart(4, '0')}</div>
        ${renderArt(a, { eager: position < 4, dueThreshold: state.dueThreshold })}
        <div class="cardLabel">
          <div class="name" title="${esc(a.name)}">${esc(a.name)}</div>
          <span class="loc" title="${esc(a.loc)}">${icon(6)}${esc(a.loc)}</span>
          ${combo ? `<span class="cardGroupTag">顺子 · ${esc(combo.name)}</span>` : ''}
        </div>
      </button>
      ${
        isBatch
          ? `<button class="pickBox ${checked ? 'checked' : ''}" aria-label="选择物品" aria-pressed="${checked}" data-pick="${a.id}">${checked ? '✓' : ''}</button>`
          : `<button class="fav ${a.fav ? 'liked' : ''}" aria-label="特别收藏" aria-pressed="${Boolean(a.fav)}" data-fav="${a.id}">${icon(5)}</button>`
      }
    </div>
  </article>`
}

function bindAllCards() {
  document.querySelectorAll('.card').forEach(el => bindShine(el, motion))
}

function bindVoiceButton(btn, onTranscript) {
  if (!btn) return
  btn.onclick = () => {
    if (stopVoice) {
      stopVoice()
      stopVoice = null
      btn.classList.remove('listening')
      return
    }
    if (!isVoiceSupported()) {
      toast('当前浏览器暂不支持语音搜索，建议使用 Edge / Chrome')
      return
    }
    btn.classList.add('listening')
    toast('正在聆听，请说出你想找的物品或问题…')
    stopVoice = startVoiceSearch({
      onInterim: text => onTranscript(text, false),
      onResult: text => onTranscript(text, true),
      onError: msg => toast(msg),
      onEnd: () => {
        stopVoice = null
        btn.classList.remove('listening')
      }
    })
  }
}

function renderMigrationBanner() {
  if (migrationBannerDismissed) return ''
  const isFile = location.protocol === 'file:'
  const hasRealItems = state.items.some(i => !i.demo)
  if (isFile && hasRealItems) {
    return `<div class="migrationBanner">
      <span>当前以本地文件 (file://) 打开。若改用「启动mythings.cmd」(127.0.0.1)，需先导出迁移包再导入。</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="quickExportMigrate">一键导出迁移包</button>
        <button type="button" class="soft slim" id="dismissBanner">知道了</button>
      </div>
    </div>`
  }
  if (!isFile && !hasRealItems && state.notes.length === 0) {
    return `<div class="migrationBanner">
      <span>欢迎使用本地服务入口！如果你之前直接打开过 index.html 并录入过物品，可从旧页面导出后在此导入。</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="openSettingsFromBanner">前往导入迁移包</button>
        <button type="button" class="soft slim" id="dismissBanner">知道了</button>
      </div>
    </div>`
  }
  return ''
}

function renderHomeDashboard(soon) {
  $('main > section').innerHTML = homeHeader(query, promptIndex)
  const input = $('#homeSearchInput')
  const refresh = () => {
    query = input.value
    $('#resetSearch').hidden = !query
    renderHomeContent(soon)
  }
  input.oninput = e => { if (!e.isComposing) refresh() }
  input.oncompositionend = refresh
  input.onkeydown = e => {
    if (e.isComposing) return
    if (e.key === 'Enter' && query.trim()) {
      e.preventDefault()
      $('#nlFindFirst')?.click()
    }
  }
  $('#resetSearch').onclick = () => {
    input.value = ''
    refresh()
    input.focus()
  }
  bindVoiceButton($('#homeVoiceBtn'), text => {
    if (!input.isConnected) return
    input.value = text
    refresh()
  })
  $('.nlPrompts').onclick = e => {
    const btn = e.target.closest('button')
    if (!btn) return
    if (btn.id === 'nextPrompt') {
      promptIndex = (promptIndex + 2) % QUICK_NL_PROMPTS.length
      $('.nlPrompts').innerHTML = promptButtons(promptIndex)
      $('#nextPrompt').focus({ preventScroll: true })
    } else if (btn.dataset.nlPrompt) {
      input.value = btn.dataset.nlPrompt
      refresh()
    }
  }
  renderHomeContent(soon)
}

// Keep the search input mounted during Chinese composition and voice transcription.
function renderHomeContent(soon) {
  const q = query.trim()
  const qLower = q.toLowerCase()

  const searchResultsHtml = q
    ? (() => {
        const nlMode = isNaturalLanguageQuery(q)
        const nl = nlMode ? answerInventoryQuery(q, state) : null
        const matched = nl ? nl.items : state.items.filter(i => itemMatchesSearch(i, qLower))
        const matchedNotes = nl ? nl.notes : []
        return `<div class="homeBlock">
          ${
            nl
              ? `<div class="nlAnswerCard">
                  <div class="nlHead">
                    <span>${symbol('sparkle')} 智能查物回答</span>
                    <div class="row" style="margin:0">
                      ${matched[0] ? `<button type="button" class="primary slim" id="nlFindFirst">立即寻找</button>` : ''}
                      <button type="button" class="soft slim" id="clearHomeQuery">清除</button>
                    </div>
                  </div>
                  <p class="nlText">${esc(nl.answer)}</p>
                </div>`
              : `<div class="row between">
                  <h3>搜索结果（${matched.length}）</h3>
                  <div class="row" style="margin:0">
                    ${matched[0] ? `<button type="button" class="primary slim" id="nlFindFirst">寻找首件</button>` : ''}
                    <button type="button" class="soft slim" id="goGallerySearch">筛选结果</button>
                  </div>
                </div>`
          }
          ${
            matched.length
              ? `<div class="grid">${matched.slice(0, PAGE_CHUNK).map(cardHtml).join('')}</div>`
              : matchedNotes.length
              ? ''
              : !nl
              ? '<p class="hint">没有找到匹配的物品，试试换个关键词。</p>'
              : ''
          }
          ${
            matchedNotes.length
              ? `<div style="margin-top:12px">${matchedNotes
                  .map(
                    n => `<div class="entry compact">
                      <button data-note="${n.id}">
                        <span class="${n.done ? 'done' : ''}">○ ${esc(n.text)}<small>${
                      n.when ? esc(n.when.replace('T', ' ')) : '无计划时间'
                    }</small></span>
                      </button>
                      <button class="soft slim" data-toggle="${n.id}">${n.done ? '撤销' : '完成'}</button>
                    </div>`
                  )
                  .join('')}</div>`
              : ''
          }
        </div>`
      })()
    : ''

  $('#homeContent').innerHTML = q ? searchResultsHtml : homeOverview(state, soon, showHomeFavorites, cardHtml)
  bindAllCards()
  document.querySelectorAll('[data-shelf]').forEach(btn => {
    btn.onclick = () => {
      showHomeFavorites = btn.dataset.shelf === 'favorites'
      renderHomeContent(soon)
      $('[data-shelf][aria-pressed=true]').focus({ preventScroll: true })
    }
  })
  if ($('#firstQuickAdd')) $('#firstQuickAdd').onclick = openQuickAdd
  if ($('#homeNewNote')) $('#homeNewNote').onclick = () => openNoteModal({}, true)
  if ($('#clearHomeQuery')) $('#clearHomeQuery').onclick = () => $('#resetSearch').click()
  const findFirstBtn = $('#nlFindFirst')
  if (findFirstBtn) {
    findFirstBtn.onclick = () => {
      const nl = isNaturalLanguageQuery(q) ? answerInventoryQuery(q, state) : null
      const hit = nl ? nl.items[0] : state.items.find(i => itemMatchesSearch(i, qLower))
      if (hit) openFinder(hit)
    }
  }
  const quickAddBtn = $('#homeQuickAdd')
  if (quickAddBtn) quickAddBtn.onclick = () => openQuickAdd()
  const batchCapBtn = $('#homeBatchCapture')
  if (batchCapBtn) batchCapBtn.onclick = () => openBatchCapture()
  const restockBtn = $('#homeRestockBtn')
  if (restockBtn) restockBtn.onclick = () => openRestock()
  const reportBtn = $('#homeReportBtn')
  if (reportBtn) {
    reportBtn.onclick = () => openAnnualReportModal({ modal, getState: () => state, openModal, toast })
  }

  const goGallery = $('#goGallerySearch')
  if (goGallery) {
    goGallery.onclick = () => {
      resetGalleryFilters()
      page = 0
      render()
    }
  }
  document.querySelectorAll('[data-jump-space]').forEach(btn => {
    btn.onclick = () => {
      setSpaceViewMode('tree')
      setActiveSpace(btn.dataset.jumpSpace)
      page = 'spaces'
      render()
    }
  })
  const enterRoomBtn = $('#enterRoom3dHome')
  if (enterRoomBtn) {
    enterRoomBtn.onclick = () => {
      setSpaceViewMode('room3d')
      page = 'spaces'
      render()
    }
  }
}

function resetGalleryFilters() {
  filter = '全部'
  statusFilter = '全部状态'
  scopeFilter = '全部范围'
  locFilter = '全部位置'
  visibleLimit = PAGE_CHUNK
  deckIndex = 0
}

function renderGrid() {
  const categories = state.categories || DEFAULT_CATS
  if (filter !== '全部' && filter !== '特别收藏' && !categories.includes(filter)) filter = '全部'
  const locations = getAllLocations()
  if (locFilter !== '全部位置' && !locations.includes(locFilter)) locFilter = '全部位置'

  const list = sortItems(state.items.filter(matchesCurrentGalleryFilter))
  const locMenuHtml = locMenuOpen
    ? `<div class="locMenu" role="menu">
        <button type="button" class="${locFilter === '全部位置' ? 'on' : ''}" data-loc="全部位置">全部位置</button>
        ${locations
          .map(
            l =>
              `<button type="button" class="${locFilter === l ? 'on' : ''}" data-loc="${esc(l)}">${esc(l)}</button>`
          )
          .join('')}
      </div>`
    : ''

  const toolbar = `
    <div class="filters">
      ${['全部', ...categories, '特别收藏']
        .map(
          f =>
            `<button class="${filter === f ? 'on' : ''}" data-filter="${esc(f)}">${
              f === '特别收藏' ? icon(5) : ''
            }${esc(f)}</button>`
        )
        .join('')}
    </div>
    <div class="subbar">
      <div class="locWrap">
        <button type="button" class="soft slim ${locFilter !== '全部位置' ? 'on' : ''}" id="locFilterBtn" aria-expanded="${locMenuOpen}">${icon(6)}<span>${esc(locFilter)}</span></button>
        ${locMenuHtml}
      </div>
      <select id="statusSelect" aria-label="按状态筛选">
        <option value="全部状态" ${statusFilter === '全部状态' ? 'selected' : ''}>全部状态</option>
        ${ITEM_STATUSES.map(
          s =>
            `<option value="${s.key}" ${statusFilter === s.key ? 'selected' : ''}>${s.badge} ${s.label}</option>`
        ).join('')}
        <option value="expiring" ${statusFilter === 'expiring' ? 'selected' : ''}>🟠 即将过期</option>
        <option value="expired" ${statusFilter === 'expired' ? 'selected' : ''}>🔴 已过期</option>
      </select>
      <select id="scopeSelect" aria-label="按成员或共享范围筛选">
        <option value="全部范围" ${scopeFilter === '全部范围' ? 'selected' : ''}>全部成员</option>
        <option value="shared" ${scopeFilter === 'shared' ? 'selected' : ''}>👨‍👩‍👧 仅家庭共享</option>
        <option value="private" ${scopeFilter === 'private' ? 'selected' : ''}>🔒 仅个人私密</option>
        ${(state.family?.members || ['我', '家人'])
          .map(
            m =>
              `<option value="owner:${esc(m)}" ${scopeFilter === `owner:${m}` ? 'selected' : ''}>成员：${esc(m)}</option>`
          )
          .join('')}
      </select>
      <select id="sortSelect" aria-label="排序方式">
        <option value="recent" ${sortBy === 'recent' ? 'selected' : ''}>默认排序</option>
        <option value="due" ${sortBy === 'due' ? 'selected' : ''}>到期时间优先</option>
        <option value="name" ${sortBy === 'name' ? 'selected' : ''}>按名称排序</option>
        <option value="loc" ${sortBy === 'loc' ? 'selected' : ''}>按位置分组</option>
        <option value="cat" ${sortBy === 'cat' ? 'selected' : ''}>按分类排序</option>
      </select>
      <div class="viewSwitch" role="group" aria-label="切换浏览模式">
        <button type="button" class="${galleryView === 'grid' ? 'on' : ''}" data-view="grid">网格</button>
        <button type="button" class="${galleryView === 'deck' ? 'on' : ''}" data-view="deck">卡堆</button>
        <button type="button" class="${galleryView === 'timeline' ? 'on' : ''}" data-view="timeline">时间轴</button>
      </div>
      ${
        galleryView === 'grid'
          ? `<div class="viewSwitch groupModeSwitch" role="group" aria-label="单卡与组合显示模式">
              <button type="button" class="${galleryGroupMode === 'single' ? 'on' : ''}" data-group-mode="single">单卡</button>
              <button type="button" class="${galleryGroupMode === 'mixed' ? 'on' : ''}" data-group-mode="mixed">混合</button>
              <button type="button" class="${galleryGroupMode === 'groups' ? 'on' : ''}" data-group-mode="groups">组合</button>
            </div>
            <button type="button" class="soft slim" id="newComboBtn">＋ 新建组合</button>`
          : ''
      }
      <button type="button" class="soft slim ${batchMode ? 'on' : ''}" id="toggleBatch">${
        batchMode ? '完成批量' : '批量管理'
      }</button>
    </div>
    ${
      batchMode
        ? `<div class="batchBar">
            <span>已选 ${selectedIds.size} 项</span>
            <button type="button" class="soft slim" id="batchAll">${
              selectedIds.size === list.length && list.length ? '取消全选' : '全选当前'
            }</button>
            <button type="button" class="primary slim" id="batchCombo" ${selectedIds.size >= 2 ? '' : 'disabled'}>组合为顺子</button>
            <button type="button" class="soft slim" id="batchMove" ${selectedIds.size ? '' : 'disabled'}>批量改位置</button>
            <button type="button" class="soft slim" id="batchCat" ${selectedIds.size ? '' : 'disabled'}>批量改分类</button>
            <button type="button" class="soft slim danger" id="batchDel" ${selectedIds.size ? '' : 'disabled'}>批量删除</button>
          </div>`
        : ''
    }`

  const album = state.album || { title: '我的收藏', subtitle: '把日常物品变成可把玩的 3D 闪卡', cover: 'aurora' }
  const coverTheme = getAlbumTheme(album.cover)
  const ach = computeAchievements(state)
  const albumBanner = `
    <div class="albumBanner" style="background:${coverTheme.grad}">
      <div>
        <div class="albumTitle">${esc(album.title)}</div>
        <div class="albumSub">${esc(album.subtitle)}</div>
      </div>
      <button type="button" class="albumPill" id="openAlbumSettings">${symbol('sparkle')} 成就 ${ach.unlockedCount}/${ach.totalCount} · 自定义封面</button>
    </div>`

  let bodyHtml = ''
  if (!list.length) {
    bodyHtml = '<p class="hint">这里还没有物品，试试其他分类或添加一件。</p>'
  } else if (galleryView === 'deck') {
    if (deckIndex >= list.length) deckIndex = 0
    if (deckIndex < 0) deckIndex = list.length - 1
    const visible = [0, 1, 2]
      .map(offset => ({ item: list[(deckIndex + offset) % list.length], offset }))
      .filter((v, idx, arr) => arr.findIndex(x => x.item.id === v.item.id) === idx)
      .reverse()
    bodyHtml = `
      <div class="deckView">
        <div class="deckStage" id="deckStage">
          ${visible.map(({ item, offset }) => `<div class="deckSlot offset-${offset}">${cardHtml(item)}</div>`).join('')}
        </div>
        <div class="deckControls">
          <button type="button" class="soft slim" id="deckPrev">← 上一张</button>
          <span class="deckCounter">${deckIndex + 1} / ${list.length}</span>
          <button type="button" class="soft slim" id="deckNext">下一张 →</button>
        </div>
      </div>`
  } else if (galleryView === 'timeline') {
    const groups = new Map()
    for (const item of list.slice(0, visibleLimit)) {
      const key = item.buy ? item.buy.slice(0, 7) : '未标注购入日期'
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(item)
    }
    const sortedKeys = [...groups.keys()].sort((a, b) => {
      if (a === '未标注购入日期') return 1
      if (b === '未标注购入日期') return -1
      return b.localeCompare(a)
    })
    bodyHtml = `<div class="timelineList">
      ${sortedKeys
        .map(
          key => `<div class="timelineGroup">
            <div class="timelineDate"><span>✦</span><b>${esc(key)}</b><small>${groups.get(key).length} 件</small></div>
            <div class="grid">${groups.get(key).map(cardHtml).join('')}</div>
          </div>`
        )
        .join('')}
    </div>`
  } else if (batchMode || galleryGroupMode === 'single') {
    const slice = list.slice(0, visibleLimit)
    bodyHtml =
      '<div class="grid">' +
      slice.map((item, idx) => cardHtml(item, idx)).join('') +
      '</div>' +
      (list.length > visibleLimit
        ? `<div class="loadMoreWrap"><button type="button" class="soft" id="loadMoreCards">加载更多（已显示 ${slice.length} / ${list.length} 件）</button></div>`
        : '')
  } else {
    const { entries, ungroupedItems } = buildCollectionDisplayEntries(list, state.groups || [], galleryGroupMode)
    const slice = entries.slice(0, visibleLimit)
    const gridCards = slice
      .map((entry, idx) =>
        entry.type === 'combo'
          ? renderComboStackCard(entry.group, entry.items, groupActiveIndex.get(entry.group.id) || 0, {
              dueThreshold: state.dueThreshold
            })
          : cardHtml(entry.item, idx)
      )
      .join('')

    const emptyGroupsBox =
      galleryGroupMode === 'groups' && !entries.length
        ? `<div class="comboEmptyBox">
            <p>当前筛选下还没有闪卡组合。把相关物品（如相机+耳机+手表）叠成顺子，查阅和携带都更顺手。</p>
            <button type="button" class="primary slim" id="emptyNewCombo">＋ 创建第一个顺子组合</button>
          </div>`
        : ''

    const ungroupedSection =
      galleryGroupMode === 'groups' && ungroupedItems.length
        ? `<details class="ungroupedDrawer">
            <summary>未编入组合的单卡（${ungroupedItems.length} 件）</summary>
            <div class="grid" style="margin-top:14px">${ungroupedItems
              .slice(0, visibleLimit)
              .map((item, idx) => cardHtml(item, idx))
              .join('')}</div>
          </details>`
        : ''

    const gestureHint =
      list.length >= 2 && (galleryGroupMode === 'mixed' || galleryGroupMode === 'groups')
        ? '<p class="gestureTip">长按或拖动卡片叠到另一张上可直接合成顺子 · 左右滑动顺子原地挑卡</p>'
        : ''

    bodyHtml =
      gestureHint +
      emptyGroupsBox +
      (gridCards ? `<div class="grid ${galleryGroupMode === 'groups' ? 'comboGrid' : ''}">${gridCards}</div>` : '') +
      (entries.length > visibleLimit
        ? `<div class="loadMoreWrap"><button type="button" class="soft" id="loadMoreCards">加载更多（已显示 ${slice.length} / ${entries.length} 项）</button></div>`
        : '') +
      ungroupedSection
  }

  $('section').innerHTML = albumBanner + toolbar + bodyHtml

  const albumBtn = $('#openAlbumSettings')
  if (albumBtn) albumBtn.onclick = () => openSettings()

  const loadMoreBtn = $('#loadMoreCards')
  if (loadMoreBtn) {
    loadMoreBtn.onclick = () => {
      visibleLimit += PAGE_CHUNK
      renderGrid()
    }
  }

  if (galleryView === 'deck' && list.length) {
    const goNext = () => {
      deckIndex = (deckIndex + 1) % list.length
      renderGrid()
    }
    const goPrev = () => {
      deckIndex = (deckIndex - 1 + list.length) % list.length
      renderGrid()
    }
    $('#deckNext').onclick = goNext
    $('#deckPrev').onclick = goPrev
    bindDeckSwipe($('#deckStage'), { onPrev: goPrev, onNext: goNext })
  }

  if (galleryView === 'grid' && !batchMode) {
    bindComboStageSwipes($('section'), {
      onStep: (gid, delta) => {
        const group = indexes.groupsById.get(gid)
        const members = resolveComboMembers(group, indexes.itemsByUid)
        if (!members.length) return
        const cur = groupActiveIndex.get(gid) || 0
        groupActiveIndex.set(gid, ((cur + delta) % members.length + members.length) % members.length)
        renderGrid()
      }
    })
    bindGridCardDragMerge($('section'), {
      enabled: galleryGroupMode === 'mixed' || galleryGroupMode === 'single',
      onMergeCards: async (sourceId, targetId) => {
        const src = findItem(sourceId)
        const dst = findItem(targetId)
        if (!src || !dst || src.id === dst.id) return
        const srcUid = src.uid || `item-${src.id}`
        const dstUid = dst.uid || `item-${dst.id}`
        const existingNames = new Set((state.groups || []).map(g => g.name))
        const comboName = suggestComboName(dst, src, existingNames)
        const newGroupId = `grp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`
        const prevGroups = (state.groups || []).map(g => ({ ...g, itemUids: [...g.itemUids] }))
        const nowIso = new Date().toISOString()
        if (galleryGroupMode === 'single') galleryGroupMode = 'mixed'
        groupActiveIndex.set(newGroupId, 0)
        await commitMutate(
          latest => {
            const stripped = (latest.groups || [])
              .map(g => ({
                ...g,
                itemUids: (g.itemUids || []).filter(u => u !== srcUid && u !== dstUid),
                updatedAt: nowIso
              }))
              .filter(g => g.itemUids.length > 0)
            return {
              ...latest,
              groups: [
                { id: newGroupId, name: comboName, desc: '', itemUids: [dstUid, srcUid], updatedAt: nowIso },
                ...stripped
              ]
            }
          },
          `✦ 已合成顺子「${comboName}」`,
          {
            undoAction: () =>
              commitMutate(
                latest => ({ ...latest, groups: prevGroups }),
                '已撤销合牌'
              )
          }
        )
      },
      onAddToCombo: async (sourceId, targetGroupId) => {
        const src = findItem(sourceId)
        const targetGroup = indexes.groupsById.get(targetGroupId)
        if (!src || !targetGroup) return
        const srcUid = src.uid || `item-${src.id}`
        if ((targetGroup.itemUids || []).includes(srcUid)) return
        const prevGroups = (state.groups || []).map(g => ({ ...g, itemUids: [...g.itemUids] }))
        const nowIso = new Date().toISOString()
        groupActiveIndex.set(targetGroupId, (targetGroup.itemUids || []).length)
        await commitMutate(
          latest => ({
            ...latest,
            groups: assignItemToGroup(latest.groups || [], srcUid, targetGroupId, nowIso)
          }),
          `✦ 「${src.name}」已加入顺子「${targetGroup.name}」`,
          {
            undoAction: () =>
              commitMutate(
                latest => ({ ...latest, groups: prevGroups }),
                '已撤销移入组合'
              )
          }
        )
      }
    })
  }

  $('#locFilterBtn').onclick = ev => {
    ev.stopPropagation()
    locMenuOpen = !locMenuOpen
    renderGrid()
  }
  document.querySelectorAll('.locMenu [data-loc]').forEach(btn => {
    btn.onclick = ev => {
      ev.stopPropagation()
      locFilter = btn.dataset.loc
      locMenuOpen = false
      visibleLimit = PAGE_CHUNK
      renderGrid()
    }
  })
  $('#statusSelect').onchange = e => {
    statusFilter = e.target.value
    visibleLimit = PAGE_CHUNK
    renderGrid()
  }
  $('#scopeSelect').onchange = e => {
    scopeFilter = e.target.value
    visibleLimit = PAGE_CHUNK
    renderGrid()
  }
  $('#sortSelect').onchange = e => {
    sortBy = e.target.value
    renderGrid()
  }
  $('#toggleBatch').onclick = () => {
    batchMode = !batchMode
    selectedIds.clear()
    renderGrid()
  }

  const newComboBtn = $('#newComboBtn')
  if (newComboBtn) newComboBtn.onclick = () => openComboCreator()
  const emptyNewCombo = $('#emptyNewCombo')
  if (emptyNewCombo) emptyNewCombo.onclick = () => openComboCreator()

  if (batchMode) {
    $('#batchAll').onclick = () => {
      if (selectedIds.size === list.length && list.length) selectedIds.clear()
      else list.forEach(a => selectedIds.add(a.id))
      renderGrid()
    }
    $('#batchCombo').onclick = () => {
      const uids = [...selectedIds]
        .map(id => findItem(id))
        .filter(Boolean)
        .map(it => it.uid || `item-${it.id}`)
      batchMode = false
      selectedIds.clear()
      openComboCreator(uids)
    }
    $('#batchMove').onclick = () => openBatchMoveModal()
    $('#batchCat').onclick = () => openBatchCatModal()
    $('#batchDel').onclick = () => removeItems(a => selectedIds.has(a.id), { skipConfirm: false })
  }

  bindAllCards()
}

function openBatchMoveModal() {
  const locations = getAllLocations()
  const targetIds = new Set(selectedIds)
  openModal(
    `批量修改位置（${targetIds.size} 件）`,
    `<form id="batchForm">
      <label>新的存放位置
        <input name="loc" list="batchLocList" required maxlength="100" placeholder="例如 书房第二层抽屉">
        <datalist id="batchLocList">${locations.map(l => `<option value="${esc(l)}">`).join('')}</datalist>
      </label>
      <button class="primary wide" type="submit">确认修改</button>
    </form>`
  )
  $('#batchForm').onsubmit = async e => {
    e.preventDefault()
    const loc = e.target.loc.value.trim()
    if (!loc) return
    const now = new Date().toISOString()
    batchMode = false
    selectedIds.clear()
    await commitMutate(
      latest => ({
        ...latest,
        items: latest.items.map(a => {
          if (!targetIds.has(a.id)) return a
          const nextHistory =
            a.loc !== loc
              ? [...(a.locHistory || []), { from: a.loc, to: loc, at: now }].slice(-30)
              : a.locHistory || []
          return { ...a, loc, locHistory: nextHistory, updatedAt: now }
        })
      }),
      `已更新 ${targetIds.size} 件物品的位置`
    )
  }
}

function openBatchCatModal() {
  const targetIds = new Set(selectedIds)
  openModal(
    `批量修改分类（${targetIds.size} 件）`,
    `<form id="batchForm">
      <label>目标分类
        <select name="cat">${state.categories.map(c => `<option>${esc(c)}</option>`).join('')}</select>
      </label>
      <button class="primary wide" type="submit">确认修改</button>
    </form>`
  )
  $('#batchForm').onsubmit = async e => {
    e.preventDefault()
    const cat = e.target.cat.value
    const now = new Date().toISOString()
    batchMode = false
    selectedIds.clear()
    await commitMutate(
      latest => ({
        ...latest,
        items: latest.items.map(a => (targetIds.has(a.id) ? { ...a, cat, updatedAt: now } : a))
      }),
      `已将 ${targetIds.size} 件物品移至「${cat}」`
    )
  }
}

function renderNotesSection() {
  renderNotesPage($('section'), {
    state,
    indexes,
    noteQuery,
    noteOnlyTodo,
    toast,
    onChangeQuery: val => {
      noteQuery = val
      renderNotesSection()
      const restored = $('#noteSearch')
      if (restored) {
        restored.focus()
        restored.setSelectionRange(noteQuery.length, noteQuery.length)
      }
    },
    onToggleTodoOnly: () => {
      noteOnlyTodo = !noteOnlyTodo
      renderNotesSection()
    }
  })
}

function render() {
  if (page !== 'spaces') destroyActiveRoom3D()
  applyTheme()
  const { items, notes } = state
  const threshold = state.dueThreshold || 30
  const soon = items
    .map(a => {
      const st = a.status || 'normal'
      if (st === 'used' || st === 'archived') return null
      const exp = getEffectiveExpiry(a, threshold)
      if (!exp.date) return null
      const diff = days(exp.date)
      if (diff > exp.threshold) return null
      return { item: a, exp, diff }
    })
    .filter(Boolean)
    .sort((a, b) => a.diff - b.diff)

  $('nav').innerHTML = NAV_TABS.map(t => {
    const isActive = String(page) === t.id
    const badge = t.id === '1' && soon.length ? `<small>${soon.length}</small>` : ''
    return `<button ${isActive ? 'aria-current="page"' : ''} class="${isActive ? 'on' : ''}" data-page="${t.id}">${icon(t.iconIndex)}<span>${t.label}</span>${badge}</button>`
  }).join('')

  const addLabel = page === 2 ? '新建备忘' : page === 'spaces' ? '新建空间' : '添加物品'
  $('#add').innerHTML = icon(3) + addLabel

  const headerTitle =
    page === 'home'
      ? ''
      : page === 0
      ? `<h1>收藏册<small>${items.length} 件物品</small></h1>`
      : page === 'spaces'
      ? `<h1>空间管理<small>${(state.spaces || []).length} 个空间</small></h1>`
      : page === 1
      ? `<h1>到期提醒<small>${threshold} 天内及已过期</small></h1>`
      : `<h1>备忘录<small>${notes.filter(n => !n.done).length} 项待办</small></h1>`

  main.dataset.page = String(page)
  main.innerHTML = `
    ${page === 'home' ? '' : renderMigrationBanner()}
    ${
      headerTitle
        ? `<div class="title">
            ${headerTitle}
            ${
              page === 0
                ? `<div class="search">${icon(4)}<input type="search" placeholder="搜索物品、位置、分类或备注" value="${esc(query)}"><button type="button" class="voiceBtn" id="galleryVoiceBtn" aria-label="语音搜索" title="语音搜索">${symbol('mic')}</button></div>`
                : ''
            }
          </div>`
        : ''
    }
    ${
      page === 1 || page === 2
        ? '<p class="pageHint">可在「数据与设置」开启系统提醒或导出日历</p>'
        : ''
    }
    <section></section>
    ${page === 'home' ? renderMigrationBanner() : ''}
    <footer>
      <span>${state.privacyMode === 'cloud' ? '本地优先 · 云端扩展已启' : '🔒 纯本地隐私存储'}</span>
      <button type="button" id="openSettings">${icon(8)}数据与设置</button>
      ${items.some(a => a.demo) ? '<button type="button" id="clear">清除示例物品</button>' : ''}
    </footer>`

  const dismissBtn = $('#dismissBanner')
  if (dismissBtn) {
    dismissBtn.onclick = () => {
      migrationBannerDismissed = true
      render()
    }
  }
  const quickExport = $('#quickExportMigrate')
  if (quickExport) {
    quickExport.onclick = async () => {
      const payload = await buildBackupPayload(state, { includeMeshes: false })
      triggerDownload(
        new Blob([JSON.stringify(payload)], { type: 'application/json' }),
        defaultBackupFilename()
      )
      toast('迁移备份包已导出，可在 127.0.0.1 页面导入')
    }
  }
  const openFromBanner = $('#openSettingsFromBanner')
  if (openFromBanner) openFromBanner.onclick = () => openSettings()

  if (page === 'home') {
    renderHomeDashboard(soon)
  } else if (page === 0) {
    $('.search input').oninput = e => {
      query = e.target.value
      visibleLimit = PAGE_CHUNK
      renderGrid()
    }
    bindVoiceButton($('#galleryVoiceBtn'), text => {
      query = text
      const input = $('.search input')
      if (input) input.value = text
      renderGrid()
    })
    renderGrid()
  } else if (page === 'spaces') {
    renderSpacesPage($('section'), {
      modal,
      getState: () => state,
      openModal,
      cardHtml,
      bindAllCards,
      toast,
      onMutate: commitMutate,
      onOpenItem: id => openDetail(findItem(id)),
      onAddItemInSpace: (spaceId, path) => openEditModal({ spaceId, loc: path })
    })
  } else if (page === 1) {
    renderRemindersPage($('section'), soon, {
      state,
      toast,
      onOpenSettings: () => openSettings(),
      onOpenRestock: () => openRestock()
    })
  } else {
    renderNotesSection()
  }
}

async function removeItems(predicate, { skipConfirm = false } = {}) {
  const targets = state.items.filter(predicate)
  if (!targets.length) return
  if (
    !skipConfirm &&
    !confirm(`确认删除这 ${targets.length} 件物品？关联备忘会保留，删除后可立即撤销。`)
  ) {
    return
  }

  const bundles = new Map()
  for (const item of targets) bundles.set(item.id, await snapshotItemBundle(item.id))
  const targetIds = new Set(targets.map(t => t.id))
  const targetUids = new Set(targets.map(t => t.uid || `item-${t.id}`))
  const removedPins = new Map(state.spaces.map(sp => [sp.id, (sp.pins || []).filter(pin => targetIds.has(pin.itemId))]))
  const removedGroups = (state.groups || [])
    .filter(g => (g.itemUids || []).some(u => targetUids.has(u)))
    .map(g => ({ ...g, itemUids: [...(g.itemUids || [])] }))
  const noteLinkMap = new Map()
  for (const n of state.notes) {
    if (targetIds.has(n.link)) noteLinkMap.set(n.id, n.link)
  }

  batchMode = false
  selectedIds.clear()

  await commitMutate(
    latest => ({
      ...latest,
      items: latest.items.filter(a => !targetIds.has(a.id)),
      notes: latest.notes.map(n => (targetIds.has(n.link) ? { ...n, link: 0, updatedAt: new Date().toISOString() } : n))
    }),
    `已删除 ${targets.length} 件物品`,
    {
      undoAction: async () => {
        updateStateRef(await restoreItemsWithBundles(targets, noteLinkMap, bundles, removedPins, removedGroups))
        syncAllNotifications(state)
        render()
        toast('已恢复删除的物品')
      }
    }
  )
}

function openQuickAdd() {
  openQuickAddModal({
    modal,
    getState: () => state,
    openModal,
    toast,
    onCommitMutate: async (mutator, msg, opts) => {
      page = 0
      filter = '全部'
      statusFilter = '全部状态'
      scopeFilter = '全部范围'
      locFilter = '全部位置'
      query = ''
      return commitMutate(mutator, msg, opts)
    },
    onSwitchFullEdit: draft => openEditModal(draft)
  })
}

function openBatchCapture() {
  openBatchCaptureModal({
    modal,
    getState: () => state,
    openModal,
    toast,
    onStateUpdated: (newState, msg) => {
      updateStateRef(newState)
      syncAllNotifications(state)
      page = 0
      filter = '全部'
      statusFilter = '全部状态'
      scopeFilter = '全部范围'
      locFilter = '全部位置'
      query = ''
      render()
      toast(msg)
    }
  })
}

function openFinder(item) {
  if (!item) return
  openItemFinderModal(item, {
    modal,
    getState: () => state,
    openModal,
    toast,
    onCommitMutate: commitMutate,
    onOpenDetail: it => openDetail(findItem(it.id) || it)
  })
}

async function adjustItemQty(itemId, delta, reopenCard = false) {
  const nowIso = new Date().toISOString()
  const next = await commitMutate(
    latest => ({
      ...latest,
      items: latest.items.map(x => {
        if (x.id !== itemId) return x
        const nextQty = Math.max(0, Math.round(Number(x.qty ?? 1)) + delta)
        const nextStatus =
          nextQty === 0
            ? 'used'
            : x.status === 'used' && nextQty > 0
            ? 'normal'
            : x.status || 'normal'
        return { ...x, qty: nextQty, status: nextStatus, updatedAt: nowIso }
      })
    }),
    '',
    { keepModal: true }
  )
  if (reopenCard && next) {
    const updated = findItem(itemId)
    if (updated) {
      openDetail(updated)
      modal.querySelector('#flip')?.click()
    }
  }
}

async function refillItemQty(itemId) {
  const nowIso = new Date().toISOString()
  await commitMutate(
    latest => ({
      ...latest,
      items: latest.items.map(x => {
        if (x.id !== itemId) return x
        const targetQty = Math.max(Number(x.minQty || 1) + 1, Number(x.qty || 0) + 1)
        return {
          ...x,
          qty: targetQty,
          status: x.status === 'used' ? 'normal' : x.status || 'normal',
          updatedAt: nowIso
        }
      })
    }),
    '已补足库存',
    { keepModal: true }
  )
}

function openRestock() {
  openRestockModal({
    modal,
    getState: () => state,
    openModal,
    toast,
    onAdjustQty: (id, delta) => adjustItemQty(id, delta, false),
    onRestockItem: id => refillItemQty(id),
    onOpenItem: id => openDetail(findItem(id))
  })
}

function openComboCreator(preselectedUids = [], editGroup = null) {
  openComboEditorModal(
    {
      modal,
      getState: () => state,
      openModal,
      onCommitMutate: commitMutate,
      toast,
      onAfterSave: groupId => {
        groupActiveIndex.set(groupId, 0)
        if (galleryGroupMode === 'single') galleryGroupMode = 'mixed'
        if (page === 0) renderGrid()
      }
    },
    { editGroup, preselectedUids }
  )
}

function openComboItem3d(groupId, members, startIdx) {
  const len = members.length
  if (!len) return
  const idx = ((startIdx % len) + len) % len
  groupActiveIndex.set(groupId, idx)
  const target = findItem(members[idx].id) || members[idx]
  openDetail(
    target,
    len > 1
      ? {
          index: idx,
          total: len,
          step: delta => openComboItem3d(groupId, members, idx + delta)
        }
      : null
  )
}

function openComboModal(groupId) {
  openComboFanModal(groupId, {
    modal,
    getState: () => state,
    openModal,
    getActiveIdx: id => groupActiveIndex.get(id) || 0,
    setActiveIdx: (id, idx) => groupActiveIndex.set(id, idx),
    onOpenItemInCombo: (gid, members, idx) => openComboItem3d(gid, members, idx),
    onFindItem: item => openFinder(item),
    onEditGroup: group => openComboCreator([], group),
    onCommitMutate: commitMutate,
    toast
  })
}

function openDetail(a, customSequence = null) {
  if (!a) return
  // Follow the visible order, including filters, search and the favorites shelf.
  const ids = Array.from(main.querySelectorAll('.grid .open[data-show]'), el => Number(el.dataset.show))
  const index = ids.indexOf(a.id)
  const sequence =
    customSequence ||
    (index >= 0 && ids.length > 1
      ? {
          index,
          total: ids.length,
          step: delta => openDetail(findItem(ids[(index + delta + ids.length) % ids.length]))
        }
      : null)
  openCardViewer(a, {
    sequence,
    modal,
    state,
    motion,
    openModal,
    toast,
    onEdit: item => openEditModal(item),
    onFind: item => openFinder(item),
    onAdjustQty: (id, delta, reopen) => adjustItemQty(id, delta, reopen),
    onBind: item => openNoteModal({ link: item.id }),
    onRemove: item => removeItems(x => x.id === item.id, { skipConfirm: true }),
    onMarkOpened: async item => {
      const todayStr = date()
      const defaultPao = item.paoMonths > 0 ? item.paoMonths : item.cat === '美妆' ? 12 : 6
      const next = await commitMutate(
        latest => ({
          ...latest,
          items: latest.items.map(x =>
            x.id === item.id
              ? { ...x, opened: true, openedAt: todayStr, paoMonths: defaultPao, updatedAt: new Date().toISOString() }
              : x
          )
        }),
        `已标记今日开封（开封期 ${defaultPao} 个月）`
      )
      const updated = next ? findItem(item.id) : null
      if (updated) openDetail(updated)
    }
  })
}

function openEditModal(a = {}) {
  return openItemEditorModal(a, {
    modal,
    getState: () => state,
    setState: s => updateStateRef(s),
    getAllLocations,
    coarsePointer,
    openModal,
    onSavedItem: async ({ isEdit, item, mediaChanges, wasRecognizing, groupId }) => {
      if (!isEdit) {
        if (page !== 'spaces') page = 0
        filter = '全部'
        statusFilter = '全部状态'
        scopeFilter = '全部范围'
        locFilter = '全部位置'
        query = ''
      } else if (
        (page === 0 && !matchesCurrentGalleryFilter(item)) ||
        (page === 'home' && query.trim() && !itemMatchesSearch(item, query.trim().toLowerCase()))
      ) {
        filter = '全部'
        statusFilter = '全部状态'
        scopeFilter = '全部范围'
        locFilter = '全部位置'
        query = ''
      }
      await commitMutate(
        latest => {
          const nextGroups =
            groupId !== undefined
              ? assignItemToGroup(latest.groups || [], item.uid, groupId, item.updatedAt)
              : latest.groups || []
          if (!isEdit) {
            item.id = mediaChanges.id = latest.next
            return { ...latest, next: latest.next + 1, groups: nextGroups, items: [item, ...latest.items] }
          }
          return { ...latest, groups: nextGroups, items: latest.items.map(x => x.id === item.id ? item : x) }
        },
        isEdit
          ? wasRecognizing
            ? '卡片已保存（识别未完成，可稍后重新识别）'
            : '卡片已保存'
          : '✦  新卡已入册',
        { added: !isEdit, mediaChanges }
      )
    }
  })
}

function openNoteModal(n = {}, keepHome = false) {
  openNoteEditorModal(n, {
    modal,
    state,
    openModal,
    onDeleteNote: deleted => {
      const deletedCopy = { ...deleted }
      commitMutate(
        latest => ({ ...latest, notes: latest.notes.filter(x => x.id !== deleted.id) }),
        '已删除备忘',
        {
          undoAction: () =>
            commitMutate(
              latest => ({
                ...latest,
                notes: latest.notes.some(x => x.id === deletedCopy.id)
                  ? latest.notes
                  : [deletedCopy, ...latest.notes]
              }),
              '已恢复备忘'
            )
        }
      )
    },
    onSaveNote: entry => {
      if (!keepHome) page = 2
      commitMutate(
        latest => ({
          ...latest,
          notes: [entry, ...latest.notes.filter(x => x.id !== entry.id)]
        }),
        '备忘已保存'
      )
    }
  })
}

function openSettings() {
  openSettingsModal({
    modal,
    getState: () => state,
    openModal,
    toast,
    onStateReplaced: (newState, msg) => {
      updateStateRef(newState)
      syncAllNotifications(state)
      page = 'home'
      filter = '全部'
      statusFilter = '全部状态'
      scopeFilter = '全部范围'
      locFilter = '全部位置'
      query = ''
      if (modal.open) modal.close()
      render()
      toast(msg)
    },
    onMutate: commitMutate
  })
}

async function syncFromOtherTabs() {
  if (!state) return
  try {
    const fresher = await reloadIfChanged(state.rev)
    if (!fresher) return
    updateStateRef(fresher)
    if (!modal.open || modal.classList.contains('viewer')) render()
  } catch {
    // ignore transient IDB read error
  }
}

subscribeSync(() => syncFromOtherTabs())
window.addEventListener('focus', () => syncFromOtherTabs())
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) syncFromOtherTabs()
})

document.addEventListener('keydown', e => {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || modal.open ||
      e.target.closest('input,select,textarea,[contenteditable]')) return
  const input = $('main input[type=search]')
  if (input) {
    e.preventDefault()
    input.focus()
    input.select()
  }
})

document.addEventListener('click', e => {
  if (locMenuOpen && !e.target.closest('.locWrap')) {
    locMenuOpen = false
    if (page === 0 && state) renderGrid()
  }
  const b = e.target.closest('button')
  if (!b || !state) return
  const d = b.dataset

  if (b.id === 'add') {
    if (page === 2) openNoteModal()
    else if (page === 'spaces') {
      openSpaceFormModal({ modal, getState: () => state, openModal, onMutate: commitMutate })
    } else openEditModal()
  } else if (b.id === 'clear') {
    removeItems(x => x.demo, { skipConfirm: false })
  } else if (b.id === 'openSettings' || b.id === 'settingsBtn') {
    openSettings()
  } else if (b.id === 'themeBtn') {
    const currentResolved = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
    const nextTheme = currentResolved === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    commitMutate(
      latest => ({ ...latest, theme: nextTheme }),
      nextTheme === 'dark' ? '已切换深色模式' : '已切换浅色模式',
      { keepModal: true }
    )
  } else if (d.page !== undefined) {
    if (page === 'home' && d.page === '0') {
      query = ''
      resetGalleryFilters()
    } else if (d.page === 'home') {
      query = ''
      showHomeFavorites = false
    }
    page = d.page === 'home' || d.page === 'spaces' ? d.page : Number(d.page)
    batchMode = false
    locMenuOpen = false
    visibleLimit = PAGE_CHUNK
    selectedIds.clear()
    render()
    window.scrollTo(0, 0)
  } else if (d.view !== undefined) {
    galleryView = d.view
    if (galleryView !== 'grid') {
      batchMode = false
      selectedIds.clear()
    }
    renderGrid()
  } else if (d.groupMode !== undefined) {
    galleryGroupMode = d.groupMode
    if (galleryGroupMode !== 'single') {
      batchMode = false
      selectedIds.clear()
    }
    visibleLimit = PAGE_CHUNK
    renderGrid()
  } else if (d.comboStep !== undefined) {
    const gid = d.comboStep
    const delta = Number(d.delta || 1)
    const group = indexes.groupsById.get(gid)
    const members = resolveComboMembers(group, indexes.itemsByUid)
    if (members.length) {
      const cur = groupActiveIndex.get(gid) || 0
      groupActiveIndex.set(gid, ((cur + delta) % members.length + members.length) % members.length)
      renderGrid()
    }
  } else if (d.comboPick !== undefined) {
    groupActiveIndex.set(d.comboPick, Number(d.comboIndex || 0))
    renderGrid()
  } else if (d.comboLayer !== undefined) {
    const gid = d.comboId
    const idx = Number(d.comboLayer)
    if (b.classList.contains('isFront')) {
      openComboModal(gid)
    } else {
      groupActiveIndex.set(gid, idx)
      renderGrid()
    }
  } else if (d.openCombo !== undefined) {
    openComboModal(d.openCombo)
  } else if (d.combo3d !== undefined) {
    const gid = d.combo3d
    const itemId = Number(d.itemId)
    const group = indexes.groupsById.get(gid)
    const members = resolveComboMembers(group, indexes.itemsByUid)
    const idx = Math.max(0, members.findIndex(m => m.id === itemId))
    openComboItem3d(gid, members, idx)
  } else if (d.filter !== undefined) {
    filter = d.filter
    visibleLimit = PAGE_CHUNK
    renderGrid()
  } else if (d.pick !== undefined) {
    const id = Number(d.pick)
    if (selectedIds.has(id)) selectedIds.delete(id)
    else selectedIds.add(id)
    renderGrid()
  } else if (d.show !== undefined) {
    if (batchMode && page === 0 && !modal.open) {
      const id = Number(d.show)
      if (selectedIds.has(id)) selectedIds.delete(id)
      else selectedIds.add(id)
      renderGrid()
    } else {
      openDetail(findItem(d.show))
    }
  } else if (d.fav !== undefined) {
    hapticTap('light')
    const id = Number(d.fav)
    commitMutate(
      latest => ({
        ...latest,
        items: latest.items.map(a =>
          a.id === id ? { ...a, fav: !a.fav, updatedAt: new Date().toISOString() } : a
        )
      }),
      '',
      { keepModal: true }
    )
  } else if (d.markUsed !== undefined) {
    const id = Number(d.markUsed)
    const prevItem = findItem(id)
    const prevStatus = prevItem?.status || 'normal'
    const prevHistLen = Array.isArray(prevItem?.statusHistory) ? prevItem.statusHistory.length : 0
    commitMutate(
      latest => ({
        ...latest,
        items: latest.items.map(a =>
          a.id === id ? { ...a, status: 'used', updatedAt: new Date().toISOString() } : a
        )
      }),
      '已标记为「已用完」',
      {
        keepModal: true,
        undoAction: () =>
          commitMutate(
            latest => ({
              ...latest,
              items: latest.items.map(a =>
                a.id === id
                  ? {
                      ...a,
                      status: prevStatus,
                      statusHistory: Array.isArray(a.statusHistory)
                        ? a.statusHistory.slice(0, prevHistLen)
                        : [],
                      updatedAt: new Date().toISOString()
                    }
                  : a
              )
            }),
            '已撤销状态修改',
            { allowStatusHistoryOverride: true }
          )
      }
    )
  } else if (d.markReturned !== undefined) {
    const id = Number(d.markReturned)
    const prev = findItem(id)
    commitMutate(
      latest => ({
        ...latest,
        items: latest.items.map(a =>
          a.id === id
            ? { ...a, status: 'normal', lentTo: '', returnBy: '', updatedAt: new Date().toISOString() }
            : a
        )
      }),
      '已标记为归还',
      {
        keepModal: true,
        undoAction: () =>
          prev
            ? commitMutate(
                latest => ({
                  ...latest,
                  items: latest.items.map(a =>
                    a.id === id
                      ? {
                          ...a,
                          status: 'lent',
                          lentTo: prev.lentTo,
                          returnBy: prev.returnBy,
                          updatedAt: new Date().toISOString()
                        }
                      : a
                  )
                }),
                '已恢复借出状态'
              )
            : null
      }
    )
  } else if (d.note !== undefined) {
    openNoteModal(state.notes.find(n => n.id === Number(d.note)), Boolean(b.closest('.homeRail')))
  } else if (d.toggle !== undefined) {
    const id = Number(d.toggle)
    const target = state.notes.find(n => n.id === id)
    if (target && !target.done && target.repeat && target.repeat !== 'none') {
      const nextWhen = advanceRepeatDateTime(target.when, target.repeat)
      const nextId = Date.now() + Math.floor(Math.random() * 1000) + 1
      const nextUid = `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`
      const nowIso = new Date().toISOString()
      const nextNote = {
        ...target,
        id: nextId,
        uid: nextUid,
        spawnedNoteUid: '',
        updatedAt: nowIso,
        done: false,
        when: nextWhen
      }
      commitMutate(
        latest => ({
          ...latest,
          notes: [
            nextNote,
            ...latest.notes.map(n =>
              n.id === id ? { ...n, done: true, spawnedNoteUid: nextUid, updatedAt: nowIso } : n
            )
          ]
        }),
        `已完成，已生成下次重复备忘（${nextWhen.replace('T', ' ')}）`,
        {
          keepModal: true,
          undoAction: () =>
            commitMutate(
              latest => ({
                ...latest,
                notes: latest.notes
                  .filter(n => n.id !== nextId && n.uid !== nextUid)
                  .map(n =>
                    n.id === id
                      ? { ...n, done: false, spawnedNoteUid: '', updatedAt: new Date().toISOString() }
                      : n
                  )
              }),
              '已撤销本次完成'
            )
        }
      )
    } else if (target && target.done && target.spawnedNoteUid) {
      const spawnedUid = target.spawnedNoteUid
      commitMutate(
        latest => ({
          ...latest,
          notes: latest.notes
            .filter(n => !(n.uid === spawnedUid && !n.done))
            .map(n =>
              n.id === id
                ? { ...n, done: false, spawnedNoteUid: '', updatedAt: new Date().toISOString() }
                : n
            )
        }),
        '已撤销本次完成并移除自动生成的下次备忘',
        { keepModal: true }
      )
    } else {
      commitMutate(
        latest => ({
          ...latest,
          notes: latest.notes.map(n =>
            n.id === id ? { ...n, done: !n.done, updatedAt: new Date().toISOString() } : n
          )
        }),
        '',
        { keepModal: true }
      )
    }
  }
})

installGlobalErrorBoundary({
  onEmergencyBackup: async () => {
    if (!state) return
    const payload = await buildBackupPayload(state, { includeMeshes: false })
    triggerDownload(
      new Blob([JSON.stringify(payload)], { type: 'application/json' }),
      `mythings-emergency-${date()}.json`
    )
  }
})

let today = date()
setInterval(() => {
  if (!state) return
  if (date() !== today) {
    today = date()
    render()
    syncAllNotifications(state)
  } else if (state.notificationsEnabled && !isNativeCapacitor()) syncAllNotifications(state)
}, 30000)

loadAndMigrateState()
  .then(loaded => {
    updateStateRef(loaded)
    const params = new URLSearchParams(location.search)
    const pParam = params.get('page')
    const spParam = params.get('space')
    if (spParam) {
      setActiveSpace(spParam)
      page = 'spaces'
    } else if (pParam === 'spaces' || pParam === 'home') page = pParam
    else if (pParam === '0' || pParam === '1' || pParam === '2') page = Number(pParam)
    render()
    if (params.get('action') === 'add') openEditModal()
    registerPwaServiceWorker()
    registerNativeBackButton(() => {
      if (modal.open) modal.close()
      else if (page !== 'home') {
        page = 'home'
        render()
      }
    })
    syncAllNotifications(state)
  })
  .catch(() => {
    main.textContent = '请允许浏览器使用本地存储后重试'
  })
