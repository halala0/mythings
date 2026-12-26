import { computeAchievements } from './achievements'
import { getStorageStats } from './db'
import { date, days, esc } from './utils'

function recordedDate(it) {
  if (!it.createdAt) return it.buy
  if (!String(it.createdAt).includes('T')) return it.createdAt
  const d = new Date(it.createdAt)
  return Number.isFinite(+d) ? new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10) : it.buy
}

export function computeAnnualReport(state, year = new Date().getFullYear(), stats = {}, baseDate = date()) {
  const yearStr = String(year)
  const allItems = state.items || []
  const inYear = value => Boolean(value) && (year === 'all' || String(value).slice(0, 4) === yearStr)
  const items = year === 'all' ? allItems : allItems.filter(it => inYear(recordedDate(it)))
  const qty = value => Math.max(0, Number(value ?? 1) || 0)
  const price = it => Math.max(0, Number(it.price) || 0)
  const held = allItems.filter(it => !['used', 'archived'].includes(it.status) && qty(it.qty) > 0)
  const totalItems = items.length
  const totalQty = held.reduce((s, it) => s + qty(it.qty), 0)
  const totalValue = held.reduce((s, it) => s + price(it) * qty(it.qty), 0)
  const purchased = allItems.filter(it => inYear(it.buy))
  const purchaseValue = purchased.reduce((s, it) => s + price(it) * qty(it.purchaseQty ?? it.qty), 0)
  const hasEvent = (it, matches) => Array.isArray(it.statusHistory) &&
    it.statusHistory.some(ev => inYear(ev?.date) && matches(ev))
  const usedCount = allItems.filter(it => hasEvent(it, ev => ev.status === 'used')).length
  const handledExpiryCount = allItems.filter(it => hasEvent(it, ev => ev.hadExpiry)).length
  const companions = held.filter(it => it.buy && days(it.buy, baseDate) <= 0)
    .sort((a, b) => a.buy.localeCompare(b.buy))
  const companionOverYear = companions.filter(it => days(it.buy, baseDate) <= -365).length

  const catMap = new Map()
  const locMap = new Map()
  for (const it of items) {
    const c = it.cat || '其他'
    catMap.set(c, (catMap.get(c) || 0) + 1)
    const rootLoc = String(it.loc || '未分类位置').split('·')[0].trim() || '未分类位置'
    locMap.set(rootLoc, (locMap.get(rootLoc) || 0) + 1)
  }

  const topCategories = [...catMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([cat, count]) => ({
      cat,
      count,
      pct: totalItems ? Math.round((count / totalItems) * 100) : 0
    }))

  const topSpaces = [...locMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([loc, count]) => ({ loc, count }))

  const scoredTreasure = [...items].sort((a, b) => {
    const favScore = Number(Boolean(b.fav)) - Number(Boolean(a.fav))
    const priceDiff = (Number(b.price) || 0) - (Number(a.price) || 0)
    if (priceDiff !== 0) return priceDiff
    return favScore
  })
  const treasuredItem = scoredTreasure[0] || null
  const achievements = computeAchievements(state, stats)

  return {
    year: year === 'all' ? '全部时间' : yearStr,
    totalItems,
    allItemsCount: allItems.length,
    totalQty,
    totalValue: Math.round(totalValue * 100) / 100,
    purchaseValue: Math.round(purchaseValue * 100) / 100,
    purchaseCount: purchased.length,
    usedCount,
    longestCompanion: companions[0] || null,
    companionOverYear,
    handledExpiryCount,
    meshCount: stats.meshCount || 0,
    spaceCount: (state.spaces || []).length,
    topCategories,
    topSpaces,
    treasuredItem,
    achievements
  }
}

