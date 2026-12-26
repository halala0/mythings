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
        <label class="inlineCheck" style="margin:0"><input type="checkbox" id="bcAiToggle" checked> 后台 AI 自动识别名称</label>
      </div>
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
  }

  modal.onclose = () => {
    abortCtrl.abort()
    for (const q of queue) URL.revokeObjectURL(q.previewUrl)
    queue.length = 0
  }

  function renderQueue() {
    countEl.textContent = `待入库 ${queue.length} 件`
    commitBtn.disabled = queue.length === 0
    commitBtn.textContent = queue.length ? `✦ 批量生成 ${queue.length} 张收藏卡` : '✦ 批量生成收藏卡'

    if (!queue.length) {
      listEl.innerHTML = '<p class="hint">尚未添加照片，点击上方按钮可一次多选或连续拍摄多件物品。</p>'
      return
    }
    listEl.innerHTML = queue
      .map(
        (item, idx) => `<div class="bcRow" data-bc-idx="${idx}">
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
      row.querySelector('.bcRemove').onclick = () => {
        URL.revokeObjectURL(queue[idx].previewUrl)
        queue.splice(idx, 1)
        renderQueue()
      }
    })
  }

  async function runAiQueue() {
    if (processingAi || !aiEnabled) return
    processingAi = true
    try {
      for (const entry of queue) {
        if (abortCtrl.signal.aborted) break
        if (entry.aiDone || !entry.canvas) continue
        entry.aiStatus = '识别中…'
        renderQueue()
        const [v, t] = await Promise.allSettled([
          recognize(
            entry.canvas,
            cutData => {
              if (!cutData) return
              const blob = dataUrlToBlob(cutData)
              if (blob) {
                entry.cutBlob = blob
                URL.revokeObjectURL(entry.previewUrl)
                entry.previewUrl = URL.createObjectURL(blob)
              }
            },
            abortCtrl.signal
          ),
          readLabel(entry.canvas, abortCtrl.signal)
        ])
        if (abortCtrl.signal.aborted) break
        const best = v.status === 'fulfilled' ? v.value?.items?.[0] : null
        const label = t.status === 'fulfilled' ? t.value || {} : {}
        const suggested = label.item || best?.name || ''
        const suggestedCat = label.cat || best?.category || ''
        if (suggested && !entry.manualName) entry.name = suggested
        if (suggestedCat && categories.includes(suggestedCat) && !entry.manualCat) entry.cat = suggestedCat
        entry.aiDone = true
        entry.aiStatus = suggested ? 'AI ✓' : '待核对'
        renderQueue()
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
      for (const f of input.files) {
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
          queue.push({
            key: `${Date.now()}-${Math.random()}`,
            photoBlob,
            thumbBlob,
            cutBlob: null,
            canvas: c,
            previewUrl: URL.createObjectURL(thumbBlob || photoBlob),
            name: fallbackName,
            cat: categories[0] || '其他',
            aiStatus: aiEnabled ? '排队识别' : '已就绪',
            aiDone: !aiEnabled
          })
        } catch {
          toast(`跳过无法读取的图片：${f.name}`)
        }
      }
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
    if (!queue.length) return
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
              shared: true,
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
