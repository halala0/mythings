import { ensureMediaUrl, getCachedUrl } from './db'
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

    if (editSpace) {
      await onMutate(
        latest => ({
          ...latest,
          spaces: latest.spaces.map(s =>
            s.id === editSpace.id ? { ...s, name, parentId, icon: ic } : s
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
            { id: newId, name, icon: ic, parentId, hasPhoto: false, pins: [] }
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
      itemId
    }
    await onMutate(
      latest => ({
        ...latest,
        spaces: latest.spaces.map(s =>
          s.id === space.id ? { ...s, pins: [...(s.pins || []), pin] } : s
        )
      }),
      '已添加实景标注点'
    )
  }
}

export function renderSpacesPage(container, ctx) {
  const { getState, cardHtml, bindAllCards, onAddItemInSpace, onOpenItem, onMutate, toast } = ctx
  const state = getState()
  const spaces = state.spaces || []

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
                ? `<button type="button" class="soft slim" id="addChildSpace">+ 子空间</button>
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
      await onMutate(
        latest => ({
          ...latest,
          spaces: latest.spaces.filter(s => !desc.has(s.id)),
          items: latest.items.map(it => (desc.has(it.spaceId) ? { ...it, spaceId: '' } : it))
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
          await onMutate(
            latest => ({
              ...latest,
              spaces: latest.spaces.map(s =>
                s.id === activeSpace.id ? { ...s, hasPhoto: true } : s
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
        await onMutate(
          latest => ({
            ...latest,
            spaces: latest.spaces.map(s =>
              s.id === activeSpace.id ? { ...s, hasPhoto: false, pins: [] } : s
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
          await onMutate(
            latest => ({
              ...latest,
              spaces: latest.spaces.map(s =>
                s.id === activeSpace.id
                  ? { ...s, pins: (s.pins || []).filter(p => p.id !== pinId) }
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