export async function renderAnnualReportPosterBlob(report) {
  const W = 1080
  const H = 1920
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Deep luxurious night-violet backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#131126')
  bg.addColorStop(0.45, '#251d4a')
  bg.addColorStop(1, '#10192e')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Soft holographic aura circles
  const aura1 = ctx.createRadialGradient(220, 300, 20, 220, 300, 420)
  aura1.addColorStop(0, 'rgba(155, 118, 255, 0.36)')
  aura1.addColorStop(1, 'rgba(155, 118, 255, 0)')
  ctx.fillStyle = aura1
  ctx.fillRect(0, 0, W, H)

  const aura2 = ctx.createRadialGradient(860, 1380, 20, 860, 1380, 460)
  aura2.addColorStop(0, 'rgba(104, 212, 255, 0.25)')
  aura2.addColorStop(1, 'rgba(104, 212, 255, 0)')
  ctx.fillStyle = aura2
  ctx.fillRect(0, 0, W, H)

  // Brand header
  ctx.fillStyle = '#d3c6ff'
  ctx.font = '700 34px Arial, sans-serif'
  ctx.fillText('✦  mythings', 86, 126)

  ctx.fillStyle = '#ffffff'
  ctx.font = '800 68px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(`我的 ${report.year} 收藏报告`, 86, 232)

  ctx.fillStyle = 'rgba(235, 232, 255, 0.72)'
  ctx.font = '500 30px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText('把生活里的每一件物品，珍藏成发光的 3D 闪卡', 86, 292)

  // 4 KPI glass cards (2x2)
  const kpis = [
    { val: String(report.totalItems), label: '新增收藏卡', accent: '#c9b8ff' },
    { val: `¥${report.purchaseValue.toLocaleString('zh-CN')}`, label: '已记录购买金额（估算）', accent: '#ffd89a' },
    { val: String(report.usedCount), label: '标记用完的物品', accent: '#9ae8ff' },
    { val: String(report.handledExpiryCount), label: '用完或归档的效期物品', accent: '#ffb5d2' }
  ]
  kpis.forEach((k, idx) => {
    const col = idx % 2
    const row = Math.floor(idx / 2)
    const x = 86 + col * 468
    const y = 360 + row * 246
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)'
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, y, 440, 214, 30)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = k.accent
    ctx.font = '800 64px Arial, "Microsoft YaHei", sans-serif'
    ctx.fillText(k.val, x + 38, y + 108, 365)

    ctx.fillStyle = 'rgba(240, 238, 255, 0.82)'
    ctx.font = '500 28px "Microsoft YaHei", system-ui, sans-serif'
    ctx.fillText(k.label, x + 38, y + 166)
  })

  // Category distribution bars
  ctx.fillStyle = '#ffffff'
  ctx.font = '700 38px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText('📊 收藏分类分布', 86, 932)

  let barY = 988
  const barColors = ['#9c82ff', '#71d6ff', '#ff9db8', '#ffd27f', '#8be5c2']
  for (const [idx, row] of report.topCategories.entries()) {
    ctx.fillStyle = 'rgba(255,255,255,0.88)'
    ctx.font = '600 28px "Microsoft YaHei", system-ui, sans-serif'
    ctx.fillText(`${row.cat}`, 86, barY + 28)

    ctx.fillStyle = 'rgba(255,255,255,0.12)'
    ctx.beginPath()
    ctx.roundRect(240, barY + 4, 600, 30, 15)
    ctx.fill()

    ctx.fillStyle = barColors[idx % barColors.length]
    ctx.beginPath()
    ctx.roundRect(240, barY + 4, Math.max(24, (600 * row.pct) / 100), 30, 15)
    ctx.fill()

    ctx.fillStyle = 'rgba(240,238,255,0.82)'
    ctx.fillText(`${row.count} 件 (${row.pct}%)`, 864, barY + 28)
    barY += 68
  }

  // Treasured item spotlight
  const spotY = 1368
  ctx.fillStyle = 'rgba(255, 255, 255, 0.09)'
  ctx.strokeStyle = 'rgba(244, 193, 116, 0.48)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(86, spotY, W - 172, 230, 32)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#ffd996'
  ctx.font = '700 30px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText('🌟 最珍贵的收藏代表', 128, spotY + 68)

  ctx.fillStyle = '#ffffff'
  ctx.font = '800 48px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(
    report.treasuredItem ? report.treasuredItem.name.slice(0, 18) : '期待你的第一件珍藏',
    128,
    spotY + 136
  )

  ctx.fillStyle = 'rgba(240, 238, 255, 0.78)'
  ctx.font = '500 26px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(
    report.treasuredItem
      ? `存放于「${report.treasuredItem.loc}」 · 成就解锁 ${report.achievements.unlockedCount}/${report.achievements.totalCount}`
      : `已规划 ${report.spaceCount} 个收纳空间`,
    128,
    spotY + 190
  )

  // Footer
  ctx.fillStyle = 'rgba(220, 215, 255, 0.56)'
  ctx.font = '500 26px system-ui, "Microsoft YaHei", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('mythings v4.2 · 本地优先的 3D 实体物品收藏册', W / 2, H - 96)

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(Error('年度海报导出失败'))), 'image/png')
  })
}

