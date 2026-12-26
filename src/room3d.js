import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { createPresetMesh } from '../models'
import { ensureMediaUrl, getCachedUrl } from './db'
import { COLORS, getEffectiveStatus, itemBelongsToSpace } from './utils'

export const ROOM_STYLES = {
  warm: {
    label: '暖木日光',
    bg: 0xf2ede6,
    floor: 0xdcc4a4,
    wall: 0xf7f3ec,
    rug: 0xe9e2f8,
    shelf: 0xfffaf3,
    shelfTrim: 0xc29e74,
    ambient: 0xfff6eb,
    keyLight: 0xfff2df
  },
  cyber: {
    label: '赛博暗夜',
    bg: 0x0f101b,
    floor: 0x1a1c2e,
    wall: 0x151728,
    rug: 0x262147,
    shelf: 0x23253c,
    shelfTrim: 0x7b5eff,
    ambient: 0x998cff,
    keyLight: 0xcfe4ff
  },
  minimal: {
    label: '极简画廊',
    bg: 0xf3f5fa,
    floor: 0xe6e8f0,
    wall: 0xffffff,
    rug: 0xeef0f8,
    shelf: 0xffffff,
    shelfTrim: 0xb8bdd4,
    ambient: 0xffffff,
    keyLight: 0xf8fbff
  }
}

const RUG_PALETTE = [0xdbe6f5, 0xe5e9f0, 0xcfe2f3, 0xdfe7ee, 0xd8e4ef, 0xe8edf3]

/**
 * Pure deterministic layout planner for placing space showcase cabinets and items in 3D space.
 * Exported separately so unit tests can verify layout math in Node without WebGL.
 */
export function buildRoomLayout(state) {
  const spaces = state.spaces || []
  const items = state.items || []
  const topSpaces = spaces.filter(s => !s.parentId)

  const zones = []
  const placedItemIds = new Set()

  for (const sp of topSpaces) {
    const spItems = items.filter(it => {
      if (placedItemIds.has(it.id)) return false
      return itemBelongsToSpace(it, spaces, sp.id)
    })
    spItems.forEach(it => placedItemIds.add(it.id))
    zones.push({
      id: sp.id,
      name: sp.name,
      icon: sp.icon || '🏠',
      items: spItems
    })
  }

  const unassigned = items.filter(it => !placedItemIds.has(it.id))
  if (unassigned.length || !zones.length) {
    zones.push({
      id: '',
      name: '其他收藏',
      icon: '✦',
      items: unassigned
    })
  }

  const cols = Math.min(3, Math.max(1, Math.ceil(Math.sqrt(zones.length))))
  const rows = Math.ceil(zones.length / cols)
  const spacingX = 4.6
  const spacingZ = 4.2

  const placedZones = zones.map((z, idx) => {
    const col = idx % cols
    const row = Math.floor(idx / cols)
    const x = (col - (cols - 1) / 2) * spacingX
    const zPos = (row - (rows - 1) / 2) * spacingZ
    const itemSlots = z.items.slice(0, 8).map((it, i) => {
      const tier = i < 4 ? 0 : 1
      const colInTier = i % 4
      const countInTier = Math.min(4, tier === 0 ? z.items.length : z.items.length - 4)
      const localX = (colInTier - (countInTier - 1) / 2) * 0.78
      const localY = tier === 0 ? 1.02 : 2.02
      const localZ = 0.08
      return { item: it, localX, localY, localZ }
    })
    return { ...z, x, z: zPos, colorIndex: idx % RUG_PALETTE.length, itemSlots }
  })

  return {
    zones: placedZones,
    floorWidth: Math.max(11, cols * spacingX + 4.5),
    floorDepth: Math.max(9.5, rows * spacingZ + 4.5)
  }
}

function makeLabelTexture(text, subText, isDark) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = isDark ? 'rgba(26, 27, 46, 0.92)' : 'rgba(255, 255, 255, 0.94)'
  ctx.beginPath()
  ctx.roundRect(12, 12, 488, 104, 28)
  ctx.fill()
  ctx.strokeStyle = isDark ? 'rgba(138, 114, 255, 0.7)' : 'rgba(112, 82, 234, 0.35)'
  ctx.lineWidth = 4
  ctx.stroke()

  ctx.fillStyle = isDark ? '#f1f0ff' : '#23233a'
  ctx.font = '700 38px "Microsoft YaHei", system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(text.slice(0, 14), 256, 62)

  ctx.fillStyle = isDark ? '#b5b2d9' : '#6c6e85'
  ctx.font = '500 24px "Microsoft YaHei", system-ui, sans-serif'
  ctx.fillText(subText, 256, 98)

  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}

