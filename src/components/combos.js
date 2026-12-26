import { bindComboSpreadGestures } from './gestures'
import { symbol } from './symbols'
import { esc, getEffectiveStatus, icon } from '../utils'
import { itemTheme, renderArt } from '../viewer'

/**
 * Pure domain helpers for Card Combos (顺子套组).
 */
export function resolveComboMembers(group, itemsByUid) {
  if (!group || !Array.isArray(group.itemUids)) return []
  const result = []
  for (const uid of group.itemUids) {
    const it = itemsByUid.get(uid)
    if (it) result.push(it)
  }
  return result
}

/**
 * Computes display entries for the 3 gallery combo modes:
 * - 'single': all items displayed individually
 * - 'groups': focus on combos (with ungrouped items returned separately)
 * - 'mixed': combos with >=2 matching items render as stacked straights alongside standalone cards
 */
export function buildCollectionDisplayEntries(filteredItems, groups = [], displayMode = 'mixed') {
  const mode = displayMode === 'single' || displayMode === 'groups' ? displayMode : 'mixed'
  if (mode === 'single') {
    return {
      entries: filteredItems.map(item => ({ type: 'item', item })),
      ungroupedItems: []
    }
  }

  const filteredByUid = new Map(filteredItems.map(it => [it.uid || `item-${it.id}`, it]))
  const groupMembersMap = new Map()
  const itemUidToGroup = new Map()

  for (const g of groups || []) {
    const matched = []
    for (const uid of g.itemUids || []) {
      const it = filteredByUid.get(uid)
      if (it) matched.push(it)
    }
    if (matched.length > 0) {
      groupMembersMap.set(g.id, { group: g, items: matched })
      for (const it of matched) {
        itemUidToGroup.set(it.uid || `item-${it.id}`, g)
      }
    }
  }

  if (mode === 'groups') {
    const entries = [...groupMembersMap.values()].map(({ group, items }) => ({
      type: 'combo',
      group,
      items
    }))
    const ungroupedItems = filteredItems.filter(it => !itemUidToGroup.has(it.uid || `item-${it.id}`))
    return { entries, ungroupedItems }
  }

  // 'mixed': keep natural sort position; stack any group with >=2 matching cards
  const entries = []
  const emittedGroupIds = new Set()
  for (const it of filteredItems) {
    const uid = it.uid || `item-${it.id}`
    const g = itemUidToGroup.get(uid)
    const bundle = g ? groupMembersMap.get(g.id) : null
    if (bundle && bundle.items.length >= 2) {
      if (!emittedGroupIds.has(g.id)) {
        emittedGroupIds.add(g.id)
        entries.push({ type: 'combo', group: bundle.group, items: bundle.items })
      }
    } else {
      entries.push({ type: 'item', item: it })
    }
  }
  return { entries, ungroupedItems: [] }
}

export function assignItemToGroup(groups = [], itemUid, targetGroupId, nowIso = new Date().toISOString()) {
  if (!itemUid) return groups
  const cleaned = (groups || [])
    .map(g => {
      if (!g.itemUids?.includes(itemUid)) return g
      if (g.id === targetGroupId) return g
      return {
        ...g,
        itemUids: g.itemUids.filter(u => u !== itemUid),
        updatedAt: nowIso
      }
    })
    .filter(g => g.itemUids.length > 0)

  if (!targetGroupId) return cleaned
  return cleaned.map(g => {
    if (g.id !== targetGroupId) return g
    if (g.itemUids.includes(itemUid)) return g
    return { ...g, itemUids: [...g.itemUids, itemUid], updatedAt: nowIso }
  })
}

function selectFanWindow(total, activeIdx, maxVisible = 5) {
  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i)
  }
  const half = Math.floor(maxVisible / 2)
  let start = activeIdx - half
  if (start < 0) start = 0
  if (start + maxVisible > total) start = total - maxVisible
  return Array.from({ length: maxVisible }, (_, i) => start + i)
}

/**
 * Renders a straight-fanned combo card stack (顺子叠卡) for the collection grid.
 * - Clicking a peeking background card or the footer pills/arrows selects cards IN PLACE without opening modal.
 * - Clicking the active front card or the combo header opens the interactive straight-hand fan modal.
 */
