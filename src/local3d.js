import { getMediaKey, getRawRecord, saveMeshIfCurrent } from './db'

function getServerOrigin() {
  if (typeof location !== 'undefined' && location.protocol === 'http:') {
    return location.origin
  }
  return 'http://127.0.0.1:47831'
}

const STAGE_LABELS = {
  idle: '就绪',
  starting: '正在启动建模进程…',
  loading_model: '正在加载 TripoSR 权重…',
  reconstructing: '正在进行单图 3D 重建…',
  extracting_mesh: '正在提取三维网格与平滑…',
  exporting: '正在导出 GLB 模型…',
  cancelling: '正在取消…'
}

export function describeStage(stage, elapsed) {
  const label = STAGE_LABELS[stage] || '正在本机建模…'
  return elapsed > 0 ? `${label} (${Math.round(elapsed)}s)` : label
}

export function loadLocalKey() {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.onload = () => {
      s.remove()
      if (window.localModelKey) resolve(window.localModelKey)
      else reject(Error('启动服务'))
    }
    s.onerror = () => {
      s.remove()
      reject(Error('启动服务'))
    }
    s.src = 'local3d/session.js?v=' + Date.now()
    document.head.append(s)
  })
}

export async function checkLocal3dHealth() {
  try {
    const res = await fetch(`${getServerOrigin()}/health`, {
      signal: AbortSignal.timeout(1500)
    })
    if (!res.ok) return { ok: false }
    return await res.json()
  } catch {
    return { ok: false }
  }
}

export async function cancelLocal3dJob() {
  const key = await loadLocalKey()
  const res = await fetch(`${getServerOrigin()}/cancel`, {
    method: 'POST',
    headers: { 'X-Mythings': key },
    signal: AbortSignal.timeout(5000)
  })
  return res.ok
}

export async function shutdownLocal3dServer() {
  const key = await loadLocalKey()
  const res = await fetch(`${getServerOrigin()}/shutdown`, {
    method: 'POST',
    headers: { 'X-Mythings': key },
    signal: AbortSignal.timeout(5000)
  })
  return res.ok
}

export async function generateMeshForItem(item, { onProgress, signal } = {}) {
  const key = await loadLocalKey()
  const blob =
    (item.hasCut ? await getRawRecord(getMediaKey('cut', item.id)) : null) ||
    (await getRawRecord(getMediaKey('photo', item.id)))
  if (!(blob instanceof Blob)) {
    throw Error('找不到物品照片数据')
  }

  let pollTimer = null
  if (typeof onProgress === 'function') {
    const poll = async () => {
      const info = await checkLocal3dHealth()
      if (info.ok && info.busy) onProgress(info.stage, info.elapsed)
    }
    pollTimer = setInterval(poll, 1200)
  }

  const combinedSignal = signal
    ? AbortSignal.any([signal, AbortSignal.timeout(250000)])
    : AbortSignal.timeout(250000)

  try {
    const res = await fetch(`${getServerOrigin()}/generate`, {
      method: 'POST',
      headers: { 'X-Mythings': key },
      body: blob,
      signal: combinedSignal
    })
    if (!res.ok) {
      if (res.status === 499) throw Error('已取消建模')
      if (res.status === 409) throw Error('正在生成其他模型，请稍候')
      if (res.status === 403) throw Error('启动服务')
      if (res.status === 504) throw Error('建模超时，请检查显存或重试')
      throw Error('建模失败，请检查照片和显存后重试')
    }
    const bytes = await res.arrayBuffer()
    if (bytes.byteLength < 12 || new DataView(bytes).getUint32(0) !== 0x676c5446) {
      throw Error('模型数据异常')
    }
    await saveMeshIfCurrent(item, bytes)
    return bytes
  } finally {
    if (pollTimer) clearInterval(pollTimer)
  }
}