function makeCardStandee(item, zone, texturesToDispose, interactiveMeshes, isDisposed) {
  const group = new T.Group()
  const [cHex] = (COLORS[item.k] || COLORS[0]).split(' ')
  const rimColor =
    item.finish === 'gold'
      ? 0x262e3d
      : item.finish === 'ice'
      ? 0x95bde5
      : item.finish === 'rose'
      ? 0xc4cddb
      : parseInt(cHex, 16)

  // Stand base
  const base = new T.Mesh(
    new RoundedBoxGeometry(0.56, 0.06, 0.24, 3, 0.02),
    new T.MeshStandardMaterial({ color: 0x302e46, roughness: 0.4, metalness: 0.3 })
  )
  base.position.y = 0.03
  group.add(base)

  // Card frame
  const card = new T.Mesh(
    new RoundedBoxGeometry(0.52, 0.68, 0.05, 3, 0.02),
    new T.MeshStandardMaterial({ color: rimColor, roughness: 0.25, metalness: 0.45 })
  )
  card.position.y = 0.39
  group.add(card)

  const mountPhoto = (imgUrl, registerHit = false) => {
    if (!imgUrl || isDisposed()) return
    const tex = new T.TextureLoader().load(imgUrl, loaded => {
      if (isDisposed()) loaded.dispose()
    })
    tex.colorSpace = T.SRGBColorSpace
    texturesToDispose.push(tex)
    const face = new T.Mesh(
      new T.PlaneGeometry(0.44, 0.56),
      new T.MeshBasicMaterial({ map: tex, transparent: true })
    )
    face.position.set(0, 0.39, 0.028)
    face.castShadow = true
    face.userData = { hitType: 'item', item, zone }
    group.add(face)
    if (registerHit) interactiveMeshes.push(face)
  }

  // Photo face texture (sync cache first, async IDB hydrate fallback)
  const cachedUrl =
    (item.useCut && item.hasCut ? getCachedUrl('cut', item.id) : '') ||
    getCachedUrl('thumb', item.id) ||
    getCachedUrl('photo', item.id)

  if (cachedUrl) {
    mountPhoto(cachedUrl)
  } else if (item.hasPhoto) {
    const resolveUrl = async () =>
      (item.useCut && item.hasCut ? await ensureMediaUrl('cut', item.id) : '') ||
      (await ensureMediaUrl('thumb', item.id)) ||
      (await ensureMediaUrl('photo', item.id))
    resolveUrl()
      .then(url => mountPhoto(url, true))
      .catch(() => {})
  }
  return group
}

function makeStatusLed(effKey) {
  const colorMap = {
    expired: 0xff3b5c,
    expiring: 0xff9f2e,
    lent: 0xffd147,
    lost: 0xff62a1
  }
  const color = colorMap[effKey]
  if (!color) return null
  return new T.Mesh(
    new T.SphereGeometry(0.055, 12, 12),
    new T.MeshBasicMaterial({ color })
  )
}

function disposeSceneTree(root, extraTextures) {
  root.traverse(obj => {
    obj.geometry?.dispose()
    if (Array.isArray(obj.material)) {
      obj.material.forEach(m => {
        m?.map?.dispose()
        m?.dispose()
      })
    } else if (obj.material) {
      obj.material.map?.dispose()
      obj.material.dispose()
    }
  })
  extraTextures.forEach(t => t?.dispose())
}

