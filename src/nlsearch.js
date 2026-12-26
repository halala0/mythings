import {
  date,
  days,
  due,
  getEffectiveExpiry,
  getSpacePath,
  getStatusMeta,
  itemBelongsToSpace
} from './utils'

const CATEGORY_ALIASES = [
  ['美妆', /化妆品|护肤品?|彩妆|美妆|面霜|精华|口红|防晒|香水/],
  ['药品', /药品?|吃药|保健品|维生素|药箱/],
  ['数码', /数码|电子产品?|电器|充电|耳机|相机|手机|电脑/],
  ['日用', /日用品?|生活用品?|日用|厨具|清洁/]
]

const STOP_WORDS_RE =
  /我的|家里|屋里|有没有|还有没有|还有|放在哪里|在哪里|在哪儿|在哪|放哪了?|放哪儿了?|在什么地方|什么位置|什么东西|哪些东西|哪些|有没有买|还回来了吗|还了吗|归还了吗|借给朋友的|借给别人的|借出去的?|上次|请问|帮我查一下|帮我找一下|查一下|找一下|看看|一下|一共|总共|多少|多少钱|总价|花了|过期了?|要过期|快过期|即将过期|已过期|下个月|下月|这个月|本月|本周|这周|今天|明天|未完成|待办|备忘|提醒|闲置的?|已用完的?|用完的?|已归档的?|归档的?|找不到的?|丢失的?|遗失的?|里有什么|里面有什么|有什么|的|了|吗|呢|啊|[？?！!，,。.\s]/g

export const QUICK_NL_PROMPTS = [
  '哪些化妆品下个月要过期？',
  '借出去的东西有哪些？',
  '卧室里有什么？',
  '家里一共有多少东西？',
  '今天有什么待办？'
]

function detectCategory(q, customCategories = []) {
  for (const c of customCategories) {
    if (c && q.includes(c)) return c
  }
  for (const [cat, re] of CATEGORY_ALIASES) {
    if (re.test(q)) return cat
  }
  return ''
}

function extractKeywords(q, spaceNames = [], catWord = '') {
  let cleaned = String(q || '').toLowerCase()
  for (const sn of spaceNames) {
    if (sn) cleaned = cleaned.replaceAll(sn.toLowerCase(), ' ')
  }
  if (catWord) cleaned = cleaned.replaceAll(catWord.toLowerCase(), ' ')
  cleaned = cleaned.replace(STOP_WORDS_RE, ' ').trim()
  return cleaned
    .split(/\s+/)
    .map(w => w.trim())
    .filter(w => w.length >= 1)
}

function getMonthBounds(baseIso, monthOffset = 0) {
  const [y, m] = baseIso.split('-').map(Number)
  const total = y * 12 + (m - 1) + monthOffset
  const ty = Math.floor(total / 12)
  const tm = total % 12
  const start = `${ty}-${String(tm + 1).padStart(2, '0')}-01`
  const lastDay = new Date(Date.UTC(ty, tm + 1, 0)).getUTCDate()
  const end = `${ty}-${String(tm + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`
  return { start, end, label: `${ty}年${tm + 1}月` }
}

function scoreItemByKeywords(item, keywords, notes = []) {
  if (!keywords.length) return 0
  const noteText = notes
    .filter(n => n.link === item.id)
    .map(n => n.text)
    .join(' ')
  const haystack = [item.name, item.loc, item.cat, item.memo || '', item.lentTo || '', noteText]
    .join(' ')
    .toLowerCase()

  let score = 0
  for (const kw of keywords) {
    if (item.name.toLowerCase().includes(kw)) score += 4
    else if (haystack.includes(kw)) score += 2
    else {
      // Partial character overlap for descriptive phrases like "蓝色充电宝" matching "充电宝"
      let hits = 0
      for (const ch of kw) {
        if (ch.trim() && haystack.includes(ch)) hits++
      }
      if (kw.length >= 2 && hits >= Math.ceil(kw.length * 0.6)) score += 1
    }
  }
  return score
}

export function isNaturalLanguageQuery(query) {
  const q = String(query || '').trim()
  if (!q) return false
  return /[？?]|在哪|放哪|有没有|还有|过期|借出|借给|还回来|找不到|闲置|用完|归档|有什么|多少|多少钱|待办|备忘/.test(
    q
  )
}

