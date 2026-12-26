import { ensureMediaUrl, getCachedUrl } from './db'
import { openQrScanLookupModal, openSpaceQrStickerModal } from './qrcode'
import { ROOM_STYLES, mountRoom3D } from './room3d'
import {
  SPACE_ICONS,
  canvasToBlob,
  esc,
  getSpaceDescendantIds,
  getSpacePath,
  icon,
  itemBelongsToSpace
} from './utils'

let activeSpaceId = ''
let pinMode = false
let spaceViewMode = 'tree' // 'tree' | 'room3d'
let roomStyle = 'auto' // 'auto' | 'warm' | 'cyber' | 'minimal'
let activeRoomController = null

export function setSpaceViewMode(mode) {
  spaceViewMode = mode === 'room3d' ? 'room3d' : 'tree'
}

export function destroyActiveRoom3D() {
  if (activeRoomController) {
    activeRoomController.destroy()
    activeRoomController = null
  }
}

export function setActiveSpace(spaceId) {
  activeSpaceId = spaceId || ''
  pinMode = false
}

export function getActiveSpaceId() {
  return activeSpaceId
}

function buildTreeRows(spaces, items, parentId = null, depth = 0) {
  const children = spaces.filter(s => (s.parentId || null) === parentId)
  let html = ''
  for (const sp of children) {
    const count = items.filter(it => itemBelongsToSpace(it, spaces, sp.id)).length
    const isSelected = activeSpaceId === sp.id
    html += `<button type="button" class="spaceNode ${isSelected ? 'on' : ''}" data-space="${esc(sp.id)}" style="--depth:${depth}">
      <span class="spaceIcon">${esc(sp.icon || '📦')}</span>
      <span class="spaceName">${esc(sp.name)}</span>
      ${sp.hasPhoto ? '<span class="spaceTag" title="有实景图">📷</span>' : ''}
      <small class="spaceCount">${count}</small>
    </button>`
    html += buildTreeRows(spaces, items, sp.id, depth + 1)
  }
  return html
}

export function openSpaceFormModal(ctx, { editSpace = null, defaultParentId = null } = {}) {
  const { modal, getState, openModal, onMutate } = ctx
  const state = getState()
  const spaces = state.spaces || []
  const excluded = editSpace ? getSpaceDescendantIds(spaces, editSpace.id) : new Set()
  const parentOptions = spaces.filter(s => !excluded.has(s.id))
  const selectedParent = editSpace ? editSpace.parentId || '' : defaultParentId || ''
  const selectedIcon = editSpace?.icon || (selectedParent ? '🗄️' : '🛏️')

  openModal(
    editSpace ? '编辑空间' : '新建空间',
    `<form id="spaceForm">
      <label>空间名称<input name="name" required maxlength="30" placeholder="例如 卧室、床头柜、第一层抽屉" value="${esc(editSpace?.name || '')}"></label>
      <label>上级空间
        <select name="parentId">
          <option value="">🏠 我的家（顶层房间）</option>
          ${parentOptions
            .map(
              s =>
                `<option value="${esc(s.id)}" ${s.id === selectedParent ? 'selected' : ''}>${esc(
                  getSpacePath(spaces, s.id)
                )}</option>`
            )
            .join('')}
        </select>
      </label>
      <fieldset>
        <legend>空间图标</legend>
        <div class="iconPicker">
          ${SPACE_ICONS.map(
            ic =>
              `<label><input type="radio" name="icon" value="${ic}" ${
                selectedIcon === ic ? 'checked' : ''
              }><span>${ic}</span></label>`
          ).join('')}
        </div>
      </fieldset>
      <button class="primary wide" type="submit">${editSpace ? '保存修改' : '创建空间'}</button>
    </form>`
  )

  modal.querySelector('#spaceForm').onsubmit = async e => {
    e.preventDefault()
    const fd = new FormData(e.target)
    const name = String(fd.get('name') || '').trim()
    const parentId = String(fd.get('parentId') || '') || null
    const ic = String(fd.get('icon') || '📦')
    if (!name) return

    const nowIso = new Date().toISOString()
    if (editSpace) {
      await onMutate(
        latest => ({
          ...latest,
          spaces: latest.spaces.map(s =>
            s.id === editSpace.id ? { ...s, name, parentId, icon: ic, updatedAt: nowIso } : s
          )
        }),
        '空间已更新'
      )
    } else {
      const newId = `sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`
      activeSpaceId = newId
      await onMutate(
        latest => ({
          ...latest,
          spaces: [
            ...latest.spaces,
            { id: newId, name, icon: ic, parentId, hasPhoto: false, updatedAt: nowIso, pins: [] }
          ]
        }),
        `已创建空间「${name}」`
      )
    }
  }
}