export function renderComboStackCard(group, memberItems, rawActiveIdx = 0, { dueThreshold = 30 } = {}) {
  const count = memberItems.length
  const safeIdx = count ? ((rawActiveIdx % count) + count) % count : 0
  const activeItem = memberItems[safeIdx]
  const visibleIndices = selectFanWindow(count, safeIdx, 5)
  const visibleCount = visibleIndices.length
  const mid = (visibleCount - 1) / 2
  const spreadStep = visibleCount <= 2 ? 22 : visibleCount === 3 ? 23 : visibleCount === 4 ? 17 : 14
  const layersHtml = visibleIndices
    .map((idx, slot) => {
      const it = memberItems[idx]
      const rel = idx - safeIdx
      const pos = slot - mid
      const isFront = rel === 0
      const z = isFront ? 20 : 12 - Math.abs(rel)
      return `<button
        type="button"
        class="comboLayer ${it.finish || 'prism'} ${isFront ? 'isFront' : 'isPeek'}"
        style="${itemTheme(it)};--pos:${pos};--rel:${rel};--abs:${Math.abs(rel)};--step:${spreadStep}%;z-index:${z}"
        data-combo-id="${esc(group.id)}"
        data-combo-layer="${idx}"
        aria-label="${isFront ? `展开组合「${esc(group.name)}」，当前选中 ${esc(it.name)}` : `切换预览组合中的 ${esc(it.name)}`}"
      >
        <div class="face">
          <div class="serial">${symbol('sparkle')} #${String(it.id).padStart(4, '0')}</div>
          ${renderArt(it, { dueThreshold })}
          <div class="cardLabel">
            <div class="name">${esc(it.name)}</div>
            <span class="loc">${icon(6)}${esc(it.loc)}</span>
          </div>
        </div>
      </button>`
    })
    .join('')

  const dotsHtml = memberItems
    .map((it, idx) => {
      const on = idx === safeIdx
      return `<button
        type="button"
        class="comboPill ${on ? 'on' : ''}"
        data-combo-pick="${esc(group.id)}"
        data-combo-index="${idx}"
        aria-pressed="${on}"
        title="${esc(it.name)}"
      >${esc(it.name)}</button>`
    })
    .join('')

  return `<div class="comboStack" data-combo-stack="${esc(group.id)}">
    <div class="comboTopBar">
      <button type="button" class="comboTitleBtn" data-open-combo="${esc(group.id)}">
        <span class="comboCountBadge">顺子 · ${count} 张</span>
        <b class="comboTitle">${esc(group.name)}</b>
      </button>
      <button type="button" class="comboOpenPill" data-open-combo="${esc(group.id)}" title="展开查看整组手牌">展开 ›</button>
    </div>
    <div class="comboFanStage">${layersHtml}</div>
    <div class="comboQuickBar">
      <button type="button" class="comboStepBtn" data-combo-step="${esc(group.id)}" data-delta="-1" aria-label="上一张">‹</button>
      <div class="comboPills ${count <= 4 ? 'fitPills' : ''}">${dotsHtml}</div>
      <button type="button" class="comboStepBtn" data-combo-step="${esc(group.id)}" data-delta="1" aria-label="下一张">›</button>
    </div>
    <div class="comboMetaLine">
      <span>当前：<b>${esc(activeItem.name)}</b></span>
      <button type="button" class="comboDirect3d" data-combo-3d="${esc(group.id)}" data-item-id="${activeItem.id}">3D 闪卡</button>
    </div>
  </div>`
}

/**
 * Opens the interactive Straight-Hand Fan Viewer modal for a combo group.
 * Clicking any card selects & spotlights it; clicking the focused card (or the 3D button)
 * opens the 3D flashcard viewer with sequential prev/next stepping through the entire combo.
 */
