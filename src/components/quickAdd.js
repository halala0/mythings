import { bindPhotoInput, preparePhoto } from './photoInput'
import { symbol } from './symbols'
import { readLabel } from '../../label'
import { recognize } from '../../recognition'
import { recognizeWithCloudAI } from '../cloudai'
import {
  DEFAULT_CATS,
  FINISH_KEYS,
  FINISH_NAMES,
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

  let recognizing = false
  let suggestions = {}
  let photoBlob = null
  let thumbBlob = null
  let cutBlob = null
  let photoUrl = ''
  let cutUrlStr = ''
  let useCut = true
  let selectedFinish = 'prism'
  const touch = matchMedia('(pointer: coarse)').matches
  const defaultCat = categories.includes('其他') ? '其他' : categories[0]
  const manual = new Set()
  let boundSpaceId = recentLocs[0]?.spaceId || ''
  let abortCtrl = null
  const tempUrls = []

  const trackUrl = blob => {
    const u = URL.createObjectURL(blob)
    tempUrls.push(u)
    return u
  }

  openModal(
    '快速记录',
    `<form id="quickAddForm" class="quickForm">
      <input type="file" accept="image/*" hidden>
      <div class="captureZone quickCapture">
        <button type="button" class="quickPhotoBox" id="quickPhotoBtn" aria-label="选择或更换物品照片">
          <img id="quickPhotoImg" alt="物品预览" hidden>
          <span id="quickPhotoPlaceholder">
            <span class="quickCamIcon">${symbol(touch ? 'photos' : 'camera')}</span>
            <b>${touch ? '从相册选择' : '点击选择或拖入照片'}</b>
            <small>${touch ? '自动识别名称、分类与日期' : '也可粘贴图片，自动识别名称、分类与日期'}</small>
          </span>
        </button>
        <button type="button" id="quickRemove" aria-label="移除照片" hidden>×</button>
        ${touch ? `<button type="button" id="quickSnap" class="primary">${symbol('camera')}拍照识别</button>` : ''}
      </div>
      <div id="quickCutSwitch" class="quickCutSwitch" hidden>
        <button type="button" class="soft slim on" data-quick-cut="1">2.5D 悬浮抠图</button>
        <button type="button" class="soft slim" data-quick-cut="0">原图直出卡</button>
      </div>
      <div id="quickAiHint" class="scanHelp" role="status"></div>
      <div class="quickFinishRow" role="radiogroup" aria-label="选择卡面材质">
        ${FINISH_KEYS.map(
          (k, i) => `<label class="quickFinishChip ${k}"><input type="radio" name="quickFinish" value="${k}" ${
            k === selectedFinish ? 'checked' : ''
          }><span>${FINISH_NAMES[i]}</span></label>`
        ).join('')}
      </div>
      <div class="quickFields">
        <label>物品名称
          <input name="item" id="quickItemName" required maxlength="60" placeholder="例如 蓝牙耳机">
        </label>
        <label>分类
          <select name="cat">${categories.map(cat => `<option ${cat === defaultCat ? 'selected' : ''}>${esc(cat)}</option>`).join('')}</select>
        </label>
      </div>
      <label>存放位置
        <input name="loc" id="quickItemLoc" required maxlength="100" placeholder="例如 卧室 · 床头柜" value="${esc(
          recentLocs[0]?.loc || ''
        )}">
      </label>

      ${
        recentLocs.length
          ? `<div class="quickRecent">
              <div class="quickChips" aria-label="最近使用的位置">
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

      <details id="quickDates">
        <summary>购买与到期日期（选填）</summary>
        <div class="row"><label>购买日期<input type="date" name="buy"></label>
          <label>到期日期<input type="date" name="end"></label></div>
        <button type="button" class="soft slim" id="ignoreDates">清空日期</button>
      </details>
      <label class="inlineCheck"><input name="shareNew" type="checkbox" ${state.defaultShared ? 'checked' : ''}>加入家庭共享</label>
      <div class="row between captureFooter">
        <button type="button" class="soft slim" id="quickMoreBtn">更多信息 ${symbol('right')}</button>
        <button type="submit" class="primary" id="quickSaveBtn" style="flex:1">${symbol('sparkle')}收入卡册</button>
      </div>
    </form>`
  )

  const form = modal.querySelector('#quickAddForm')
  const nameInput = modal.querySelector('#quickItemName')
  const locInput = modal.querySelector('#quickItemLoc')
  const aiHint = modal.querySelector('#quickAiHint')
  const photoImg = modal.querySelector('#quickPhotoImg')
  const placeholder = modal.querySelector('#quickPhotoPlaceholder')

  const dates = modal.querySelector('#quickDates')
  const more = modal.querySelector('#quickMoreBtn')
  const save = modal.querySelector('#quickSaveBtn')
  const remove = modal.querySelector('#quickRemove')
  const cutSwitch = modal.querySelector('#quickCutSwitch')
  const category = form.elements.namedItem('cat')
  const summary = dates.querySelector('summary')

  const refreshQuickPhotoPreview = () => {
    const showCut = Boolean(cutUrlStr && useCut)
    photoImg.src = showCut ? cutUrlStr : photoUrl
    photoImg.classList.toggle('cutPreview', showCut)
    cutSwitch.hidden = !cutUrlStr
    cutSwitch.querySelectorAll('[data-quick-cut]').forEach(btn => {
      btn.classList.toggle('on', (btn.dataset.quickCut === '1') === showCut)
    })
  }
  cutSwitch.querySelectorAll('[data-quick-cut]').forEach(btn => {
    btn.onclick = () => {
      useCut = btn.dataset.quickCut === '1'
      refreshQuickPhotoPreview()
    }
  })
  form.querySelectorAll('[name=quickFinish]').forEach(radio => {
    radio.onchange = () => {
      selectedFinish = radio.value
    }
  })
  const markLocation = () => {
    modal.querySelectorAll('[data-quick-loc]').forEach(btn =>
      btn.setAttribute('aria-pressed', String(btn.dataset.quickLoc === locInput.value)))
  }
  const resetSuggestions = () => {
    suggestions = {}
    for (const field of [nameInput, locInput, category, form.buy, form.end]) {
      if (manual.has(field.name)) continue
      if (field.classList.contains('autofilled')) field.value = field === category ? defaultCat : ''
      field.classList.remove('autofilled')
    }
    summary.textContent = '购买与到期日期（选填）'
    markLocation()
  }
  const fill = (field, value) => {
    if (!value || manual.has(field.name)) return
    field.value = value
    if (field.value) field.classList.add('autofilled')
  }
  modal.querySelector('#ignoreDates').onclick = () => {
    for (const field of [form.buy, form.end]) {
      field.value = ''
      field.dispatchEvent(new Event('input'))
    }
    summary.textContent = '购买与到期日期（选填）'
  }
  for (const field of [nameInput, locInput, category, form.buy, form.end]) {
    field.oninput = field.onchange = () => {
      manual.add(field.name)
      field.classList.remove('autofilled')
      if (field === locInput) markLocation()
    }
  }
  markLocation()
  const resolveSpace = () => {
    const loc = locInput.value.trim()
    if (boundSpaceId && getSpacePath(spaces, boundSpaceId) === loc) return boundSpaceId
    return spaces.find(sp => getSpacePath(spaces, sp.id) === loc)?.id || ''
  }
  const cleanup = () => {
    abortCtrl?.abort()
    for (const u of tempUrls) URL.revokeObjectURL(u)
    tempUrls.length = 0
  }

  modal.onclose = cleanup
  modal.querySelectorAll('[data-quick-loc]').forEach(btn => {
    btn.onclick = () => {
      locInput.value = btn.dataset.quickLoc
      locInput.dispatchEvent(new Event('input'))
      boundSpaceId = btn.dataset.quickSpace || ''
    }
  })

  const choose = bindPhotoInput(form, async file => {
    abortCtrl?.abort()
    abortCtrl = new AbortController()
    const signal = abortCtrl.signal
    more.disabled = save.disabled = true
    recognizing = true
    form.setAttribute('aria-busy', 'true')
    aiHint.textContent = '正在读取照片…'
    try {
      const { canvas: c, photo, thumb } = await preparePhoto(file)
      if (signal.aborted) return
      for (const url of tempUrls.splice(0)) URL.revokeObjectURL(url)
      photoBlob = photo
      thumbBlob = thumb
      resetSuggestions()
      remove.hidden = false
      aiHint.textContent = '正在识别物品与日期，可以先填写其他信息…'
      more.disabled = save.disabled = false
      cutBlob = null
      cutUrlStr = ''
      useCut = true
      photoUrl = trackUrl(photoBlob)
      photoImg.src = photoUrl
      photoImg.hidden = false
      placeholder.hidden = true
      cutSwitch.hidden = true

      const curState = getState()
      const useCloud =
        curState.privacyMode === 'cloud' &&
        curState.aiConfig?.mode === 'cloud' &&
        Boolean(curState.aiConfig?.apiKey)
      const ocrTask = readLabel(c, signal)
      const visTask = recognize(
        c,
        cutUrl => {
          if (signal.aborted || !cutUrl) return
          const b = dataUrlToBlob(cutUrl)
          if (b) {
            cutBlob = b
            cutUrlStr = trackUrl(b)
            refreshQuickPhotoPreview()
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

      suggestions = { memo: cloud.memo || '', paoMonths: cloud.paoMonths || 0 }
      fill(form.buy, cloud.buy || label.buy)
      fill(form.end, cloud.end || label.end)
      if (form.buy.value || form.end.value) {
        dates.open = true
        summary.textContent = '请核对日期（选填）'
      }
      const suggestedName = cloud.item || label.item || found?.name || ''
      const suggestedCat = cloud.cat || label.cat || found?.category || ''
      const suggestedLoc = cloud.loc || label.loc || (v.status === 'fulfilled' ? v.value?.location : '')

      fill(nameInput, suggestedName)
      if (categories.includes(suggestedCat)) fill(category, suggestedCat)
      fill(locInput, suggestedLoc)
      markLocation()
      const count = form.querySelectorAll('.autofilled').length
      aiHint.textContent = count ? `已自动填写 ${count} 项，请核对` : '照片已就绪，请核对物品信息'
    } catch {
      if (!signal.aborted) aiHint.textContent = '无法读取该照片，请换用 JPG / PNG'
    } finally {
      if (!signal.aborted) {
        more.disabled = save.disabled = false
        recognizing = false
        form.removeAttribute('aria-busy')
      }
    }
  })
  modal.querySelector('#quickPhotoBtn').onclick = () => choose()
  if (touch) modal.querySelector('#quickSnap').onclick = () => choose(true)
  remove.onclick = () => {
    cleanup()
    photoBlob = cutBlob = thumbBlob = null
    photoUrl = cutUrlStr = ''
    cutSwitch.hidden = true
    photoImg.removeAttribute('src')
    photoImg.hidden = remove.hidden = true
    placeholder.hidden = false
    form.removeAttribute('aria-busy')
    recognizing = more.disabled = save.disabled = false
    aiHint.textContent = ''
    resetSuggestions()
  }

  modal.querySelector('#quickMoreBtn').onclick = () => {
    const draft = {
      name: nameInput.value.trim(),
      loc: locInput.value.trim(),
      cat: category.value,
      finish: selectedFinish,
      spaceId: resolveSpace(),
      ...suggestions,
      buy: form.buy.value, end: form.end.value,
      shared: form.shareNew.checked,
      draftMedia: { photoBlob, thumbBlob, cutBlob, recognizing, manual: [...manual] },
      useCut: Boolean(cutBlob && useCut)
    }
    cleanup()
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
    if (save.disabled) return
    if (form.buy.value && form.end.value && form.buy.value > form.end.value) {
      dates.open = true
      form.end.focus()
      toast('到期日期不能早于购买日期')
      return
    }
    save.disabled = true
    abortCtrl?.abort()
    const curState = getState()
    const resolvedSpaceId = resolveSpace()

    const hasPhoto = Boolean(photoBlob)
    const hasCut = Boolean(cutBlob)
    const item = {
      createdAt: new Date().toISOString(),
      uid: `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      updatedAt: new Date().toISOString(),
      owner: curState.family?.activeMember || '我',
      shared: form.shareNew.checked,
      k: 0,
      name,
      loc,
      spaceId: resolvedSpaceId,
      status: 'normal',
      lentTo: '',
      returnBy: '',
      locHistory: [],
      finish: selectedFinish,
      cat: category.value,
      buy: form.buy.value,
      end: form.end.value,
      opened: false,
      openedAt: '',
      paoMonths: suggestions.paoMonths || 0,
      remindDays: 0,
      qty: 1,
      unit: '',
      minQty: 0,
      price: '',
      memo: suggestions.memo || '',
      fav: false,
      hasPhoto,
      hasCut,
      hasExtra: false,
      useCut: Boolean(hasCut && useCut),
      photoRev: hasPhoto ? 1 : 0,
      demo: false
    }

    const mediaChanges = hasPhoto
      ? { photo: photoBlob, thumb: thumbBlob, cut: cutBlob || null }
      : null

    const result = await onCommitMutate(
      latest => {
        const id = latest.next
        if (mediaChanges) mediaChanges.id = id
        return { ...latest, next: id + 1, items: [{ ...item, id }, ...latest.items] }
      },
      `✦ 「${name}」已收入卡册`,
      { added: true, mediaChanges }
    )
    if (!result) save.disabled = false
  }

  if (!touch) nameInput.focus({ preventScroll: true })
}