export async function openAnnualReportModal(ctx) {
  const { modal, getState, openModal, toast } = ctx
  const currentYear = new Date().getFullYear()
  const stats = await getStorageStats().catch(() => ({ meshCount: 0 }))

  const years = new Set([currentYear, currentYear - 1])
  const addYear = value => {
    if (/^\d{4}-\d{2}-\d{2}/.test(value)) years.add(Number(value.slice(0, 4)))
  }
  for (const it of getState().items) {
    addYear(recordedDate(it))
    addYear(it.buy)
    for (const event of it.statusHistory || []) addYear(event?.date)
  }
  const renderFor = selectedYear => {
    const report = computeAnnualReport(getState(), selectedYear, stats)
    openModal(
      '📊 收藏年度报告',
      `<div class="reportModal">
        <div class="row between wrapRow" style="margin-top:0">
          <select id="reportYearSel" style="width:auto;padding:7px 12px;font-size:13px">
            ${[...years].sort((a, b) => b - a).map(year =>
              `<option value="${year}" ${selectedYear === year ? 'selected' : ''}>${year} 年度</option>`
            ).join('')}
            <option value="all" ${selectedYear === 'all' ? 'selected' : ''}>全部时间总览</option>
          </select>
          <button type="button" class="primary slim" id="exportReportPoster">🖼️ 导出年度分享海报</button>
        </div>

        <div class="reportHero">
          <div class="reportTag">✦ mythings</div>
          <h3>我的 ${esc(report.year)} 收藏报告</h3>
          <div class="reportKpis">
            <div><b>${report.totalItems}</b><span>新增收藏卡</span></div>
            <div><b>¥${report.purchaseValue}</b><span>购买金额估算（${report.purchaseCount} 张）</span></div>
            <div><b>${report.usedCount}</b><span>标记用完</span></div>
            <div><b>${report.handledExpiryCount}</b><span>用完或归档的效期物品</span></div>
          </div>
        </div>
        <p class="scanHelp">新增按建卡日期统计，旧卡缺少建卡日期时按购买日期统计。金额按购买日期、已填单价和首次记录数量估算。用完与归档从 v4.1 开始记录，每张卡在所选时段只计一次。</p>
        <div class="settingGroup">
          <h3>当前持有 · 全部年份</h3>
          <p>${report.totalQty} 件 · 估值 ¥${report.totalValue} · 陪伴超一年 ${report.companionOverYear} 张</p>
          ${report.longestCompanion ? `<p>陪伴最久：${esc(report.longestCompanion.name)}（${esc(report.longestCompanion.buy)} 购入）</p>` : ''}
        </div>

        <div class="settingGroup">
          <h3>新增收藏分类占比</h3>
          ${
            report.topCategories.length
              ? report.topCategories
                  .map(
                    r => `<div class="reportBarRow">
                      <span>${esc(r.cat)}</span>
                      <div class="reportBarTrack"><div class="reportBarFill" style="width:${Math.max(
                        6,
                        r.pct
                      )}%"></div></div>
                      <small>${r.count} (${r.pct}%)</small>
                    </div>`
                  )
                  .join('')
              : '<p class="hint">暂无分类数据</p>'
          }
        </div>

        <div class="settingGroup">
          <h3>🌟 最珍贵的收藏</h3>
          <p class="scanHelp" style="margin:0">${
            report.treasuredItem
              ? `<b>${esc(report.treasuredItem.name)}</b> · 存放于「${esc(
                  report.treasuredItem.loc
                )}」${report.treasuredItem.price ? ` · 估值 ¥${esc(report.treasuredItem.price)}` : ''}`
              : '暂无记录'
          }</p>
          <p class="scanHelp" style="margin:6px 0 0">空间分布 Top：${esc(
            report.topSpaces.map(s => `${s.loc}(${s.count})`).join(' · ') || '暂无'
          )} · 已解锁成就 ${report.achievements.unlockedCount}/${report.achievements.totalCount}</p>
        </div>
      </div>`
    )

    modal.querySelector('#reportYearSel').onchange = e => {
      const val = e.target.value
      renderFor(val === 'all' ? 'all' : Number(val))
    }

    modal.querySelector('#exportReportPoster').onclick = async () => {
      const btn = modal.querySelector('#exportReportPoster')
      btn.disabled = true
      btn.textContent = '生成海报中…'
      try {
        const blob = await renderAnnualReportPosterBlob(report)
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = `mythings-report-${selectedYear}.png`
        link.click()
        setTimeout(() => URL.revokeObjectURL(link.href), 30000)
        toast('高清年度收藏报告海报已下载')
      } catch (e) {
        toast('导出失败：' + e.message)
      } finally {
        btn.disabled = false
        btn.textContent = '🖼️ 导出年度分享海报'
      }
    }
  }

  renderFor(currentYear)
}