export function openComboFanModal(groupId, ctx) {
  const {
    modal,
    getState,
    openModal,
    getActiveIdx,
    setActiveIdx,
    onOpenItemInCombo,
    onFindItem,
    onEditGroup,
    onCommitMutate,
    toast
  } = ctx

  const renderModalBody = () => {
    const state = getState()
    const group = (state.groups || []).find(g => g.id === groupId)
    if (!group) {
      if (modal.open) modal.close()
      return
    }
    const itemsByUid = new Map((state.items || []).map(it => [it.uid || `item-${it.id}`, it]))
    const members = resolveComboMembers(group, itemsByUid)
    if (!members.length) {
      if (modal.open) modal.close()
      return
    }

    const rawIdx = getActiveIdx(group.id)
    const activeIdx = ((rawIdx % members.length) + members.length) % members.length
    setActiveIdx(group.id, activeIdx)
    const activeItem = members[activeIdx]
    const eff = getEffectiveStatus(activeItem, state.dueThreshold || 30)

    const fanCardsHtml = members
      .map((it, idx) => {
        const rel = idx - activeIdx
        const active = idx === activeIdx
        return `<button
          type="button"
          class="spreadCard ${it.finish || 'prism'} ${active ? 'active' : ''}"
          style="${itemTheme(it)};--rel:${rel};--abs:${Math.abs(rel)};z-index:${active ? 40 : 30 - Math.abs(rel)}"
          data-spread-idx="${idx}"
          aria-pressed="${active}"
          title="${active ? '再次点击打开 3D 闪卡' : `选中 ${esc(it.name)}`}"
        >
          <div class="face">
            <div class="serial">${symbol('sparkle')} #${String(it.id).padStart(4, '0')}</div>
            ${renderArt(it, { dueThreshold: state.dueThreshold })}
            <div class="cardLabel">
              <div class="name">${esc(it.name)}</div>
              <span class="loc">${icon(6)}${esc(it.loc)}</span>
            </div>
          </div>
        </button>`
      })
      .join('')

    openModal(
      group.name,
      `<div class="comboModalBody">
        <div class="comboModalTop">
          <div class="comboModalSub">
            <span class="comboCountBadge">顺子套组 · ${members.length} 张</span>
            ${group.desc ? `<span class="comboModalDesc">${esc(group.desc)}</span>` : '<span class="comboModalDesc">点击任意卡片切换选中，再次点击聚焦卡直接进入 3D 闪卡</span>'}
          </div>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="comboEditBtn">编辑组合</button>
            <button type="button" class="soft slim danger" id="comboDissolveBtn">解散组合</button>
          </div>
        </div>

        <div class="comboSpreadWrap" id="comboSpreadWrap">
          <div id="comboPullHint" class="comboPullHint" hidden>↑ 继续上拉移出本组</div>
          <div class="comboSpread" id="comboSpread">${fanCardsHtml}</div>
        </div>

        <div class="comboInspector">
          <div class="comboInspectorMeta">
            <span class="comboOrderTag">${activeIdx + 1} / ${members.length}</span>
            <div>
              <h3>${esc(activeItem.name)}</h3>
              <small>${icon(6)} ${esc(activeItem.loc)} · ${esc(activeItem.cat)} · ${eff.badge} ${eff.label}</small>
            </div>
          </div>
          <div class="comboInspectorActions">
            <div class="row" style="margin:0">
              <button type="button" class="soft slim" id="comboPrevBtn" aria-label="上一张">← 上一张</button>
              <button type="button" class="soft slim" id="comboNextBtn" aria-label="下一张">下一张 →</button>
              ${
                members.length > 1
                  ? `<button type="button" class="soft slim" id="comboMoveLeft" ${activeIdx === 0 ? 'disabled' : ''} title="将此卡向左移一位">⇤ 左移</button>
                     <button type="button" class="soft slim" id="comboMoveRight" ${activeIdx === members.length - 1 ? 'disabled' : ''} title="将此卡向右移一位">右移 ⇥</button>`
                  : ''
              }
            </div>
            <div class="row" style="margin:0">
              <button type="button" class="soft slim" id="comboExtractBtn" title="将此卡移出组合变回单卡">移出本组</button>
              <button type="button" class="soft slim" id="comboFindBtn">${symbol('compass')} 寻找</button>
              <button type="button" class="primary slim" id="comboOpen3dBtn">${symbol('sparkle')} 查看 3D 闪卡</button>
            </div>
          </div>
        </div>
      </div>`
    )
    modal.classList.add('comboViewer')

    const prevOnClose = modal.onclose
    modal.onclose = () => {
      modal.classList.remove('comboViewer')
      modal.onkeydown = null
      prevOnClose?.()
    }

    const selectIdx = nextIdx => {
      const wrapped = ((nextIdx % members.length) + members.length) % members.length
      setActiveIdx(group.id, wrapped)
      renderModalBody()
    }

    modal.onkeydown = e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        selectIdx(activeIdx - 1)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        selectIdx(activeIdx + 1)
      }
    }

    modal.querySelectorAll('[data-spread-idx]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.spreadIdx)
        if (idx === activeIdx) {
          onOpenItemInCombo(group.id, members, activeIdx)
        } else {
          selectIdx(idx)
        }
      }
    })

    // Ensure active card is scrolled into view on narrow/overflow screens
    modal.querySelector('.spreadCard.active')?.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' })

    const extractCurrent = async () => {
      const targetUid = activeItem.uid || `item-${activeItem.id}`
      const targetName = activeItem.name
      const prevGroupSnapshot = { ...group, itemUids: [...group.itemUids] }
      const remaining = (group.itemUids || []).filter(u => u !== targetUid)
      const nowIso = new Date().toISOString()
      const dissolved = remaining.length < 2
      if (dissolved) modal.close()
      const wasOpen = !dissolved
      await onCommitMutate(
        latest => ({
          ...latest,
          groups: dissolved
            ? (latest.groups || []).filter(g => g.id !== group.id)
            : (latest.groups || []).map(g =>
                g.id === group.id ? { ...g, itemUids: remaining, updatedAt: nowIso } : g
              )
        }),
        dissolved
          ? `已移出「${targetName}」，剩余不足 2 张自动恢复为单卡`
          : `已将「${targetName}」移出「${group.name}」`,
        {
          keepModal: wasOpen,
          undoAction: async () => {
            const stayOpen = modal.open && modal.classList.contains('comboViewer')
            await onCommitMutate(
              latest => ({
                ...latest,
                groups: latest.groups?.some(g => g.id === prevGroupSnapshot.id)
                  ? latest.groups.map(g =>
                      g.id === prevGroupSnapshot.id
                        ? { ...prevGroupSnapshot, updatedAt: new Date().toISOString() }
                        : g
                    )
                  : [{ ...prevGroupSnapshot, updatedAt: new Date().toISOString() }, ...(latest.groups || [])]
              }),
              `已将「${targetName}」放回组合`,
              { keepModal: stayOpen }
            )
            if (stayOpen) {
              setActiveIdx(group.id, activeIdx)
              renderModalBody()
            }
          }
        }
      )
      if (wasOpen) {
        setActiveIdx(group.id, Math.max(0, activeIdx - 1))
        renderModalBody()
        // Keep the extract undo toast mounted inside the freshly re-rendered comboViewer
        const t = document.getElementById('toast')
        if (t && modal.open && t.textContent) modal.append(t)
      }
    }

    modal.querySelector('#comboExtractBtn').onclick = () => extractCurrent()
    bindComboSpreadGestures(modal.querySelector('#comboSpreadWrap'), {
      activeIdx,
      count: members.length,
      onSelect: nextIdx => selectIdx(nextIdx),
      onExtract: () => extractCurrent()
    })

    modal.querySelector('#comboPrevBtn').onclick = () => selectIdx(activeIdx - 1)
    modal.querySelector('#comboNextBtn').onclick = () => selectIdx(activeIdx + 1)
    modal.querySelector('#comboOpen3dBtn').onclick = () => onOpenItemInCombo(group.id, members, activeIdx)
    modal.querySelector('#comboFindBtn').onclick = () => onFindItem(activeItem)
    modal.querySelector('#comboEditBtn').onclick = () => onEditGroup(group)

    const reorder = async delta => {
      const nextPos = activeIdx + delta
      if (nextPos < 0 || nextPos >= members.length) return
      const nextUids = members.map(m => m.uid || `item-${m.id}`)
      const [moved] = nextUids.splice(activeIdx, 1)
      nextUids.splice(nextPos, 0, moved)
      setActiveIdx(group.id, nextPos)
      const nowIso = new Date().toISOString()
      await onCommitMutate(
        latest => ({
          ...latest,
          groups: (latest.groups || []).map(g =>
            g.id === group.id ? { ...g, itemUids: nextUids, updatedAt: nowIso } : g
          )
        }),
        '',
        { keepModal: true }
      )
      renderModalBody()
    }
    const leftBtn = modal.querySelector('#comboMoveLeft')
    const rightBtn = modal.querySelector('#comboMoveRight')
    if (leftBtn) leftBtn.onclick = () => reorder(-1)
    if (rightBtn) rightBtn.onclick = () => reorder(1)

    modal.querySelector('#comboDissolveBtn').onclick = async () => {
      if (!confirm(`确认解散组合「${group.name}」？其中的 ${members.length} 件物品卡片会全部保留为独立单卡。`)) return
      const deletedCopy = { ...group, itemUids: [...group.itemUids] }
      modal.close()
      await onCommitMutate(
        latest => ({
          ...latest,
          groups: (latest.groups || []).filter(g => g.id !== group.id)
        }),
        `已解散组合「${group.name}」`,
        {
          undoAction: () =>
            onCommitMutate(
              latest => ({
                ...latest,
                groups: latest.groups?.some(g => g.id === deletedCopy.id)
                  ? latest.groups
                  : [{ ...deletedCopy, updatedAt: new Date().toISOString() }, ...(latest.groups || [])]
              }),
              `已恢复组合「${deletedCopy.name}」`
            )
        }
      )
    }
  }

  renderModalBody()
}

