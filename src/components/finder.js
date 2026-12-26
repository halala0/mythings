import { ensureMediaUrl } from '../db'
import { hapticTap } from '../native'
import { esc, getSpacePath, getStatusMeta } from '../utils'
import { itemImageSrc } from '../viewer'

/**
 * Pure finder path resolver: derives step-by-step breadcrumb chain from space tree or `loc` text,
 * and locates the nearest space with a real-world photo + matching pin coordinates.
 */
export function resolveFinderPath(item, spaces = []) {
  const byId = new Map(spaces.map(s => [s.id, s]))
  const chain = []

  let matchedSpace = item.spaceId ? byId.get(item.spaceId) : null
  if (!matchedSpace && item.loc) {
    const norm = item.loc.replace(/\s*·\s*/g, ' · ').trim()
    matchedSpace = spaces.find(s => getSpacePath(spaces, s.id) === norm) || null
  }

  if (matchedSpace) {
    let cur = matchedSpace
    const seen = new Set()
    while (cur && !seen.has(cur.id)) {
      seen.add(cur.id)
      chain.unshift({ id: cur.id, name: cur.name, icon: cur.icon || '📦' })
      cur = cur.parentId ? byId.get(cur.parentId) : null
    }
  } else if (item.loc) {
    for (const part of String(item.loc).split(/[·/\\>-]+/).map(s => s.trim()).filter(Boolean)) {
      chain.push({ id: '', name: part, icon: '📍' })
    }
  }

  // Locate nearest space (self or parent) with a real photo + pin highlighting this item or child space
  let photoSpace = null
  let highlightPin = null
  for (let i = chain.length - 1; i >= 0; i--) {
    const sp = byId.get(chain[i].id)
    if (!sp || !sp.hasPhoto) continue
    photoSpace = sp
    const pins = sp.pins || []
    highlightPin =
      pins.find(p => Number(p.itemId) === Number(item.id)) ||
      (i + 1 < chain.length ? pins.find(p => p.childSpaceId === chain[i + 1].id) : null) ||
      null
    break
  }

  return {
    steps: [{ id: '', name: '我的家', icon: '🏠' }, ...chain],
    photoSpace,
    highlightPin
  }
}

export function openItemFinderModal(item, ctx) {
  const { modal, getState, openModal, onCommitMutate, onOpenDetail, toast } = ctx
  const state = getState()
  const spaces = state.spaces || []
  const info = resolveFinderPath(item, spaces)
  const statusMeta = getStatusMeta(item.status || 'normal')

  openModal(
    '🧭 物品寻找模式',
    `<div class="finderPanel">
      <div class="finderHeader">
        <img src="${itemImageSrc(item)}" alt="">
        <div>
          <h3>${esc(item.name)}</h3>
          <small>${statusMeta.badge} ${statusMeta.label}${
            item.status === 'lent' && item.lentTo ? ` · 借给 ${esc(item.lentTo)}` : ''
          }</small>
        </div>
      </div>

      <div class="finderSteps">
        <h4>📍 最后存放路径</h4>
        ${info.steps
          .map(
            (st, idx) =>
              `<div class="finderStep ${idx === info.steps.length - 1 ? 'target' : ''}">
                <span>${esc(st.icon)}</span><b>${esc(st.name)}</b>
              </div>${idx < info.steps.length - 1 ? '<div class="finderArrow">↓</div>' : ''}`
          )
          .join('')}
      </div>

      ${
        info.photoSpace
          ? `<div class="finderPhotoBox">
              <h4>📷 ${esc(info.photoSpace.name)} 实景位置</h4>
              <div class="spaceStage">
                <img id="finderSpaceImg" alt="${esc(info.photoSpace.name)} 实景图">
                ${
                  info.highlightPin
                    ? `<div class="pinMarker finderPulse" style="left:${info.highlightPin.x * 100}%;top:${
                        info.highlightPin.y * 100
                      }%">
                        <span class="pinDot"><span class="pinPulse"></span><span>${esc(
                          info.highlightPin.label || item.name
                        )}</span></span>
                      </div>`
                    : ''
                }
              </div>
            </div>`
          : '<p class="scanHelp">提示：在「空间」页为房间或柜子上传实景照片并标注位置后，此处将直接高亮实景位置。</p>'
      }

      <div id="finderMoveBox" class="settingGroup" hidden style="margin-top:12px">
        <label>选择新空间（选填）
          <select id="finderNewSpace">
            <option value="">不绑定空间树</option>
            ${spaces
              .map(
                s =>
                  `<option value="${esc(s.id)}" ${s.id === item.spaceId ? 'selected' : ''}>${esc(
                    s.icon
                  )} ${esc(getSpacePath(spaces, s.id))}</option>`
              )
              .join('')}
          </select>
        </label>
        <label>新存放位置<input id="finderNewLoc" maxlength="100" value="${esc(item.loc)}"></label>
        <button type="button" class="primary wide" id="finderSaveMove">保存新位置并记录历史</button>
      </div>

      <div class="row wrapRow" style="margin-top:14px">
        <button type="button" class="primary" id="finderFoundBtn" style="flex:1">找到了 ✓</button>
        <button type="button" class="soft" id="finderMoveBtn">已移动位置</button>
        <button type="button" class="soft" id="finderOpenCard">打开闪卡</button>
      </div>
    </div>`
  )

  if (info.photoSpace) {
    ensureMediaUrl('space-photo', info.photoSpace.id).then(url => {
      const img = modal.querySelector('#finderSpaceImg')
      if (img && url) img.src = url
    })
  }

  modal.querySelector('#finderFoundBtn').onclick = async () => {
    hapticTap('medium')
    if (item.status === 'lost' || item.status === 'lent') {
      await onCommitMutate(
        latest => ({
          ...latest,
          items: latest.items.map(x =>
            x.id === item.id
              ? { ...x, status: 'normal', lentTo: '', returnBy: '', updatedAt: new Date().toISOString() }
              : x
          )
        }),
        `✓ 太好了！「${item.name}」已恢复为正常状态`
      )
    } else {
      modal.close()
      toast(`✓ 已找到「${item.name}」（${item.loc}）`)
    }
  }

  const moveBox = modal.querySelector('#finderMoveBox')
  const spaceSel = modal.querySelector('#finderNewSpace')
  const locInput = modal.querySelector('#finderNewLoc')
  spaceSel.onchange = () => {
    if (spaceSel.value) {
      const p = getSpacePath(spaces, spaceSel.value)
      if (p) locInput.value = p
    }
  }
  modal.querySelector('#finderMoveBtn').onclick = () => {
    moveBox.hidden = !moveBox.hidden
    if (!moveBox.hidden) locInput.focus()
  }
  modal.querySelector('#finderSaveMove').onclick = async () => {
    const nextLoc = locInput.value.trim()
    if (!nextLoc) return
    const nextSpaceId = spaceSel.value || ''
    const nowIso = new Date().toISOString()
    await onCommitMutate(
      latest => ({
        ...latest,
        items: latest.items.map(x => {
          if (x.id !== item.id) return x
          const hist =
            x.loc !== nextLoc
              ? [...(x.locHistory || []), { from: x.loc, to: nextLoc, at: nowIso }].slice(-30)
              : x.locHistory || []
          return { ...x, loc: nextLoc, spaceId: nextSpaceId, locHistory: hist, updatedAt: nowIso }
        })
      }),
      `已更新「${item.name}」的位置至 ${nextLoc}`
    )
  }

  modal.querySelector('#finderOpenCard').onclick = () => onOpenDetail(item)
}
