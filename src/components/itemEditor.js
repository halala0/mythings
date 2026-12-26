import { symbol } from './symbols'
import { bindPhotoInput, preparePhoto } from './photoInput'
import { readLabel } from '../../label'
import { recognize } from '../../recognition'
import { recognizeWithCloudAI } from '../cloudai'
import { ensureMediaUrl, reloadIfChanged } from '../db'
import {
  DEFAULT_CATS,
  FINISH_KEYS,
  FINISH_NAMES,
  ITEM_STATUSES,
  PAO_PRESETS,
  PRESET_CAT_INDEX,
  PRESET_NAMES,
  canvasToBlob,
  dataUrlToBlob,
  date,
  esc,
  getEffectiveExpiry,
  getSpacePath
} from '../utils'

export async function openItemEditorModal(a = {}, ctx) {
  const {
    modal,
    getState,
    setState,
    getAllLocations,
    coarsePointer,
    openModal,
    onSavedItem
  } = ctx

  const state = getState()
  let k = a.k ?? 0
  let originalUrl = a.id && a.hasPhoto ? await ensureMediaUrl('photo', a.id) : ''
  let cutUrl = a.id && a.hasCut ? await ensureMediaUrl('cut', a.id) : ''
  let extraUrl = a.id && a.hasExtra ? await ensureMediaUrl('extra', a.id) : ''

  const draft = a.draftMedia || {}
  let photoBlob = draft.photoBlob || null
  let cutBlob = draft.cutBlob || null
  let thumbBlob = draft.thumbBlob || null
  let extraBlob = null
  let photoChanged = Boolean(photoBlob)
  let cutChanged = Boolean(cutBlob)
  let extraChanged = false

  let useCut = Boolean(cutUrl && a.useCut)
  let job = null
  let revision = 0
  let isRecognizing = false

  const categories = state.categories || DEFAULT_CATS
  const itemCat = a.cat && categories.includes(a.cat) ? a.cat : categories[0]
  const locations = getAllLocations()
  const spaces = state.spaces || []
  const groups = state.groups || []
  const currentGroupId = a.uid ? (groups.find(g => (g.itemUids || []).includes(a.uid))?.id || '') : ''
  const currentStatus = a.status || 'normal'
  const isTouch = coarsePointer.matches
  const shared = a.shared ?? (a.id ? true : Boolean(state.defaultShared))

  openModal(
    a.id ? '编辑物品' : '添加物品',
    `<form class="itemEditor">
      <input type="file" accept="image/*" hidden>
      <div class="captureZone">
        <div class="row capture">
          ${isTouch ? `<button type="button" class="primary" id="snap">${symbol('camera')}拍照识别</button>` : ''}
          <button type="button" class="${isTouch ? 'soft' : 'primary'}" id="pick">选择照片</button>
        </div>
        <p class="scanHelp">${isTouch ? '拍清主体和包装日期，识别后可修改。' : '可拖入或粘贴照片，自动识别物品、位置标签和日期。'}</p>
      </div>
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
      <div class="presetTitle">或选择物品图标，自动填入名称和分类</div>
      <div class="icons">
        ${PRESET_NAMES.map((n, i) => `<button type="button" title="${n}"><img src="${i}.png" alt="${n}"></button>`).join('')}
      </div>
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
      <label>存放位置
        <input name="loc" list="locSuggestions" required maxlength="100" placeholder="例如 书房第二层抽屉" value="${esc(a.loc)}">
        <datalist id="locSuggestions">${locations.map(l => `<option value="${esc(l)}">`).join('')}</datalist>
      </label>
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
      ${
        groups.length
          ? `<label>所属顺子组合（选填）
              <select name="groupId">
                <option value="">独立单卡（不加入组合）</option>
                ${groups
                  .map(
                    g =>
                      `<option value="${esc(g.id)}" ${g.id === currentGroupId ? 'selected' : ''}>${esc(g.name)}（${(g.itemUids || []).length} 张）</option>`
                  )
                  .join('')}
              </select>
            </label>`
          : ''
      }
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
              ${
                Number(a.paoMonths || 0) > 0 && !PAO_PRESETS.some(p => p.value === Number(a.paoMonths))
                  ? `<option value="${Number(a.paoMonths)}" selected>${Number(a.paoMonths)} 个月 (${Number(a.paoMonths)}M)</option>`
                  : ''
              }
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
        <label>单价（元）<input type="number" name="price" min="0" step="0.01" placeholder="选填" value="${esc(a.price ?? '')}"></label>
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
              <option value="1" ${shared ? 'selected' : ''}>👨‍👩‍👧 家庭共享</option>
              <option value="0" ${!shared ? 'selected' : ''}>🔒 仅个人私密</option>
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
      <div class="captureFooter"><button class="primary wide" type="submit">保存卡片</button></div>
    </form>`
  )

  const q = sel => modal.querySelector(sel)
  const f = q('form')
  const file = q('[type=file]')
  const buttons = [...modal.querySelectorAll('.icons button')]
  const manual = new Set(a.id ? ['item', 'loc', 'cat', 'buy', 'end'] : a.loc ? ['loc'] : [])
  for (const key of draft.manual || []) manual.add(key)
  if (a.name) manual.add('item')
  const assigned = new Set()
  const pick = q('#pick')
  const tools = q('#photoTools')
  const status = q('#status')
  const choices = q('#choices')
  const preview = q('#preview')
  const submit = f.querySelector('[type=submit]')
  const dates = q('#dates')
  const formError = q('#formError')
  const lentFields = q('#lentFields')
  const tempObjectUrls = []

  const trackTempUrl = blob => {
    const url = URL.createObjectURL(blob)
    tempObjectUrls.push(url)
    return url
  }

  if (photoBlob) {
    originalUrl = trackTempUrl(photoBlob)
    if (cutBlob) cutUrl = trackTempUrl(cutBlob)
    useCut = Boolean(cutBlob && a.useCut)
    if (a.buy) manual.add('buy')
    if (a.end) manual.add('end')
    status.textContent = draft.recognizing
      ? '照片已带入，之前的识别尚未完成，可点击重新识别'
      : '照片和已填写的信息已带入，请核对后保存'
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
    const paoPreview = q('#paoPreview')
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
      paoPreview.textContent = exp.date
        ? `生效到期日：${exp.date}（${
            exp.source === 'pao' ? '按开封期限较早' : '按包装到期'
          }）· 提醒日：${exp.remindDate}`
        : ''
    }
  }

  f.opened.onchange = () => {
    q('#paoFields').hidden = !f.opened.checked && !Number(f.paoMonths.value)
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
    buttons.forEach((b, i) => {
      const selected = i === k && !originalUrl
      b.classList.toggle('selected', selected)
      b.setAttribute('aria-pressed', String(selected))
    })
    tools.hidden = !originalUrl
    pick.innerHTML = originalUrl
      ? `<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="${originalUrl}"> 更换照片`
      : `${symbol(isTouch ? 'photos' : 'camera')}选择照片`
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
    const curState = getState()
    const useCloud =
      curState.privacyMode === 'cloud' &&
      curState.aiConfig?.mode === 'cloud' &&
      Boolean(curState.aiConfig?.apiKey)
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
      ? recognizeWithCloudAI(image, curState.aiConfig, categories, signal)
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
    if (cloud.paoMonths && Number(f.paoMonths.value) === 0) {
      const valStr = String(cloud.paoMonths)
      if (![...f.paoMonths.options].some(opt => opt.value === valStr)) {
        const opt = document.createElement('option')
        opt.value = valStr
        opt.textContent = `${cloud.paoMonths} 个月 (${cloud.paoMonths}M)`
        f.paoMonths.append(opt)
      }
      f.paoMonths.value = valStr
      dates.open = true
      q('#paoFields').hidden = false
      refreshDates()
    }
    if (cloud.memo && !f.memo.value) f.memo.value = cloud.memo

    const info = []
    if (useCloud && cl.status === 'fulfilled' && Object.keys(cloud).length) info.push('云端增强识别完成')
    else if (useCloud && cl.status === 'rejected') info.push('云端暂不可用，已回退本地识别')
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
      fill('item', PRESET_NAMES[i])
      if (!manual.has('cat')) {
        const presetCat = DEFAULT_CATS[PRESET_CAT_INDEX[i]]
        if (categories.includes(presetCat)) f.cat.value = presetCat
      }
      update()
    }
  })

  update()
  const choose = bindPhotoInput(f, loadPhoto)
  pick.onclick = () => choose()
  const snapBtn = q('#snap')
  if (snapBtn) snapBtn.onclick = () => choose(true)

  q('#retry').onclick = async () => {
    if (!originalUrl) return
    cancel()
    const current = revision
    const image = new Image()
    image.src = originalUrl
    await image.decode()
    if (revision === current) processPhoto(image)
  }

  q('#pickExtra').onclick = () => {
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
        const thumb = q('#extraThumb')
        thumb.src = extraUrl
        thumb.hidden = false
        q('#clearExtra').hidden = false
        q('#pickExtra').textContent = '更换附图/凭证'
      } catch {
        showFormError('无法读取附图，请换用 JPG 或 PNG。')
      }
    }
    input.click()
  }

  q('#clearExtra').onclick = () => {
    extraBlob = null
    extraUrl = ''
    extraChanged = true
    q('#extraThumb').hidden = true
    q('#clearExtra').hidden = true
    q('#pickExtra').textContent = '添加附图/凭证'
  }

  async function loadPhoto(selected) {
    cancel()
    const current = revision
    submit.disabled = true
    showFormError('')
    try {
      const { canvas: c, photo, thumb } = await preparePhoto(selected)
      if (current !== revision) return
      photoBlob = photo
      thumbBlob = thumb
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
      if (current === revision) showFormError('无法读取照片，请换用 JPG、PNG 或 WebP 格式。')
    } finally {
      if (current === revision) submit.disabled = false
      file.value = ''
    }
  }

  f.onsubmit = async e => {
    e.preventDefault()
    if (submit.disabled) return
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

    let curState = getState()
    if (!a.id) {
      const fresher = await reloadIfChanged(curState.rev)
      if (fresher) {
        setState(fresher)
        curState = fresher
      }
    }

    const itemId = a.id || curState.next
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
      createdAt: a.id ? a.createdAt || '' : new Date().toISOString(),
      owner: String(data.owner || curState.family?.activeMember || '我'),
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
    if (cutChanged) mediaChanges.cut = hasCut ? cutBlob : null
    if (extraChanged) mediaChanges.extra = hasExtra ? extraBlob : null

    const wasRecognizing = isRecognizing
    cancel()
    submit.disabled = true
    try {
      await onSavedItem({
        isEdit: Boolean(a.id),
        item,
        mediaChanges,
        wasRecognizing,
        groupId: 'groupId' in data ? String(data.groupId || '') : undefined
      })
    } finally { submit.disabled = false }
  }
}
