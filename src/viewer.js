import { symbol } from './components/symbols'
import { model, reconstructed } from '../models'
import { cachedMesh, ensureMediaUrl, getCachedUrl } from './db'
import { attachGyroTilt, isGyroSupported, requestGyroPermission } from './gyro'
import { cancelLocal3dJob, describeStage, generateMeshForItem } from './local3d'
import { hapticTap } from './native'
import { exportOrSharePoster } from './poster'
import {
  COLORS,
  FINISH_KEYS,
  FINISH_NAMES,
  days,
  due,
  esc,
  getEffectiveExpiry,
  getEffectiveStatus,
  getStatusMeta,
  icon,
  sanitizeFilename
} from './utils'

let generating = null

export function itemTheme(a) {
  const [c, d] = (COLORS[a.k] || COLORS[0]).split(' ')
  return `--c:#${c};--d:#${d}`
}

export function itemImageSrc(a, preferFull = false) {
  if (a.hasPhoto) {
    if (a.useCut && a.hasCut) {
      const cutUrl = getCachedUrl('cut', a.id)
      if (cutUrl) return cutUrl
    }
    if (!preferFull) {
      const thumbUrl = getCachedUrl('thumb', a.id)
      if (thumbUrl) return thumbUrl
    }
    const photoUrl = getCachedUrl('photo', a.id)
    if (photoUrl) return photoUrl
  }
  return `${a.k ?? 0}.png`
}

export function renderArt(a, { preferFull = false, eager = false, dueThreshold = 30 } = {}) {
  const cls = a.hasPhoto ? (a.useCut && a.hasCut ? 'photo cut' : 'photo') : ''
  const rawStatus = a.status || 'normal'
  const exp = getEffectiveExpiry(a, dueThreshold)
  const showDue = rawStatus !== 'used' && rawStatus !== 'archived' && exp.date && days(exp.date) <= exp.threshold
  const statusMeta = getStatusMeta(rawStatus)
  const statusPill =
    rawStatus !== 'normal'
      ? `<span class="statusPill status-${rawStatus}">${statusMeta.badge} ${
          rawStatus === 'lent' && a.lentTo ? `借给 ${esc(a.lentTo)}` : statusMeta.label
        }</span>`
      : ''
  const dueText = showDue
    ? exp.source === 'pao'
      ? `开封·${due(exp.date)}`
      : due(exp.date)
    : ''
  return `<div class="art"><img draggable="false" loading="${preferFull || eager ? 'eager' : 'lazy'}" decoding="async" alt="" class="${cls}" src="${itemImageSrc(a, preferFull)}">${statusPill}${
    showDue ? `<span class="badge">${dueText}</span>` : ''
  }</div>`
}

export function bindShine(el, motion, allowTouch = false) {
  el.onpointermove = e => {
    if (motion.matches || (!allowTouch && e.pointerType === 'touch')) return
    const r = el.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))
    const y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))
    const tilt = allowTouch ? 9 : 14
    const depth = allowTouch ? 13 : 10
    const px = (x - 0.5) * depth
    const py = (y - 0.5) * depth
    for (const [key, val] of Object.entries({
      x: x * 100 + '%',
      y: y * 100 + '%',
      rx: (0.5 - y) * tilt + 'deg',
      ry: (x - 0.5) * tilt + 'deg',
      px: px.toFixed(2) + 'px',
      py: py.toFixed(2) + 'px',
      sx: (-px * 1.15).toFixed(2) + 'px',
      sy: (12 - py * 0.9).toFixed(2) + 'px',
      angle: 110 + x * 35 + 'deg'
    })) {
      el.style.setProperty('--' + key, val)
    }
  }
  el.onpointerleave = el.onpointercancel = () => {
    for (const k of ['rx', 'ry', 'x', 'y', 'px', 'py', 'sx', 'sy', 'angle']) el.style.removeProperty('--' + k)
  }
  el.onpointerup = e => {
    if (e.pointerType === 'touch') el.onpointerleave()
  }
}

