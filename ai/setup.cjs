const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

const MODELS = [
  {
    name: 'segment.onnx',
    url: 'https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2netp.onnx',
    sha256: '309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8'
  },
  {
    name: 'classify.onnx',
    url: 'https://media.githubusercontent.com/media/onnx/models/main/validated/vision/classification/mobilenet/model/mobilenetv2-12.onnx',
    sha256: 'c0c3f76d93fa3fd6580652a45618618a220fced18babf65774ed169de0432ad5'
  }
]

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex')
}

async function ensureModel({ name, url, sha256: expected }) {
  const target = path.join(__dirname, name)
  if (fs.existsSync(target)) {
    const existing = fs.readFileSync(target)
    if (sha256(existing) === expected) {
      console.log(`[ok] ${name} already present and verified`)
      return
    }
    console.log(`[warn] ${name} checksum mismatch, re-downloading...`)
  }
  console.log(`[download] ${name} <- ${url}`)
  const res = await fetch(url)
  if (!res.ok) throw Error(`Failed to download ${name}: HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const actual = sha256(buf)
  if (actual !== expected) {
    throw Error(`${name} checksum mismatch: expected ${expected}, got ${actual}`)
  }
  fs.writeFileSync(target, buf)
  console.log(`[ok] ${name} saved (${(buf.length / 1024 / 1024).toFixed(2)} MB)`)
}

;(async () => {
  for (const m of MODELS) await ensureModel(m)
  console.log('All ONNX models ready. Run `npm run build:ai` to build offline bundles.')
})().catch(err => {
  console.error(err)
  process.exit(1)
})
