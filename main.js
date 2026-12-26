import { computeAchievements, getAlbumTheme } from './src/achievements'
import {
  buildBackupPayload,
  defaultBackupFilename,
  triggerDownload
} from './src/backup'
import { openBatchCaptureModal } from './src/components/batchCapture'
import { openItemFinderModal } from './src/components/finder'
import { openItemEditorModal } from './src/components/itemEditor'
import { openQuickAddModal } from './src/components/quickAdd'
import { computeRestockList, openRestockModal } from './src/components/restock'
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
  registerNativeBackButton,
  registerPwaServiceWorker
} from './src/native'
import { QUICK_NL_PROMPTS, answerInventoryQuery, isNaturalLanguageQuery } from './src/nlsearch'
import { checkAndDispatchNotifications, syncAllNotifications } from './src/notify'
import { openNoteEditorModal, renderNotesPage } from './src/pages/notes'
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
  due,
  esc,
  getEffectiveExpiry,
  getEffectiveStatus,
  getRepeatMeta,
  getSpacePath,
  icon,
  timeGreeting
} from './src/utils'
import { bindShine, itemImageSrc, itemTheme, openCardViewer, renderArt } from './src/viewer'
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
let deckIndex = 0
let visibleLimit = PAGE_CHUNK
let query = ''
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

function toast(message, undoAction = null) {
  clearTimeout(toastTimer)
  pendingUndo = undoAction
  toastEl.replaceChildren()
  if (!message) return
  const span = document.createElement('span')
  span.textContent = message
  toastEl.append(span)
  if (undoAction) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'undoBtn'
    btn.textContent = '撤销'
    btn.onclick = async () => {
      const fn = pendingUndo
      pendingUndo = null
      clearTimeout(toastTimer)
      toastEl.replaceChildren()
      if (fn) await fn()
    }
    toastEl.append(btn)
  }
  toastTimer = setTimeout(
    () => {
      pendingUndo = null
      toastEl.replaceChildren()
    },
    undoAction ? 6500 : 2800
  )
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
  modal.onclose = null
  modal.classList.remove('viewer')
  modal.innerHTML = `<div class="row between"><h2>${esc(title)}</h2><button aria-label="关闭" id="close">${icon(7)}</button></div>${html}`
  $('#close').onclick = () => modal.close()
  modal.showModal()
  modal.scrollTop = 0
}

modal.addEventListener('click', e => {
  if (e.target === modal) modal.close()
})

async function commitMutate(mutator, message = '', options = {}) {
  const {
    added = false,
    mediaChanges = null,
    spaceMediaChange = null,
    keepModal = false,
    undoAction = null
  } = options
  try {
    updateStateRef(await mutateState(mutator, { mediaChanges, spaceMediaChange }))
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
    btn.textContent = resolved === 'dark' ? '☀️' : '🌙'
    btn.title = resolved === 'dark' ? '切换浅色模式' : '切换深色模式'
  }
}

colorSchemeDark.addEventListener('change', () => applyTheme())

