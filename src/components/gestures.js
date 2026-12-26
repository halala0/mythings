import { hapticTap } from '../native'

let suppressClickUntil = 0

function suppressNextClick(ms = 180) {
  suppressClickUntil = Date.now() + ms
}

// One-time global capture guard so finishing a drag/swipe never triggers an accidental card click,
// while never blocking toast Undo or modal control buttons.
if (typeof document !== 'undefined') {
  document.addEventListener(
    'click',
    e => {
      if (Date.now() < suppressClickUntil && !e.target.closest?.('#toast, .undoBtn')) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
    true
  )
}

/**
 * Pure helper to generate a clean default name when two cards are dragged together into a combo.
 */
export function suggestComboName(itemA, itemB, existingNames = new Set()) {
  const rootLoc = s => String(s || '').split('·')[0].trim()
  let base = '精选顺子'
  if (itemA?.cat && itemA.cat === itemB?.cat && itemA.cat !== '其他') {
    base = `${itemA.cat}顺子`
  } else if (rootLoc(itemA?.loc) && rootLoc(itemA?.loc) === rootLoc(itemB?.loc)) {
    base = `${rootLoc(itemA.loc)}顺子`
  } else if (itemA?.name) {
    base = `${String(itemA.name).slice(0, 6)}套组`
  }
  if (!existingNames.has(base)) return base
  for (let i = 2; i < 99; i++) {
    const cand = `${base} ${i}`
    if (!existingNames.has(cand)) return cand
  }
  return base
}

/**
 * Follow-finger physics swipe for Deck view (`卡堆` mode):
 * tracks live horizontal drag + rotation + next-card rise, flies out past threshold or springs back.
 */
export function bindDeckSwipe(stage, { onPrev, onNext }) {
  if (!stage) return
  let pointerId = null
  let startX = 0
  let startY = 0
  let startTime = 0
  let dx = 0
  let dy = 0
  let swiping = false
  let flying = false

  const getTop = () => stage.querySelector('.deckSlot.offset-0')
  const getNext = () => stage.querySelector('.deckSlot.offset-1')

  stage.onpointerdown = e => {
    if (flying || e.button > 0) return
    if (e.target.closest('.fav, .pickBox')) return
    pointerId = e.pointerId
    startX = e.clientX
    startY = e.clientY
    startTime = Date.now()
    dx = 0
    dy = 0
    swiping = false
  }

  stage.onpointermove = e => {
    if (e.pointerId !== pointerId || flying) return
    dx = e.clientX - startX
    dy = e.clientY - startY
    if (!swiping) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        swiping = true
        try { stage.setPointerCapture(pointerId) } catch { /* ignore */ }
      } else if (Math.abs(dy) > 16) {
        pointerId = null
        return
      } else {
        return
      }
    }
    const top = getTop()
    const next = getNext()
    if (top) {
      top.style.transition = 'none'
      top.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px, 0) rotate(${(dx * 0.045).toFixed(2)}deg)`
    }
    if (next) {
      const p = Math.min(1, Math.abs(dx) / 140)
      next.style.transition = 'none'
      next.style.transform = `translate(${(18 * (1 - p)).toFixed(1)}px, ${(14 * (1 - p)).toFixed(1)}px) rotate(${(3 * (1 - p)).toFixed(2)}deg) scale(${(0.95 + 0.05 * p).toFixed(3)})`
      next.style.opacity = String((0.82 + 0.18 * p).toFixed(2))
    }
    stage.dataset.swipeDir = dx < -48 ? 'next' : dx > 48 ? 'prev' : ''
  }

  const finish = e => {
    if (e.pointerId !== pointerId) return
    pointerId = null
    if (!swiping) return
    swiping = false
    suppressNextClick(300)
    const elapsed = Math.max(1, Date.now() - startTime)
    const vx = dx / elapsed
    const top = getTop()
    const next = getNext()
    stage.dataset.swipeDir = ''

    const shouldCommit = Math.abs(dx) > 70 || Math.abs(vx) > 0.45
    if (shouldCommit && top) {
      flying = true
      const dir = dx < 0 ? -1 : 1
      hapticTap('light')
      top.style.transition = 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s'
      top.style.transform = `translate3d(${dir * 380}px, ${(dy * 0.35).toFixed(1)}px, 0) rotate(${dir * 18}deg)`
      top.style.opacity = '0'
      setTimeout(() => {
        flying = false
        if (dir < 0) onNext()
        else onPrev()
      }, 175)
    } else {
      if (top) {
        top.style.transition = 'transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1)'
        top.style.transform = ''
      }
      if (next) {
        next.style.transition = 'transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.28s'
        next.style.transform = ''
        next.style.opacity = ''
      }
    }
  }

  stage.onpointerup = finish
  stage.onpointercancel = finish
}

/**
 * Horizontal thumb swipe directly on each `.comboFanStage` to scrub cards inside a straight stack
 * without opening the combo modal.
 */
export function bindComboStageSwipes(root, { onStep }) {
  if (!root) return
  root.querySelectorAll('.comboFanStage').forEach(stage => {
    const stack = stage.closest('.comboStack')
    const groupId = stack?.dataset.comboStack
    if (!groupId) return

    let pointerId = null
    let startX = 0
    let startY = 0
    let dx = 0
    let swiping = false

    stage.onpointerdown = e => {
      if (e.button > 0) return
      pointerId = e.pointerId
      startX = e.clientX
      startY = e.clientY
      dx = 0
      swiping = false
    }

    stage.onpointermove = e => {
      if (e.pointerId !== pointerId) return
      dx = e.clientX - startX
      const dy = e.clientY - startY
      if (!swiping) {
        if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          swiping = true
          try { stage.setPointerCapture(pointerId) } catch { /* ignore */ }
        } else if (Math.abs(dy) > 14) {
          pointerId = null
          return
        } else {
          return
        }
      }
      const front = stage.querySelector('.comboLayer.isFront')
      if (front) {
        front.style.transition = 'none'
        const clamped = Math.max(-46, Math.min(46, dx * 0.45))
        front.style.transform = `translate3d(${clamped.toFixed(1)}px, -5px, 0) rotate(${(clamped * 0.14).toFixed(2)}deg) scale(1.01)`
      }
    }

    const end = e => {
      if (e.pointerId !== pointerId) return
      pointerId = null
      const front = stage.querySelector('.comboLayer.isFront')
      if (front) {
        front.style.transition = ''
        front.style.transform = ''
      }
      if (!swiping) return
      swiping = false
      suppressNextClick(280)
      if (Math.abs(dx) > 32) {
        hapticTap('light')
        onStep(groupId, dx < 0 ? 1 : -1)
      }
    }

    stage.onpointerup = end
    stage.onpointercancel = end
  })
}

/**
 * Mobile long-press & desktop drag-to-merge on Collection grid cards:
 * - Drop a standalone card onto another standalone card -> merges both into a new straight combo!
 * - Drop a standalone card onto an existing `.comboStack` -> joins that combo!
 */
export function bindGridCardDragMerge(container, { enabled = true, onMergeCards, onAddToCombo }) {
  if (!container || !enabled) return

  let active = null
  let holdTimer = null
  let ghost = null
  let badge = null
  let currentDrop = null

  const clearDropHighlight = () => {
    if (currentDrop?.el) {
      currentDrop.el.classList.remove('dropMergeTarget', 'dropJoinTarget')
    }
    currentDrop = null
    if (badge) badge.hidden = true
  }

  const cleanup = () => {
    clearTimeout(holdTimer)
    holdTimer = null
    clearDropHighlight()
    if (active?.card) active.card.classList.remove('draggingSource')
    ghost?.remove()
    ghost = null
    badge?.remove()
    badge = null
    active = null
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onUp)
  }

  const startDrag = (card, itemId, clientX, clientY) => {
    const rect = card.getBoundingClientRect()
    hapticTap('medium')
    card.classList.add('draggingSource')

    ghost = card.cloneNode(true)
    ghost.classList.add('dragCardGhost')
    ghost.style.width = `${rect.width}px`
    ghost.style.height = `${rect.height}px`
    ghost.style.left = '0'
    ghost.style.top = '0'
    ghost.style.transform = `translate3d(${(clientX - rect.width / 2).toFixed(1)}px, ${(clientY - rect.height / 2).toFixed(1)}px, 0) scale(0.84) rotate(3deg)`
    document.body.append(ghost)

    badge = document.createElement('div')
    badge.className = 'dragActionBadge'
    badge.hidden = true
    document.body.append(badge)

    active.dragging = true
    active.width = rect.width
    active.height = rect.height
    active.itemId = itemId
  }

  const updateDropTarget = (clientX, clientY) => {
    const hits = document.elementsFromPoint(clientX, clientY)
    let nextDrop = null
    for (const el of hits) {
      const stack = el.closest?.('.comboStack')
      if (stack && stack.dataset.comboStack) {
        nextDrop = { type: 'combo', el: stack, groupId: stack.dataset.comboStack }
        break
      }
      const card = el.closest?.('.card')
      if (card && card !== active.card) {
        const targetId = Number(card.querySelector('.open[data-show]')?.dataset.show || 0)
        if (targetId && targetId !== active.itemId) {
          nextDrop = { type: 'card', el: card, targetId }
          break
        }
      }
    }

    if (currentDrop?.el !== nextDrop?.el) {
      clearDropHighlight()
      if (nextDrop) {
        currentDrop = nextDrop
        nextDrop.el.classList.add(nextDrop.type === 'combo' ? 'dropJoinTarget' : 'dropMergeTarget')
        if (badge) {
          badge.textContent = nextDrop.type === 'combo' ? '✦ 松手加入顺子' : '✦ 松手合成顺子'
          badge.hidden = false
        }
        hapticTap('light')
      }
    }

    if (badge && !badge.hidden) {
      badge.style.transform = `translate3d(${clientX.toFixed(1)}px, ${(clientY - 68).toFixed(1)}px, 0) translateX(-50%)`
    }
  }

  const onMove = e => {
    if (!active || e.pointerId !== active.pointerId) return
    const dx = e.clientX - active.startX
    const dy = e.clientY - active.startY
    const dist = Math.hypot(dx, dy)

    if (!active.dragging) {
      if (active.pointerType === 'touch') {
        // Cancel long-press if user starts scrolling before hold threshold
        if (dist > 10) cleanup()
        return
      }
      // Desktop mouse drag starts smoothly after 16px
      if (dist > 16) {
        startDrag(active.card, active.itemId, e.clientX, e.clientY)
      } else {
        return
      }
    }

    e.preventDefault()
    if (ghost) {
      ghost.style.transform = `translate3d(${(e.clientX - active.width / 2).toFixed(1)}px, ${(e.clientY - active.height / 2).toFixed(1)}px, 0) scale(0.84) rotate(${Math.max(-10, Math.min(10, dx * 0.05)).toFixed(1)}deg)`
    }
    updateDropTarget(e.clientX, e.clientY)
  }

  const onUp = e => {
    if (!active || e.pointerId !== active.pointerId) return
    const wasDragging = active.dragging
    const sourceId = active.itemId
    const drop = currentDrop
    cleanup()
    if (wasDragging) suppressNextClick(180)
    if (!wasDragging) return
    if (drop?.type === 'card') {
      onMergeCards?.(sourceId, drop.targetId)
    } else if (drop?.type === 'combo') {
      onAddToCombo?.(sourceId, drop.groupId)
    }
  }

  container.querySelectorAll('.grid > .card').forEach(card => {
    const openBtn = card.querySelector('.open[data-show]')
    const itemId = Number(openBtn?.dataset.show || 0)
    if (!itemId) return

    card.addEventListener('pointerdown', e => {
      if (e.button > 0) return
      if (e.target.closest('.fav, .pickBox')) return
      cleanup()
      active = {
        pointerId: e.pointerId,
        pointerType: e.pointerType,
        card,
        itemId,
        startX: e.clientX,
        startY: e.clientY,
        dragging: false
      }
      if (e.pointerType === 'touch') {
        holdTimer = setTimeout(() => {
          if (active && !active.dragging) {
            startDrag(card, itemId, active.startX, active.startY)
          }
        }, 320)
      }
      window.addEventListener('pointermove', onMove, { passive: false })
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
    })
  })
}

/**
 * Interactive gestures inside the Combo Fan Viewer (`dialog.comboViewer`):
 * - Drag focused card UPWARD > 65px to extract it out of the combo into a standalone card.
 * - Swipe left/right on the fan stage to glide between cards in the straight.
 */
export function bindComboSpreadGestures(wrapEl, { activeIdx, count, onSelect, onExtract }) {
  if (!wrapEl || count <= 0) return
  let pointerId = null
  let startX = 0
  let startY = 0
  let dx = 0
  let dy = 0
  let mode = '' // '' | 'extract' | 'swipe'
  let activeCard = null
  const hint = wrapEl.querySelector('#comboPullHint')

  wrapEl.onpointerdown = e => {
    if (e.button > 0) return
    pointerId = e.pointerId
    startX = e.clientX
    startY = e.clientY
    dx = 0
    dy = 0
    mode = ''
    activeCard = e.target.closest('.spreadCard.active')
  }

  wrapEl.onpointermove = e => {
    if (e.pointerId !== pointerId) return
    dx = e.clientX - startX
    dy = e.clientY - startY

    if (!mode) {
      if (activeCard && dy < -18 && Math.abs(dy) > Math.abs(dx) * 1.2) {
        mode = 'extract'
        try { wrapEl.setPointerCapture(pointerId) } catch { /* ignore */ }
      } else if (Math.abs(dx) > 18 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        mode = 'swipe'
        try { wrapEl.setPointerCapture(pointerId) } catch { /* ignore */ }
      } else {
        return
      }
    }

    if (mode === 'extract' && activeCard) {
      const lift = Math.max(-110, Math.min(0, dy))
      activeCard.style.transition = 'none'
      activeCard.style.transform = `translate3d(${(dx * 0.25).toFixed(1)}px, ${(lift - 20).toFixed(1)}px, 0) scale(1.06)`
      if (hint) {
        hint.hidden = false
        hint.classList.toggle('ready', lift < -65)
        hint.textContent = lift < -65 ? '↑ 松手移出组合变单卡' : '↑ 继续上拉移出本组'
      }
    }
  }

  const end = e => {
    if (e.pointerId !== pointerId) return
    pointerId = null
    if (hint) {
      hint.hidden = true
      hint.classList.remove('ready')
    }
    if (activeCard) {
      activeCard.style.transition = ''
      activeCard.style.transform = ''
    }
    const curMode = mode
    mode = ''
    activeCard = null

    if (curMode === 'extract') {
      suppressNextClick(300)
      if (dy < -65) {
        hapticTap('medium')
        onExtract?.()
      }
    } else if (curMode === 'swipe') {
      suppressNextClick(280)
      if (Math.abs(dx) > 40) {
        hapticTap('light')
        onSelect?.(activeIdx + (dx < 0 ? 1 : -1))
      }
    }
  }

  wrapEl.onpointerup = end
  wrapEl.onpointercancel = end
}
