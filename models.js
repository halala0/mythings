import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

let renderer, scene, cam

const dark = 0x252334
const silver = 0xb7bfd1
const ivory = 0xfff5eb
const pink = 0xff8398
const blue = 0x5762db
const gold = 0xe9ab59

function disposeMaterial(mat) {
  if (!mat) return
  if (Array.isArray(mat)) mat.forEach(m => m?.dispose())
  else mat.dispose()
}

function disposeObject(obj) {
  obj.traverse(o => {
    o.geometry?.dispose()
    disposeMaterial(o.material)
  })
}

function make(k) {
  const root = new T.Group()
  const group = (x = 0, y = 0, z = 0, p = root) => {
    const g = new T.Group()
    g.position.set(x, y, z)
    p.add(g)
    return g
  }
  function mesh(geo, c, x, y, z, p = root, m = 0.15) {
    const o = new T.Mesh(geo, new T.MeshStandardMaterial({ color: c, roughness: 0.32, metalness: m }))
    p.add(o)
    o.position.set(x, y, z)
    return o
  }
  const box = (w, h, d, r, c, x = 0, y = 0, z = 0, p, m) =>
    mesh(new RoundedBoxGeometry(w, h, d, 5, r), c, x, y, z, p, m)
  const cyl = (r, h, c, x = 0, y = 0, z = 0, p, m) =>
    mesh(new T.CylinderGeometry(r, r, h, 64), c, x, y, z, p, m)
  const disc = (...a) => {
    const o = cyl(...a)
    o.rotation.x = Math.PI / 2
    return o
  }
  const arc = (r, t, c, x, y, z, p, len = Math.PI * 2) =>
    mesh(new T.TorusGeometry(r, t, 20, 80, len), c, x, y, z, p)

  if (k === 0) {
    arc(1, 0.119, dark, 0, 0.2, 0, root, Math.PI)
    arc(1, 0.117, silver, 0, 0.27, 0, root, Math.PI)
    for (const s of [-1, 1]) {
      cyl(0.079, 0.68, silver, s, 0.01, 0)
      const g = group(s, -0.56, 0)
      g.rotation.z = s * 0.23
      box(0.42, 1.3, 1.04, 0.205, silver, 0, 0, 0, g, 0.62)
      box(0.38, 1.22, 1, 0.18, dark, -s * 0.31, 0, 0, g)
      box(0.12, 0.81, 0.62, 0.06, 0x11101a, -s * 0.5, 0, 0, g)
      cyl(0.09, 0.1, dark, 0, 0.65, 0.23, g)
    }
  } else if (k === 1) {
    box(2.85, 1.66, 1.2, 0.31, 0xf28a88, 0, -0.31)
    box(2.9, 0.34, 1.24, 0.14, 0xffbbad, 0, 0.23)
    box(0.92, 0.35, 0.64, 0.09, ivory, 0, 0.01, 0.61)
    cyl(0.45, 0.58, 0xffc2b4, 0, 0.62)
    cyl(0.49, 0.12, gold, 0, 0.88, 0, root, 0.8)
    box(1.19, 0.67, 0.95, 0.2, 0x63343e, 0, 1.27)
  } else if (k === 2) {
    box(3.1, 1.94, 1.25, 0.25, dark)
    box(3.13, 0.47, 1.28, 0.12, silver, 0, 0.72, 0, root, 0.7)
    box(1, 0.45, 0.96, 0.08, silver, 0, 1)
    cyl(0.22, 0.22, dark, -1, 1.04)
    cyl(0.15, 0.13, 0xff6945, 1, 1)
    disc(0.76, 0.64, 0x181727, 0.13, -0.05, 0.84)
    disc(0.72, 0.11, silver, 0.13, -0.05, 1.13)
    disc(0.69, 0.17, dark, 0.13, -0.05, 1.23)
    disc(0.53, 0.05, 0x090818, 0.13, -0.05, 1.33)
    disc(0.39, 0.04, 0x26336b, 0.13, -0.05, 1.37, root, 0.75)
    disc(0.11, 0.02, 0x727cc5, -0.01, 0.08, 1.4)
    box(0.49, 0.23, 0.08, 0.04, ivory, 0.99, 0.72, 0.65)
  } else if (k === 3) {
    box(2.96, 1.26, 0.91, 0.42, ivory, 0, 0.18)
    for (const s of [-1, 1]) {
      box(0.87, 1.78, 0.92, 0.4, ivory, s * 1.13, -0.17).rotation.z = s * 0.36
      disc(0.23, 0.22, dark, s * 0.47, -0.18, 0.49)
      disc(0.18, 0.06, 0x424254, s * 0.47, -0.18, 0.61)
    }
    box(0.6, 0.17, 0.14, 0.05, dark, -0.99, 0.35, 0.49)
    box(0.17, 0.59, 0.14, 0.05, dark, -0.99, 0.35, 0.49)
    ;[pink, blue, gold, 0x40be93].forEach((c, i) =>
      disc(0.115, 0.15, c, 0.97 + 0.22 * Math.cos(i * 1.57), 0.35 + 0.22 * Math.sin(i * 1.57), 0.49)
    )
    box(0.75, 0.43, 0.1, 0.05, dark, 0, 0.52, 0.45)
  } else if (k === 4) {
    box(1.28, 3.4, 0.51, 0.24, 0xf5853c)
    box(1.95, 2.11, 0.8, 0.45, silver, 0, 0, 0.21, root, 0.65)
    box(1.8, 1.96, 0.39, 0.19, 0x141221, 0, 0, 0.49)
    arc(0.65, 0.066, pink, 0, 0, 0.7, root, 5.3)
    arc(0.46, 0.067, 0xc1f144, 0, 0, 0.7, root, 4.6)
    arc(0.27, 0.069, 0x60ddff, 0, 0, 0.7, root, 3.6)
    cyl(0.18, 0.19, silver, 1, 0.35, 0.19).rotation.z = 1.57
  } else if (k === 5) {
    for (const s of [-1, 1]) {
      const g = group(s * 0.42, s * 0.29, 0)
      g.rotation.z = -0.61
      arc(0.55, 0.125, s < 0 ? gold : silver, 0, 0.73, 0, g)
      box(0.31, 1.47, 0.21, 0.08, s < 0 ? gold : silver, 0, -0.49, 0, g, 0.68)
      for (let i = 0; i < 3; i++) {
        box(0.31, 0.19, 0.21, 0.03, s < 0 ? gold : silver, 0.14, -0.61 - i * 0.26, 0, g)
      }
    }
  } else if (k === 6) {
    box(2, 2.48, 1.2, 0.54, 0x537965)
    arc(0.34, 0.084, dark, 0, 1.19, 0, root, 3.14)
    box(1.68, 1.09, 0.69, 0.27, 0x7e9981, 0, -0.54, 0.51)
    box(1.43, 0.06, 0.1, 0.03, dark, 0, -0.28, 0.85)
    box(0.5, 0.34, 0.1, 0.03, 0xcc8852, 0, 0.61, 0.6)
    for (const s of [-1, 1]) box(0.32, 2.1, 0.61, 0.15, dark, s * 0.57, 0.01, -0.6)
  } else {
    cyl(0.93, 1.94, ivory, 0, -0.25)
    cyl(0.72, 0.45, ivory, 0, 0.73)
    cyl(0.88, 0.58, blue, 0, 1.06)
    cyl(0.94, 1.21, 0xb1ceff, 0, -0.25)
    box(0.76, 0.26, 0.12, 0.04, blue, 0, -0.25, 0.94)
    box(0.26, 0.76, 0.12, 0.04, blue, 0, -0.25, 0.94)
  }

  root.rotation.set(
    0.18,
    [-0.65, -0.39, -0.46, 0.38, -0.5, 0.35, -0.48, -0.37][k] || -0.4,
    [-0.16, 0.12, 0.09, -0.17, -0.21, 0.1, 0.09, -0.18][k] || 0
  )
  const bounds = new T.Box3().setFromObject(root, true)
  const size = bounds.getSize(new T.Vector3())
  const span = Math.max(size.x, size.y) || 1
  const wrap = new T.Group()
  wrap.add(root)
  root.position.sub(bounds.getCenter(new T.Vector3()))
  wrap.scale.setScalar(3.48 / span)
  return wrap
}