function cardHtml(a) {
  const checked = selectedIds.has(a.id)
  const isBatch = batchMode && page === 0
  return `<article class="card ${a.finish || 'prism'} ${isBatch && checked ? 'picked' : ''}" style="${itemTheme(a)}">
    <div class="face">
      <button class="open" data-show="${a.id}">
        <div class="serial"><b>✦</b> #${String(a.id).padStart(4, '0')}</div>
        ${renderArt(a, { preferFull: false, dueThreshold: state.dueThreshold })}
        <div class="name">${esc(a.name)}</div>
        <span class="loc">${icon(6)}${esc(a.loc)}</span>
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
  const todoNotes = state.notes
    .filter(n => !n.done)
    .sort((a, b) => (a.when || 'z').localeCompare(b.when || 'z'))
  const specialItems = state.items.filter(i => i.status === 'lent' || i.status === 'lost')
  const restock = computeRestockList(state)
  const attentionCount = soon.length + todoNotes.length + specialItems.length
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
                    <span>✨ 智能查物回答</span>
                    <div class="row" style="margin:0">
                      ${matched[0] ? `<button type="button" class="primary slim" id="nlFindFirst">🧭 立即寻找</button>` : ''}
                      <button type="button" class="soft slim" id="clearHomeQuery">清除</button>
                    </div>
                  </div>
                  <p class="nlText">${esc(nl.answer)}</p>
                </div>`
              : `<div class="row between">
                  <h3>🔍 搜索结果（${matched.length}）</h3>
                  <div class="row" style="margin:0">
                    ${matched[0] ? `<button type="button" class="primary slim" id="nlFindFirst">🧭 寻找首个结果</button>` : ''}
                    <button type="button" class="soft slim" id="goGallerySearch">在收藏册中筛选 →</button>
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

  const recentCards = state.items.slice(0, 4)
  const topSpaces = (state.spaces || []).filter(s => !s.parentId).slice(0, 6)

  $('section').innerHTML = `
    <div class="homeHero">
      <div class="homeHeroTop">
        <div>
          <h2>${timeGreeting()} 👋</h2>
          <p class="heroSub">${
            attentionCount
              ? `今天有 <b>${attentionCount}</b> 件事情需要关注`
              : '一切井井有条，今天没有紧急提醒'
          }</p>
        </div>
        <div class="search homeSearch">
          ${icon(4)}
          <input type="search" id="homeSearchInput" placeholder="搜物品，或直接问：耳机在哪？哪些化妆品下个月过期？" value="${esc(query)}">
          <button type="button" class="voiceBtn" id="homeVoiceBtn" aria-label="语音搜索" title="语音搜索">🎙️</button>
        </div>
      </div>
      ${
        !q
          ? `<div class="quickActionRow">
              <button type="button" class="primary slim" id="homeQuickAdd">⚡ 5 秒快速记录</button>
              <button type="button" class="soft slim" id="homeBatchCapture">📷 连续拍照批量入库</button>
              <button type="button" class="soft slim" id="homeRestockBtn">🛒 补货清单${
                restock.needCount ? ` (${restock.needCount})` : ''
              }</button>
              <button type="button" class="soft slim" id="homeReportBtn">📊 年度报告</button>
            </div>
            <div class="nlPrompts">
              ${QUICK_NL_PROMPTS.map(
                prompt => `<button type="button" class="promptChip" data-nl-prompt="${esc(prompt)}">${esc(prompt)}</button>`
              ).join('')}
            </div>`
          : ''
      }
    </div>

    ${searchResultsHtml}

    <div class="statGrid">
      <button type="button" class="statCard" data-page="0">
        <span class="statNum">${state.items.length}</span>
        <span class="statLabel">全部物品</span>
      </button>
      <button type="button" class="statCard warn" data-page="1">
        <span class="statNum">${soon.length}</span>
        <span class="statLabel">即将过期</span>
      </button>
      <button type="button" class="statCard accent" data-page="2">
        <span class="statNum">${todoNotes.length}</span>
        <span class="statLabel">待办事项</span>
      </button>
    </div>

    ${
      !q
        ? `<div class="homeBlock">
            <div class="row between">
              <h3>✦ 最近收藏</h3>
              <button type="button" class="soft slim" data-page="0">查看全部收藏册 →</button>
            </div>
            ${
              recentCards.length
                ? `<div class="grid">${recentCards.map(cardHtml).join('')}</div>`
                : '<p class="hint">还没有收藏物品，点击右上角「添加物品」制作第一张闪卡吧。</p>'
            }
          </div>`
        : ''
    }

    <div class="homeColumns">
      <div class="homeBlock">
        <div class="row between">
          <h3>⏳ 即将过期</h3>
          <button type="button" class="soft slim" data-page="1">全部 (${soon.length})</button>
        </div>
        ${
          soon.length
            ? soon
                .slice(0, 4)
                .map(
                  ({ item: a, exp }) => `<div class="entry compact">
                    <button data-show="${a.id}">
                      <img loading="lazy" decoding="async" src="${itemImageSrc(a)}">
                      <span>${esc(a.name)}<small>${esc(a.loc)} · ${
                    exp.source === 'pao' ? '开封到期 ' : ''
                  }${exp.date}</small></span>
                    </button>
                    <span class="danger">${due(exp.date)}</span>
                  </div>`
                )
                .join('')
            : '<p class="hint">暂无临期或过期物品</p>'
        }
      </div>

      <div class="homeBlock">
        <div class="row between">
          <h3>📝 待办备忘</h3>
          <button type="button" class="soft slim" data-page="2">全部 (${todoNotes.length})</button>
        </div>
        ${
          todoNotes.length
            ? todoNotes
                .slice(0, 4)
                .map(n => {
                  const rep = getRepeatMeta(n.repeat)
                  return `<div class="entry compact">
                    <button data-note="${n.id}">
                      <span>○ ${esc(n.text)}${
                        rep.key !== 'none' ? `<em class="repeatBadge">🔁 ${rep.label}</em>` : ''
                      }<small>${n.when ? esc(n.when.replace('T', ' ')) : '无计划时间'}</small></span>
                    </button>
                    <button class="soft slim" data-toggle="${n.id}">完成</button>
                  </div>`
                })
                .join('')
            : '<p class="hint">没有待办备忘，生活轻松自在</p>'
        }
      </div>
    </div>

    ${
      specialItems.length
        ? `<div class="homeBlock">
            <h3>📌 状态关注（借出 / 找不到）</h3>
            <div class="subSpaceChips">
              ${specialItems
                .map(
                  it => `<button type="button" class="spaceChip" data-show="${it.id}">
                    <span>${it.status === 'lent' ? '🟡' : '❓'}</span>
                    <b>${esc(it.name)}</b>
                    <small>${
                      it.status === 'lent'
                        ? it.lentTo
                          ? `借给 ${esc(it.lentTo)}`
                          : '已借出'
                        : '找不到'
                    }</small>
                  </button>`
                )
                .join('')}
            </div>
          </div>`
        : ''
    }

    <div class="homeBlock">
      <div class="row between">
        <h3>🏠 我的空间</h3>
        <div class="row wrapRow" style="margin:0">
          <button type="button" class="primary slim" id="enterRoom3dHome">🧊 3D 虚拟房间</button>
          <button type="button" class="soft slim" data-page="spaces">空间管理 →</button>
        </div>
      </div>
      <div class="subSpaceChips">
        ${topSpaces
          .map(
            s => `<button type="button" class="spaceChip" data-jump-space="${esc(s.id)}">
              <span>${esc(s.icon)}</span>
              <b>${esc(s.name)}</b>
            </button>`
          )
          .join('')}
      </div>
    </div>`

  bindAllCards()

  const homeSearch = $('#homeSearchInput')
  homeSearch.oninput = e => {
    query = e.target.value
    renderHomeDashboard(soon)
    const restored = $('#homeSearchInput')
    if (restored) {
      restored.focus()
      restored.setSelectionRange(query.length, query.length)
    }
  }
  bindVoiceButton($('#homeVoiceBtn'), text => {
    query = text
    renderHomeDashboard(soon)
  })

  const clearHomeQuery = $('#clearHomeQuery')
  if (clearHomeQuery) {
    clearHomeQuery.onclick = () => {
      query = ''
      renderHomeDashboard(soon)
    }
  }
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

  document.querySelectorAll('[data-nl-prompt]').forEach(btn => {
    btn.onclick = () => {
      query = btn.dataset.nlPrompt
      renderHomeDashboard(soon)
    }
  })
  const goGallery = $('#goGallerySearch')
  if (goGallery) {
    goGallery.onclick = () => {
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
      <button type="button" class="albumPill" id="openAlbumSettings">🏆 成就 ${ach.unlockedCount}/${ach.totalCount} · 自定义封面</button>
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
  } else {
    const slice = list.slice(0, visibleLimit)
    bodyHtml =
      '<div class="grid">' +
      slice.map(cardHtml).join('') +
      '</div>' +
      (list.length > visibleLimit
        ? `<div class="loadMoreWrap"><button type="button" class="soft" id="loadMoreCards">加载更多（已显示 ${slice.length} / ${list.length} 件）</button></div>`
        : '')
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

  document.querySelectorAll('.viewSwitch [data-view]').forEach(btn => {
    btn.onclick = () => {
      galleryView = btn.dataset.view
      if (galleryView !== 'grid') {
        batchMode = false
        selectedIds.clear()
      }
      renderGrid()
    }
  })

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
    const stage = $('#deckStage')
    let swipeX = null
    stage.onpointerdown = e => (swipeX = e.clientX)
    stage.onpointerup = e => {
      if (swipeX === null) return
      const dx = e.clientX - swipeX
      swipeX = null
      if (dx < -45) goNext()
      else if (dx > 45) goPrev()
    }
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

  if (batchMode) {
    $('#batchAll').onclick = () => {
      if (selectedIds.size === list.length && list.length) selectedIds.clear()
      else list.forEach(a => selectedIds.add(a.id))
      renderGrid()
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
  const now = new Date().toISOString()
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
    return `<button class="${isActive ? 'on' : ''}" data-page="${t.id}">${icon(t.iconIndex)}<span>${t.label}</span>${badge}</button>`
  }).join('')

  const addLabel = page === 2 ? '新建备忘' : page === 'spaces' ? '新建空间' : '添加物品'
  $('#add').innerHTML = icon(3) + addLabel

  const headerTitle =
    page === 'home'
      ? ''
      : page === 0
      ? `<h1>我的收藏<small>${items.length} 件物品</small></h1>`
      : page === 'spaces'
      ? `<h1>空间管理<small>${(state.spaces || []).length} 个空间</small></h1>`
      : page === 1
      ? `<h1>到期提醒<small>${threshold} 天内及已过期</small></h1>`
      : `<h1>备忘录<small>${notes.filter(n => !n.done).length} 项待办</small></h1>`

  main.innerHTML = `
    ${renderMigrationBanner()}
    ${
      headerTitle
        ? `<div class="title">
            ${headerTitle}
            ${
              page === 0
                ? `<div class="search">${icon(4)}<input type="search" placeholder="搜索物品、位置、分类或备注" value="${esc(query)}"><button type="button" class="voiceBtn" id="galleryVoiceBtn" aria-label="语音搜索" title="语音搜索">🎙️</button></div>`
                : ''
            }
          </div>`
        : ''
    }
    ${
      page === 1 || page === 2
        ? '<p class="hint">提醒仅在应用内显示，可在「数据与设置」中导出 .ics 日历</p>'
        : ''
    }
    <section></section>
    <footer>
      <span>本地离线存储</span>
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
      notes: latest.notes.map(n => (targetIds.has(n.link) ? { ...n, link: 0 } : n))
    }),
    `已删除 ${targets.length} 件物品`,
    {
      undoAction: async () => {
        updateStateRef(await restoreItemsWithBundles(targets, noteLinkMap, bundles))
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

function openDetail(a) {
  if (!a) return
  openCardViewer(a, {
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
    onSavedItem: async ({ isEdit, item, mediaChanges, wasRecognizing }) => {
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
        latest => ({
          ...latest,
          next: Math.max(latest.next, item.id + 1),
          items: isEdit
            ? latest.items.map(x => (x.id === item.id ? item : x))
            : [item, ...latest.items]
        }),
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

function openNoteModal(n = {}) {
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
      page = 2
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
    b.textContent = nextTheme === 'dark' ? '☀️' : '🌙'
    commitMutate(
      latest => ({ ...latest, theme: nextTheme }),
      nextTheme === 'dark' ? '已切换深色模式' : '已切换浅色模式',
      { keepModal: true }
    )
  } else if (d.page !== undefined) {
    page = d.page === 'home' || d.page === 'spaces' ? d.page : Number(d.page)
    batchMode = false
    locMenuOpen = false
    visibleLimit = PAGE_CHUNK
    selectedIds.clear()
    render()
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
    const prevStatus = findItem(id)?.status || 'normal'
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
              items: latest.items.map(a => (a.id === id ? { ...a, status: prevStatus } : a))
            }),
            '已撤销状态修改'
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
                      ? { ...a, status: 'lent', lentTo: prev.lentTo, returnBy: prev.returnBy }
                      : a
                  )
                }),
                '已恢复借出状态'
              )
            : null
      }
    )
  } else if (d.note !== undefined) {
    openNoteModal(state.notes.find(n => n.id === Number(d.note)))
  } else if (d.toggle !== undefined) {
    const id = Number(d.toggle)
    const target = state.notes.find(n => n.id === id)
    if (target && !target.done && target.repeat && target.repeat !== 'none') {
      const nextWhen = advanceRepeatDateTime(target.when, target.repeat)
      const nextId = Date.now() + Math.floor(Math.random() * 1000) + 1
      const nextNote = {
        ...target,
        id: nextId,
        uid: `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
        updatedAt: new Date().toISOString(),
        done: false,
        when: nextWhen
      }
      commitMutate(
        latest => ({
          ...latest,
          notes: [
            nextNote,
            ...latest.notes.map(n =>
              n.id === id ? { ...n, done: true, updatedAt: new Date().toISOString() } : n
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
                  .filter(n => n.id !== nextId)
                  .map(n => (n.id === id ? { ...n, done: false } : n))
              }),
              '已撤销本次完成'
            )
        }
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
  }
  checkAndDispatchNotifications(state)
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
