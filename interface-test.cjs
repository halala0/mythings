const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')

async function checkLayout(page) {
  for (const width of [320, 360, 390, 540, 720, 761, 845, 961, 1091, 1280, 1536]) {
    await page.setViewportSize({ width, height: 820 })
    const issues = await page.evaluate(() => {
      const result = []
      if (document.documentElement.scrollWidth > innerWidth) result.push('horizontal overflow')
      for (const el of document.querySelectorAll('nav button, .shortcutStrip button, .heroDeck, .shelfHead button, #homeSearchInput, #add')) {
        const rect = el.getBoundingClientRect()
        if (rect.left < 0 || rect.right > innerWidth + 1 || !rect.width) result.push(el.id || el.innerText)
        if (rect.bottom <= innerHeight) {
          const top = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
          if (!el.contains(top)) result.push('obscured: ' + (el.id || el.className || el.innerText))
        }
      }
      return result
    })
    assert.deepEqual(issues, [], `layout at ${width}px`)
  }
  console.log('PASS home layout at 11 widths from 320 to 1536px')
}

async function checkHome(p) {
  await p.waitForSelector('.recentCards .open')
  await p.locator('.heroDeck img').evaluate(img => img.decode())
  await checkLayout(p)
  await p.keyboard.press('/')
  assert.equal(await p.evaluate(() => document.activeElement.id), 'homeSearchInput')
  const search = await p.$('#homeSearchInput')
  await search.fill('耳机')
  assert.equal(await p.locator('#homeContent .card').count(), 1)
  assert.ok(await search.evaluate(el => el.isConnected))
  await p.click('#resetSearch')
  const before = await p.locator('[data-nl-prompt]').first().innerText()
  await p.click('#nextPrompt')
  assert.notEqual(await p.locator('[data-nl-prompt]').first().innerText(), before)
  await p.locator('[data-nl-prompt]').first().click()
  await p.waitForSelector('.nlAnswerCard')
  await p.click('#clearHomeQuery')
  await p.click('[data-shelf=favorites]')
  await p.locator('.recentCards .open').first().click()
  await p.waitForSelector('.viewerSequence')
  await p.click('[data-step="1"]')
  assert.equal(await p.locator('.front h2').innerText(), '复古相机')
  await p.keyboard.press('ArrowLeft')
  assert.equal(await p.locator('.front h2').innerText(), '头戴式耳机')
  if (await p.locator('.front canvas').count()) {
    await p.focus('.front canvas')
    await p.keyboard.press('ArrowRight')
    assert.equal(await p.locator('.front h2').innerText(), '头戴式耳机')
  }
  await p.click('#close')
  assert.equal(await p.locator('.recentCards .card').count(), 2)
  await p.locator('.recentCards .fav').first().click()
  await p.waitForFunction(() => document.querySelectorAll('.recentCards .card').length === 1)
  await p.click('[data-shelf=recent]')
  await p.click('#homeNewNote')
  await p.fill('[name=task]', '收好充电器')
  await p.click('dialog form button[type=submit]')
  await p.waitForSelector('.todoRow')
  await p.click('.finishNote')
  await p.waitForSelector('.todoRow', { state: 'detached' })
  await p.click('.heroDeck')
  await p.waitForSelector('#statusSelect')
  await p.click('nav [data-page=home]')
  console.log('PASS persistent search, prompts, favorites, tasks and collection links')
}

async function attachToForm(p, type) {
  await p.evaluate(type => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#584dc6'
    ctx.fillRect(0, 0, 160, 120)
    const bytes = Uint8Array.from(atob(canvas.toDataURL().split(',')[1]), c => c.charCodeAt(0))
    const transfer = new DataTransfer()
    transfer.items.add(new File([bytes], 'example.png', { type: 'image/png' }))
    const event = type === 'paste'
      ? new ClipboardEvent('paste', { clipboardData: transfer, bubbles: true, cancelable: true })
      : new DragEvent('drop', { dataTransfer: transfer, bubbles: true, cancelable: true })
    document.querySelector('dialog .captureZone').dispatchEvent(event)
  }, type)
}

async function checkEntry(p) {
  await p.click('#add')
  await p.click('.icons button[title="复古相机"]')
  assert.equal(await p.inputValue('[name=item]'), '复古相机')
  assert.equal(await p.inputValue('[name=cat]'), '数码')
  await p.fill('[name=item]', '自定义物品')
  await p.click('.icons button[title="旅行背包"]')
  assert.equal(await p.inputValue('[name=item]'), '自定义物品')
  await p.click('#close')
  await p.click('#homeQuickAdd')
  assert.equal(await p.evaluate(() => document.activeElement.tagName === 'INPUT'), false)
  const [picker] = await Promise.all([p.waitForEvent('filechooser'), p.click('#quickSnap')])
  assert.equal(await picker.element().getAttribute('capture'), 'environment')
  await picker.setFiles([])
  await p.fill('#quickItemName', '手持灯')
  await p.fill('#quickItemLoc', '右边柜子')
  await p.selectOption('.quickForm [name=cat]', '日用')
  await p.click('#quickDates summary')
  await p.fill('#quickDates [name=buy]', '2025-01-02')
  await attachToForm(p, 'paste')
  await p.waitForSelector('#quickPhotoImg:not([hidden])')
  await p.click('#quickRemove')
  await p.waitForSelector('#quickPhotoPlaceholder')
  assert.equal(await p.inputValue('#quickItemName'), '手持灯')
  assert.equal(await p.inputValue('#quickItemLoc'), '右边柜子')
  assert.equal(await p.inputValue('.quickForm [name=cat]'), '日用')
  assert.equal(await p.inputValue('#quickDates [name=buy]'), '2025-01-02')
  await p.click('#quickMoreBtn')
  await p.waitForSelector('.itemEditor')
  assert.equal(await p.inputValue('.itemEditor [name=cat]'), '日用')
  assert.ok(await p.isHidden('#photoTools'))
  await attachToForm(p, 'drop')
  await p.waitForSelector('#photoTools')
  const sticky = await p.locator('.itemEditor [type=submit]').boundingBox()
  assert.ok(sticky.y + sticky.height <= p.viewportSize().height)
  await p.click('#close')
  console.log('PASS touch camera picker, pasted and dropped photos, manual fields, sticky save')
}

;(async () => {
  const b = await chromium.launch(process.env.CI ? {} : { channel: 'msedge' })
  const errors = []
  try {
    for (const touch of [false, true]) {
      const p = await b.newPage({
        viewport: { width: touch ? 360 : 1280, height: touch ? 720 : 850 },
        isMobile: touch, hasTouch: touch, reducedMotion: 'reduce', colorScheme: touch ? 'dark' : 'light'
      })
      p.setDefaultTimeout(6000)
      p.on('pageerror', e => errors.push(e.message))
      await p.goto(pathToFileURL('index.html').href)
      await p.context().setOffline(true)
      if (touch) await checkEntry(p)
      else await checkHome(p)
      await p.close()
    }
    assert.deepEqual(errors, [])
  } finally { await b.close() }
})()
