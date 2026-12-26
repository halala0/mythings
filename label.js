let loading = null
let worker = null
let serial = 0

function loadText() {
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      if (window.textWorker) {
        resolve(window.textWorker)
        return
      }
      const script = document.createElement('script')
      script.src = 'ai/text.js'
      script.onload = () => resolve(window.textWorker)
      script.onerror = () => {
        loading = null
        reject(Error('OCR unavailable'))
      }
      document.head.append(script)
    })
  }
  return loading
}

function lastDayOfMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

export function parseDate(line, { allowYearMonth = false } = {}) {
  const s = String(line ?? '').trim()
  const full = s.match(
    /(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?!\d)|(?:^|[^\d])(20\d{2})(\d{2})(\d{2})(?!\d)/
  )
  if (full) {
    const [y, mo, d] = full[1] ? full.slice(1, 4) : full.slice(4, 7)
    const iso = `${y}-${mo.padStart(2, '0')}-${d.padStart(2, '0')}`
    const value = new Date(iso)
    if (Number.isFinite(+value) && value.toISOString().startsWith(iso)) return iso
    return ''
  }

  if (allowYearMonth) {
    const ym = s.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})月?(?!\d)/)
    if (ym) {
      const year = Number(ym[1])
      const month = Number(ym[2])
      if (month >= 1 && month <= 12) {
        const day = lastDayOfMonth(year, month)
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      }
    }
  }
  return ''
}

const CATEGORY_HINTS = [
  ['数码', /耳机|音箱|相机|电脑|手机|平板|键盘|鼠标|充电|硬盘|路由器|手柄|手表|显示|镜头|麦克风/],
  ['美妆', /乳液|精华|口红|防晒|面霜|香水|洁面|粉饼|眼霜|面膜|护手霜|化妆/],
  ['药品', /胶囊|药片|药膏|颗粒剂?|维生素|创可贴|滴眼液|口服液|退烧|感冒/],
  ['日用', /毛巾|水杯|钥匙|背包|雨伞|收纳|牙刷|洗发|沐浴|纸巾|保温杯|水壶/]
]

export function parseLabel(text) {
  const result = {}
  const lines = String(text ?? '')
    .normalize('NFKC')
    .split(/\r?\n/)

  for (const raw of lines) {
    const trimmed = raw.trim()
    if (!trimmed) continue
    const line = trimmed.replace(/\s+/g, '')

    const item = line.match(
      /^(?:物品名称|产品名称|商品名称|品名|物品名|ITEM|PRODUCTNAME)[:：]?([\u4e00-\u9fffA-Za-z0-9·()\-]{2,40})$/i
    )
    const loc = line.match(
      /^(?:存放位置|收纳位置|存放地点|位置|LOCATION)[:：]?([\u4e00-\u9fffA-Za-z0-9·层号()\-]{2,50})$/i
    )
    const cat = line.match(/^(?:分类|类别)[:：]?(数码|美妆|日用|药品|其他)$/)

    if (item) result.item = item[1]
    if (loc) result.loc = loc[1].replace(/抽居/g, '抽屉')
    if (cat) result.cat = cat[1]

    // Explicitly skip manufacturing/production date lines so they are never mistaken for purchase date
    if (/^(?:生产日期|制造日期|出厂日期|MFG|MFD|PRO|PRODUCTIONDATE)/i.test(line)) {
      continue
    }

    const buyMatch = line.match(
      /(?:购买日期|购买时间|购入日期|购入时间|PURCHASEDATE|DATEOFPURCHASE)[:：.]?(.+)$/i
    )
    if (buyMatch && !result.buy) {
      const value = parseDate(buyMatch[1], { allowYearMonth: false })
      if (value) result.buy = value
    }

    const endMatch = line.match(
      /(?:到期日期|到期时间|到期日|有效期至|有效期限至|限用日期|保质期至|失效日期|EXPIRYDATE|EXPIRATIONDATE|EXPIRY|EXP|USEBY|BESTBEFORE)[:：.]?(.+)$/i
    )
    if (endMatch && !result.end) {
      const value = parseDate(endMatch[1], { allowYearMonth: true })
      if (value) result.end = value
    }
  }

  if (result.buy && result.end && result.buy > result.end) {
    delete result.buy
    delete result.end
  }

  if (!result.cat && result.item) {
    for (const [category, re] of CATEGORY_HINTS) {
      if (re.test(result.item)) {
        result.cat = category
        break
      }
    }
  }

  return result
}

async function prepareOcrBuffer(image) {
  const maxDim = 1200
  const w = image.naturalWidth || image.width
  const h = image.naturalHeight || image.height
  const ratio = Math.min(1, maxDim / Math.max(w, h, 1))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(w * ratio))
  canvas.height = Math.max(1, Math.round(h * ratio))
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
  const picture = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  return picture.arrayBuffer()
}

function runWorkerOnce(scriptBlob, buffer, psm, signal) {
  if (!worker) {
    const url = URL.createObjectURL(scriptBlob)
    worker = new Worker(url)
    URL.revokeObjectURL(url)
  }
  const id = ++serial
  return new Promise((resolve, reject) => {
    const resetWorker = () => {
      worker?.terminate()
      worker = null
    }
    const onAbort = () => finish({})
    const timeout = setTimeout(() => {
      resetWorker()
      finish(null, Error('OCR timeout'))
    }, 25000)

    function finish(value, error) {
      clearTimeout(timeout)
      signal?.removeEventListener('abort', onAbort)
      if (worker) {
        worker.onmessage = null
        worker.onerror = null
      }
      if (error) reject(error)
      else resolve(value)
    }

    if (signal?.aborted) {
      finish({})
      return
    }
    signal?.addEventListener('abort', onAbort, { once: true })

    worker.onmessage = ({ data }) => {
      if (data.id && data.id !== id) return
      if (data.error) {
        resetWorker()
        finish(null, Error(data.error))
      } else {
        finish(parseLabel(data.text))
      }
    }
    worker.onerror = e => {
      resetWorker()
      finish(null, Error(e.message || 'OCR worker error'))
    }
    const copy = buffer.slice(0)
    worker.postMessage({ id, buffer: copy, psm }, [copy])
  })
}

export async function readLabel(image, signal) {
  const [scriptBlob, buffer] = await Promise.all([loadText(), prepareOcrBuffer(image)])
  if (signal?.aborted) return {}

  const primary = await runWorkerOnce(scriptBlob, buffer, '6', signal)
  if (signal?.aborted || Object.keys(primary).length > 0) {
    return primary
  }

  // Fallback to sparse text mode (PSM 11) for real-world product packaging
  return runWorkerOnce(scriptBlob, buffer, '11', signal)
}
