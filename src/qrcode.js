import { esc, sanitizeFilename } from './utils'

/**
 * Pure zero-dependency ISO/IEC 18004 QR Code encoder (Byte mode, ECC Level M, Versions 1-6).
 * Generates real, scannable QR codes completely offline with zero external libraries.
 */

const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)
{
  let x = 1
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x
    GF_LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255]
}

function gfMul(a, b) {
  return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function rsGeneratorPoly(degree) {
  let poly = [1]
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0)
    const factor = GF_EXP[i]
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], factor)
    }
    poly = next
  }
  return poly
}

function rsEncode(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen)
  const buf = new Uint8Array(data.length + ecLen)
  buf.set(data, 0)
  for (let i = 0; i < data.length; i++) {
    const coef = buf[i]
    if (coef === 0) continue
    for (let j = 1; j < gen.length; j++) {
      buf[i + j] ^= gfMul(gen[j], coef)
    }
  }
  return buf.slice(data.length)
}

// ISO/IEC 18004 Table 9 specs for ECC Level M (Versions 1..6)
const QR_SPECS = [
  null,
  { size: 21, totalData: 16, blocks: 1, ecPerBlock: 10, align: [] },
  { size: 25, totalData: 28, blocks: 1, ecPerBlock: 16, align: [6, 18] },
  { size: 29, totalData: 44, blocks: 1, ecPerBlock: 26, align: [6, 22] },
  { size: 33, totalData: 64, blocks: 2, ecPerBlock: 18, align: [6, 26] },
  { size: 37, totalData: 86, blocks: 2, ecPerBlock: 24, align: [6, 30] },
  { size: 41, totalData: 108, blocks: 4, ecPerBlock: 16, align: [6, 34] }
]

// 15-bit BCH format strings for ECC Level M (00) + Masks 0..7
const FORMAT_BITS_M = [
  0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0
]

export function encodeQrMatrix(text) {
  const bytes = new TextEncoder().encode(String(text))
  let version = 0
  for (let v = 1; v < QR_SPECS.length; v++) {
    if (bytes.length + 2 <= QR_SPECS[v].totalData) {
      version = v
      break
    }
  }
  if (!version) throw Error('二维码内容过长（上限 106 字节）')

  const spec = QR_SPECS[version]
  const bits = []
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1)
  }

  // Byte mode indicator (0100) + 8-bit character count
  pushBits(0b0100, 4)
  pushBits(bytes.length, 8)
  for (const b of bytes) pushBits(b, 8)

  // Terminator + byte alignment + pad codewords
  const maxBits = spec.totalData * 8
  pushBits(0, Math.min(4, maxBits - bits.length))
  while (bits.length % 8 !== 0) bits.push(0)
  const padBytes = [0xec, 0x11]
  let padIdx = 0
  while (bits.length < maxBits) {
    pushBits(padBytes[padIdx++ % 2], 8)
  }

  const dataCodewords = new Uint8Array(spec.totalData)
  for (let i = 0; i < spec.totalData; i++) {
    let val = 0
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i * 8 + b]
    dataCodewords[i] = val
  }

  // Split into blocks & interleave data + ECC codewords
  const blockDataLen = spec.totalData / spec.blocks
  const dataBlocks = []
  const ecBlocks = []
  for (let b = 0; b < spec.blocks; b++) {
    const slice = dataCodewords.slice(b * blockDataLen, (b + 1) * blockDataLen)
    dataBlocks.push(slice)
    ecBlocks.push(rsEncode(slice, spec.ecPerBlock))
  }

  const finalBytes = []
  for (let i = 0; i < blockDataLen; i++) {
    for (let b = 0; b < spec.blocks; b++) finalBytes.push(dataBlocks[b][i])
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (let b = 0; b < spec.blocks; b++) finalBytes.push(ecBlocks[b][i])
  }

  const N = spec.size
  const mat = Array.from({ length: N }, () => new Uint8Array(N))
  const isFunc = Array.from({ length: N }, () => new Uint8Array(N))

  const setFunc = (r, c, dark) => {
    if (r < 0 || c < 0 || r >= N || c >= N) return
    mat[r][c] = dark ? 1 : 0
    isFunc[r][c] = 1
  }

  const drawFinder = (top, left) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr
        const c = left + dc
        if (r < 0 || c < 0 || r >= N || c >= N) continue
        const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
        const dark =
          inBox &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4))
        setFunc(r, c, dark)
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(0, N - 7)
  drawFinder(N - 7, 0)

  // Timing patterns
  for (let i = 8; i < N - 8; i++) {
    setFunc(6, i, i % 2 === 0)
    setFunc(i, 6, i % 2 === 0)
  }

  // Alignment patterns
  for (const r of spec.align) {
    for (const c of spec.align) {
      if (isFunc[r][c]) continue
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1
          setFunc(r + dr, c + dc, dark)
        }
      }
    }
  }

  // Reserve format info areas + dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFunc(8, i, false)
      setFunc(i, 8, false)
    }
  }
  for (let i = 0; i < 8; i++) {
    setFunc(8, N - 1 - i, false)
    setFunc(N - 1 - i, 8, false)
  }
  setFunc(N - 8, 8, true)

  // Place data bits in zig-zag columns
  let bitIdx = 0
  const totalBits = finalBytes.length * 8
  for (let right = N - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    const upward = ((N - 1 - right) & 2) === 0
    for (let step = 0; step < N; step++) {
      const r = upward ? N - 1 - step : step
      for (let dx = 0; dx < 2; dx++) {
        const c = right - dx
        if (isFunc[r][c]) continue
        let dark = false
        if (bitIdx < totalBits) {
          dark = ((finalBytes[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1
          bitIdx++
        }
        mat[r][c] = dark ? 1 : 0
      }
    }
  }

  // Apply mask 0 ((r + c) % 2 === 0) — simple, balanced, standard
  const mask = 0
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (!isFunc[r][c] && (r + c) % 2 === 0) {
        mat[r][c] ^= 1
      }
    }
  }

  // Write format info for ECC Level M, mask 0
  const fmt = FORMAT_BITS_M[mask]
  for (let i = 0; i <= 5; i++) setFunc(8, i, ((fmt >>> (14 - i)) & 1) === 1)
  setFunc(8, 7, ((fmt >>> 8) & 1) === 1)
  setFunc(8, 8, ((fmt >>> 7) & 1) === 1)
  setFunc(7, 8, ((fmt >>> 6) & 1) === 1)
  for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((fmt >>> (14 - i)) & 1) === 1)

  for (let i = 0; i < 8; i++) setFunc(8, N - 1 - i, ((fmt >>> i) & 1) === 1)
  for (let i = 0; i < 7; i++) setFunc(N - 1 - i, 8, ((fmt >>> (14 - i)) & 1) === 1)

  return { size: N, version, matrix: mat }
}

