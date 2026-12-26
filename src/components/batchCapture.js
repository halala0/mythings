import { readLabel } from '../../label'
import { recognize } from '../../recognition'
import {
  broadcastSync,
  getMediaKey,
  hydrateMediaUrls,
  normalizeState,
  openDatabase
} from '../db'
import {
  DEFAULT_CATS,
  canvasToBlob,
  createThumbnailBlob,
  dataUrlToBlob,
  esc,
  getSpacePath
} from '../utils'
import { getRecentLocations } from './quickAdd'

export function openBatchCaptureModal(ctx) {
  const { modal, getState, openModal, onStateUpdated, toast } = ctx
  const state = getState()
  const spaces = state.spaces || []
  const categories = state.categories || DEFAULT_CATS
  const recentLocs = getRecentLocations(state, 5)

  const queue = [] // [{ key, fileName, photoBlob, thumbBlob, cutBlob, previewUrl, name, cat, aiStatus }]
  let abortCtrl = new AbortController()
  let processingAi = false
  let reading = false
  let aiEnabled = true

  openModal(
    '📷 连续拍照批量入库',
    `<div class="batchCapture">
      <p class="scanHelp">整理房间时，先选定一个存放位置，然后连续拍摄或一次选中多张物品照片，后台逐张识别，最后一键生成多张收藏卡。</p>
      <div class="row wrapRow">
        <label>归属空间（选填）
          <select id="bcSpace">
            <option value="">不绑定空间树</option>
            ${spaces
              .map(
                s =>
                  `<option value="${esc(s.id)}">${esc(s.icon)} ${esc(getSpacePath(spaces, s.id))}</option>`
              )
              .join('')}
          </select>
        </label>
        <label>统一存放位置
          <input id="bcLoc" required maxlength="100" placeholder="例如 卧室 · 床头柜" value="${esc(
            recentLocs[0]?.loc || ''
          )}">
        </label>
      </div>
      <div class="row wrapRow" style="align-items:center">
        <button type="button" class="primary slim" id="bcAddPhotos">📷 连续添加/拍摄照片</button>
        <label class="inlineCheck" style="margin:0"><input type="checkbox" id="bcAiToggle" checked> 后台 AI 识别名称和日期</label>
      </div>
      <label class="inlineCheck"><input type="checkbox" id="bcShare" ${state.defaultShared ? 'checked' : ''}>本批物品加入家庭共享</label>
      <div id="bcList" class="bcList">
        <p class="hint">尚未添加照片，点击上方按钮可一次多选或连续拍摄多件物品。</p>
      </div>
      <div class="row between" style="margin-top:14px">
        <span id="bcCount" class="scanHelp" style="margin:0">待入库 0 件</span>
        <button type="button" class="primary" id="bcCommit" disabled>✦ 批量生成收藏卡</button>
      </div>
    </div>`
  )

  const spaceSel = modal.querySelector('#bcSpace')
  const locInput = modal.querySelector('#bcLoc')
  const listEl = modal.querySelector('#bcList')
  const countEl = modal.querySelector('#bcCount')
  const commitBtn = modal.querySelector('#bcCommit')

  spaceSel.onchange = () => {
    if (spaceSel.value) {
      const path = getSpacePath(spaces, spaceSel.value)
      if (path) locInput.value = path
    }
  }
  modal.querySelector('#bcAiToggle').onchange = e => {
    aiEnabled = e.target.checked
    if (aiEnabled) {
      for (const entry of queue) {
        if (entry.aiSkipped && !entry.aiDone) {
          entry.aiSkipped = false
          entry.aiStatus = '排队识别'
          syncRowDom(entry)
        }
      }
      runAiQueue()
    }
  }

  modal.onclose = () => {
    abortCtrl.abort()
    for (const q of queue) URL.revokeObjectURL(q.previewUrl)
    queue.length = 0
  }

  function renderQueue() {
    countEl.textContent = `待入库 ${queue.length} 件`
    commitBtn.disabled = reading || queue.length === 0
    commitBtn.textContent = queue.length ? `✦ 批量生成 ${queue.length} 张收藏卡` : '✦ 批量生成收藏卡'

    if (!queue.length) {
      listEl.innerHTML = '<p class="hint">尚未添加照片，点击上方按钮可一次多选或连续拍摄多件物品。</p>'
      return
    }
    listEl.innerHTML = queue
      .map(
        (item, idx) => `<div class="bcRow" data-bc-idx="${idx}" data-bc-key="${esc(item.key)}">
          <img src="${item.previewUrl}" alt="">
          <div class="bcFields">
            <input class="bcName" value="${esc(item.name)}" maxlength="60" placeholder="物品名称">
            <div class="row" style="margin:4px 0 0">
              <select class="bcCat">
                ${categories
                  .map(c => `<option ${item.cat === c ? 'selected' : ''}>${esc(c)}</option>`)
                  .join('')}
              </select>
              <small class="bcStatus">${esc(item.aiStatus)}</small>
            </div>
            <details class="bcDates" ${item.buy || item.end ? 'open' : ''}>
              <summary>日期选填，识别结果请核对</summary>
              <label>购买日期<input type="date" class="bcBuy" value="${esc(item.buy || '')}"></label>
              <label>到期日期<input type="date" class="bcEnd" value="${esc(item.end || '')}"></label>
              <button type="button" class="bcClear soft slim">清空日期</button>
            </details>
          </div>
          <button type="button" class="tagDel bcRemove" aria-label="移除">×</button>
        </div>`
      )
      .join('')

    listEl.querySelectorAll('.bcRow').forEach(row => {
      const idx = Number(row.dataset.bcIdx)
      row.querySelector('.bcName').oninput = e => {
        queue[idx].name = e.target.value
        queue[idx].manualName = true
      }
      row.querySelector('.bcCat').onchange = e => {
        queue[idx].cat = e.target.value
        queue[idx].manualCat = true
      }
      const entry = queue[idx]
      for (const key of ['buy', 'end']) {
        row.querySelector(key === 'buy' ? '.bcBuy' : '.bcEnd').oninput = e => {
          entry[key] = e.target.value
          entry[key + 'Manual'] = true
        }
      }
      row.querySelector('.bcClear').onclick = () => {
        entry.buy = entry.end = ''
        entry.buyManual = entry.endManual = true
        row.querySelector('.bcBuy').value = row.querySelector('.bcEnd').value = ''
      }
      row.querySelector('.bcRemove').onclick = () => {
        URL.revokeObjectURL(queue[idx].previewUrl)
        queue.splice(idx, 1)
        renderQueue()
      }
    })
  }

  function syncRowDom(entry) {
    const rows = listEl.querySelectorAll('.bcRow')
    let row = null
    for (const candidate of rows) {
      if (candidate.dataset.bcKey === entry.key) {
        row = candidate
        break
      }
    }
    if (!row) return
    const img = row.querySelector('img')
    if (img && img.src !== entry.previewUrl) img.src = entry.previewUrl
    const statusEl = row.querySelector('.bcStatus')
    if (statusEl) statusEl.textContent = entry.aiStatus
    const nameEl = row.querySelector('.bcName')
    if (nameEl && !entry.manualName && document.activeElement !== nameEl) {
      nameEl.value = entry.name
    }
    const catEl = row.querySelector('.bcCat')
    if (catEl && !entry.manualCat && document.activeElement !== catEl) {
      catEl.value = entry.cat
    }
    const buyEl = row.querySelector('.bcBuy')
    if (buyEl && !entry.buyManual && document.activeElement !== buyEl) {
      buyEl.value = entry.buy || ''
    }
    const endEl = row.querySelector('.bcEnd')
    if (endEl && !entry.endManual && document.activeElement !== endEl) {
      endEl.value = entry.end || ''
    }
    const detailsEl = row.querySelector('.bcDates')
    if (detailsEl && (entry.buy || entry.end)) detailsEl.open = true
  }

  async function ensureEntryCanvas(entry) {
    if (entry.canvas) return entry.canvas
    if (!entry.photoBlob) return null
    const img = await createImageBitmap(entry.photoBlob)
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    c.getContext('2d').drawImage(img, 0, 0)
    img.close()
    return c
  }

  async function runAiQueue() {
    if (processingAi || !aiEnabled) return
    processingAi = true
    try {
      while (aiEnabled && !abortCtrl.signal.aborted) {
        const entry = queue.find(x => !x.aiDone && !x.aiSkipped)
        if (!entry) break
        entry.aiStatus = '识别中…'
        syncRowDom(entry)
        let canvas = null
        try {
          canvas = await ensureEntryCanvas(entry)
        } catch {
          canvas = null
        }
        if (!canvas || abortCtrl.signal.aborted) {
          entry.aiDone = true
          entry.aiStatus = '待核对'
          syncRowDom(entry)
          continue
        }
        const [v, t] = await Promise.allSettled([
          recognize(
            canvas,
            cutData => {
              if (!cutData || abortCtrl.signal.aborted || !queue.includes(entry)) return
              const blob = dataUrlToBlob(cutData)
              if (blob) {
                entry.cutBlob = blob
                URL.revokeObjectURL(entry.previewUrl)
                entry.previewUrl = URL.createObjectURL(blob)
                syncRowDom(entry)
              }
            },
            abortCtrl.signal
          ),
          readLabel(canvas, abortCtrl.signal)
        ])
        if (abortCtrl.signal.aborted) break
        const best = v.status === 'fulfilled' ? v.value?.items?.[0] : null
        const label = t.status === 'fulfilled' ? t.value || {} : {}
        const suggested = label.item || best?.name || ''
        const suggestedCat = label.cat || best?.category || ''
        if (suggested && !entry.manualName) entry.name = suggested
        if (suggestedCat && categories.includes(suggestedCat) && !entry.manualCat) entry.cat = suggestedCat
        if (!entry.buyManual) entry.buy = label.buy || ''
        if (!entry.endManual) entry.end = label.end || ''
        entry.canvas = null
        entry.aiDone = true
        entry.aiStatus = suggested ? 'AI ✓' : '待核对'
        syncRowDom(entry)
      }
    } finally {
      processingAi = false
    }
  }

  modal.querySelector('#bcAddPhotos').onclick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.multiple = true
    input.onchange = async () => {
      if (!input.files?.length) return
      reading = true
      commitBtn.disabled = true
      modal.querySelector('#bcAddPhotos').disabled = true
      for (const f of input.files) {
        if (abortCtrl.signal.aborted) return
        try {
          const img = await createImageBitmap(f)
          const c = document.createElement('canvas')
          const ratio = Math.min(1, 1400 / Math.max(img.width, img.height))
          c.width = Math.max(1, Math.round(img.width * ratio))
          c.height = Math.max(1, Math.round(img.height * ratio))
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
          img.close()
          const photoBlob = await canvasToBlob(c, 'image/webp', 0.88)
          const thumbBlob = await createThumbnailBlob(c, 420, 0.84)
          const fallbackName = f.name.replace(/\.[^.]+$/, '').slice(0, 30) || `物品 ${queue.length + 1}`
          if (abortCtrl.signal.aborted) return
          queue.push({
            key: `${Date.now()}-${Math.random()}`,
            photoBlob,
            thumbBlob,
            cutBlob: null,
            canvas: aiEnabled ? c : null,
            previewUrl: URL.createObjectURL(thumbBlob || photoBlob),
            name: fallbackName,
            cat: categories[0] || '其他',
            aiStatus: aiEnabled ? '排队识别' : '已就绪',
            aiDone: false,
            aiSkipped: !aiEnabled
          })
        } catch {
          toast(`跳过无法读取的图片：${f.name}`)
        }
      }
      reading = false
      if (abortCtrl.signal.aborted) return
      modal.querySelector('#bcAddPhotos').disabled = false
      renderQueue()
      runAiQueue()
    }
    input.click()
  }

  commitBtn.onclick = async () => {
    const loc = locInput.value.trim()
    if (!loc) {
      toast('请先填写统一存放位置')
      locInput.focus()
      return
    }
    if (reading || !queue.length) return
    const bad = queue.findIndex(x => x.buy && x.end && x.buy > x.end)
    if (bad !== -1) {
      const row = listEl.querySelectorAll('.bcRow')[bad]
      row.querySelector('details').open = true
      row.querySelector('.bcEnd').focus()
      toast(`第 ${bad + 1} 件物品的到期日期早于购买日期`)
      return
    }
    if (aiEnabled && queue.some(x => !x.aiDone && !x.aiSkipped) && !confirm('还有照片正在识别。直接保存将跳过未完成的识别，继续吗？')) return
    const shared = modal.querySelector('#bcShare').checked
    abortCtrl.abort()
    commitBtn.disabled = true
    commitBtn.textContent = '正在批量写入…'

    try {
      const database = await openDatabase()
      const nowIso = new Date().toISOString()
      const spaceId = spaceSel.value || ''

      const committed = await new Promise((resolve, reject) => {
        const tx = database.transaction('data', 'readwrite')
        const store = tx.objectStore('data')
        let nextState = null
        tx.oncomplete = () => resolve(nextState)
        tx.onabort = () => reject(tx.error || Error('批量写入失败'))
        tx.onerror = () => reject(tx.error || Error('批量写入失败'))

        const req = store.get(1)
        req.onsuccess = () => {
          try {
            const latest = normalizeState(req.result || getState())
            let nextId = latest.next
            const createdItems = []
            for (const entry of queue) {
              const id = nextId++
              const hasCut = Boolean(entry.cutBlob)
              createdItems.push({
                id,
                uid: `item-${Date.now().toString(36)}-${id}-${Math.random().toString(36).slice(2, 5)}`,
                updatedAt: nowIso,
                owner: latest.family?.activeMember || '我',
                createdAt: nowIso,
                shared,
                k: 0,
                name: entry.name.trim() || `未命名物品 #${id}`,
                loc,
                spaceId,
                status: 'normal',
                lentTo: '',
                returnBy: '',
                locHistory: [],
                finish: 'prism',
                cat: entry.cat || '其他',
                buy: entry.buy || '',
                end: entry.end || '',
                opened: false,
                openedAt: '',
                paoMonths: 0,
                remindDays: 0,
                qty: 1,
                purchaseQty: entry.buy ? 1 : undefined,
                unit: '',
                minQty: 0,
                price: '',
                memo: '',
                fav: false,
                hasPhoto: true,
                hasCut,
                hasExtra: false,
                useCut: hasCut,
                photoRev: 1,
                demo: false
              })
              store.put(entry.photoBlob, getMediaKey('photo', id))
              if (entry.thumbBlob) store.put(entry.thumbBlob, getMediaKey('thumb', id))
              if (entry.cutBlob) store.put(entry.cutBlob, getMediaKey('cut', id))
            }
            nextState = normalizeState({
              ...latest,
              rev: (latest.rev || 1) + 1,
              next: nextId,
              items: [...createdItems.reverse(), ...latest.items]
            })
            store.put(nextState, 1)
          } catch (err) {
            tx.abort()
            reject(err)
          }
        }
      })

      await hydrateMediaUrls(committed.items, committed.spaces)
      broadcastSync(committed.rev)
      const count = queue.length
      modal.close()
      onStateUpdated(committed, `✦ 已批量入库 ${count} 张收藏卡`)
    } catch (e) {
      toast('批量入库失败：' + e.message)
      commitBtn.disabled = false
      commitBtn.textContent = `✦ 批量生成 ${queue.length} 张收藏卡`
    }
  }
}
