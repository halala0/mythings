const { chromium } = require('playwright-core')
const fs = require('fs')
const path = require('path')

;(async () => {
  const svg = fs.readFileSync(path.join(__dirname, '..', 'icons', 'icon.svg'), 'utf8')
  const browser = await chromium.launch({ channel: 'msedge' })
  try {
    const page = await browser.newPage()
    for (const size of [192, 512]) {
      await page.setViewportSize({ width: size, height: size })
      await page.setContent(
        `<!doctype html><style>html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:transparent}</style>${svg}`
      )
      await page.screenshot({
        path: path.join(__dirname, '..', 'icons', `icon-${size}.png`),
        omitBackground: true
      })
    }
    console.log('Generated icons/icon-192.png and icons/icon-512.png')
  } finally {
    await browser.close()
  }
})()