export function buildBoxQrPayload(spaceId) {
  return `mythings:space:${spaceId}`
}

export function parseBoxQrPayload(raw) {
  const s = String(raw || '').trim()
  if (!s) return ''
  const direct = s.match(/^mythings:space:([A-Za-z0-9_-]+)$/i)
  if (direct) return direct[1]
  try {
    const url = new URL(s)
    const sp = url.searchParams.get('space')
    if (sp) return sp
  } catch {
    // not a URL
  }
  return s
}

export function drawQrToCanvas(canvas, text, { cellSize = 10, quiet = 4, fg = '#1e1c33', bg = '#ffffff' } = {}) {
  const { size, matrix } = encodeQrMatrix(text)
  const total = (size + quiet * 2) * cellSize
  canvas.width = total
  canvas.height = total
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, total, total)
  ctx.fillStyle = fg
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c]) {
        ctx.fillRect((c + quiet) * cellSize, (r + quiet) * cellSize, cellSize, cellSize)
      }
    }
  }
  return canvas
}

export async function renderBoxStickerBlob(space, { pathLabel, itemCount, boxNumber }) {
  const W = 640
  const H = 860
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, W, H)

  // Outer dashed cut border
  ctx.strokeStyle = '#d3d5e5'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.roundRect(24, 24, W - 48, H - 48, 34)
  ctx.stroke()

  // Header brand bar
  ctx.fillStyle = '#7052ea'
  ctx.beginPath()
  ctx.roundRect(48, 48, W - 96, 86, 20)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.font = '700 34px Arial, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('✦  MYTHINGS  ✦', W / 2, 103)

  // QR code in center (ISO/IEC 18004 requires >= 4-module quiet zone)
  const qrCanvas = document.createElement('canvas')
  drawQrToCanvas(qrCanvas, buildBoxQrPayload(space.id), { cellSize: 11, quiet: 4 })
  const qrSize = 390
  ctx.drawImage(qrCanvas, (W - qrSize) / 2, 168, qrSize, qrSize)

  // Space title & metadata (no private item names leaked in QR!)
  ctx.fillStyle = '#1f1e33'
  ctx.font = '700 38px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(`${space.icon || '📦'} ${space.name}`.slice(0, 16), W / 2, 624)

  ctx.fillStyle = '#62647c'
  ctx.font = '500 24px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(String(pathLabel || space.name).slice(0, 26), W / 2, 672)

  ctx.fillStyle = '#7052ea'
  ctx.font = '700 28px monospace'
  ctx.fillText(`BOX #${String(boxNumber).padStart(4, '0')}`, W / 2, 728)

  ctx.fillStyle = '#7a7c94'
  ctx.font = '500 22px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(`共 ${itemCount} 件物品 · 扫码在 mythings 应用内查看明细`, W / 2, 778)

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(Error('贴纸生成失败'))), 'image/png')
  })
}

