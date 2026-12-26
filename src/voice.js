export function isVoiceSupported() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
  )
}

export function startVoiceSearch({ onInterim, onResult, onError, onEnd } = {}) {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!Ctor) {
    onError?.('当前浏览器不支持语音输入')
    return null
  }
  const recognition = new Ctor()
  recognition.lang = 'zh-CN'
  recognition.interimResults = true
  recognition.maxAlternatives = 1

  let finalText = ''
  recognition.onresult = event => {
    let interim = ''
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0]?.transcript || ''
      if (event.results[i].isFinal) finalText += transcript
      else interim += transcript
    }
    const combined = (finalText + interim).trim()
    if (combined) onInterim?.(combined)
    if (finalText.trim()) onResult?.(finalText.trim())
  }

  recognition.onerror = event => {
    const code = event?.error || 'unknown'
    const map = {
      'not-allowed': '未获得麦克风权限',
      'no-speech': '没有检测到语音输入',
      network: '语音识别需要网络连接',
      aborted: ''
    }
    const msg = code in map ? map[code] : `语音识别失败 (${code})`
    if (msg) onError?.(msg)
  }

  recognition.onend = () => {
    onEnd?.(finalText.trim())
  }

  try {
    recognition.start()
  } catch (e) {
    onError?.(e?.message || '无法启动语音识别')
    return null
  }
  return () => {
    try {
      recognition.stop()
    } catch {
      // ignore
    }
  }
}