export function mountRoom3D(container, state, callbacks = {}) {
  const { styleKey = 'warm', onSelectItem, onSelectSpace, onHoverText } = callbacks
  const palette = ROOM_STYLES[styleKey] || ROOM_STYLES.warm
  const isDark = styleKey === 'cyber'
  const layout = buildRoomLayout(state)

  let renderer
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
  } catch (err) {
    throw Error('当前浏览器不支持 WebGL 3D 房间预览：' + (err?.message || ''))
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  const rect = container.getBoundingClientRect()
  const width = Math.max(300, Math.round(rect.width || 640))
  const height = Math.max(360, Math.round(rect.height || 460))
  renderer.setSize(width, height, false)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.domElement.className = 'roomCanvas'
  renderer.domElement.tabIndex = 0
  renderer.domElement.setAttribute('aria-label', '3D 虚拟收藏房间，可拖拽旋转、滚轮缩放、点击展品打开闪卡')
  container.replaceChildren(renderer.domElement)

  const scene = new T.Scene()
  scene.background = new T.Color(palette.bg)
  scene.fog = new T.Fog(palette.bg, 18, 42)

  const pmrem = new T.PMREMGenerator(renderer)
  const envScene = new RoomEnvironment()
  const envTex = pmrem.fromScene(envScene).texture
  scene.environment = envTex
  scene.environmentIntensity = isDark ? 0.55 : 0.72
  pmrem.dispose()
  envScene.dispose()

  const camera = new T.PerspectiveCamera(42, width / height, 0.1, 80)

  // Lights
  const hemi = new T.HemisphereLight(palette.ambient, palette.floor, isDark ? 0.8 : 1.05)
  scene.add(hemi)
  const sun = new T.DirectionalLight(palette.keyLight, isDark ? 1.25 : 1.45)
  sun.position.set(7, 13, 8)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.camera.near = 2
  sun.shadow.camera.far = 36
  const d = Math.max(layout.floorWidth, layout.floorDepth) * 0.7
  sun.shadow.camera.left = -d
  sun.shadow.camera.right = d
  sun.shadow.camera.top = d
  sun.shadow.camera.bottom = -d
  scene.add(sun)

  const texturesToDispose = [envTex]
  const interactiveMeshes = []
  const animatedItems = []
  let disposed = false

  // Floor & walls
  const floor = new T.Mesh(
    new RoundedBoxGeometry(layout.floorWidth, 0.28, layout.floorDepth, 3, 0.08),
    new T.MeshStandardMaterial({ color: palette.floor, roughness: 0.78, metalness: 0.04 })
  )
  floor.position.y = -0.14
  floor.receiveShadow = true
  scene.add(floor)

  // Back & Left cozy gallery walls
  const wallMat = new T.MeshStandardMaterial({ color: palette.wall, roughness: 0.9, metalness: 0.02 })
  const backWall = new T.Mesh(new RoundedBoxGeometry(layout.floorWidth, 4.4, 0.2, 2, 0.04), wallMat)
  backWall.position.set(0, 2.06, -layout.floorDepth / 2 - 0.05)
  backWall.receiveShadow = true
  scene.add(backWall)

  const leftWall = new T.Mesh(new RoundedBoxGeometry(0.2, 4.4, layout.floorDepth, 2, 0.04), wallMat)
  leftWall.position.set(-layout.floorWidth / 2 - 0.05, 2.06, 0)
  leftWall.receiveShadow = true
  scene.add(leftWall)

  // Decorative window frame on back wall
  const windowGlow = new T.Mesh(
    new T.PlaneGeometry(3.2, 1.9),
    new T.MeshBasicMaterial({ color: isDark ? 0x2c366b : 0xfff9ee })
  )
  windowGlow.position.set(0, 2.55, -layout.floorDepth / 2 + 0.08)
  scene.add(windowGlow)

  // Build showcase cabinets for each top-level room/space
  for (const zone of layout.zones) {
    const zoneGroup = new T.Group()
    zoneGroup.position.set(zone.x, 0, zone.z)

    // Rug under cabinet
    const rugColor = isDark ? palette.rug : RUG_PALETTE[zone.colorIndex]
    const rug = new T.Mesh(
      new RoundedBoxGeometry(3.75, 0.04, 2.25, 3, 0.015),
      new T.MeshStandardMaterial({ color: rugColor, roughness: 0.92, metalness: 0.02 })
    )
    rug.position.y = 0.02
    rug.receiveShadow = true
    rug.userData = { hitType: 'space', zone }
    zoneGroup.add(rug)
    interactiveMeshes.push(rug)

    // 2-tier display cabinet
    const shelfMat = new T.MeshStandardMaterial({ color: palette.shelf, roughness: 0.45, metalness: 0.08 })
    const trimMat = new T.MeshStandardMaterial({ color: palette.shelfTrim, roughness: 0.35, metalness: 0.25 })

    // Cabinet base plinth
    const plinth = new T.Mesh(new RoundedBoxGeometry(3.35, 0.92, 1.05, 4, 0.08), shelfMat)
    plinth.position.y = 0.48
    plinth.castShadow = true
    plinth.receiveShadow = true
    plinth.userData = { hitType: 'space', zone }
    zoneGroup.add(plinth)
    interactiveMeshes.push(plinth)

    // Side pillars
    for (const sx of [-1.58, 1.58]) {
      const pillar = new T.Mesh(new RoundedBoxGeometry(0.14, 1.15, 0.92, 3, 0.03), trimMat)
      pillar.position.set(sx, 1.48, 0)
      pillar.castShadow = true
      zoneGroup.add(pillar)
    }

    // Upper shelf deck
    const upperDeck = new T.Mesh(new RoundedBoxGeometry(3.32, 0.1, 0.96, 3, 0.03), trimMat)
    upperDeck.position.y = 1.98
    upperDeck.castShadow = true
    upperDeck.receiveShadow = true
    zoneGroup.add(upperDeck)

    // Floating room signboard
    const signTex = makeLabelTexture(`${zone.icon} ${zone.name}`, `${zone.items.length} 件物品`, isDark)
    texturesToDispose.push(signTex)
    const sign = new T.Mesh(
      new T.PlaneGeometry(2.1, 0.52),
      new T.MeshBasicMaterial({ map: signTex, transparent: true })
    )
    sign.position.set(0, 2.75, 0.2)
    sign.userData = { hitType: 'space', zone }
    zoneGroup.add(sign)
    interactiveMeshes.push(sign)

    // Place items onto shelf slots
    for (const slot of zone.itemSlots) {
      const item = slot.item
      let exhibit
      if (item.hasPhoto) {
        exhibit = makeCardStandee(item, zone, texturesToDispose, interactiveMeshes, () => disposed)
      } else {
        const mini = createPresetMesh(item.k ?? 0)
        mini.scale.multiplyScalar(0.185)
        mini.position.y = 0.34
        exhibit = new T.Group()
        exhibit.add(mini)
      }

      exhibit.position.set(slot.localX, slot.localY, slot.localZ)
      exhibit.traverse(o => {
        if (o.isMesh) {
          o.castShadow = true
          o.userData = { hitType: 'item', item, zone }
          interactiveMeshes.push(o)
        }
      })

      // Status LED dot for expiring/expired/lent/lost
      const eff = getEffectiveStatus(item, state.dueThreshold || 30)
      const led = makeStatusLed(eff.key)
      if (led) {
        led.position.set(0.24, 0.62, 0.14)
        exhibit.add(led)
      }

      zoneGroup.add(exhibit)
      animatedItems.push({ obj: exhibit, baseY: slot.localY, phase: (item.id || 1) * 0.9 })
    }

    scene.add(zoneGroup)
  }

  // Orbit camera state
  const target = new T.Vector3(0, 1.1, 0)
  const desiredTarget = new T.Vector3(0, 1.1, 0)
  let yaw = 0.56
  let pitch = 0.52
  let radius = Math.max(10.5, Math.max(layout.floorWidth, layout.floorDepth) * 0.95)
  let desiredRadius = radius

  const updateCamera = () => {
    target.lerp(desiredTarget, 0.12)
    radius += (desiredRadius - radius) * 0.14
    const cosP = Math.cos(pitch)
    camera.position.set(
      target.x + radius * cosP * Math.sin(yaw),
      target.y + radius * Math.sin(pitch),
      target.z + radius * cosP * Math.cos(yaw)
    )
    camera.lookAt(target)
  }

  const raycaster = new T.Raycaster()
  const pointer = new T.Vector2()
  const pointers = new Map()
  let lastPos = null
  let lastPinch = 0
  let dragged = false

  const pickAt = (clientX, clientY) => {
    const r = renderer.domElement.getBoundingClientRect()
    pointer.x = ((clientX - r.left) / r.width) * 2 - 1
    pointer.y = -((clientY - r.top) / r.height) * 2 + 1
    raycaster.setFromCamera(pointer, camera)
    const hits = raycaster.intersectObjects(interactiveMeshes, false)
    return hits.length ? hits[0].object.userData : null
  }

  const dom = renderer.domElement
  dom.onpointerdown = e => {
    dom.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.size === 1) {
      dragged = false
      lastPos = { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY }
    } else if (pointers.size === 2) {
      dragged = true
      const [p1, p2] = [...pointers.values()]
      lastPinch = Math.hypot(p2.x - p1.x, p2.y - p1.y)
    }
  }

  dom.onpointermove = e => {
    if (pointers.has(e.pointerId)) {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (pointers.size === 2) {
        const [p1, p2] = [...pointers.values()]
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y)
        if (lastPinch > 0 && dist > 0) {
          desiredRadius = Math.max(4.5, Math.min(26, desiredRadius * (lastPinch / dist)))
        }
        lastPinch = dist
        return
      }
      if (lastPos) {
        const total = Math.hypot(e.clientX - lastPos.startX, e.clientY - lastPos.startY)
        if (total > 5) dragged = true
        if (dragged) {
          yaw -= (e.clientX - lastPos.x) * 0.0085
          pitch = Math.max(0.18, Math.min(1.28, pitch + (e.clientY - lastPos.y) * 0.0075))
          lastPos.x = e.clientX
          lastPos.y = e.clientY
        }
      }
      return
    }
    const hit = pickAt(e.clientX, e.clientY)
    dom.style.cursor = hit ? 'pointer' : 'grab'
    if (onHoverText) {
      if (hit?.hitType === 'item') {
        onHoverText(`✦ ${hit.item.name} · ${hit.item.loc}（点击打开 3D 闪卡）`)
      } else if (hit?.hitType === 'space') {
        onHoverText(`${hit.zone.icon} ${hit.zone.name} · ${hit.zone.items.length} 件物品（点击聚焦展柜）`)
      } else {
        onHoverText('')
      }
    }
  }

  const endPointer = e => {
    const wasSingleClick = !dragged && pointers.size === 1
    pointers.delete(e.pointerId)
    if (pointers.size < 2) lastPinch = 0
    if (pointers.size === 0) lastPos = null
    if (wasSingleClick) {
      const hit = pickAt(e.clientX, e.clientY)
      if (hit?.hitType === 'item') {
        onSelectItem?.(hit.item)
      } else if (hit?.hitType === 'space') {
        desiredTarget.set(hit.zone.x, 1.35, hit.zone.z)
        desiredRadius = 6.2
        onSelectSpace?.(hit.zone)
      }
    }
  }
  dom.onpointerup = endPointer
  dom.onpointercancel = endPointer

  dom.onwheel = e => {
    e.preventDefault()
    desiredRadius = Math.max(4.5, Math.min(26, desiredRadius * (e.deltaY > 0 ? 1.1 : 0.91)))
  }

  dom.onkeydown = e => {
    const step = 0.6
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); yaw -= 0.14 }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); yaw += 0.14 }
    else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); desiredRadius = Math.max(4.5, desiredRadius - step) }
    else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); desiredRadius = Math.min(26, desiredRadius + step) }
    else if (e.key === '0') { e.preventDefault(); resetView() }
  }

  const resetView = () => {
    desiredTarget.set(0, 1.1, 0)
    yaw = 0.56
    pitch = 0.52
    desiredRadius = Math.max(10.5, Math.max(layout.floorWidth, layout.floorDepth) * 0.95)
  }

  const zoom = factor => {
    desiredRadius = Math.max(4.5, Math.min(26, desiredRadius / factor))
  }

  const focusZone = spaceId => {
    const z = layout.zones.find(item => item.id === spaceId)
    if (!z) return
    desiredTarget.set(z.x, 1.35, z.z)
    desiredRadius = 6.2
    onSelectSpace?.(z)
  }

  const ro = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver(() => {
        const r = container.getBoundingClientRect()
        if (!r.width || !r.height) return
        camera.aspect = r.width / r.height
        camera.updateProjectionMatrix()
        renderer.setSize(Math.round(r.width), Math.round(r.height), false)
      })
    : null
  ro?.observe(container)

  const reduceMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  let rafId = 0
  const clock = new T.Clock()

  const tick = () => {
    if (disposed) return
    const elapsed = clock.getElapsedTime()
    if (!reduceMotion) {
      for (const a of animatedItems) {
        a.obj.position.y = a.baseY + Math.sin(elapsed * 1.4 + a.phase) * 0.028
      }
    }
    updateCamera()
    renderer.render(scene, camera)
    rafId = requestAnimationFrame(tick)
  }
  tick()

  return {
    resetView,
    zoom,
    focusZone,
    zones: layout.zones,
    destroy() {
      disposed = true
      cancelAnimationFrame(rafId)
      ro?.disconnect()
      disposeSceneTree(scene, texturesToDispose)
      renderer.dispose()
      dom.remove()
    }
  }
}
