import {
  COLORS,
  FINISH_KEYS,
  FINISH_NAMES,
  due,
  getEffectiveExpiry,
  getEffectiveStatus,
  sanitizeFilename
} from './utils'

const FINISH_PALETTES = {
  prism: { bg1: '#e8eff9', bg2: '#f5f8fc', bg3: '#ffffff', ink: '#1b2434', line: 'rgba(148,163,184,0.34)' },
  ice: { bg1: '#f3f8ff', bg2: '#d4e5fb', bg3: '#c2daf8', ink: '#14253d', line: 'rgba(59,105,158,0.28)' },
  rose: { bg1: '#f8fafc', bg2: '#e4e9f0', bg3: '#cfd8e3', ink: '#1d2430', line: 'rgba(100,116,139,0.32)' },
  gold: { bg1: '#11151d', bg2: '#242b38', bg3: '#0f131a', ink: '#eef3fa', line: 'rgba(203,216,235,0.28)' }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export async function renderCardPosterBlob(item, { artSource, dueThreshold = 30 } = {}) {
  const W = 900
  const H = 1320
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  const finishKey = item.finish || 'prism'
  const palette = { ...(FINISH_PALETTES[finishKey] || FINISH_PALETTES.prism) }
  if (finishKey === 'prism' && COLORS[item.k]) {
    const [c, d] = COLORS[item.k].split(' ')
    palette.bg1 = `#${c}`
    palette.bg2 = `#${d}`
  }

  // Outer studio backdrop
  const outer = ctx.createLinearGradient(0, 0, W, H)
  outer.addColorStop(0, finishKey === 'gold' ? '#0b0e15' : '#edf2f8')
  outer.addColorStop(1, finishKey === 'gold' ? '#171d2a' : '#f7f9fc')
  ctx.fillStyle = outer
  ctx.fillRect(0, 0, W, H)

  // Card rim
  const pad = 64
  const cw = W - pad * 2
  const ch = H - pad * 2 - 48
  const rimGrad = ctx.createLinearGradient(pad, pad, pad + cw, pad + ch)
  if (finishKey === 'gold') {
    rimGrad.addColorStop(0, '#525b6d')
    rimGrad.addColorStop(0.32, '#dce5f2')
    rimGrad.addColorStop(0.65, '#353c4b')
    rimGrad.addColorStop(1, '#c0ccde')
  } else if (finishKey === 'ice') {
    rimGrad.addColorStop(0, '#6d96c4')
    rimGrad.addColorStop(0.35, '#f7fbff')
    rimGrad.addColorStop(0.7, '#95bde5')
    rimGrad.addColorStop(1, '#648cb8')
  } else if (finishKey === 'rose') {
    rimGrad.addColorStop(0, '#8e99aa')
    rimGrad.addColorStop(0.35, '#ffffff')
    rimGrad.addColorStop(0.7, '#bcc6d6')
    rimGrad.addColorStop(1, '#838fa1')
  } else {
    rimGrad.addColorStop(0, '#ffffff')
    rimGrad.addColorStop(0.32, '#d7e0ec')
    rimGrad.addColorStop(0.68, '#f8fafd')
    rimGrad.addColorStop(1, '#c6d2e2')
  }
  ctx.save()
  ctx.shadowColor = 'rgba(20, 16, 48, 0.22)'
  ctx.shadowBlur = 42
  ctx.shadowOffsetY = 18
  roundRect(ctx, pad, pad, cw, ch, 46)
  ctx.fillStyle = rimGrad
  ctx.fill()
  ctx.restore()

  // Card face
  const inset = 12
  const fx = pad + inset
  const fy = pad + inset
  const fw = cw - inset * 2
  const fh = ch - inset * 2

  ctx.save()
  roundRect(ctx, fx, fy, fw, fh, 38)
  ctx.clip()

  const faceGrad = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh)
  faceGrad.addColorStop(0, palette.bg1)
  faceGrad.addColorStop(0.62, palette.bg2)
  faceGrad.addColorStop(1, palette.bg3)
  ctx.fillStyle = faceGrad
  ctx.fillRect(fx, fy, fw, fh)

  // Foil diagonal sheen (cool brushed silver-blue luster)
  const foil = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh)
  foil.addColorStop(0.18, 'rgba(255,255,255,0)')
  foil.addColorStop(0.42, finishKey === 'gold' ? 'rgba(210,226,248,0.16)' : 'rgba(255,255,255,0.44)')
  foil.addColorStop(0.54, finishKey === 'gold' ? 'rgba(255,255,255,0.22)' : 'rgba(176,208,246,0.26)')
  foil.addColorStop(0.76, 'rgba(255,255,255,0)')
  ctx.fillStyle = foil
  ctx.fillRect(fx, fy, fw, fh)

  // Engraved concentric rings behind art
  const artCx = W / 2
  const artCy = fy + 470
  ctx.strokeStyle = palette.line
  ctx.lineWidth = 2
  for (const r of [240, 265, 295]) {
    ctx.beginPath()
    ctx.arc(artCx, artCy, r, 0, Math.PI * 2)
    ctx.stroke()
  }

  // Serial + brand
  ctx.fillStyle = palette.ink
  ctx.globalAlpha = 0.84
  ctx.font = '600 28px monospace'
  ctx.fillText(`✦ #${String(item.id).padStart(4, '0')}`, fx + 44, fy + 66)
  ctx.font = '700 32px Arial, sans-serif'
  const brand = 'mythings'
  const bw = ctx.measureText(brand).width
  ctx.fillText(brand, fx + fw - 44 - bw, fy + 66)
  ctx.globalAlpha = 1

  // Art (live 3D canvas or image)
  const artBox = { x: fx + 74, y: fy + 130, w: fw - 148, h: 660 }
  try {
    let drawable = null
    if (artSource instanceof HTMLCanvasElement) {
      drawable = artSource
    } else if (typeof artSource === 'string' && artSource) {
      drawable = await loadImage(artSource)
    }
    if (drawable) {
      const iw = drawable.naturalWidth || drawable.width || 1
      const ih = drawable.naturalHeight || drawable.height || 1
      const scale = Math.min(artBox.w / iw, artBox.h / ih)
      const dw = iw * scale
      const dh = ih * scale
      ctx.save()
      ctx.shadowColor = 'rgba(24, 16, 62, 0.26)'
      ctx.shadowBlur = 24
      ctx.shadowOffsetY = 16
      ctx.drawImage(drawable, artBox.x + (artBox.w - dw) / 2, artBox.y + (artBox.h - dh) / 2, dw, dh)
      ctx.restore()
    }
  } catch {
    // keep poster valid even if image fails
  }

  // Sparkles
  ctx.fillStyle = finishKey === 'gold' ? 'rgba(226,232,240,0.45)' : 'rgba(100,116,139,0.28)'
  ctx.font = '30px Arial'
  ctx.fillText('✦', fx + 62, fy + 240)
  ctx.font = '22px Arial'
  ctx.fillText('✦', fx + fw - 92, fy + 640)

  // Item title, location & status
  ctx.fillStyle = palette.ink
  ctx.font = '700 46px "Microsoft YaHei", system-ui, sans-serif'
  const titleText = String(item.name || '').slice(0, 18)
  ctx.fillText(titleText, fx + 44, fy + fh - 196)

  ctx.globalAlpha = 0.82
  ctx.font = '500 28px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(`📍 ${String(item.loc || '').slice(0, 26)}`, fx + 44, fy + fh - 142)

  const eff = getEffectiveStatus(item, dueThreshold)
  const exp = getEffectiveExpiry(item, dueThreshold)
  const metaLine = [
    `${eff.badge} ${eff.label}`,
    exp.date ? `${exp.source === 'pao' ? '开封到期' : '到期'} ${exp.date} (${due(exp.date)})` : ''
  ]
    .filter(Boolean)
    .join('  ·  ')
  ctx.font = '500 23px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(metaLine, fx + 44, fy + fh - 96)

  // Bottom edition bar
  ctx.globalAlpha = 1
  ctx.strokeStyle = palette.line
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(fx + 44, fy + fh - 68)
  ctx.lineTo(fx + fw - 44, fy + fh - 68)
  ctx.stroke()

  const finishIdx = Math.max(0, FINISH_KEYS.indexOf(finishKey))
  ctx.fillStyle = palette.ink
  ctx.globalAlpha = 0.86
  ctx.font = '600 24px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(item.cat || '其他', fx + 44, fy + fh - 28)
  const ed = `✧  ${FINISH_NAMES[finishIdx]}  ✧`
  const edW = ctx.measureText(ed).width
  ctx.fillText(ed, fx + fw - 44 - edW, fy + fh - 28)

  ctx.restore()

  // Subtle footer caption
  ctx.fillStyle = finishKey === 'gold' ? 'rgba(255,240,201,0.55)' : 'rgba(60,58,86,0.55)'
  ctx.font = '500 22px system-ui, "Microsoft YaHei", sans-serif'
  const foot = 'mythings · 我的实体物品 3D 闪卡收藏册'
  const footW = ctx.measureText(foot).width
  ctx.fillText(foot, (W - footW) / 2, H - 34)

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(Error('海报导出失败'))), 'image/png')
  })
}

export async function exportOrSharePoster(item, options) {
  const blob = await renderCardPosterBlob(item, options)
  const filename = `${sanitizeFilename(item.name, `card-${item.id}`)}-poster.png`
  const file = new File([blob], filename, { type: 'image/png' })
  const isTouchMobile =
    typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches
  if (
    isTouchMobile &&
    typeof navigator !== 'undefined' &&
    navigator.canShare &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({ title: item.name, text: `${item.name} · mythings 收藏卡`, files: [file] })
      return 'shared'
    } catch {
      // user cancelled or share unavailable -> fallback to download
    }
  }
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  return 'downloaded'
}
