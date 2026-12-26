import { readLabel } from './label'
import { recognize } from './recognition'
import { computeAchievements, getAlbumTheme } from './src/achievements'
import { recognizeWithCloudAI } from './src/cloudai'
import { QUICK_NL_PROMPTS, answerInventoryQuery, isNaturalLanguageQuery } from './src/nlsearch'
import { isVoiceSupported, startVoiceSearch } from './src/voice'
import {
  buildBackupPayload,
  buildIcsCalendar,
  defaultBackupFilename,
  triggerDownload
} from './src/backup'
import {
  ensureMediaUrl,
  loadAndMigrateState,
  mutateState,
  reloadIfChanged,
  restoreItemsWithBundles,
  snapshotItemBundle,
  subscribeSync
} from './src/db'
import { openBatchCaptureModal } from './src/components/batchCapture'
import { openItemFinderModal } from './src/components/finder'
import { openQuickAddModal } from './src/components/quickAdd'
import { computeRestockList, openRestockModal } from './src/components/restock'
import { NOTE_VISIBILITY_OPTIONS } from './src/family'
import { openSettingsModal } from './src/settings'
import {
  buildNotificationSchedule,
  hapticTap,
  registerNativeBackButton,
  registerPwaServiceWorker
} from './src/native'
import {
  checkAndDispatchNotifications,
  sendTestNotification,
  syncAllNotifications
} from './src/notify'
import {
  destroyActiveRoom3D,
  openSpaceFormModal,
  renderSpacesPage,
  setActiveSpace,
  setSpaceViewMode
} from './src/spaces'
import {
  DEFAULT_CATS,
  FINISH_KEYS,
  FINISH_NAMES,
  ITEM_STATUSES,
  PAO_PRESETS,
  PRESET_CAT_INDEX,
  PRESET_NAMES,
  REPEAT_OPTIONS,
  advanceRepeatDateTime,
  canvasToBlob,
  createThumbnailBlob,
  dataUrlToBlob,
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

let state = null
let page = 'home' // 'home' | 0 | 'spaces' | 1 | 2
let filter = '全部'
let statusFilter = '全部状态'
let scopeFilter = '全部范围'
let locFilter = '全部位置'
let locMenuOpen = false
let sortBy = 'recent'
let galleryView = 'grid' // 'grid' | 'deck' | 'timeline'
let deckIndex = 0
let query = ''
let noteQuery = ''
let noteOnlyTodo = false
let batchMode = false
let migrationBannerDismissed = false
const selectedIds = new Set()
let toastTimer = null
let pendingUndo = null
let stopVoice = null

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
  return state.items.find(a => a.id === Number(id))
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
    state = await mutateState(mutator, { mediaChanges, spaceMediaChange })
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
  const noteText = state.notes
    .filter(n => n.link === item.id)
    .map(n => n.text)
    .join(' ')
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

function renderHomeDashboard(soon) {
  const todoNotes = state.notes
    .filter(n => !n.done)
    .sort((a, b) => (a.when || 'z').localeCompare(b.when || 'z'))
  const specialItems = state.items.filter(
    i => i.status === 'lent' || i.status === 'lost'
  )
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
              ? `<div class="grid">${matched.map(cardHtml).join('')}</div>`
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
                computeRestockList(state).needCount ? ` (${computeRestockList(state).needCount})` : ''
              }</button>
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
                .map(({ item: a, exp }) => `<div class="entry compact">
                    <button data-show="${a.id}">
                      <img src="${itemImageSrc(a)}">
                      <span>${esc(a.name)}<small>${esc(a.loc)} · ${exp.source === 'pao' ? '开封到期 ' : ''}${exp.date}</small></span>
                    </button>
                    <span class="danger">${due(exp.date)}</span>
                  </div>`)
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
  if (filter !== '全部' && filter !== '特别收藏' && !categories.includes(filter)) {
    filter = '全部'
  }
  const locations = getAllLocations()
  if (locFilter !== '全部位置' && !locations.includes(locFilter)) {
    locFilter = '全部位置'
  }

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
          ${visible
            .map(
              ({ item, offset }) =>
                `<div class="deckSlot offset-${offset}">${cardHtml(item)}</div>`
            )
            .join('')}
        </div>
        <div class="deckControls">
          <button type="button" class="soft slim" id="deckPrev">← 上一张</button>
          <span class="deckCounter">${deckIndex + 1} / ${list.length}</span>
          <button type="button" class="soft slim" id="deckNext">下一张 →</button>
        </div>
      </div>`
  } else if (galleryView === 'timeline') {
    const groups = new Map()
    for (const item of list) {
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
    bodyHtml = '<div class="grid">' + list.map(cardHtml).join('') + '</div>'
  }

  $('section').innerHTML = albumBanner + toolbar + bodyHtml

  const albumBtn = $('#openAlbumSettings')
  if (albumBtn) albumBtn.onclick = () => openSettings()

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
    stage.onpointerdown = e => {
      swipeX = e.clientX
    }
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
      renderGrid()
    }
  })
  $('#statusSelect').onchange = e => {
    statusFilter = e.target.value
    renderGrid()
  }
  $('#scopeSelect').onchange = e => {
    scopeFilter = e.target.value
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
          return { ...a, loc, locHistory: nextHistory }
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
    batchMode = false
    selectedIds.clear()
    await commitMutate(
      latest => ({
        ...latest,
        items: latest.items.map(a => (targetIds.has(a.id) ? { ...a, cat } : a))
      }),
      `已将 ${targetIds.size} 件物品移至「${cat}」`
    )
  }
}

function renderNotesSection() {
  const q = noteQuery.trim().toLowerCase()
  const filtered = [...state.notes]
    .filter(n => {
      if (noteOnlyTodo && n.done) return false
      if (!q) return true
      const linked = findItem(n.link)
      return [n.text, n.when || '', linked?.name || '', linked?.loc || '']
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
    .sort((a, b) => Number(a.done) - Number(b.done) || (a.when || 'z').localeCompare(b.when || 'z'))

  const controls = `
    <div class="subbar notesBar">
      <div class="search slimSearch">${icon(4)}<input id="noteSearch" type="search" placeholder="搜索备忘或关联物品" value="${esc(noteQuery)}"></div>
      <button type="button" class="soft slim ${noteOnlyTodo ? 'on' : ''}" id="toggleTodoOnly">仅看待办</button>
      <button type="button" class="soft slim" id="exportNotesIcs">导出 .ics</button>
    </div>`

  const rows = filtered
    .map(n => {
      const rep = getRepeatMeta(n.repeat)
      const visBadge =
        n.visibility === 'family'
          ? '<em class="visBadge">👨‍👩‍👧 共享</em>'
          : n.visibility === 'member'
          ? `<em class="visBadge">👤 ${esc(n.visibleTo || '成员')}</em>`
          : ''
      return `<div class="entry">
        <button data-note="${n.id}">
          <span class="${n.done ? 'done' : ''}">${esc(n.text)}${
            rep.key !== 'none' ? `<em class="repeatBadge">🔁 ${rep.label}</em>` : ''
          }${visBadge}<small>${n.when ? esc(n.when.replace('T', ' ')) : ''}</small></span>
        </button>
        ${findItem(n.link) ? `<button data-show="${n.link}">${esc(findItem(n.link).name)}</button>` : ''}
        <button class="soft" data-toggle="${n.id}">${n.done ? '撤销' : '完成'}</button>
      </div>`
    })
    .join('')

  $('section').innerHTML =
    controls + (rows || '<p class="hint">还没有匹配的备忘，点击「新建备忘」记录一件事</p>')

  const searchInput = $('#noteSearch')
  searchInput.oninput = e => {
    noteQuery = e.target.value
    renderNotesSection()
    const restored = $('#noteSearch')
    if (restored) {
      restored.focus()
      restored.setSelectionRange(noteQuery.length, noteQuery.length)
    }
  }
  $('#toggleTodoOnly').onclick = () => {
    noteOnlyTodo = !noteOnlyTodo
    renderNotesSection()
  }
  $('#exportNotesIcs').onclick = () => {
    const ics = buildIcsCalendar(state)
    triggerDownload(
      new Blob([ics], { type: 'text/calendar;charset=utf-8' }),
      `mythings-reminders-${date()}.ics`
    )
    toast('日历文件已导出')
  }
}

function renderRemindersPage(soon) {
  const expired = soon.filter(x => x.diff < 0)
  const urgent = soon.filter(x => x.diff >= 0 && x.diff <= 7)
  const upcoming = soon.filter(x => x.diff > 7)
  const lentDue = state.items
    .filter(a => a.status === 'lent' && a.returnBy)
    .map(a => ({ item: a, diff: days(a.returnBy) }))
    .sort((a, b) => a.diff - b.diff)

  const renderGroup = (title, tone, entries) =>
    entries.length
      ? `<div class="reminderGroup ${tone}">
          <h3>${title}（${entries.length}）</h3>
          ${entries
            .map(
              ({ item: a, exp }) => `<div class="entry">
                <button data-show="${a.id}">
                  <img src="${itemImageSrc(a)}">
                  <span>${esc(a.name)}<small>${esc(a.loc)} · ${
                    exp.source === 'pao' ? `开封到期 ${exp.date} (${a.paoMonths}M)` : `包装到期 ${exp.date}`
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
                <img src="${itemImageSrc(a)}">
                <span>${esc(a.name)}<small>借给 ${esc(a.lentTo || '未填写')} · 预计 ${a.returnBy} 归还</small></span>
              </button>
              <span class="danger">${due(a.returnBy)}</span>
              <button type="button" class="soft slim" data-mark-returned="${a.id}">已归还</button>
            </div>`
          )
          .join('')}
      </div>`
    : ''

  const queue = buildNotificationSchedule(state)
  const scheduled = queue.filter(e => e.scheduleState === 'scheduled')
  const deferred = queue.filter(e => e.scheduleState === 'deferred')
  const reminderCenterHtml = `
    <details class="reminderCenter">
      <summary>
        <span>🔔 提醒管理中心 · 已排程 <b>${scheduled.length}</b> 条${
          deferred.length ? `（另有 ${deferred.length} 条顺延）` : ''
        }</span>
      </summary>
      <div class="reminderCenterBody">
        <div class="row wrapRow" style="margin:0 0 10px">
          <button type="button" class="soft slim" id="resyncNotifyBtn">重新同步提醒队列</button>
          <button type="button" class="soft slim" id="centerTestNotify">发送测试通知</button>
          <button type="button" class="soft slim" id="openNotifySettings">通知设置</button>
        </div>
        ${
          queue.length
            ? queue
                .slice(0, 12)
                .map(ev => {
                  const tag =
                    ev.scheduleState === 'scheduled'
                      ? '✓ 已排程'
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

  $('section').innerHTML =
    content || '<p class="hint">暂无临期、过期或待归还物品</p>'

  const resyncBtn = $('#resyncNotifyBtn')
  if (resyncBtn) {
    resyncBtn.onclick = async () => {
      const r = await syncAllNotifications(state)
      toast(`提醒队列已刷新（已排程 ${r?.scheduled ?? scheduled.length} 条）`)
    }
  }
  const testBtn = $('#centerTestNotify')
  if (testBtn) {
    testBtn.onclick = () => {
      if (sendTestNotification()) toast('已发送测试通知')
      else toast('请在「数据与设置」中先开启通知权限（需 127.0.0.1 或原生 App）')
    }
  }
  const openSetBtn = $('#openNotifySettings')
  if (openSetBtn) openSetBtn.onclick = () => openSettings()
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
    renderRemindersPage(soon)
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
  for (const item of targets) {
    bundles.set(item.id, await snapshotItemBundle(item.id))
  }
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
        state = await restoreItemsWithBundles(targets, noteLinkMap, bundles)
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
      state = newState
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
    const updated = next.items.find(x => x.id === itemId)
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
            x.id === item.id ? { ...x, opened: true, openedAt: todayStr, paoMonths: defaultPao } : x
          )
        }),
        `已标记今日开封（开封期 ${defaultPao} 个月）`
      )
      const updated = next?.items?.find(x => x.id === item.id)
      if (updated) openDetail(updated)
    }
  })
}