function openPinModal(space, x, y, ctx) {
  const { modal, getState, openModal, onMutate } = ctx
  const state = getState()
  const childSpaces = state.spaces.filter(s => s.parentId === space.id)
  const spaceItems = state.items.filter(it => itemBelongsToSpace(it, state.spaces, space.id))

  openModal(
    '在实景图上添加位置标注',
    `<form id="pinForm">
      <label>标注名称<input name="label" required maxlength="30" placeholder="例如 第一层抽屉 / 相机"></label>
      <label>点击后跳转到子空间（可选）
        <select name="childSpaceId">
          <option value="">不关联子空间</option>
          ${childSpaces.map(c => `<option value="${esc(c.id)}">${esc(c.icon)} ${esc(c.name)}</option>`).join('')}
        </select>
      </label>
      <label>或直接打开物品闪卡（可选）
        <select name="itemId">
          <option value="0">不关联具体物品</option>
          ${spaceItems.map(it => `<option value="${it.id}">${esc(it.name)} · ${esc(it.loc)}</option>`).join('')}
        </select>
      </label>
      <button class="primary wide" type="submit">保存标注点</button>
    </form>`
  )

  const form = modal.querySelector('#pinForm')
  form.childSpaceId.onchange = () => {
    if (form.childSpaceId.value && !form.label.value.trim()) {
      const sp = childSpaces.find(c => c.id === form.childSpaceId.value)
      if (sp) form.label.value = sp.name
    }
  }
  form.itemId.onchange = () => {
    if (Number(form.itemId.value) && !form.label.value.trim()) {
      const it = spaceItems.find(i => i.id === Number(form.itemId.value))
      if (it) form.label.value = it.name
    }
  }

  form.onsubmit = async e => {
    e.preventDefault()
    const label = form.label.value.trim()
    if (!label) return
    const childSpaceId = form.childSpaceId.value || ''
    const itemId = Number(form.itemId.value) || 0
    const pin = {
      id: `pin-${Date.now().toString(36)}`,
      x: Number(x.toFixed(4)),
      y: Number(y.toFixed(4)),
      label,
      childSpaceId,
      itemUid: spaceItems.find(it => it.id === itemId)?.uid || '',
      itemId
    }
    const nowIso = new Date().toISOString()
    await onMutate(
      latest => ({
        ...latest,
        spaces: latest.spaces.map(s =>
          s.id === space.id
            ? { ...s, updatedAt: nowIso, pins: [...(s.pins || []), pin] }
            : s
        )
      }),
      '已添加实景标注点'
    )
  }
}

