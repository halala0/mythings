import { readLabel } from '../../label'
import { recognize } from '../../recognition'
import { recognizeWithCloudAI } from '../cloudai'
import { reloadIfChanged } from '../db'
import {
  DEFAULT_CATS,
  canvasToBlob,
  createThumbnailBlob,
  dataUrlToBlob,
  esc,
  getSpacePath
} from '../utils'

export function getRecentLocations(state, limit = 6) {
  const seen = new Set()
  const out = []
  for (const it of state.items || []) {
    const loc = String(it.loc || '').trim()
    if (loc && !seen.has(loc)) {
      seen.add(loc)
      out.push({ loc, spaceId: it.spaceId || '' })
      if (out.length >= limit) break
    }
  }
  return out
}

export function openQuickAddModal(ctx) {
  const { modal, getState, openModal, onCommitMutate, onSwitchFullEdit, toast } = ctx
  const state = getState()
  const categories = state.categories || DEFAULT_CATS
  const recentLocs = getRecentLocations(state, 6)
  const spaces = state.spaces || []

  let photoBlob = null
  let thumbBlob = null
  let cutBlob = null
  let previewUrl = ''
  let aiCat = categories[0] || '其他'
  let boundSpaceId = recentLocs[0]?.spaceId || ''
  let abortCtrl = null
  const tempUrls = []

  const trackUrl = blob => {
    const u = URL.createObjectURL(blob)
    tempUrls.push(u)
    return u
  }

  openModal(
    '⚡ 快速记录',
    `<form id="quickAddForm" class="quickForm">
      <button type="button" class="quickPhotoBox" id="quickPhotoBtn">
        <img id="quickPhotoImg" alt="预览" hidden>
        <div id="quickPhotoPlaceholder">
          <span class="quickCamIcon">📷</span>
          <b>点击拍照 / 选择照片</b>
          <small>AI 自动识别名称与抠图（可跳过直接输入）</small>
        </div>
      </button>
      <div id="quickAiHint" class="scanHelp" style="text-align:center;margin:6px 0"></div>

      <label>物品名称
        <input name="item" id="quickItemName" required maxlength="60" placeholder="例如 蓝牙耳机、护手霜">
      </label>

      <label>存放位置
        <input name="loc" id="quickItemLoc" required maxlength="100" placeholder="例如 卧室 · 床头柜" value="${esc(
          recentLocs[0]?.loc || ''
        )}">
      </label>

      ${
        recentLocs.length
          ? `<div class="quickRecent">
              <small>最近使用：</small>
              <div class="quickChips">
                ${recentLocs
                  .map(
                    r =>
                      `<button type="button" class="promptChip" data-quick-loc="${esc(r.loc)}" data-quick-space="${esc(
                        r.spaceId
                      )}">${esc(r.loc)}</button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <div class="row between" style="margin-top:14px">
        <button type="button" class="soft slim" id="quickMoreBtn">﹀ 更多信息（完整表单）</button>
        <button type="submit" class="primary" id="quickSaveBtn" style="flex:1">✦ 收入卡册</button>
      </div>
    </form>`
  )

  const form = modal.querySelector('#quickAddForm')
  const nameInput = modal.querySelector('#quickItemName')
  const locInput = modal.querySelector('#quickItemLoc')
  const aiHint = modal.querySelector('#quickAiHint')
  const photoImg = modal.querySelector('#quickPhotoImg')
  const placeholder = modal.querySelector('#quickPhotoPlaceholder')

  modal.onclose = () => {
    abortCtrl?.abort()
    for (const u of tempUrls) URL.revokeObjectURL(u)
    tempUrls.length = 0
  }

  modal.querySelectorAll('[data-quick-loc]').forEach(btn => {
    btn.onclick = () => {
      locInput.value = btn.dataset.quickLoc
      boundSpaceId = btn.dataset.quickSpace || ''
    }
  })

  modal.querySelector('#quickPhotoBtn').onclick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = async () => {
      if (!input.files?.length) return
      abortCtrl?.abort()
      abortCtrl = new AbortController()
      const signal = abortCtrl.signal
      aiHint.textContent = '正在压缩并识别物品…'
      try {
        const img = await createImageBitmap(input.files[0])
        const c = document.createElement('canvas')
        const ratio = Math.min(1, 1400 / Math.max(img.width, img.height))
        c.width = Math.max(1, Math.round(img.width * ratio))
        c.height = Math.max(1, Math.round(img.height * ratio))
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        img.close()

        photoBlob = await canvasToBlob(c, 'image/webp', 0.9)
        thumbBlob = await createThumbnailBlob(c, 420, 0.85)
        cutBlob = null
        previewUrl = trackUrl(photoBlob)
        photoImg.src = previewUrl
        photoImg.hidden = false
        placeholder.hidden = true

        const curState = getState()
        const useCloud = curState.aiConfig?.mode === 'cloud' && Boolean(curState.aiConfig?.apiKey)
        const ocrTask = readLabel(c, signal)
        const visTask = recognize(
          c,
          cutUrl => {
            if (signal.aborted || !cutUrl) return
            const b = dataUrlToBlob(cutUrl)
            if (b) {
              cutBlob = b
              photoImg.src = trackUrl(b)
            }
          },
          signal
        )
        const cloudTask = useCloud
          ? recognizeWithCloudAI(c, curState.aiConfig, categories, signal)
          : Promise.resolve(null)

        const [v, t, cl] = await Promise.allSettled([visTask, ocrTask, cloudTask])
        if (signal.aborted) return
        const found = v.status === 'fulfilled' ? v.value?.items?.[0] : null
        const label = t.status === 'fulfilled' ? t.value || {} : {}
        const cloud = cl.status === 'fulfilled' && cl.value ? cl.value : {}

        const suggestedName = cloud.item || label.item || found?.name || ''
        const suggestedCat = cloud.cat || label.cat || found?.category || ''
        const suggestedLoc = cloud.loc || label.loc || (v.status === 'fulfilled' ? v.value?.location : '')

        if (suggestedName && !nameInput.value.trim()) {
          nameInput.value = suggestedName
          nameInput.classList.add('autofilled')
        }
        if (suggestedCat && categories.includes(suggestedCat)) aiCat = suggestedCat
        if (suggestedLoc && !locInput.value.trim()) {
          locInput.value = suggestedLoc
          locInput.classList.add('autofilled')
        }
        aiHint.textContent = suggestedName ? `AI ✦ 已识别：${suggestedName}（${aiCat}）` : '照片已就绪，请填写名称保存'
      } catch {
        aiHint.textContent = '无法读取该照片，请换用 JPG / PNG'
      }
    }
    input.click()
  }

  modal.querySelector('#quickMoreBtn').onclick = () => {
    const draft = {
      name: nameInput.value.trim(),
      loc: locInput.value.trim(),
      cat: aiCat,
      spaceId: boundSpaceId
    }
    abortCtrl?.abort()
    onSwitchFullEdit(draft)
  }

  form.onsubmit = async e => {
    e.preventDefault()
    const name = nameInput.value.trim()
    const loc = locInput.value.trim()
    if (!name || !loc) {
      toast('请填写物品名称和存放位置')
      return
    }
    abortCtrl?.abort()

    let curState = getState()
    const fresher = await reloadIfChanged(curState.rev)
    if (fresher) curState = fresher
    const itemId = curState.next

    // Match spaceId by exact path if user edited location manually
    let resolvedSpaceId = boundSpaceId
    if (!resolvedSpaceId || getSpacePath(spaces, resolvedSpaceId) !== loc) {
      const matchedSp = spaces.find(s => getSpacePath(spaces, s.id) === loc)
      resolvedSpaceId = matchedSp ? matchedSp.id : ''
    }

    const hasPhoto = Boolean(photoBlob)
    const hasCut = Boolean(cutBlob)
    const item = {
      id: itemId,
      uid: `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      updatedAt: new Date().toISOString(),
      owner: curState.family?.activeMember || '我',
      shared: true,
      k: 0,
      name,
      loc,
      spaceId: resolvedSpaceId,
      status: 'normal',
      lentTo: '',
      returnBy: '',
      locHistory: [],
      finish: 'prism',
      cat: aiCat,
      buy: '',
      end: '',
      opened: false,
      openedAt: '',
      paoMonths: 0,
      remindDays: 0,
      qty: 1,
      unit: '',
      minQty: 0,
      price: '',
      memo: '',
      fav: false,
      hasPhoto,
      hasCut,
      hasExtra: false,
      useCut: hasCut,
      photoRev: hasPhoto ? 1 : 0,
      demo: false
    }

    const mediaChanges = hasPhoto
      ? { id: itemId, photo: photoBlob, thumb: thumbBlob, cut: cutBlob || null }
      : null

    await onCommitMutate(
      latest => ({
        ...latest,
        next: Math.max(latest.next, itemId + 1),
        items: [item, ...latest.items]
      }),
      `✦ 「${name}」已收入卡册`,
      { added: true, mediaChanges }
    )
  }

  setTimeout(() => nameInput.focus(), 50)
}