async function openEditModal(a = {}) {
  let k = a.k ?? 0
  let originalUrl = a.id && a.hasPhoto ? await ensureMediaUrl('photo', a.id) : ''
  let cutUrl = a.id && a.hasCut ? await ensureMediaUrl('cut', a.id) : ''
  let extraUrl = a.id && a.hasExtra ? await ensureMediaUrl('extra', a.id) : ''

  let photoBlob = null
  let cutBlob = null
  let thumbBlob = null
  let extraBlob = null
  let photoChanged = false
  let cutChanged = false
  let extraChanged = false

  let useCut = Boolean(cutUrl && a.useCut)
  let job = null
  let revision = 0
  let isRecognizing = false

  const categories = state.categories || DEFAULT_CATS
  const itemCat = a.cat && categories.includes(a.cat) ? a.cat : categories[0]
  const locations = getAllLocations()
  const spaces = state.spaces || []
  const currentStatus = a.status || 'normal'
  const isTouch = coarsePointer.matches

  openModal(
    a.id ? '编辑物品' : '添加物品',
    `<form>
      <div class="icons">
        ${PRESET_NAMES.map((n, i) => `<button type="button" title="${n}"><img src="${i}.png" alt="${n}"></button>`).join('')}
      </div>
      <input type="file" accept="image/*" hidden>
      <div class="row capture">
        ${isTouch ? '<button type="button" class="primary" id="snap">拍照识别</button>' : ''}
        <button type="button" class="${isTouch ? 'soft' : 'primary'}" id="pick">选择照片</button>
      </div>
      <p class="scanHelp">拍清物品、位置标签或包装日期，自动填写可识别的信息。</p>
      <section id="photoTools" hidden>
        <div id="preview"><img alt="卡面预览"></div>
        <div class="versions">
          <button type="button" data-version>原图</button>
          <button type="button" data-version>抠图</button>
          <button type="button" id="retry">重新识别</button>
        </div>
        <div role="status" id="status"></div>
        <div id="choices"></div>
      </section>
      <fieldset>
        <legend>卡面材质</legend>
        <div class="materials">
          ${FINISH_KEYS.map(
            (v, i) =>
              `<label class="${v}"><input type="radio" name="finish" value="${v}" ${(a.finish || 'prism') === v ? 'checked' : ''}><span>${FINISH_NAMES[i]}</span></label>`
          ).join('')}
        </div>
      </fieldset>
      <label>物品名称<input name="item" required maxlength="60" placeholder="例如 旅行相机" value="${esc(a.name)}"></label>
      <label>关联空间（选填）
        <select name="spaceId">
          <option value="">不绑定空间树</option>
          ${spaces
            .map(
              s =>
                `<option value="${esc(s.id)}" ${a.spaceId === s.id ? 'selected' : ''}>${esc(
                  s.icon
                )} ${esc(getSpacePath(spaces, s.id))}</option>`
            )
            .join('')}
        </select>
      </label>
      <label>存放位置
        <input name="loc" list="locSuggestions" required maxlength="100" placeholder="例如 书房第二层抽屉" value="${esc(a.loc)}">
        <datalist id="locSuggestions">${locations.map(l => `<option value="${esc(l)}">`).join('')}</datalist>
      </label>
      <div class="row">
        <label>分类
          <select name="cat">${categories.map(c => `<option ${itemCat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
        </label>
        <label>物品状态
          <select name="status">
            ${ITEM_STATUSES.map(
              s =>
                `<option value="${s.key}" ${currentStatus === s.key ? 'selected' : ''}>${s.badge} ${s.label}</option>`
            ).join('')}
          </select>
        </label>
      </div>
      <div id="lentFields" class="row" ${currentStatus === 'lent' ? '' : 'hidden'}>
        <label>借给谁<input name="lentTo" maxlength="40" placeholder="例如 小明" value="${esc(a.lentTo || '')}"></label>
        <label>预计归还<input type="date" name="returnBy" value="${a.returnBy || ''}"></label>
      </div>
      <details id="dates">
        <summary></summary>
        <div class="row">
          <label>购买日期<input type="date" name="buy" value="${a.buy || ''}"></label>
          <label>包装到期日期<input type="date" name="end" value="${a.end || ''}"></label>
        </div>
        <label class="inlineCheck">
          <input type="checkbox" name="opened" ${a.opened ? 'checked' : ''}>
          已开封（化妆品 / 药品 / 食品开封后期限管理 PAO）
        </label>
        <div id="paoFields" class="row" ${a.opened || a.paoMonths ? '' : 'hidden'}>
          <label>开封日期<input type="date" name="openedAt" value="${a.openedAt || ''}"></label>
          <label>开封后使用期限
            <select name="paoMonths">
              ${PAO_PRESETS.map(
                p => `<option value="${p.value}" ${Number(a.paoMonths || 0) === p.value ? 'selected' : ''}>${p.label}</option>`
              ).join('')}
            </select>
          </label>
        </div>
        <label>单品提前提醒天数（留空则跟随全局 ${state.dueThreshold || 30} 天）
          <input type="number" name="remindDays" min="1" max="365" placeholder="例如 食品填 7、药品填 60" value="${a.remindDays || ''}">
        </label>
        <p id="paoPreview" class="scanHelp" style="margin-top:6px"></p>
      </details>
      <details id="moreFields" ${a.qty > 1 || a.minQty > 0 || a.unit || a.price || a.memo || a.hasExtra || a.shared === false ? 'open' : ''}>
        <summary>更多信息（数量/补货线、价格、归属成员、备注、附图）</summary>
        <div class="row">
          <label>数量<input type="number" name="qty" min="0" max="9999" value="${a.qty ?? 1}"></label>
          <label>单位<input name="unit" maxlength="10" placeholder="包/瓶/支" value="${esc(a.unit || '')}"></label>
          <label>最低补货线<input type="number" name="minQty" min="0" max="9999" placeholder="0=不监控" value="${a.minQty || ''}"></label>
        </div>
        <label>价格（元）<input type="number" name="price" min="0" step="0.01" placeholder="选填" value="${esc(a.price ?? '')}"></label>
        <div class="row">
          <label>归属成员
            <select name="owner">
              ${(state.family?.members || ['我', '家人'])
                .map(
                  m =>
                    `<option value="${esc(m)}" ${(a.owner || state.family?.activeMember || '我') === m ? 'selected' : ''}>${esc(m)}</option>`
                )
                .join('')}
            </select>
          </label>
          <label>共享范围
            <select name="shared">
              <option value="1" ${a.shared !== false ? 'selected' : ''}>👨‍👩‍👧 家庭共享</option>
              <option value="0" ${a.shared === false ? 'selected' : ''}>🔒 仅个人私密</option>
            </select>
          </label>
        </div>
        <label>备注<textarea name="memo" rows="2" maxlength="300" placeholder="型号、序列号、使用说明等">${esc(a.memo || '')}</textarea></label>
        <div class="row extraRow">
          <button type="button" class="soft slim" id="pickExtra">${extraUrl ? '更换附图/凭证' : '添加附图/凭证'}</button>
          <button type="button" class="soft slim danger" id="clearExtra" ${extraUrl ? '' : 'hidden'}>移除附图</button>
          <img id="extraThumb" class="extraThumb" alt="" ${extraUrl ? `src="${extraUrl}"` : 'hidden'}>
        </div>
      </details>
      <p id="formError" class="formError" hidden></p>
      <button class="primary wide" type="submit">保存卡片</button>
    </form>`
  )

  const f = $('form')
  const file = $('[type=file]')
  const buttons = [...document.querySelectorAll('.icons button')]
  const manual = new Set(a.id ? ['item', 'loc', 'cat', 'buy', 'end'] : a.loc ? ['loc'] : [])
  const assigned = new Set()
  const pick = $('#pick')
  const tools = $('#photoTools')
  const status = $('#status')
  const choices = $('#choices')
  const preview = $('#preview')
  const submit = f.querySelector('[type=submit]')
  const dates = $('#dates')
  const formError = $('#formError')
  const lentFields = $('#lentFields')
  const tempObjectUrls = []

  const trackTempUrl = blob => {
    const url = URL.createObjectURL(blob)
    tempObjectUrls.push(url)
    return url
  }

  function showFormError(msg) {
    formError.textContent = msg
    formError.hidden = !msg
  }

  function refreshDates() {
    dates.querySelector('summary').textContent =
      f.buy.value || f.end.value || f.opened.checked
        ? '购买、到期与开封期限（选填）'
        : '添加购买、到期或开封期限（选填）'
    const paoPreview = $('#paoPreview')
    if (paoPreview) {
      const exp = getEffectiveExpiry(
        {
          end: f.end.value,
          opened: f.opened.checked,
          openedAt: f.openedAt.value,
          paoMonths: Number(f.paoMonths.value) || 0,
          remindDays: Number(f.remindDays.value) || 0
        },
        state.dueThreshold || 30
      )
      if (exp.date) {
        paoPreview.textContent = `生效到期日：${exp.date}（${
          exp.source === 'pao' ? '按开封期限较早' : '按包装到期'
        }）· 提醒日：${exp.remindDate}`
      } else {
        paoPreview.textContent = ''
      }
    }
  }

  f.opened.onchange = () => {
    const paoFields = $('#paoFields')
    paoFields.hidden = !f.opened.checked && !Number(f.paoMonths.value)
    if (f.opened.checked && !f.openedAt.value) f.openedAt.value = date()
    if (f.opened.checked && !Number(f.paoMonths.value)) f.paoMonths.value = '12'
    refreshDates()
  }
  f.openedAt.oninput = f.paoMonths.onchange = f.remindDays.oninput = refreshDates

  f.spaceId.onchange = () => {
    if (f.spaceId.value) {
      const path = getSpacePath(spaces, f.spaceId.value)
      if (path) {
        f.loc.value = path
        manual.add('loc')
        assigned.delete('loc')
        f.loc.classList.remove('autofilled')
      }
    }
  }

  f.status.onchange = () => {
    lentFields.hidden = f.status.value !== 'lent'
  }

  for (const key of ['item', 'loc', 'cat', 'buy', 'end']) {
    const field = f.elements.namedItem(key)
    field.oninput = field.onchange = () => {
      manual.add(key)
      assigned.delete(key)
      field.classList.remove('autofilled')
      showFormError('')
      refreshDates()
    }
  }

  function fill(key, value) {
    if (!value || manual.has(key)) return
    const field = f.elements.namedItem(key)
    if (key === 'cat' && !categories.includes(value)) return
    field.value = value
    assigned.add(key)
    field.classList.add('autofilled')
    if (key === 'buy' || key === 'end') {
      dates.open = true
      refreshDates()
    }
  }

  function clearAuto() {
    for (const key of assigned) {
      const field = f.elements.namedItem(key)
      field.value = key === 'cat' ? (categories.includes('其他') ? '其他' : categories[0]) : ''
      field.classList.remove('autofilled')
    }
    assigned.clear()
    refreshDates()
  }

  dates.open = Boolean(a.buy || a.end || a.opened || a.paoMonths || a.remindDays)
  refreshDates()

  function update() {
    buttons.forEach((b, i) => b.classList.toggle('selected', i === k && !originalUrl))
    tools.hidden = !originalUrl
    pick.innerHTML = originalUrl
      ? `<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="${originalUrl}"> 更换照片`
      : '选择照片'
    if (!originalUrl) return
    preview.className = f.querySelector('[name=finish]:checked').value
    preview.querySelector('img').src = useCut && cutUrl ? cutUrl : originalUrl
    for (const [i, b] of [...tools.querySelectorAll('[data-version]')].entries()) {
      b.disabled = Boolean(i) && !cutUrl
      b.setAttribute('aria-pressed', String(Boolean(i) === useCut))
    }
  }

  f.querySelectorAll('[name=finish]').forEach(r => (r.onchange = update))
  tools.querySelectorAll('[data-version]').forEach((b, i) => {
    b.onclick = () => {
      useCut = Boolean(i)
      update()
    }
  })

  function cancel() {
    revision++
    isRecognizing = false
    job?.abort()
    submit.disabled = false
    choices.replaceChildren()
    status.textContent = ''
  }

  modal.onclose = () => {
    cancel()
    for (const u of tempObjectUrls) URL.revokeObjectURL(u)
    tempObjectUrls.length = 0
  }

  function applySuggestion(s) {
    f.item.value = s.name
    f.item.oninput()
    if (!manual.has('cat')) fill('cat', s.category)
  }

  async function processPhoto(image) {
    const current = revision
    isRecognizing = true
    job = new AbortController()
    const signal = job.signal
    const useCloud = state.aiConfig?.mode === 'cloud' && Boolean(state.aiConfig?.apiKey)
    status.textContent = useCloud
      ? '正在本地抠图并调用云端增强识别…（可先直接保存）'
      : '正在本机识别物品、位置和标签…（可先直接保存）'

    const ocr = readLabel(image, signal)
    const vision = recognize(
      image,
      resultDataUrl => {
        if (current !== revision) return
        if (resultDataUrl) {
          cutBlob = dataUrlToBlob(resultDataUrl)
          cutUrl = cutBlob ? trackTempUrl(cutBlob) : ''
          cutChanged = true
          useCut = Boolean(cutUrl)
        } else {
          cutBlob = null
          cutUrl = ''
          cutChanged = true
          useCut = false
        }
        update()
      },
      signal
    )
    const cloudTask = useCloud
      ? recognizeWithCloudAI(image, state.aiConfig, categories, signal)
      : Promise.resolve(null)

    const [v, t, cl] = await Promise.allSettled([vision, ocr, cloudTask])
    if (current !== revision || signal.aborted) return
    isRecognizing = false

    const found = v.status === 'fulfilled' ? v.value?.items || [] : []
    const best = found[0]
    const label = t.status === 'fulfilled' ? t.value || {} : {}
    const cloud = cl.status === 'fulfilled' && cl.value ? cl.value : {}

    clearAuto()
    fill('item', cloud.item || label.item || best?.name)
    fill('cat', cloud.cat || label.cat || best?.category)
    fill('loc', cloud.loc || label.loc || (v.status === 'fulfilled' ? v.value?.location : ''))
    fill('buy', cloud.buy || label.buy)
    fill('end', cloud.end || label.end)
    if (cloud.paoMonths && !f.paoMonths.value) {
      f.paoMonths.value = String(cloud.paoMonths)
      dates.open = true
      $('#paoFields').hidden = false
      refreshDates()
    }
    if (cloud.memo && !f.memo.value) {
      f.memo.value = cloud.memo
    }

    const info = []
    if (useCloud && cl.status === 'fulfilled' && Object.keys(cloud).length) {
      info.push('云端增强识别完成')
    } else if (useCloud && cl.status === 'rejected') {
      info.push('云端暂不可用，已回退本地识别')
    }
    if (assigned.size) info.push(`已自动填写 ${assigned.size} 项，请核对`)
    if (!f.item.value) info.push('请手动填写名称')
    if (!f.loc.value) info.push('请手动填写存放位置')
    if (!info.length) info.push('已保留手动填写的内容')
    if (v.status === 'rejected' || t.status === 'rejected') info.push('部分识别不可用')
    status.textContent = info.join(' · ')

    choices.replaceChildren()
    for (const s of found) {
      if (f.item.value === s.name) continue
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent = s.name
      b.onclick = () => applySuggestion(s)
      choices.append(b)
    }
  }

  buttons.forEach((b, i) => {
    b.onclick = () => {
      cancel()
      originalUrl = ''
      cutUrl = ''
      photoBlob = null
      cutBlob = null
      thumbBlob = null
      photoChanged = true
      cutChanged = true
      useCut = false
      k = i
      file.value = ''
      clearAuto()
      if (!manual.has('cat')) {
        const presetCat = DEFAULT_CATS[PRESET_CAT_INDEX[i]]
        if (categories.includes(presetCat)) f.cat.value = presetCat
      }
      update()
    }
  })

  update()
  pick.onclick = () => {
    file.removeAttribute('capture')
    file.click()
  }
  const snapBtn = $('#snap')
  if (snapBtn) {
    snapBtn.onclick = () => {
      file.setAttribute('capture', 'environment')
      file.click()
    }
  }

  $('#retry').onclick = async () => {
    if (!originalUrl) return
    cancel()
    const current = revision
    const image = new Image()
    image.src = originalUrl
    await image.decode()
    if (revision === current) processPhoto(image)
  }

  $('#pickExtra').onclick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = async () => {
      if (!input.files?.length) return
      try {
        const img = await createImageBitmap(input.files[0])
        const c = document.createElement('canvas')
        const ratio = Math.min(1, 1400 / Math.max(img.width, img.height))
        c.width = Math.max(1, Math.round(img.width * ratio))
        c.height = Math.max(1, Math.round(img.height * ratio))
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        img.close()
        extraBlob = await canvasToBlob(c, 'image/webp', 0.88)
        extraUrl = trackTempUrl(extraBlob)
        extraChanged = true
        const thumb = $('#extraThumb')
        thumb.src = extraUrl
        thumb.hidden = false
        $('#clearExtra').hidden = false
        $('#pickExtra').textContent = '更换附图/凭证'
      } catch {
        showFormError('无法读取附图，请换用 JPG 或 PNG。')
      }
    }
    input.click()
  }

  $('#clearExtra').onclick = () => {
    extraBlob = null
    extraUrl = ''
    extraChanged = true
    $('#extraThumb').hidden = true
    $('#clearExtra').hidden = true
    $('#pickExtra').textContent = '添加附图/凭证'
  }

  file.onchange = async () => {
    if (!file.files.length) return
    cancel()
    const current = revision
    submit.disabled = true
    showFormError('')
    try {
      const img = await createImageBitmap(file.files[0])
      if (current !== revision) {
        img.close()
        return
      }
      const c = document.createElement('canvas')
      const ratio = Math.min(1, 1400 / Math.max(img.width, img.height))
      c.width = Math.max(1, Math.round(img.width * ratio))
      c.height = Math.max(1, Math.round(img.height * ratio))
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      img.close()

      photoBlob = await canvasToBlob(c, 'image/webp', 0.9)
      thumbBlob = await createThumbnailBlob(c, 420, 0.85)
      if (current !== revision) return

      originalUrl = trackTempUrl(photoBlob)
      cutUrl = ''
      cutBlob = null
      photoChanged = true
      cutChanged = true
      useCut = false
      clearAuto()
      if (!manual.has('cat') && categories.includes('其他')) f.cat.value = '其他'
      update()
      processPhoto(c)
    } catch {
      showFormError('无法读取照片，请换用 JPG、PNG 或 WebP 格式。')
    } finally {
      if (current === revision) submit.disabled = false
      file.value = ''
    }
  }

  f.onsubmit = async e => {
    e.preventDefault()
    showFormError('')
    const data = Object.fromEntries(new FormData(f))
    const name = String(data.item || '').trim()
    const loc = String(data.loc || '').trim()
    if (!name || !loc) {
      showFormError('请输入物品名称和存放位置')
      return
    }
    if (data.buy && data.end && data.buy > data.end) {
      dates.open = true
      showFormError('到期日期不能早于购买日期')
      return
    }

    // Refresh latest ID counter before allocating a new item ID
    if (!a.id) {
      const fresher = await reloadIfChanged(state.rev)
      if (fresher) state = fresher
    }

    const itemId = a.id || state.next
    const hasPhoto = Boolean(originalUrl)
    const hasCut = Boolean(cutUrl)
    const hasExtra = Boolean(extraUrl)
    const nextRev = photoChanged || cutChanged ? (a.photoRev || 0) + 1 : a.photoRev || 0
    const nextStatus = data.status || 'normal'

    const prevHistory = Array.isArray(a.locHistory) ? a.locHistory : []
    const locHistory =
      a.id && a.loc && a.loc !== loc
        ? [...prevHistory, { from: a.loc, to: loc, at: new Date().toISOString() }].slice(-30)
        : prevHistory

    const item = {
      id: itemId,
      uid: a.uid || `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      updatedAt: new Date().toISOString(),
      owner: String(data.owner || state.family?.activeMember || '我'),
      shared: data.shared !== '0',
      k,
      name,
      loc,
      spaceId: String(data.spaceId || ''),
      status: nextStatus,
      lentTo: nextStatus === 'lent' ? String(data.lentTo || '').trim() : '',
      returnBy: nextStatus === 'lent' ? String(data.returnBy || '') : '',
      locHistory,
      finish: data.finish || 'prism',
      cat: data.cat,
      buy: data.buy || '',
      end: data.end || '',
      opened: f.opened.checked,
      openedAt: f.opened.checked ? data.openedAt || date() : data.openedAt || '',
      paoMonths: Math.max(0, Math.round(Number(data.paoMonths) || 0)),
      remindDays: Math.max(0, Math.round(Number(data.remindDays) || 0)),
      qty: Math.max(0, Math.round(Number(data.qty ?? 1))),
      unit: String(data.unit || '').trim(),
      minQty: Math.max(0, Math.round(Number(data.minQty) || 0)),
      price: data.price !== '' ? String(data.price).trim() : '',
      memo: String(data.memo || '').trim(),
      fav: Boolean(a.fav),
      hasPhoto,
      hasCut,
      hasExtra,
      useCut: hasCut && useCut,
      photoRev: nextRev,
      demo: false
    }

    const mediaChanges = { id: itemId }
    if (photoChanged) {
      mediaChanges.photo = hasPhoto ? photoBlob : null
      mediaChanges.thumb = hasPhoto ? thumbBlob : null
    }
    if (cutChanged) {
      mediaChanges.cut = hasCut ? cutBlob : null
    }
    if (extraChanged) {
      mediaChanges.extra = hasExtra ? extraBlob : null
    }

    if (!a.id) {
      if (page !== 'spaces') page = 0
      filter = '全部'
      statusFilter = '全部状态'
      locFilter = '全部位置'
      query = ''
    } else if (
      (page === 0 && !matchesCurrentGalleryFilter(item)) ||
      (page === 'home' && query.trim() && !itemMatchesSearch(item, query.trim().toLowerCase()))
    ) {
      filter = '全部'
      statusFilter = '全部状态'
      locFilter = '全部位置'
      query = ''
    }

    const wasRecognizing = isRecognizing
    cancel()
    await commitMutate(
      latest => ({
        ...latest,
        next: Math.max(latest.next, itemId + 1),
        items: a.id
          ? latest.items.map(x => (x.id === a.id ? item : x))
          : [item, ...latest.items]
      }),
      a.id
        ? wasRecognizing
          ? '卡片已保存（识别未完成，可稍后重新识别）'
          : '卡片已保存'
        : '✦  新卡已入册',
      { added: !a.id, mediaChanges }
    )
  }
}