export function renderSpacesPage(container, ctx) {
  destroyActiveRoom3D()
  const { getState, cardHtml, bindAllCards, onAddItemInSpace, onOpenItem, onMutate, toast } = ctx
  const state = getState()
  const spaces = state.spaces || []

  const modeBar = `
    <div class="spaceModeBar">
      <div class="viewSwitch" role="group" aria-label="空间视图模式">
        <button type="button" class="${spaceViewMode === 'tree' ? 'on' : ''}" data-space-mode="tree">📋 空间树与实景</button>
        <button type="button" class="${spaceViewMode === 'room3d' ? 'on' : ''}" data-space-mode="room3d">🧊 3D 虚拟房间</button>
      </div>
      <button type="button" class="soft slim" id="scanBoxQrBtn">📷 扫码找箱</button>
      ${
        spaceViewMode === 'room3d'
          ? `<div class="row wrapRow" style="margin:0">
              <select id="roomStyleSelect" aria-label="房间光照风格" style="width:auto;padding:7px 10px;font-size:13px">
                <option value="auto" ${roomStyle === 'auto' ? 'selected' : ''}>自动风格</option>
                ${Object.entries(ROOM_STYLES)
                  .map(
                    ([k, v]) =>
                      `<option value="${k}" ${roomStyle === k ? 'selected' : ''}>${v.label}</option>`
                  )
                  .join('')}
              </select>
              <button type="button" class="soft slim" id="roomZoomOut">－</button>
              <button type="button" class="soft slim" id="roomZoomIn">＋</button>
              <button type="button" class="soft slim" id="roomReset">重置俯瞰</button>
            </div>`
          : ''
      }
    </div>`

  const bindScanQrBtn = () => {
    const scanBtn = container.querySelector('#scanBoxQrBtn')
    if (!scanBtn) return
    scanBtn.onclick = () =>
      openQrScanLookupModal({
        modal: ctx.modal,
        openModal: ctx.openModal,
        spaces,
        toast,
        onFoundSpace: spaceId => {
          activeSpaceId = spaceId
          spaceViewMode = 'tree'
          renderSpacesPage(container, ctx)
        }
      })
  }

  if (spaceViewMode === 'room3d') {
    const resolvedStyle =
      roomStyle === 'auto'
        ? document.documentElement.dataset.theme === 'dark'
          ? 'cyber'
          : 'warm'
        : roomStyle

    container.innerHTML = `
      ${modeBar}
      <div class="roomShell">
        <div id="roomCanvasHost" class="roomCanvasHost"></div>
        <div id="roomHud" class="roomHud">拖动旋转 3D 房间 · 滚轮缩放 · 点击展品打开 3D 闪卡 · 点击展柜聚焦空间</div>
        <div id="roomFocusBar" class="roomFocusBar" hidden></div>
      </div>
      <div class="subSpaceChips" id="roomJumpBar" style="margin-top:12px"></div>`

    container.querySelectorAll('[data-space-mode]').forEach(btn => {
      btn.onclick = () => {
        spaceViewMode = btn.dataset.spaceMode
        renderSpacesPage(container, ctx)
      }
    })
    container.querySelector('#roomStyleSelect').onchange = e => {
      roomStyle = e.target.value
      renderSpacesPage(container, ctx)
    }
    bindScanQrBtn()

    const host = container.querySelector('#roomCanvasHost')
    const hud = container.querySelector('#roomHud')
    const focusBar = container.querySelector('#roomFocusBar')
    const jumpBar = container.querySelector('#roomJumpBar')

    try {
      activeRoomController = mountRoom3D(host, state, {
        styleKey: resolvedStyle,
        onHoverText: text => {
          hud.textContent =
            text || '拖动旋转 3D 房间 · 滚轮缩放 · 点击展品打开 3D 闪卡 · 点击展柜聚焦空间'
        },
        onSelectItem: item => onOpenItem(item.id),
        onSelectSpace: zone => {
          focusBar.hidden = false
          focusBar.innerHTML = `
            <span><b>${esc(zone.icon)} ${esc(zone.name)}</b> · ${zone.items.length} 件物品</span>
            <div class="row" style="margin:0">
              ${
                zone.id
                  ? `<button type="button" class="soft slim" id="focusEnter2d">进入平面管理</button>
                     <button type="button" class="primary slim" id="focusAddItem">+ 在此添加</button>`
                  : ''
              }
            </div>`
          const enterBtn = focusBar.querySelector('#focusEnter2d')
          if (enterBtn) {
            enterBtn.onclick = () => {
              activeSpaceId = zone.id
              spaceViewMode = 'tree'
              renderSpacesPage(container, ctx)
            }
          }
          const addBtn = focusBar.querySelector('#focusAddItem')
          if (addBtn) {
            addBtn.onclick = () => onAddItemInSpace(zone.id, getSpacePath(spaces, zone.id))
          }
        }
      })

      container.querySelector('#roomZoomIn').onclick = () => activeRoomController?.zoom(1.18)
      container.querySelector('#roomZoomOut').onclick = () => activeRoomController?.zoom(0.84)
      container.querySelector('#roomReset').onclick = () => {
        focusBar.hidden = true
        activeRoomController?.resetView()
      }

      jumpBar.innerHTML = activeRoomController.zones
        .map(
          z =>
            `<button type="button" class="spaceChip" data-focus-zone="${esc(z.id)}"><span>${esc(
              z.icon
            )}</span><b>${esc(z.name)}</b><small>${z.items.length} 件</small></button>`
        )
        .join('')
      jumpBar.querySelectorAll('[data-focus-zone]').forEach(btn => {
        btn.onclick = () => activeRoomController?.focusZone(btn.dataset.focusZone)
      })
    } catch (e) {
      host.innerHTML = `<p class="hint" style="padding:48px 16px">${esc(
        e?.message || '当前设备无法渲染 3D 房间，请切换至「空间树与实景」视图。'
      )}</p>`
    }
    return
  }

  if (activeSpaceId && !spaces.some(s => s.id === activeSpaceId)) {
    activeSpaceId = ''
  }
  const activeSpace = activeSpaceId ? spaces.find(s => s.id === activeSpaceId) : null
  const childSpaces = spaces.filter(s => (s.parentId || null) === (activeSpace ? activeSpace.id : null))
  const matchedItems = activeSpace
    ? state.items.filter(it => itemBelongsToSpace(it, spaces, activeSpace.id))
    : state.items

  const breadcrumb = activeSpace
    ? `<div class="spaceCrumb">
        <button type="button" data-space="">🏠 我的家</button>
        ${(() => {
          const chain = []
          let cur = activeSpace
          const byId = new Map(spaces.map(s => [s.id, s]))
          const seen = new Set()
          while (cur && !seen.has(cur.id)) {
            seen.add(cur.id)
            chain.unshift(cur)
            cur = cur.parentId ? byId.get(cur.parentId) : null
          }
          return chain
            .map(
              (s, idx) =>
                `<span>›</span><button type="button" class="${
                  idx === chain.length - 1 ? 'current' : ''
                }" data-space="${esc(s.id)}">${esc(s.icon)} ${esc(s.name)}</button>`
            )
            .join('')
        })()}
      </div>`
    : '<div class="spaceCrumb"><span class="current">🏠 我的家 · 全部空间</span></div>'

  const cachedPhoto = activeSpace?.hasPhoto ? getCachedUrl('space-photo', activeSpace.id) : ''

  const photoSection = activeSpace
    ? `<div class="spacePhotoCard">
        <div class="row between wrapRow">
          <h3>实景照片与位置标注</h3>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="uploadSpacePhoto">${
              activeSpace.hasPhoto ? '更换实景图' : '上传实景图'
            }</button>
            ${
              activeSpace.hasPhoto
                ? `<button type="button" class="soft slim ${pinMode ? 'on' : ''}" id="togglePinMode">${
                    pinMode ? '退出标注模式' : '点击图片标注'
                  }</button>
                  <button type="button" class="soft slim danger" id="removeSpacePhoto">移除照片</button>`
                : ''
            }
          </div>
        </div>
        ${
          activeSpace.hasPhoto
            ? `<p class="scanHelp">${
                pinMode
                  ? '📍 标注模式已开启：直接点击照片上的抽屉、隔层或物品区域即可添加标注点。'
                  : '点击照片上的标注点可直接进入子空间或打开对应物品闪卡。'
              }</p>
              <div class="spaceStage ${pinMode ? 'pinning' : ''}" id="spaceStage">
                <img id="spacePhotoImg" src="${cachedPhoto}" alt="${esc(activeSpace.name)} 实景照片">
                ${(activeSpace.pins || [])
                  .map(
                    p => `<div class="pinMarker" style="left:${p.x * 100}%;top:${p.y * 100}%">
                      <button type="button" class="pinDot" data-pin-id="${esc(p.id)}" data-pin-space="${esc(
                      p.childSpaceId || ''
                    )}" data-pin-item="${p.itemId || 0}">
                        <span class="pinPulse"></span>
                        <span class="pinLabel">${esc(p.label)}</span>
                      </button>
                      ${
                        pinMode
                          ? `<button type="button" class="pinDel" data-del-pin="${esc(p.id)}" aria-label="删除标注">×</button>`
                          : ''
                      }
                    </div>`
                  )
                  .join('')}
              </div>`
            : '<p class="scanHelp">为房间、衣柜或抽屉拍一张实景照片，即可在照片上直接打点标注每个抽屉和物品的位置。</p>'
        }
      </div>`
    : ''

  container.innerHTML = `
    ${modeBar}
    <div class="spacesLayout">
      <aside class="spaceTreePanel">
        <div class="row between">
          <h3>🏠 空间结构</h3>
          <button type="button" class="soft slim" id="addRootSpace">+ 房间</button>
        </div>
        <div class="spaceTree">
          <button type="button" class="spaceNode ${!activeSpaceId ? 'on' : ''}" data-space="" style="--depth:0">
            <span class="spaceIcon">🏠</span>
            <span class="spaceName">全部空间</span>
            <small class="spaceCount">${state.items.length}</small>
          </button>
          ${buildTreeRows(spaces, state.items)}
        </div>
      </aside>
      <div class="spaceDetailPanel">
        <div class="spaceHeader">
          ${breadcrumb}
          <div class="row wrapRow" style="margin:0">
            ${
              activeSpace
                ? `<button type="button" class="soft slim" id="genSpaceQr">🏷️ 箱贴二维码</button>
                   <button type="button" class="soft slim" id="addChildSpace">+ 子空间</button>
                   <button type="button" class="soft slim" id="editSpaceBtn">编辑</button>
                   <button type="button" class="soft slim danger" id="delSpaceBtn">删除</button>
                   <button type="button" class="primary slim" id="addItemHere">${icon(3)}在此添加物品</button>`
                : `<button type="button" class="primary slim" id="addTopSpace">${icon(3)}新建房间</button>`
            }
          </div>
        </div>

        ${photoSection}

        ${
          childSpaces.length
            ? `<div class="subSpaces">
                <h4>${activeSpace ? '下级区域' : '房间列表'}（${childSpaces.length}）</h4>
                <div class="subSpaceChips">
                  ${childSpaces
                    .map(cs => {
                      const c = state.items.filter(it => itemBelongsToSpace(it, spaces, cs.id)).length
                      return `<button type="button" class="spaceChip" data-space="${esc(cs.id)}">
                        <span>${esc(cs.icon)}</span>
                        <b>${esc(cs.name)}</b>
                        <small>${c} 件</small>
                      </button>`
                    })
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <div class="spaceItemsBlock">
          <h4>${activeSpace ? `「${esc(activeSpace.name)}」内的物品` : '全部物品'}（${matchedItems.length}）</h4>
          ${
            matchedItems.length
              ? `<div class="grid">${matchedItems.map(cardHtml).join('')}</div>`
              : '<p class="hint">这个空间还没有收录物品，点上方「在此添加物品」即可快速录入。</p>'
          }
        </div>
      </div>
    </div>`

  bindAllCards()

  if (activeSpace?.hasPhoto && !cachedPhoto) {
    ensureMediaUrl('space-photo', activeSpace.id).then(url => {
      const img = container.querySelector('#spacePhotoImg')
      if (img && url) img.src = url
    })
  }

  container.querySelectorAll('[data-space-mode]').forEach(btn => {
    btn.onclick = () => {
      spaceViewMode = btn.dataset.spaceMode
      renderSpacesPage(container, ctx)
    }
  })

  bindScanQrBtn()

  container.querySelectorAll('[data-space]').forEach(btn => {
    btn.onclick = () => {
      activeSpaceId = btn.dataset.space || ''
      pinMode = false
      renderSpacesPage(container, ctx)
    }
  })

  const addRoot = container.querySelector('#addRootSpace')
  if (addRoot) addRoot.onclick = () => openSpaceFormModal(ctx, { defaultParentId: null })
  const addTop = container.querySelector('#addTopSpace')
  if (addTop) addTop.onclick = () => openSpaceFormModal(ctx, { defaultParentId: null })

  if (activeSpace) {
    const qrBtn = container.querySelector('#genSpaceQr')
    if (qrBtn) {
      qrBtn.onclick = () => {
        const boxNum = spaces.findIndex(s => s.id === activeSpace.id) + 1
        openSpaceQrStickerModal(activeSpace, {
          pathLabel: getSpacePath(spaces, activeSpace.id),
          itemCount: matchedItems.length,
          boxNumber: boxNum,
          modal: ctx.modal,
          openModal: ctx.openModal,
          toast
        })
      }
    }
    container.querySelector('#addChildSpace').onclick = () =>
      openSpaceFormModal(ctx, { defaultParentId: activeSpace.id })
    container.querySelector('#editSpaceBtn').onclick = () =>
      openSpaceFormModal(ctx, { editSpace: activeSpace })
    container.querySelector('#delSpaceBtn').onclick = async () => {
      const desc = getSpaceDescendantIds(spaces, activeSpace.id)
      if (!confirm(`确认删除空间「${activeSpace.name}」${desc.size > 1 ? `及其 ${desc.size - 1} 个子空间` : ''}？其中的物品不会被删除。`)) {
        return
      }
      activeSpaceId = activeSpace.parentId || ''
      pinMode = false
      const nowIso = new Date().toISOString()
      await onMutate(
        latest => ({
          ...latest,
          spaces: latest.spaces
            .filter(s => !desc.has(s.id))
            .map(s => {
              const pins = s.pins || []
              const cleaned = pins.map(p => (p.childSpaceId && desc.has(p.childSpaceId) ? { ...p, childSpaceId: '' } : p))
              const changed = cleaned.some((p, i) => p !== pins[i])
              return changed ? { ...s, pins: cleaned, updatedAt: nowIso } : s
            }),
          items: latest.items.map(it => (desc.has(it.spaceId) ? { ...it, spaceId: '', updatedAt: nowIso } : it))
        }),
        `已删除空间「${activeSpace.name}」`
      )
    }
    container.querySelector('#addItemHere').onclick = () =>
      onAddItemInSpace(activeSpace.id, getSpacePath(spaces, activeSpace.id))

    container.querySelector('#uploadSpacePhoto').onclick = () => {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/*'
      input.onchange = async () => {
        if (!input.files?.length) return
        try {
          const img = await createImageBitmap(input.files[0])
          const c = document.createElement('canvas')
          const ratio = Math.min(1, 1600 / Math.max(img.width, img.height))
          c.width = Math.max(1, Math.round(img.width * ratio))
          c.height = Math.max(1, Math.round(img.height * ratio))
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
          img.close()
          const blob = await canvasToBlob(c, 'image/webp', 0.88)
          const nowIso = new Date().toISOString()
          await onMutate(
            latest => ({
              ...latest,
              spaces: latest.spaces.map(s =>
                s.id === activeSpace.id ? { ...s, hasPhoto: true, updatedAt: nowIso } : s
              )
            }),
            '已上传空间实景照片',
            { spaceMediaChange: { spaceId: activeSpace.id, photo: blob } }
          )
        } catch {
          toast('无法读取图片，请换用 JPG 或 PNG')
        }
      }
      input.click()
    }

    const togglePin = container.querySelector('#togglePinMode')
    if (togglePin) {
      togglePin.onclick = () => {
        pinMode = !pinMode
        renderSpacesPage(container, ctx)
      }
    }

    const removePhoto = container.querySelector('#removeSpacePhoto')
    if (removePhoto) {
      removePhoto.onclick = async () => {
        pinMode = false
        const nowIso = new Date().toISOString()
        await onMutate(
          latest => ({
            ...latest,
            spaces: latest.spaces.map(s =>
              s.id === activeSpace.id ? { ...s, hasPhoto: false, updatedAt: nowIso, pins: [] } : s
            )
          }),
          '已移除空间照片',
          { spaceMediaChange: { spaceId: activeSpace.id, photo: null } }
        )
      }
    }

    const stage = container.querySelector('#spaceStage')
    if (stage) {
      stage.onclick = e => {
        if (!pinMode) return
        if (e.target.closest('.pinMarker')) return
        const img = stage.querySelector('#spacePhotoImg')
        const rect = img.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const x = Math.max(0.03, Math.min(0.97, (e.clientX - rect.left) / rect.width))
        const y = Math.max(0.03, Math.min(0.97, (e.clientY - rect.top) / rect.height))
        openPinModal(activeSpace, x, y, ctx)
      }

      stage.querySelectorAll('.pinDot').forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation()
          if (pinMode) return
          const targetSpace = btn.dataset.pinSpace
          const targetItem = Number(btn.dataset.pinItem)
          if (targetSpace) {
            activeSpaceId = targetSpace
            renderSpacesPage(container, ctx)
          } else if (targetItem) {
            onOpenItem(targetItem)
          } else {
            toast(`位置标注：${btn.querySelector('.pinLabel')?.textContent || ''}`)
          }
        }
      })

      stage.querySelectorAll('[data-del-pin]').forEach(btn => {
        btn.onclick = async e => {
          e.stopPropagation()
          const pinId = btn.dataset.delPin
          const nowIso = new Date().toISOString()
          await onMutate(
            latest => ({
              ...latest,
              spaces: latest.spaces.map(s =>
                s.id === activeSpace.id
                  ? { ...s, updatedAt: nowIso, pins: (s.pins || []).filter(p => p.id !== pinId) }
                  : s
              )
            }),
            '已删除标注点'
          )
        }
      })
    }
  }
}