export function openSpaceQrStickerModal(space, { pathLabel, itemCount, boxNumber, modal, openModal, toast }) {
  const payload = buildBoxQrPayload(space.id)
  openModal(
    '🏷️ 收纳箱二维码贴纸',
    `<div class="qrStickerModal">
      <div class="qrStickerCard">
        <div class="qrHeader">✦ MYTHINGS ✦</div>
        <canvas id="spaceQrCanvas" class="qrCanvas"></canvas>
        <h3>${esc(space.icon || '📦')} ${esc(space.name)}</h3>
        <div class="qrPath">${esc(pathLabel)}</div>
        <div class="qrCodeNum">BOX #${String(boxNumber).padStart(4, '0')} · 共 ${itemCount} 件物品</div>
        <p class="scanHelp" style="margin:6px 0 0">二维码仅包含空间标识（<code>${esc(payload)}</code>），不包含任何物品隐私明细。</p>
      </div>
      <div class="row wrapRow" style="margin-top:14px">
        <button type="button" class="primary" id="downloadSticker" style="flex:1">下载可打印贴纸 PNG</button>
        <button type="button" class="soft" id="printSticker">打印标签</button>
      </div>
    </div>`
  )

  drawQrToCanvas(modal.querySelector('#spaceQrCanvas'), payload, { cellSize: 7, quiet: 4 })

  modal.querySelector('#downloadSticker').onclick = async () => {
    try {
      const blob = await renderBoxStickerBlob(space, { pathLabel, itemCount, boxNumber })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `${sanitizeFilename(space.name, 'box')}-qr-sticker.png`
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
      toast('收纳箱二维码贴纸已下载')
    } catch (e) {
      toast('贴纸导出失败：' + e.message)
    }
  }

  modal.querySelector('#printSticker').onclick = () => window.print()
}

export function openQrScanLookupModal({ modal, openModal, spaces, onFoundSpace, toast }) {
  const hasBarcodeApi = typeof window !== 'undefined' && 'BarcodeDetector' in window
  openModal(
    '📷 扫码找箱',
    `<div class="settings">
      <p class="scanHelp">上传或拍摄收纳箱上的 mythings 二维码贴纸，或直接输入空间编号/名称快速打开该收纳箱内的全部物品。</p>
      <div class="row wrapRow">
        <button type="button" class="primary" id="scanQrImageBtn" style="flex:1">📷 拍照 / 上传二维码识别</button>
      </div>
      <form id="manualBoxForm">
        <label>或手动输入二维码内容 / 空间名称
          <input name="code" placeholder="例如 mythings:space:sp-medbox 或 药箱">
        </label>
        <button type="submit" class="soft wide">打开对应收纳箱</button>
      </form>
      <p class="scanHelp">${
        hasBarcodeApi
          ? '当前浏览器支持原生 BarcodeDetector 离线扫码。'
          : '当前浏览器不支持原生 BarcodeDetector，可直接在上方输入空间编号或名称查找。'
      }</p>
    </div>`
  )

  const matchAndOpen = raw => {
    const parsed = parseBoxQrPayload(raw)
    const found =
      spaces.find(s => s.id === parsed) ||
      spaces.find(s => s.name === parsed || s.name.includes(parsed))
    if (!found) {
      toast(`未找到匹配的空间：${parsed}`)
      return
    }
    modal.close()
    onFoundSpace(found.id)
    toast(`已打开收纳空间「${found.name}」`)
  }

  modal.querySelector('#manualBoxForm').onsubmit = e => {
    e.preventDefault()
    const val = e.target.code.value.trim()
    if (val) matchAndOpen(val)
  }

  modal.querySelector('#scanQrImageBtn').onclick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = async () => {
      if (!input.files?.length) return
      if (!hasBarcodeApi) {
        toast('当前浏览器不支持图片二维码解码，请手动输入空间名称或编号')
        return
      }
      try {
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
        const bmp = await createImageBitmap(input.files[0])
        const codes = await detector.detect(bmp)
        bmp.close()
        if (!codes.length) {
          toast('未在图片中识别到二维码，请拍清后重试')
          return
        }
        matchAndOpen(codes[0].rawValue)
      } catch {
        toast('二维码识别失败，请尝试手动输入')
      }
    }
    input.click()
  }
}
