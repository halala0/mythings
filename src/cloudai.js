import { parseDate } from '../label'

export const DEFAULT_AI_CONFIG = {
  mode: 'local', // 'local' | 'cloud'
  endpoint: 'https://api.openai.com/v1/chat/completions',
  model: 'gpt-4o-mini',
  apiKey: ''
}

export function sanitizeAiConfigForBackup(aiConfig) {
  if (!aiConfig || typeof aiConfig !== 'object') return { ...DEFAULT_AI_CONFIG }
  return {
    mode: aiConfig.mode === 'cloud' ? 'cloud' : 'local',
    endpoint: String(aiConfig.endpoint || DEFAULT_AI_CONFIG.endpoint),
    model: String(aiConfig.model || DEFAULT_AI_CONFIG.model),
    apiKey: '' // Never export secret API keys into backup files!
  }
}

export function extractJsonObject(text) {
  const s = String(text || '').trim()
  const fenced = s.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const raw = fenced ? fenced[1].trim() : s
  const start = raw.indexOf('{')
  const end = raw.lastIndexOf('}')
  if (start < 0 || end <= start) throw Error('云端返回未包含 JSON 对象')
  return JSON.parse(raw.slice(start, end + 1))
}

function encodeImageForCloud(image) {
  const maxDim = 1024
  const w = image.naturalWidth || image.width || 1
  const h = image.naturalHeight || image.height || 1
  const ratio = Math.min(1, maxDim / Math.max(w, h))
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(w * ratio))
  c.height = Math.max(1, Math.round(h * ratio))
  c.getContext('2d').drawImage(image, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.85)
}

export function normalizeCloudResult(obj, categories = []) {
  if (!obj || typeof obj !== 'object') return {}
  const out = {}
  if (typeof obj.item === 'string' && obj.item.trim()) {
    out.item = obj.item.trim().slice(0, 60)
  }
  if (typeof obj.cat === 'string' && categories.includes(obj.cat.trim())) {
    out.cat = obj.cat.trim()
  }
  if (typeof obj.loc === 'string' && obj.loc.trim()) {
    out.loc = obj.loc.trim().slice(0, 100)
  }
  if (typeof obj.buy === 'string') {
    const d = parseDate(obj.buy, { allowYearMonth: false })
    if (d) out.buy = d
  }
  if (typeof obj.end === 'string') {
    const d = parseDate(obj.end, { allowYearMonth: true })
    if (d) out.end = d
  }
  const pao = Number(obj.paoMonths)
  if (Number.isFinite(pao) && pao > 0 && pao <= 60) {
    out.paoMonths = Math.round(pao)
  }
  if (typeof obj.memo === 'string' && obj.memo.trim()) {
    out.memo = obj.memo.trim().slice(0, 200)
  }
  return out
}

export async function recognizeWithCloudAI(image, aiConfig, categories, signal) {
  if (!aiConfig || aiConfig.mode !== 'cloud' || !aiConfig.endpoint || !aiConfig.apiKey) {
    throw Error('云端 AI 未配置')
  }
  const dataUrl = encodeImageForCloud(image)
  const prompt = [
    '你是个人物品收纳助手。请识别图片中的物品和包装信息，仅返回 JSON 对象，不要包含额外解释。',
    `字段说明：`,
    `- item: 物品名称（尽量包含品牌和具体型号/品名，如 "Sony WH-1000XM5 耳机" 或 "理肤泉 B5 修护霜"）`,
    `- cat: 必须从以下分类中选一个：${categories.join('、')}`,
    `- loc: 若图中可见存放位置或明显场景（如书桌/衣柜/冰箱/药箱）则填写，否则留空字符串`,
    `- buy: 仅在明确标有购买日期时填写 YYYY-MM-DD（不要把生产日期填成购买日期），否则留空`,
    `- end: 包装到期/有效期至（YYYY-MM-DD 或 YYYY-MM），未看到留空`,
    `- paoMonths: 若包装上有 6M/12M/24M 开封图标则填数字，否则 0`,
    `- memo: 简短规格或补充说明（如容量/色号），未看到留空`
  ].join('\n')

  const combined = signal
    ? AbortSignal.any([signal, AbortSignal.timeout(25000)])
    : AbortSignal.timeout(25000)

  const res = await fetch(aiConfig.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${aiConfig.apiKey}`
    },
    body: JSON.stringify({
      model: aiConfig.model || DEFAULT_AI_CONFIG.model,
      temperature: 0.1,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            { type: 'image_url', image_url: { url: dataUrl } }
          ]
        }
      ]
    }),
    signal: combined
  })

  if (!res.ok) {
    throw Error(`云端识别接口返回 HTTP ${res.status}`)
  }
  const payload = await res.json()
  const content = payload?.choices?.[0]?.message?.content || ''
  const parsed = extractJsonObject(content)
  return normalizeCloudResult(parsed, categories)
}
