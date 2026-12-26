const decodeBase64 = s => {
  const raw = atob(s)
  const data = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) data[i] = raw.charCodeAt(i)
  return data
}

ort.env.wasm.numThreads = 1
ort.env.wasm.wasmPaths = {
  wasm: URL.createObjectURL(new Blob([decodeBase64(assets.wasm)], { type: 'application/wasm' })),
  mjs: URL.createObjectURL(new Blob([assets.mjs], { type: 'text/javascript' }))
}
assets.wasm = null
assets.mjs = null
ort.env.logLevel = 'error'

const sessions = {}
async function run(key, input, size) {
  if (!sessions[key]) {
    sessions[key] = await ort.InferenceSession.create(decodeBase64(assets[key]), {
      executionProviders: ['wasm']
    })
    assets[key] = null
  }
  const session = sessions[key]
  const out = await session.run({
    [session.inputNames[0]]: new ort.Tensor('float32', input, [1, 3, size, size])
  })
  return out[session.outputNames[0]].data
}

self.onmessage = async ({ data: { seg, cls, id, scene } }) => {
  try {
    if (seg) {
      const mask = await run('seg', seg, 320)
      postMessage({ id, mask })
      return
    }
    const raw = await run('cls', cls, 224)
    const max = Math.max(...raw)
    const total = raw.reduce((sum, x) => sum + Math.exp(x - max), 0)
    const ranked = Array.from(raw, (x, i) => [i, Math.exp(x - max) / total])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
    postMessage({ id, ranked, scene })
  } catch (e) {
    postMessage({ id, error: String(e) })
  }
}
