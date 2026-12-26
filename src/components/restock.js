import { esc } from '../utils'
import { itemImageSrc } from '../viewer'

export function computeRestockList(state) {
  const outOfStock = []
  const lowStock = []
  const healthy = []

  for (const item of state.items || []) {
    if (item.status === 'archived') continue
    const qty = Number(item.qty ?? 1)
    const minQty = Number(item.minQty || 0)
    if (qty <= 0 || item.status === 'used') {
      outOfStock.push(item)
    } else if (minQty > 0 && qty <= minQty) {
      lowStock.push(item)
    } else if (minQty > 0) {
      healthy.push(item)
    }
  }
  return {
    outOfStock,
    lowStock,
    healthy,
    needCount: outOfStock.length + lowStock.length
  }
}

export function formatShoppingListText(restock) {
  const lines = ['🛒 mythings 补货购物清单']
  if (restock.outOfStock.length) {
    lines.push('\n【已用完 · 需购买】')
    for (const it of restock.outOfStock) {
      const target = Math.max(1, Number(it.minQty || 1))
      lines.push(`- [ ] ${it.name}（建议补足 ${target}${it.unit || '件'} · 原位于 ${it.loc}）`)
    }
  }
  if (restock.lowStock.length) {
    lines.push('\n【库存偏低 · 建议补货】')
    for (const it of restock.lowStock) {
      lines.push(
        `- [ ] ${it.name}（当前仅剩 ${it.qty}${it.unit || '件'}，警戒线 ${it.minQty}${it.unit || '件'}）`
      )
    }
  }
  if (lines.length === 1) lines.push('当前所有已监控消耗品库存充足！')
  return lines.join('\n')
}

export function openRestockModal(ctx) {
  const { modal, getState, openModal, onAdjustQty, onRestockItem, onOpenItem, toast } = ctx

  openModal('🛒 物品消耗与补货清单', '<div id="restockBody" class="settings"></div>')
  const body = modal.querySelector('#restockBody')

  const renderBody = () => {
    const state = getState()
    const restock = computeRestockList(state)
    const renderRow = (it, badgeText, cls) => `
      <div class="entry compact restockRow ${cls}">
        <button type="button" data-restock-show="${it.id}">
          <img src="${itemImageSrc(it)}" alt="">
          <span>${esc(it.name)}<small>${esc(it.loc)} · ${badgeText}</small></span>
        </button>
        <div class="qtyStepper">
          <button type="button" class="soft slim" data-qty-step="${it.id}" data-delta="-1" aria-label="减少 1">－</button>
          <b>${it.qty ?? 1}${esc(it.unit || '')}</b>
          <button type="button" class="soft slim" data-qty-step="${it.id}" data-delta="1" aria-label="增加 1">＋</button>
          ${
            cls !== 'ok'
              ? `<button type="button" class="primary slim" data-refill="${it.id}">补足</button>`
              : ''
          }
        </div>
      </div>`

    body.innerHTML = `
      <div class="row between wrapRow" style="margin:0">
        <span class="scanHelp" style="margin:0">已用完 <b>${restock.outOfStock.length}</b> · 建议补货 <b>${restock.lowStock.length}</b> · 正常监控 ${restock.healthy.length}</span>
        <button type="button" class="primary slim" id="copyShoppingList">📋 复制购物清单</button>
      </div>

      ${
        restock.outOfStock.length
          ? `<div class="reminderGroup expired"><h3>🔴 已用完（${restock.outOfStock.length}）</h3>${restock.outOfStock
              .map(it => renderRow(it, `已用完`, 'out'))
              .join('')}</div>`
          : ''
      }
      ${
        restock.lowStock.length
          ? `<div class="reminderGroup urgent"><h3>🟠 建议补货（${restock.lowStock.length}）</h3>${restock.lowStock
              .map(it =>
                renderRow(
                  it,
                  `${Number(it.qty ?? 1) < it.minQty ? '低于' : '已达'}警戒线 ${it.minQty}${it.unit || ''}`,
                  'low'
                )
              )
              .join('')}</div>`
          : ''
      }
      ${
        restock.healthy.length
          ? `<div class="reminderGroup"><h3>🟢 库存正常（${restock.healthy.length}）</h3>${restock.healthy
              .map(it => renderRow(it, `警戒线 ${it.minQty}${it.unit || ''}`, 'ok'))
              .join('')}</div>`
          : ''
      }
      ${
        !restock.outOfStock.length && !restock.lowStock.length && !restock.healthy.length
          ? '<p class="hint">在编辑物品的「更多信息」中设置「最低补货库存」（如抽纸设为 2），即可自动跟踪消耗并生成购物清单。</p>'
          : ''
      }`

    body.querySelector('#copyShoppingList').onclick = async () => {
      const text = formatShoppingListText(restock)
      try {
        await navigator.clipboard.writeText(text)
        toast('购物清单已复制到剪贴板')
      } catch {
        toast('购物清单已生成（浏览器剪贴板受限）')
      }
    }

    body.querySelectorAll('[data-restock-show]').forEach(btn => {
      btn.onclick = () => onOpenItem(Number(btn.dataset.restockShow))
    })
    body.querySelectorAll('[data-qty-step]').forEach(btn => {
      btn.onclick = async () => {
        await onAdjustQty(Number(btn.dataset.qtyStep), Number(btn.dataset.delta))
        renderBody()
      }
    })
    body.querySelectorAll('[data-refill]').forEach(btn => {
      btn.onclick = async () => {
        await onRestockItem(Number(btn.dataset.refill))
        renderBody()
      }
    })
  }

  renderBody()
}
