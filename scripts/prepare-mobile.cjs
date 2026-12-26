const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..')
const OUT = path.join(ROOT, 'dist-web')

const FILES = [
  'index.html',
  'app.js',
  'style.css',
  'sw.js',
  'manifest.webmanifest',
  '0.png',
  '1.png',
  '2.png',
  '3.png',
  '4.png',
  '5.png',
  '6.png',
  '7.png'
]

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'icons'), { recursive: true })

for (const file of FILES) {
  const src = path.join(ROOT, file)
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(OUT, file))
  }
}

const iconDir = path.join(ROOT, 'icons')
if (fs.existsSync(iconDir)) {
  for (const name of fs.readdirSync(iconDir)) {
    fs.copyFileSync(path.join(iconDir, name), path.join(OUT, 'icons', name))
  }
}

const aiOut = path.join(OUT, 'ai')
for (const aiFile of ['offline.js', 'text.js']) {
  const src = path.join(ROOT, 'ai', aiFile)
  if (fs.existsSync(src)) {
    fs.mkdirSync(aiOut, { recursive: true })
    fs.copyFileSync(src, path.join(aiOut, aiFile))
  }
}

console.log(`Prepared mobile web bundle in ${OUT}`)
