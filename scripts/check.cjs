const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const ROOT = path.resolve(__dirname, '..')

// 1. Validate JSON config manifests
for (const file of ['package.json', 'manifest.webmanifest', 'capacitor.config.json']) {
  const raw = fs.readFileSync(path.join(ROOT, file), 'utf8')
  JSON.parse(raw)
  console.log(`[ok] valid JSON: ${file}`)
}

// 2. Verify clean esbuild bundle without errors or syntax warnings
const res = esbuild.buildSync({
  entryPoints: [path.join(ROOT, 'main.js')],
  bundle: true,
  minify: true,
  write: false,
  metafile: true
})

if (res.errors.length > 0) {
  console.error('Build errors:', res.errors)
  process.exit(1)
}
if (res.warnings.length > 0) {
  console.warn('Build warnings:', res.warnings)
}

const builtText = res.outputFiles[0].text
const diskAppPath = path.join(ROOT, 'app.js')
if (fs.existsSync(diskAppPath)) {
  const diskText = fs.readFileSync(diskAppPath, 'utf8')
  if (diskText.trim() !== builtText.trim()) {
    console.error('[fail] app.js on disk is out of sync with source! Run `npm run build`.')
    process.exit(1)
  }
  console.log(`[ok] app.js matches source build (${(builtText.length / 1024).toFixed(1)} KB)`)
}

console.log('[ok] all static checks passed')