export function openCardViewer(a, ctx) {
  const { modal, state, motion, openModal, toast, onEdit, onBind, onRemove, onMarkOpened, onFind, onAdjustQty } = ctx
  const serial = String(a.id).padStart(4, '0')
  const notes = state.notes.filter(n => n.link === a.id)
  const number = `<div class="serial"><b>✦</b> #${serial}</div>`
  const finishIdx = Math.max(0, FINISH_KEYS.indexOf(a.finish || 'prism'))
  const eff = getEffectiveStatus(a, state.dueThreshold || 30)
  const exp = eff.exp
  const rawMeta = getStatusMeta(a.status || 'normal')

  let statusText = `${eff.badge} ${eff.label}`
  if (a.status === 'lent') {
    const parts = [a.lentTo ? `借给 ${a.lentTo}` : '已借出']
    if (a.returnBy) parts.push(`预计 ${a.returnBy} 归还`)
    statusText = `${rawMeta.badge} ${parts.join(' · ')}`
  }

  const fields = [
    ['状态', statusText],
    ['存放位置', a.loc],
    ['分类', a.cat],
    ['购买日期', a.buy || '未填写'],
    ['包装到期', a.end ? `${a.end} · ${due(a.end)}` : '未设置']
  ]
  const memberGroup = (state.groups || []).find(g => (g.itemUids || []).includes(a.uid))
  if (memberGroup) {
    fields.splice(3, 0, ['所属组合', `${memberGroup.name}（${memberGroup.itemUids.length} 张顺子）`])
  }
  if (a.opened || a.paoMonths > 0) {
    const openDesc = a.opened
      ? `已开封（${a.openedAt || '未填日期'}${a.paoMonths ? ` · ${a.paoMonths}个月 → ${exp.paoEnd}` : ''}）`
      : `未开封${a.paoMonths ? `（开封后可用 ${a.paoMonths} 个月）` : ''}`
    fields.push(['开封管理', openDesc])
  }
  if (exp.date) {
    fields.push([
      '生效到期',
      `${exp.date}（${exp.source === 'pao' ? '按开封期较早' : '按包装期'} · 提醒日 ${exp.remindDate}）`
    ])
  }
  if (a.qty != null && (Number(a.qty) !== 1 || a.minQty > 0 || a.unit)) {
    const stockNote =
      a.minQty > 0 && Number(a.qty) <= a.minQty ? `（⚠️ 低于补货线 ${a.minQty}）` : a.minQty > 0 ? `（补货线 ${a.minQty}）` : ''
    fields.push(['库存数量', `${a.qty}${a.unit || ''}${stockNote}`])
  }
  if (a.price !== '' && a.price != null) fields.push(['购入价格', `¥${a.price}`])
  if (a.owner || a.shared === false) {
    fields.push(['归属与共享', `${a.owner || '我'} · ${a.shared === false ? '🔒 仅个人私密' : '👨‍👩‍👧 家庭共享'}`])
  }
  if (a.memo) fields.push(['备注', a.memo])

  const history = Array.isArray(a.locHistory) ? [...a.locHistory].reverse() : []

  openModal(
    '收藏卡',
    `
    <div class="tilt ${a.finish || 'prism'}" style="${itemTheme(a)}">
      <div class="turn">
        <section class="side front" aria-label="卡片正面">
          <div class="face">
            <div class="row between">${number}<span class="stamp">mythings</span></div>
            ${renderArt(a, { preferFull: true, dueThreshold: state.dueThreshold })}
            <div class="caption"><h2>${esc(a.name)}</h2><span class="loc">${icon(6)}${esc(a.loc)}</span></div>
            <div class="row between edition"><span>${esc(a.cat)}</span><span>✧　${FINISH_NAMES[finishIdx]}　✧</span></div>
          </div>
        </section>
        <section class="side back" aria-label="卡片背面" inert>
          <div class="face">
            <div class="row between">${number}<span class="stamp">mythings</span></div>
            <div class="records">
              <h2>${esc(a.name)}</h2>
              ${
                onAdjustQty
                  ? `<div class="cardQtyBar">
                      <span>库存：<b>${a.qty ?? 1}${esc(a.unit || '')}</b></span>
                      <div class="row" style="margin:0">
                        <button type="button" id="cardQtyMinus" class="qtyMini">－1</button>
                        <button type="button" id="cardQtyPlus" class="qtyMini">＋1</button>
                      </div>
                    </div>`
                  : ''
              }
              ${fields.map(([label, value]) => `<div class="field"><span>${label}</span><b>${esc(value)}</b></div>`).join('')}
              ${a.hasExtra ? '<div class="extraWrap"><img id="extraPreview" alt="附件照片"></div>' : ''}
              ${
                history.length
                  ? `<details class="locHistoryBox">
                      <summary>位置变更历史 · ${history.length}</summary>
                      <ul class="historyList">
                        ${history
                          .map(
                            h =>
                              `<li><span>${esc(h.from)} → <b>${esc(h.to)}</b></span><small>${esc(
                                (h.at || '').slice(0, 16).replace('T', ' ')
                              )}</small></li>`
                          )
                          .join('')}
                      </ul>
                    </details>`
                  : ''
              }
              <h4>关联备忘 · ${notes.length}</h4>
              ${notes.map(n => `<button class="task" data-note="${n.id}">${n.done ? '✓' : '○'} ${esc(n.text)}</button>`).join('')}
            </div>
            <div class="row between actions">
              <button id="edit">编辑物品</button>
              ${!a.opened && onMarkOpened ? '<button id="markOpened">标记开封</button>' : ''}
              <button id="bind">关联备忘</button>
              <button class="danger" id="remove">删除</button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hint">${
      a.hasPhoto
        ? a.useCut && a.hasCut
          ? '2.5D 悬浮抠图卡 · 倾斜感受立体景深 · 轻点翻面'
          : '本地实拍照片卡 · 轻点翻面查看详情'
        : '拖动旋转模型 · 滚轮缩放 · 轻点翻面'
    }</div>
    <div class="viewerButtons">
      <button id="flip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 13a9 9 0 0 1 16-7l2 3m0-6v6h-6M21 11a9 9 0 0 1-16 7l-2-3m0 6v-6h6"/></svg><span>翻面查看详情</span></button>
      ${onFind ? `<button type="button" id="findItemBtn" class="viewerPill" title="进入物品寻找引导模式">${symbol('compass')}寻找</button>` : ''}
      <button type="button" id="sharePoster" class="viewerPill" title="生成并分享高清收藏卡海报">分享海报</button>
      ${
        isGyroSupported()
          ? '<button type="button" id="gyroToggle" class="viewerPill" aria-pressed="false" title="用手机倾斜感应驱动镭射反光">陀螺仪</button>'
          : ''
      }
      <div id="viewTools" hidden>
        <button type="button" id="zoomOut" aria-label="缩小" title="缩小">－</button>
        <button type="button" id="zoomIn" aria-label="放大" title="放大">＋</button>
        <button type="button" id="resetView" title="重置视角">重置</button>
      </div>
      ${
        a.hasPhoto
          ? '<div id="modelBar"><button id="build3d" disabled>生成 3D</button><button id="cancel3d" hidden>取消</button><button id="download3d" hidden>下载 GLB</button></div>'
          : ''
      }
    </div>`
  )
  modal.classList.add('viewer')

  const tilt = modal.querySelector('.tilt')
  const front = modal.querySelector('.front')
  const back = modal.querySelector('.back')
  const hint = modal.querySelector('.hint')
  const viewTools = modal.querySelector('#viewTools')

  bindShine(tilt, motion, true)

  let detachGyro = null
  const previous = modal.onclose
  const { sequence } = ctx
  if (sequence) {
    const header = modal.querySelector('h2')
    header.insertAdjacentHTML('afterend', `<div class="viewerSequence">
      <button type="button" data-step="-1" aria-label="上一张卡片">${symbol('right')}</button>
      <span aria-live="polite">${sequence.index + 1} / ${sequence.total}</span>
      <button type="button" data-step="1" aria-label="下一张卡片">${symbol('right')}</button>
    </div>`)
    const step = delta => {
      sequence.step(delta)
      modal.querySelector(`[data-step="${delta}"]`)?.focus({ preventScroll: true })
    }
    modal.querySelectorAll('[data-step]').forEach(btn => {
      btn.onclick = () => step(Number(btn.dataset.step))
    })
    modal.onkeydown = e => {
      if (e.defaultPrevented || e.target.tagName === 'CANVAS' || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      e.preventDefault()
      step(e.key === 'ArrowLeft' ? -1 : 1)
    }
  }
  modal.onclose = () => {
    modal.onkeydown = null
    detachGyro?.()
    detachGyro = null
    previous?.()
  }

  const gyroBtn = modal.querySelector('#gyroToggle')
  if (gyroBtn) {
    gyroBtn.onclick = async () => {
      if (detachGyro) {
        detachGyro()
        detachGyro = null
        gyroBtn.setAttribute('aria-pressed', 'false')
        gyroBtn.textContent = '陀螺仪'
        return
      }
      const perm = await requestGyroPermission()
      if (perm !== 'granted') {
        toast('未获得设备陀螺仪权限')
        return
      }
      if (!tilt.isConnected || !modal.open) return
      detachGyro = attachGyroTilt(tilt, motion)
      gyroBtn.setAttribute('aria-pressed', 'true')
      gyroBtn.textContent = '感应中'
      toast('倾斜手机即可体验镭射光效')
    }
  }

  const shareBtn = modal.querySelector('#sharePoster')
  shareBtn.onclick = async () => {
    shareBtn.disabled = true
    shareBtn.textContent = '生成中…'
    try {
      const liveCanvas = modal.querySelector('.front .art canvas')
      const artSource = liveCanvas || itemImageSrc(a, true)
      const outcome = await exportOrSharePoster(a, {
        artSource,
        dueThreshold: state.dueThreshold || 30
      })
      toast(outcome === 'shared' ? '海报已调用系统分享' : '高清收藏卡海报已下载')
    } catch (e) {
      toast('海报生成失败：' + (e?.message || ''))
    } finally {
      shareBtn.disabled = false
      shareBtn.textContent = '分享海报'
    }
  }

  if (a.hasExtra) {
    ensureMediaUrl('extra', a.id).then(url => {
      const img = back.querySelector('#extraPreview')
      if (img && url) img.src = url
    })
  }

  modal.querySelector('#edit').onclick = () => onEdit(a)
  const qMinus = modal.querySelector('#cardQtyMinus')
  const qPlus = modal.querySelector('#cardQtyPlus')
  if (qMinus && onAdjustQty) qMinus.onclick = () => onAdjustQty(a.id, -1, true)
  if (qPlus && onAdjustQty) qPlus.onclick = () => onAdjustQty(a.id, 1, true)
  const findBtn = modal.querySelector('#findItemBtn')
  if (findBtn && onFind) findBtn.onclick = () => onFind(a)
  const markOpenedBtn = modal.querySelector('#markOpened')
  if (markOpenedBtn) markOpenedBtn.onclick = () => onMarkOpened(a)
  modal.querySelector('#bind').onclick = () => onBind(a)
  modal.querySelector('#remove').onclick = () => onRemove(a)

  let dragged = false
  function flip() {
    hapticTap('light')
    const reversed = tilt.classList.toggle('reversed')
    front.inert = reversed
    back.inert = !reversed
    modal.querySelector('#flip span').textContent = reversed ? '翻回正面' : '翻面查看详情'
    hint.style.visibility = reversed ? 'hidden' : 'visible'
  }

  modal.querySelector('#flip').onclick = flip
  front.addEventListener('pointerdown', () => (dragged = false), true)
  front.onclick = () => {
    if (!dragged) flip()
  }

  function display(view) {
    const { canvas, rotate, zoom, reset } = view
    const img = modal.querySelector('.art img')
    if (img) img.replaceWith(canvas)
    canvas.tabIndex = 0
    canvas.setAttribute('aria-label', `${a.name} 3D 视图，可拖动或使用方向键旋转`)

    const pointers = new Map()
    let lastPos = null
    let lastPinchDist = 0

    canvas.onpointerdown = e => {
      canvas.setPointerCapture(e.pointerId)
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (pointers.size === 1) {
        lastPos = { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY }
      } else if (pointers.size === 2) {
        dragged = true
        const [p1, p2] = [...pointers.values()]
        lastPinchDist = Math.hypot(p2.x - p1.x, p2.y - p1.y)
      }
    }

    canvas.onpointermove = e => {
      if (!pointers.has(e.pointerId)) return
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (pointers.size === 2) {
        const [p1, p2] = [...pointers.values()]
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y)
        if (lastPinchDist > 0 && dist > 0) zoom(dist / lastPinchDist)
        lastPinchDist = dist
        return
      }
      if (!lastPos) return
      const totalDist = Math.hypot(e.clientX - lastPos.startX, e.clientY - lastPos.startY)
      if (totalDist > 5) dragged = true
      if (dragged) {
        const dx = e.clientX - lastPos.x
        const dy = e.clientY - lastPos.y
        rotate(dx * 0.015, dy * 0.015)
        lastPos.x = e.clientX
        lastPos.y = e.clientY
      }
    }

    const endPointer = e => {
      pointers.delete(e.pointerId)
      if (pointers.size < 2) lastPinchDist = 0
      if (pointers.size === 0) lastPos = null
    }
    canvas.onpointerup = endPointer
    canvas.onpointercancel = endPointer

    canvas.onwheel = e => {
      e.preventDefault()
      zoom(e.deltaY < 0 ? 1.12 : 0.89)
    }

    canvas.onkeydown = e => {
      const step = 0.18
      if (e.key === 'ArrowLeft') { e.preventDefault(); rotate(-step, 0) }
      else if (e.key === 'ArrowRight') { e.preventDefault(); rotate(step, 0) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); rotate(0, -step) }
      else if (e.key === 'ArrowDown') { e.preventDefault(); rotate(0, step) }
      else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoom(1.15) }
      else if (e.key === '-') { e.preventDefault(); zoom(0.87) }
      else if (e.key === '0') { e.preventDefault(); reset() }
    }

    viewTools.hidden = false
    modal.querySelector('#zoomIn').onclick = () => zoom(1.18)
    modal.querySelector('#zoomOut').onclick = () => zoom(0.84)
    modal.querySelector('#resetView').onclick = () => reset()
  }

  function bindPhotoControls() {
    const panel = modal.querySelector('#modelBar')
    const button = modal.querySelector('#build3d')
    const cancelBtn = modal.querySelector('#cancel3d')
    const download = modal.querySelector('#download3d')
    let mesh = null
    let showing = false

    const active = () => modal.open && panel.isConnected

    function message(text) {
      hint.textContent = text
      button.disabled = false
      button.textContent = mesh ? (showing ? '查看照片' : '查看 3D') : '生成 3D'
      cancelBtn.hidden = true
      download.hidden = !mesh
    }

    async function showMesh() {
      if (!active()) return
      try {
        const view = await reconstructed(mesh)
        if (!active()) return
        display(view)
        showing = true
        message('拖动旋转 · 滚轮缩放 · 背面由 AI 推测')
      } catch {
        message('当前设备无法预览，可下载模型')
      }
    }

    async function watch(jobInfo) {
      button.disabled = true
      button.textContent = '生成中…'
      cancelBtn.hidden = false
      hint.textContent = jobInfo.stageText || '正在本机建模，可关闭卡片，保持页面打开'
      jobInfo.onStage = text => {
        if (active()) hint.textContent = text
      }
      try {
        mesh = await jobInfo.job
        await showMesh()
        if (!active()) toast('3D 模型已保存，重新打开卡片即可查看')
      } catch (e) {
        const text =
          e instanceof TypeError || e.message === '启动服务'
            ? '请双击项目中的「启动mythings.cmd」后重试'
            : e.message
        if (active()) message(text)
        else toast(text)
      }
    }

    cancelBtn.onclick = async () => {
      if (!generating || generating.id !== a.id) return
      cancelBtn.disabled = true
      hint.textContent = '正在取消建模…'
      generating.controller?.abort()
      await cancelLocal3dJob().catch(() => {})
      cancelBtn.disabled = false
    }

    button.onclick = () => {
      if (showing) {
        modal.querySelector('.art').outerHTML = renderArt(a, {
          preferFull: true,
          dueThreshold: state.dueThreshold
        })
        viewTools.hidden = true
        showing = false
        message('照片卡 · 点击照片翻面')
        return
      }
      if (mesh) return showMesh()
      if (generating) {
        message('请等待上一件物品生成完成')
        return
      }
      const controller = new AbortController()
      const jobInfo = { id: a.id, controller, stageText: '', onStage: null }
      jobInfo.job = generateMeshForItem(a, {
        signal: controller.signal,
        onProgress: (stage, elapsed) => {
          const text = describeStage(stage, elapsed)
          jobInfo.stageText = text
          jobInfo.onStage?.(text)
        }
      }).finally(() => {
        if (generating === jobInfo) generating = null
      })
      generating = jobInfo
      watch(jobInfo)
    }

    download.onclick = () => {
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([mesh], { type: 'model/gltf-binary' }))
      link.download = sanitizeFilename(a.name, `item-${a.id}`) + '.glb'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    }

    if (generating?.id === a.id) {
      watch(generating)
    } else {
      cachedMesh(a.id)
        .then(bytes => {
          if (!active()) return
          if (bytes) {
            mesh = bytes
            showMesh()
          } else {
            message(a.hasCut ? '使用抠图在本机建模 · 背面由 AI 推测' : '建议使用背景干净的单件物品照片')
          }
        })
        .catch(() => message('无法读取模型缓存'))
    }
  }

  if (a.hasPhoto) {
    bindPhotoControls()
  } else {
    try {
      display(model(a.k))
    } catch {
      hint.textContent = '静态预览 · 轻点翻面'
    }
  }
}