function openNoteModal(n = {}) {
  const currentRepeat = n.repeat || 'none'
  const currentVis = n.visibility || 'private'
  const members = state.family?.members || ['我', '家人']
  openModal(
    n.id ? '编辑备忘' : '新建备忘',
    `<form>
      <label>记得做什么<input name="task" required maxlength="160" value="${esc(n.text)}"></label>
      <div class="row">
        <label>计划时间<input type="datetime-local" name="when" value="${n.when || ''}"></label>
        <label>重复周期
          <select name="repeat">
            ${REPEAT_OPTIONS.map(
              r => `<option value="${r.key}" ${currentRepeat === r.key ? 'selected' : ''}>${r.label}</option>`
            ).join('')}
          </select>
        </label>
      </div>
      <div class="row">
        <label>隐私权限（家庭共享隔离）
          <select name="visibility">
            ${NOTE_VISIBILITY_OPTIONS.map(
              v => `<option value="${v.key}" ${currentVis === v.key ? 'selected' : ''}>${v.label}</option>`
            ).join('')}
          </select>
        </label>
        <label id="visibleToWrap" ${currentVis === 'member' ? '' : 'hidden'}>指定可见成员
          <select name="visibleTo">
            ${members
              .map(
                m =>
                  `<option value="${esc(m)}" ${(n.visibleTo || members[0]) === m ? 'selected' : ''}>${esc(m)}</option>`
              )
              .join('')}
          </select>
        </label>
      </div>
      <label>关联物品
        <select name="link">
          <option value="0">不关联</option>
          ${state.items
            .map(
              a =>
                `<option value="${a.id}" ${a.id === n.link ? 'selected' : ''}>${esc(a.name)} · ${esc(a.loc)}</option>`
            )
            .join('')}
        </select>
      </label>
      <button class="primary wide" type="submit">保存备忘</button>
    </form>
    ${n.id ? '<button class="wide danger" id="del">删除备忘</button>' : ''}`
  )

  const form = $('form')
  form.visibility.onchange = () => {
    $('#visibleToWrap').hidden = form.visibility.value !== 'member'
  }

  if (n.id) {
    $('#del').onclick = () => {
      const deletedNote = { ...n }
      commitMutate(
        latest => ({ ...latest, notes: latest.notes.filter(x => x.id !== n.id) }),
        '已删除备忘',
        {
          undoAction: () =>
            commitMutate(
              latest => ({
                ...latest,
                notes: latest.notes.some(x => x.id === deletedNote.id)
                  ? latest.notes
                  : [deletedNote, ...latest.notes]
              }),
              '已恢复备忘'
            )
        }
      )
    }
  }

  $('form').onsubmit = e => {
    e.preventDefault()
    const f = e.target
    const text = f.task.value.trim()
    if (!text) return
    const vis = f.visibility?.value || 'private'
    const entry = {
      id: n.id || Date.now() + Math.floor(Math.random() * 1000),
      uid: n.uid || `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      updatedAt: new Date().toISOString(),
      text,
      when: f.when.value,
      repeat: f.repeat.value || 'none',
      visibility: vis,
      visibleTo: vis === 'member' ? f.visibleTo?.value || '' : '',
      link: Number(f.link.value),
      done: Boolean(n.done)
    }
    page = 2
    commitMutate(
      latest => ({
        ...latest,
        notes: [entry, ...latest.notes.filter(x => x.id !== entry.id)]
      }),
      '备忘已保存'
    )
  }
}

function openSettings() {
  openSettingsModal({
    modal,
    getState: () => state,
    openModal,
    toast,
    onStateReplaced: (newState, msg) => {
      state = newState
      page = 'home'
      filter = '全部'
      statusFilter = '全部状态'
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
    state = fresher
    // Avoid disrupting an open form dialog; refresh main view safely behind it
    if (!modal.open || modal.classList.contains('viewer')) {
      render()
    }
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
      openSpaceFormModal({
        modal,
        getState: () => state,
        openModal,
        onMutate: commitMutate
      })
    } else {
      openEditModal()
    }
  } else if (b.id === 'clear') {
    removeItems(x => x.demo, { skipConfirm: false })
  } else if (b.id === 'openSettings' || b.id === 'settingsBtn') {
    openSettings()
  } else if (b.id === 'themeBtn') {
    const currentResolved = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
    const nextTheme = currentResolved === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    b.textContent = nextTheme === 'dark' ? '☀️' : '🌙'
    commitMutate(latest => ({ ...latest, theme: nextTheme }), nextTheme === 'dark' ? '已切换深色模式' : '已切换浅色模式', {
      keepModal: true
    })
  } else if (d.page !== undefined) {
    page = d.page === 'home' || d.page === 'spaces' ? d.page : Number(d.page)
    batchMode = false
    locMenuOpen = false
    selectedIds.clear()
    render()
  } else if (d.filter !== undefined) {
    filter = d.filter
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
        items: latest.items.map(a => (a.id === id ? { ...a, fav: !a.fav } : a))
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
        items: latest.items.map(a => (a.id === id ? { ...a, status: 'used' } : a))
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
          a.id === id ? { ...a, status: 'normal', lentTo: '', returnBy: '' } : a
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
        done: false,
        when: nextWhen
      }
      commitMutate(
        latest => ({
          ...latest,
          notes: [
            nextNote,
            ...latest.notes.map(n => (n.id === id ? { ...n, done: true } : n))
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
          notes: latest.notes.map(n => (n.id === id ? { ...n, done: !n.done } : n))
        }),
        '',
        { keepModal: true }
      )
    }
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
    state = loaded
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
