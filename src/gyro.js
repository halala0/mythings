/**
 * Mobile gyroscope tilt driver for holographic cards.
 * Safely handles iOS 13+ permission requests and desktop fallback.
 */
export function isGyroSupported() {
  return typeof window !== 'undefined' && 'DeviceOrientationEvent' in window
}

export async function requestGyroPermission() {
  if (!isGyroSupported()) return 'unsupported'
  if (typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      return await DeviceOrientationEvent.requestPermission()
    } catch {
      return 'denied'
    }
  }
  return 'granted'
}

export function attachGyroTilt(el, motion) {
  let baseBeta = null
  let baseGamma = null

  const handler = e => {
    if (motion?.matches) return
    if (typeof e.beta !== 'number' || typeof e.gamma !== 'number') return
    if (baseBeta === null) {
      baseBeta = e.beta
      baseGamma = e.gamma
    }
    const dBeta = Math.max(-25, Math.min(25, e.beta - baseBeta))
    const dGamma = Math.max(-25, Math.min(25, e.gamma - baseGamma))
    const nx = 0.5 + dGamma / 50
    const ny = 0.5 + dBeta / 50
    const tilt = 12
    const px = (nx - 0.5) * 16
    const py = (ny - 0.5) * 16
    el.style.setProperty('--x', `${(nx * 100).toFixed(1)}%`)
    el.style.setProperty('--y', `${(ny * 100).toFixed(1)}%`)
    el.style.setProperty('--rx', `${((0.5 - ny) * tilt).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((nx - 0.5) * tilt).toFixed(2)}deg`)
    el.style.setProperty('--px', `${px.toFixed(2)}px`)
    el.style.setProperty('--py', `${py.toFixed(2)}px`)
    el.style.setProperty('--sx', `${(-px * 1.15).toFixed(2)}px`)
    el.style.setProperty('--sy', `${(12 - py * 0.9).toFixed(2)}px`)
    el.style.setProperty('--angle', `${(110 + nx * 35).toFixed(1)}deg`)
  }

  window.addEventListener('deviceorientation', handler)
  return () => {
    window.removeEventListener('deviceorientation', handler)
    for (const k of ['rx', 'ry', 'x', 'y', 'px', 'py', 'sx', 'sy', 'angle']) el.style.removeProperty('--' + k)
  }
}