export function answerInventoryQuery(rawQuery, state, baseDate = date()) {
  const q = String(rawQuery || '').trim()
  if (!q) return null

  const items = state.items || []
  const notes = state.notes || []
  const spaces = state.spaces || []
  const threshold = state.dueThreshold || 30

  // 1. Todo / memo intent
  if (/待办|备忘|提醒事项|记得做/.test(q) && !/过期/.test(q)) {
    const onlyTodo = !/全部|已完成/.test(q)
    const matchedNotes = notes.filter(n => (onlyTodo ? !n.done : true))
    const answer = matchedNotes.length
      ? `共有 ${matchedNotes.length} 条${onlyTodo ? '未完成待办' : '备忘'}：${matchedNotes
          .slice(0, 3)
          .map(n => `「${n.text}」`)
          .join('、')}${matchedNotes.length > 3 ? ' 等' : ''}`
      : '目前没有未完成的待办备忘。'
    return { intent: 'notes', answer, items: [], notes: matchedNotes }
  }

  // 2. Inventory summary / value intent
  if (/(一共|总共).*(多少|几件)|花了多少钱|总价值|总金额/.test(q)) {
    const totalQty = items.reduce((s, it) => s + (Number(it.qty) || 1), 0)
    const totalPrice = items.reduce((s, it) => {
      const p = Number(it.price)
      return Number.isFinite(p) && p > 0 ? s + p * (Number(it.qty) || 1) : s
    }, 0)
    const answer = `当前共收录 ${items.length} 种物品（合计 ${totalQty} 件），分布于 ${spaces.length} 个空间${
      totalPrice > 0 ? `，已记录总估值 ¥${totalPrice.toFixed(2)}` : ''
    }。`
    return { intent: 'summary', answer, items: items.slice(0, 4), notes: [] }
  }

  const matchedCat = detectCategory(q, state.categories || [])

  // 3. Expiry intent (expired / this week / this month / next month / soon)
  if (/过期|临期|到期|保质期/.test(q)) {
    let label = `${threshold} 天内即将过期或已过期`
    let filterFn = (exp, diff) => diff <= exp.threshold

    if (/已过期/.test(q)) {
      label = '已过期'
      filterFn = (_exp, diff) => diff < 0
    } else if (/下个月|下月/.test(q)) {
      const mb = getMonthBounds(baseDate, 1)
      label = `${mb.label}（下个月）到期`
      filterFn = exp => exp.date >= mb.start && exp.date <= mb.end
    } else if (/这个月|本月/.test(q)) {
      const mb = getMonthBounds(baseDate, 0)
      label = `${mb.label}（本月）到期`
      filterFn = exp => exp.date >= mb.start && exp.date <= mb.end
    } else if (/本周|这周|7天|七天/.test(q)) {
      label = '7 天内到期'
      filterFn = (_exp, diff) => diff >= 0 && diff <= 7
    }

    const hits = items
      .filter(it => {
        const st = it.status || 'normal'
        if (st === 'used' || st === 'archived') return false
        if (matchedCat && it.cat !== matchedCat) return false
        const exp = getEffectiveExpiry(it, threshold)
        if (!exp.date) return false
        return filterFn(exp, days(exp.date, baseDate))
      })
      .sort(
        (a, b) =>
          days(getEffectiveExpiry(a, threshold).date, baseDate) -
          days(getEffectiveExpiry(b, threshold).date, baseDate)
      )

    const scopeLabel = matchedCat ? `「${matchedCat}」分类中` : ''
    const answer = hits.length
      ? `${scopeLabel}共有 ${hits.length} 件物品${label}：${hits
          .slice(0, 4)
          .map(it => {
            const exp = getEffectiveExpiry(it, threshold)
            return `${it.name}（${exp.date}，${due(exp.date, baseDate)}）`
          })
          .join('；')}`
      : `${scopeLabel}暂未发现${label}的物品。`
    return { intent: 'expiry', answer, items: hits, notes: [] }
  }

  // 4. Status intent (lent / lost / idle / used / archived)
  const statusIntent = /借出|借给|还回来|归还/.test(q)
    ? 'lent'
    : /找不到|丢了|遗失/.test(q)
    ? 'lost'
    : /闲置/.test(q)
    ? 'idle'
    : /已用完|用完了/.test(q)
    ? 'used'
    : /已归档|归档/.test(q)
    ? 'archived'
    : ''

  if (statusIntent) {
    const keywords = extractKeywords(q, [], matchedCat)
    let hits = items.filter(it => (it.status || 'normal') === statusIntent)
    if (keywords.length) {
      const narrowed = hits.filter(it => scoreItemByKeywords(it, keywords, notes) > 0)
      if (narrowed.length) hits = narrowed
    }
    const meta = getStatusMeta(statusIntent)
    if (statusIntent === 'lent') {
      if (hits.length) {
        const answer = `当前有 ${hits.length} 件借出未还：${hits
          .slice(0, 4)
          .map(
            it =>
              `${it.name}（${it.lentTo ? `借给 ${it.lentTo}` : '已借出'}${
                it.returnBy ? `，预计 ${it.returnBy} 归还` : ''
              }）`
          )
          .join('；')}。`
        return { intent: 'status', answer, items: hits, notes: [] }
      }
      // Check if the item they asked about exists and is actually returned (status normal)
      const mentioned = keywords.length
        ? items.filter(it => scoreItemByKeywords(it, keywords, notes) > 0)
        : []
      if (mentioned.length) {
        const it = mentioned[0]
        return {
          intent: 'status',
          answer: `「${it.name}」目前状态为「${getStatusMeta(it.status || 'normal').label}」，存放在「${it.loc}」（未标记为借出）。`,
          items: mentioned,
          notes: []
        }
      }
      return { intent: 'status', answer: '目前没有标记为「借出」的物品。', items: [], notes: [] }
    }

    const answer = hits.length
      ? `状态为「${meta.badge} ${meta.label}」的物品共 ${hits.length} 件：${hits
          .slice(0, 4)
          .map(it => it.name)
          .join('、')}`
      : `目前没有状态为「${meta.label}」的物品。`
    return { intent: 'status', answer, items: hits, notes: [] }
  }

  // 5. Space / room listing intent ("卧室里有什么")
  const matchedSpaces = spaces.filter(s => s.name && q.includes(s.name))
  if (matchedSpaces.length && /有什么|放了什么|里面|物品/.test(q)) {
    // Prefer the most specific matched space (longest full path)
    matchedSpaces.sort((a, b) => getSpacePath(spaces, b.id).length - getSpacePath(spaces, a.id).length)
    const targetSpace = matchedSpaces[0]
    const path = getSpacePath(spaces, targetSpace.id)
    const hits = items.filter(it => itemBelongsToSpace(it, spaces, targetSpace.id))
    const answer = hits.length
      ? `「${path}」共有 ${hits.length} 件物品：${hits
          .slice(0, 5)
          .map(it => it.name)
          .join('、')}${hits.length > 5 ? ' 等' : ''}。`
      : `「${path}」目前还没有收录物品。`
    return { intent: 'space', answer, items: hits, notes: [] }
  }

  // 6. Location / existence lookup ("我的耳机放在哪里？" / "家里还有没有维生素？")
  const keywords = extractKeywords(
    q,
    matchedSpaces.map(s => s.name),
    matchedCat
  )
  const scored = items
    .map(it => ({
      item: it,
      score:
        scoreItemByKeywords(it, keywords, notes) +
        (matchedCat && it.cat === matchedCat ? 2 : 0) +
        (matchedSpaces.some(sp => itemBelongsToSpace(it, spaces, sp.id)) ? 2 : 0)
    }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)

  const hits = scored.map(x => x.item)
  if (!hits.length) {
    return {
      intent: 'lookup',
      answer: `在你的收藏中没有找到与「${keywords.join(' ') || q}」匹配的物品。`,
      items: [],
      notes: []
    }
  }

  if (/有没有|还有没有|还有/.test(q)) {
    const available = hits.filter(it => it.status !== 'used' && it.status !== 'lost')
    const answer = available.length
      ? `有！找到 ${available.length} 件可用物品：${available
          .slice(0, 3)
          .map(it => `${it.name}（数量 ${it.qty || 1}，位于「${it.loc}」）`)
          .join('；')}。`
      : `找到 ${hits.length} 条相关记录，但状态均为「已用完」或「找不到」。`
    return { intent: 'stock', answer, items: hits, notes: [] }
  }

  const top = hits[0]
  const answer =
    hits.length === 1
      ? `「${top.name}」存放在「${top.loc}」（状态：${getStatusMeta(top.status || 'normal').label}）。`
      : `找到 ${hits.length} 件相关物品：${hits
          .slice(0, 3)
          .map(it => `${it.name} → ${it.loc}`)
          .join('；')}${hits.length > 3 ? ' 等' : ''}。`
  return { intent: 'lookup', answer, items: hits, notes: [] }
}