export function createPresetMesh(k) {
  return make(k)
}

const AXIS_Y = new T.Vector3(0, 1, 0)
const AXIS_X = new T.Vector3(1, 0, 0)

export function model(k, generated) {
  if (!renderer) {
    renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
    renderer.setSize(600, 600, false)
    scene = new T.Scene()
    const pmrem = new T.PMREMGenerator(renderer)
    const envScene = new RoomEnvironment()
    scene.environment = pmrem.fromScene(envScene).texture
    scene.environmentIntensity = 0.85
    pmrem.dispose()
    envScene.dispose()
    cam = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 40)
    cam.position.z = 10
    const light = new T.DirectionalLight(0xfff5ed, 1.7)
    light.position.set(-4, 6, 5)
    scene.add(light)
  }

  while (scene.children.length > 1) {
    const prev = scene.children[1]
    disposeObject(prev)
    scene.remove(prev)
  }

  const obj = generated || make(k)
  scene.add(obj)
  cam.zoom = 1
  cam.updateProjectionMatrix()

  const renderNow = () => renderer.render(scene, cam)

  const rotate = (deltaX, deltaY) => {
    const qY = new T.Quaternion().setFromAxisAngle(AXIS_Y, deltaX)
    const qX = new T.Quaternion().setFromAxisAngle(AXIS_X, deltaY)
    obj.quaternion.premultiply(qY).premultiply(qX).normalize()
    renderNow()
  }

  const draw = (x = 0, y = 0) => {
    obj.rotation.set(y, x, 0)
    renderNow()
  }

  const zoom = factor => {
    cam.zoom = Math.max(0.55, Math.min(2.5, cam.zoom * factor))
    cam.updateProjectionMatrix()
    renderNow()
    return cam.zoom
  }

  const reset = () => {
    obj.quaternion.identity()
    cam.zoom = 1
    cam.updateProjectionMatrix()
    renderNow()
  }

  renderNow()
  return { canvas: renderer.domElement, draw, rotate, zoom, reset }
}

export async function reconstructed(bytes) {
  const { scene: mesh } = await new GLTFLoader().parseAsync(bytes, '')
  const bounds = new T.Box3().setFromObject(mesh)
  const size = bounds.getSize(new T.Vector3())
  const span = Math.max(size.x, size.y, size.z)
  if (!Number.isFinite(span) || span <= 0) {
    throw Error('模型几何尺寸异常')
  }
  mesh.position.sub(bounds.getCenter(new T.Vector3()))
  mesh.traverse(obj => {
    if (!obj.isMesh) return
    obj.geometry.computeVertexNormals()
    disposeMaterial(obj.material)
    obj.material = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 1,
      color: 0xc3c3c3,
      envMapIntensity: 0.55,
      metalness: 0,
      side: T.DoubleSide
    })
  })
  const pivot = new T.Group()
  pivot.add(mesh)
  pivot.scale.setScalar(3.36 / span)
  return model(0, pivot)
}