/**
 * Modal for creating a new combo or editing an existing combo's name, members, and straight order.
 */
export function openComboEditorModal(ctx, { editGroup = null, preselectedUids = [] } = {}) {
  const { modal, getState, openModal, onCommitMutate, toast, onAfterSave } = ctx
  const state = getState()
  const items = state.items || []
  const itemsByUid = new Map(items.map(it => [it.uid || `item-${it.id}`, it]))
  const otherGroupByUid = new Map()
  for (const g of state.groups || []) {
    if (editGroup && g.id === editGroup.id) continue
    for (const u of g.itemUids || []) otherGroupByUid.set(u, g.name)
  }

  let selectedUids = editGroup
    ? (editGroup.itemUids || []).filter(u => itemsByUid.has(u))
    : preselectedUids.filter(u => itemsByUid.has(u))
  let filterText = ''

  openModal(
    editGroup ? '编辑闪卡组合' : '新建闪卡组合',
    `<form id="comboEditorForm">
      <label>组合名称
        <input name="name" required maxlength="30" placeholder="例如 随身数码顺子 / 护肤一套 / 出差装备" value="${esc(editGroup?.name || '')}">
      </label>
      <label>简短备注（选填）
        <input name="desc" maxlength="80" placeholder="例如 耳机 · 相机 · 手表" value="${esc(editGroup?.desc || '')}">
      </label>
      <div class="comboOrderSection">
        <div class="row between" style="margin:12px 0 6px">
          <span style="font-size:13px;font-weight:600">已选顺子顺序（<b id="comboSelCount">${selectedUids.length}</b> 张，至少选 2 张）</span>
        </div>
        <div id="comboSelectedOrder" class="comboSelectedOrder"></div>
      </div>
      <div style="margin-top:12px">
        <input type="search" id="comboItemFilter" placeholder="搜索要加入组合的卡片…">
        <div id="comboChecklist" class="comboChecklist"></div>
      </div>
      <p id="comboFormErr" class="formError" hidden></p>
      <button type="submit" class="primary wide">${editGroup ? '保存组合修改' : '✦ 生成顺子组合'}</button>
    </form>`
  )

  const form = modal.querySelector('#comboEditorForm')
  const countEl = modal.querySelector('#comboSelCount')
  const orderEl = modal.querySelector('#comboSelectedOrder')
  const listEl = modal.querySelector('#comboChecklist')
  const errEl = modal.querySelector('#comboFormErr')

  const renderOrder = () => {
    countEl.textContent = String(selectedUids.length)
    if (!selectedUids.length) {
      orderEl.innerHTML = '<span class="scanHelp" style="margin:0">请在下方勾选至少 2 张物品卡片组成顺子。</span>'
      return
    }
    orderEl.innerHTML = selectedUids
      .map((uid, idx) => {
        const it = itemsByUid.get(uid)
        if (!it) return ''
        return `<div class="comboOrderChip">
          <span class="comboOrderNum">${idx + 1}</span>
          <b>${esc(it.name)}</b>
          <button type="button" data-ord-move="${idx}" data-delta="-1" ${idx === 0 ? 'disabled' : ''} aria-label="前移">‹</button>
          <button type="button" data-ord-move="${idx}" data-delta="1" ${idx === selectedUids.length - 1 ? 'disabled' : ''} aria-label="后移">›</button>
          <button type="button" data-ord-remove="${esc(uid)}" aria-label="移出">×</button>
        </div>`
      })
      .join('')

    orderEl.querySelectorAll('[data-ord-move]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.ordMove)
        const next = idx + Number(btn.dataset.delta)
        if (next < 0 || next >= selectedUids.length) return
        const [m] = selectedUids.splice(idx, 1)
        selectedUids.splice(next, 0, m)
        renderOrder()
      }
    })
    orderEl.querySelectorAll('[data-ord-remove]').forEach(btn => {
      btn.onclick = () => {
        const uid = btn.dataset.ordRemove
        selectedUids = selectedUids.filter(u => u !== uid)
        renderOrder()
        renderChecklist()
      }
    })
  }

  const renderChecklist = () => {
    const q = filterText.trim().toLowerCase()
    const selectedSet = new Set(selectedUids)
    const matched = items.filter(it => {
      if (!q) return true
      return `${it.name} ${it.loc} ${it.cat}`.toLowerCase().includes(q)
    })
    if (!matched.length) {
      listEl.innerHTML = '<p class="scanHelp" style="text-align:center;margin:12px 0">没有匹配的卡片</p>'
      return
    }
    listEl.innerHTML = matched
      .map(it => {
        const uid = it.uid || `item-${it.id}`
        const checked = selectedSet.has(uid)
        const otherName = otherGroupByUid.get(uid)
        return `<label class="comboPickRow ${checked ? 'checked' : ''}">
          <input type="checkbox" value="${esc(uid)}" ${checked ? 'checked' : ''}>
          <span class="comboPickInfo">
            <b>${esc(it.name)}</b>
            <small>${esc(it.loc)} · ${esc(it.cat)}${otherName ? ` · 当前在「${esc(otherName)}」` : ''}</small>
          </span>
        </label>`
      })
      .join('')

    listEl.querySelectorAll('input[type=checkbox]').forEach(cb => {
      cb.onchange = () => {
        const uid = cb.value
        if (cb.checked) {
          if (!selectedUids.includes(uid)) selectedUids.push(uid)
        } else {
          selectedUids = selectedUids.filter(u => u !== uid)
        }
        cb.closest('.comboPickRow')?.classList.toggle('checked', cb.checked)
        errEl.hidden = true
        renderOrder()
      }
    })
  }

  modal.querySelector('#comboItemFilter').oninput = e => {
    filterText = e.target.value
    renderChecklist()
  }

  renderOrder()
  renderChecklist()

  form.onsubmit = async e => {
    e.preventDefault()
    const name = form.name.value.trim()
    const desc = form.desc.value.trim()
    if (!name) {
      errEl.textContent = '请输入组合名称'
      errEl.hidden = false
      return
    }
    if (selectedUids.length < 2) {
      errEl.textContent = '请至少选择 2 张卡片组成顺子套组'
      errEl.hidden = false
      return
    }

    const nowIso = new Date().toISOString()
    const pickedSet = new Set(selectedUids)
    const groupId = editGroup
      ? editGroup.id
      : `grp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`

    const next = await onCommitMutate(
      latest => {
        const cleanedOthers = (latest.groups || [])
          .filter(g => g.id !== groupId)
          .map(g => {
            const kept = (g.itemUids || []).filter(u => !pickedSet.has(u))
            return kept.length === (g.itemUids || []).length
              ? g
              : { ...g, itemUids: kept, updatedAt: nowIso }
          })
          .filter(g => g.itemUids.length > 0)

        const newEntry = {
          id: groupId,
          name,
          desc,
          itemUids: [...selectedUids],
          updatedAt: nowIso
        }
        return {
          ...latest,
          groups: editGroup
            ? [
                ...cleanedOthers.slice(0, Math.max(0, (latest.groups || []).findIndex(g => g.id === groupId))),
                newEntry,
                ...cleanedOthers.slice(Math.max(0, (latest.groups || []).findIndex(g => g.id === groupId)))
              ]
            : [newEntry, ...cleanedOthers]
        }
      },
      editGroup ? `已更新组合「${name}」` : `✦ 已生成顺子组合「${name}」（${selectedUids.length} 张）`
    )
    if (next && onAfterSave) onAfterSave(groupId)
  }
}
