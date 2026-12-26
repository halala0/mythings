const { chromium } = require('playwright-core')
const { pathToFileURL } = require('url')
const assert = require('node:assert/strict')
const fs = require('fs')

;(async () => {
  const b = await chromium.launch({
    ...(process.env.CI ? {} : { channel: 'msedge' }),
    args: ['--enable-unsafe-swiftshader']
  })
  try {
    const context = await b.newContext({ viewport: { width: 1280, height: 840 } })
    const p = await context.newPage()
    p.setDefaultTimeout(6500)
    const errors = []
    p.on('pageerror', err => errors.push(err))

    // 1. Seed legacy v1 IndexedDB with inline base64 photo to verify automatic v1 -> v3 migration
    const samplePng = 'data:image/png;base64,' + fs.readFileSync('1.png', 'base64')
    await p.goto(pathToFileURL('index.html').href)
    await p.waitForSelector('.card')
    await p.evaluate(async photoDataUrl => {
      const req = indexedDB.open('mythings-v1', 1)
      const db = await new Promise((res, rej) => {
        req.onsuccess = () => res(req.result)
        req.onerror = () => rej(req.error)
      })
      const tx = db.transaction('data', 'readwrite')
      tx.objectStore('data').put(
        {
          next: 3,
          notes: [],
          items: [
            { id: 1, k: 0, name: '旧版卡片', loc: '书房 · 展示柜', cat: '数码', photo: photoDataUrl, fav: false },
            { id: 2, k: 2, name: '相机二号', loc: '客厅 · 电视柜', cat: '数码', fav: false }
          ]
        },
        1
      )
      await new Promise((res, rej) => {
        tx.oncomplete = res
        tx.onabort = rej
      })
    }, samplePng)

    await p.reload()
    // Home dashboard should load with greeting, stats, and recent cards
    await p.waitForSelector('.homeHero')
    await p.waitForSelector('text=旧版卡片')
    const migrated = await p.evaluate(async () => {
      const req = indexedDB.open('mythings-v1', 1)
      const db = await new Promise(res => (req.onsuccess = () => res(req.result)))
      const tx = db.transaction('data', 'readonly')
      const store = tx.objectStore('data')
      const main = await new Promise(res => {
        const r = store.get(1)
        r.onsuccess = () => res(r.result)
      })
      const photoBlob = await new Promise(res => {
        const r = store.get('photo:1')
        r.onsuccess = () => res(r.result)
      })
      return {
        version: main.version,
        hasInlinePhoto: 'photo' in main.items[0],
        hasPhotoFlag: main.items[0].hasPhoto,
        photoIsBlob: photoBlob instanceof Blob
      }
    })
    assert.equal(migrated.version, 3)
    assert.equal(migrated.hasInlinePhoto, false)
    assert.equal(migrated.hasPhotoFlag, true)
    assert.equal(migrated.photoIsBlob, true)

    // 2. Real TWO-WINDOW concurrency test (must NOT overwrite Tab 1's note when Tab 2 toggles fav!)
    const p2 = await context.newPage()
    p2.setDefaultTimeout(6500)
    p2.on('pageerror', err => errors.push(err))
    await p2.goto(pathToFileURL('index.html').href)
    await p2.waitForSelector('.card')

    // Tab 1 adds a note
    await p.locator('nav [data-page="2"]').click()
    await p.locator('#add').click()
    await p.fill('[name=task]', '多窗口并发备忘')
    await p.locator('form [type=submit]').click()
    await p.waitForSelector('text=多窗口并发备忘')

    // Tab 2 (opened before Tab 1 wrote the note!) favorites item 1
    await p2.locator('[data-fav="1"]').first().click()
    await p2.waitForSelector('[data-fav="1"].liked')

    // Refresh Tab 1 and verify BOTH the note AND the favorite exist!
    await p.reload()
    await p.waitForSelector('[data-fav="1"].liked')
    await p.locator('nav [data-page="2"]').click()
    await p.waitForSelector('text=多窗口并发备忘')
    await p2.close()

    // 3. Test Item Status (借出) & Location Change History
    await p.locator('nav [data-page="0"]').click()
    await p.locator('[data-show="2"]').first().click()
    await p.locator('#flip').click()
    await p.locator('#edit').click()
    await p.fill('[name=loc]', '卧室 · 床头柜')
    await p.selectOption('[name=status]', 'lent')
    await p.fill('[name=lentTo]', '小明')
    await p.fill('[name=returnBy]', '2027-01-15')
    await p.click('[type=submit]')
    await p.waitForSelector('text=借给 小明')

    // Open card back and verify status + location history
    await p.locator('[data-show="2"]').first().click()
    await p.locator('#flip').click()
    const backText = await p.locator('.records').innerText()
    assert.match(backText, /借给 小明/)
    assert.match(backText, /位置变更历史 · 1/)
    await p.click('#close')

    // 4. Test Visual Space Management (tree + child space + photo upload + pin placement & jump)
    await p.locator('nav [data-page="spaces"]').click()
    await p.waitForSelector('.spaceTreePanel')
    await p.locator('.spaceNode:has-text("卧室")').first().click()
    await p.locator('#addChildSpace').click()
    await p.fill('#spaceForm [name=name]', '暗格抽屉')
    await p.click('#spaceForm [type=submit]')
    await p.waitForSelector('.spaceNode:has-text("暗格抽屉")')

    // Go back to 卧室, upload photo, enter pin mode, click photo, link pin to 暗格抽屉, then click pin!
    await p.locator('.spaceNode:has-text("卧室")').first().click()
    const [photoChooser] = await Promise.all([
      p.waitForEvent('filechooser'),
      p.click('#uploadSpacePhoto')
    ])
    await photoChooser.setFiles('1.png')
    await p.waitForSelector('#spacePhotoImg')
    await p.click('#togglePinMode')
    const box = await p.locator('#spacePhotoImg').boundingBox()
    await p.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.5)
    await p.waitForSelector('#pinForm')
    await p.selectOption('#pinForm [name=childSpaceId]', { label: '🗄️ 暗格抽屉' })
    await p.click('#pinForm [type=submit]')
    await p.waitForSelector('.pinDot:has-text("暗格抽屉")')
    await p.click('#togglePinMode') // exit pin mode
    await p.click('.pinDot:has-text("暗格抽屉")')
    await p.waitForSelector('.spaceCrumb .current:has-text("暗格抽屉")')

    // 5. Test Gallery Delete + Undo + Location Filter + Batch Move
    await p.locator('nav [data-page="0"]').click()
    await p.locator('[data-show="1"]').first().click()
    await p.locator('#flip').click()
    await p.locator('#remove').click()
    await p.waitForSelector('.undoBtn')
    assert.equal(await p.locator('.card').count(), 1)
    await p.locator('.undoBtn').click()
    await p.waitForSelector('text=旧版卡片')
    assert.equal(await p.locator('.card').count(), 2)

    await p.locator('#locFilterBtn').click()
    await p.locator('.locMenu [data-loc="卧室 · 床头柜"]').click()
    assert.equal(await p.locator('.card').count(), 1)
    await p.locator('#locFilterBtn').click()
    await p.locator('.locMenu [data-loc="全部位置"]').click()
    assert.equal(await p.locator('.card').count(), 2)

    await p.locator('#toggleBatch').click()
    await p.locator('#batchAll').click()
    await p.locator('#batchMove').click()
    await p.fill('#batchForm [name=loc]', '玄关收纳柜')
    await p.click('#batchForm [type=submit]')
    await p.waitForSelector('text=玄关收纳柜')

    // 6. Test Settings: custom category, corrupted backup rejection, valid replace + rollback snapshot
    await p.locator('#settingsBtn').click()
    await p.fill('#newCatInput', '收藏手办')
    await p.click('#addCatBtn')
    await p.waitForSelector('.tag:has-text("收藏手办")')

    // Upload corrupted/wrong-version backup -> must reject without touching data
    const [badChooser] = await Promise.all([
      p.waitForEvent('filechooser'),
      p.click('#importReplace')
    ])
    await badChooser.setFiles({
      name: 'bad.json',
      mimeType: 'application/json',
      buffer: Buffer.from(
        JSON.stringify({ format: 'mythings-backup', version: 99, state: { items: [{ broken: true }] } })
      )
    })
    await p.waitForSelector('#toast:has-text("备份校验失败")')

    // Upload valid backup for replace -> preview modal -> confirm -> rollback!
    const validBackup = JSON.stringify({
      format: 'mythings-backup',
      version: 3,
      exportedAt: new Date().toISOString(),
      meta: { itemCount: 1, noteCount: 0 },
      state: {
        categories: ['数码', '其他'],
        dueThreshold: 30,
        items: [{ id: 10, k: 0, name: '新恢复的物品', loc: '新位置', cat: '数码' }],
        notes: []
      },
      media: {}
    })
    const [goodChooser] = await Promise.all([
      p.waitForEvent('filechooser'),
      p.click('#importReplace')
    ])
    await goodChooser.setFiles({
      name: 'good.json',
      mimeType: 'application/json',
      buffer: Buffer.from(validBackup)
    })
    await p.waitForSelector('text=备份文件校验通过')
    await p.click('#confirmImport')
    await p.waitForSelector('text=新恢复的物品')
    assert.equal(await p.locator('.card').count(), 1)

    // Roll back to auto-backup saved before replace!
    await p.locator('#settingsBtn').click()
    await p.waitForSelector('#rollbackBtn')
    await p.click('#rollbackBtn')
    await p.waitForSelector('text=旧版卡片')
    assert.equal(await p.locator('.card').count(), 2)

    // 7. Test v1.4 PAO opening-date management + tiered reminders + mark used/returned
    await p.locator('nav [data-page="0"]').click()
    await p.locator('[data-show="1"]').first().click()
    await p.locator('#flip').click()
    await p.locator('#edit').click()
    await p.click('#dates summary')
    await p.fill('[name=end]', '2028-12-01')
    await p.check('[name=opened]')
    await p.fill('[name=openedAt]', '2026-10-01')
    await p.selectOption('[name=paoMonths]', '3')
    await p.waitForSelector('#paoPreview:has-text("2027-01-01")')
    await p.click('[type=submit]')

    // Verify PAO item appears in tiered reminders page and can be marked used
    await p.locator('nav [data-page="1"]').click()
    await p.waitForSelector('.reminderGroup.urgent:has-text("旧版卡片")')
    await p.locator('[data-mark-used="1"]').click()
    await p.waitForSelector('.undoBtn')
    await p.locator('.undoBtn').click()
    await p.waitForSelector('.reminderGroup.urgent:has-text("旧版卡片")')

    // 8. Test v1.4 Repeating memo: completing spawns next occurrence automatically
    await p.locator('nav [data-page="2"]').click()
    await p.locator('#add').click()
    await p.fill('[name=task]', '更换净水器滤芯')
    await p.fill('[name=when]', '2026-12-26T10:00')
    await p.selectOption('[name=repeat]', 'monthly')
    await p.locator('form [type=submit]').click()
    await p.waitForSelector('.repeatBadge:has-text("每月")')
    await p.locator('.entry:has-text("更换净水器滤芯") [data-toggle]').first().click()
    await p.waitForSelector('#toast:has-text("2027-01-26 10:00")')
    await p.waitForSelector('text=2027-01-26 10:00')

    // 9. Test v1.5 Dark Mode toggle, Deck & Timeline views, Album cover + Achievements, and Poster export
    await p.locator('#themeBtn').click()
    const darkAttr = await p.evaluate(() => document.documentElement.dataset.theme)
    assert.equal(darkAttr, 'dark')
    await p.locator('#themeBtn').click()
    assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'light')

    await p.locator('nav [data-page="0"]').click()
    await p.locator('.viewSwitch [data-view="deck"]').click()
    await p.waitForSelector('.deckStage')
    await p.click('#deckNext')
    await p.locator('.viewSwitch [data-view="timeline"]').click()
    await p.waitForSelector('.timelineList')
    await p.locator('.viewSwitch [data-view="grid"]').click()

    await p.locator('#openAlbumSettings').click()
    await p.waitForSelector('.achieveGrid .achieveCard')
    await p.fill('#albumTitleInput', '我的潮玩手办馆')
    await p.selectOption('#albumCoverSelect', 'obsidian')
    await p.click('#saveAppearance')
    await p.click('#close')
    await p.waitForSelector('.albumTitle:has-text("我的潮玩手办馆")')

    // 10. Test 3D viewer zoom, reset, and share poster PNG download
    await p.locator('[data-show="2"]').first().click()
    await p.waitForSelector('canvas')
    await p.waitForSelector('#viewTools:not([hidden])')
    await p.click('#zoomIn')
    await p.click('#zoomOut')
    await p.click('#resetView')
    const [posterDl] = await Promise.all([
      p.waitForEvent('download'),
      p.click('#sharePoster')
    ])
    assert.match(posterDl.suggestedFilename(), /-poster\.png$/)
    await p.click('#close')

    // 11. Test v1.6 Natural Language Inventory Search + Voice button + Cloud/Local AI config panel
    await p.locator('nav [data-page="home"]').click()
    await p.waitForSelector('#homeVoiceBtn')
    await p.fill('#homeSearchInput', '借出去的东西有哪些？')
    await p.waitForSelector('.nlAnswerCard')
    assert.match(await p.locator('.nlText').innerText(), /小明/)
    await p.click('#clearHomeQuery')

    await p.locator('#settingsBtn').click()
    await p.selectOption('#aiModeSelect', 'cloud')
    await p.waitForSelector('#cloudAiFields:not([hidden])')
    await p.selectOption('#aiModeSelect', 'local')
    await p.click('#saveAiConfig')
    await p.click('#close')

    // 12. Test v2.1 + v3.1 Family sharing preview modal (excludes private memos!) + Sync UI
    await p.locator('#settingsBtn').click()
    await p.fill('#newMemberInput', '妈妈')
    await p.click('#addMemberBtn')
    await p.waitForSelector('.tag:has-text("妈妈")')

    await p.click('#exportFamilyShare')
    await p.waitForSelector('text=隐私保护核对')
    const [familyDl] = await Promise.all([
      p.waitForEvent('download'),
      p.click('#confirmFamilyExport')
    ])
    assert.match(familyDl.suggestedFilename(), /^mythings-family-.*\.json$/)

    // Import an incoming family share bundle from 妈妈 and verify merge works cleanly
    const incomingFamily = JSON.stringify({
      format: 'mythings-family-share',
      version: 1,
      familyName: '我的家',
      sharedBy: '妈妈',
      members: ['妈妈'],
      spaces: [],
      categories: ['日用'],
      items: [
        { id: 99, uid: 'uid-mom-teapot', k: 5, name: '紫砂茶壶', loc: '客厅 · 电视柜', cat: '日用', updatedAt: new Date().toISOString() }
      ],
      notes: []
    })
    const [famChooser] = await Promise.all([
      p.waitForEvent('filechooser'),
      p.click('#importFamilyShare')
    ])
    await famChooser.setFiles({
      name: 'family.json',
      mimeType: 'application/json',
      buffer: Buffer.from(incomingFamily)
    })
    await p.waitForSelector('text=紫砂茶壶')

    // 13. Test v3.0 Interactive 3D Virtual Collection Room
    await p.locator('nav [data-page="home"]').click()
    await p.locator('#enterRoom3dHome').click()
    await p.waitForSelector('.roomCanvas')
    await p.selectOption('#roomStyleSelect', 'cyber')
    await p.waitForSelector('.roomCanvas')
    await p.click('#roomZoomIn')
    await p.click('#roomZoomOut')
    await p.click('#roomReset')
    // Click a zone focus chip to focus camera & show focus bar
    await p.locator('#roomJumpBar .spaceChip').first().click()
    await p.waitForSelector('#roomFocusBar:not([hidden])')
    // Switch back to 2D space tree cleanly (verifies WebGL disposal & no error)
    await p.locator('[data-space-mode="tree"]').click()
    await p.waitForSelector('.spaceTreePanel')

    // 14. Test v3.2 Quick Add (5s flow), Batch Photo Capture & Item Finder Mode
    await p.locator('nav [data-page="home"]').click()
    await p.locator('#homeQuickAdd').click()
    await p.fill('#quickItemName', '随手速记手电筒')
    await p.locator('[data-quick-loc]').first().click()
    await p.click('#quickSaveBtn')
    await p.waitForSelector('text=随手速记手电筒')

    // Open Item Finder from card viewer & move its location
    await p.locator('.open:has-text("随手速记手电筒")').first().click()
    await p.locator('#findItemBtn').click()
    await p.waitForSelector('.finderSteps')
    await p.click('#finderMoveBtn')
    await p.fill('#finderNewLoc', '玄关 · 应急盒')
    await p.click('#finderSaveMove')
    await p.waitForSelector('text=玄关 · 应急盒')

    // Test Batch Capture (2 photos at once with AI toggle off for deterministic fast E2E)
    await p.locator('nav [data-page="home"]').click()
    await p.locator('#homeBatchCapture').click()
    await p.uncheck('#bcAiToggle')
    await p.fill('#bcLoc', '书房 · 展示柜')
    const [bcChooser] = await Promise.all([
      p.waitForEvent('filechooser'),
      p.click('#bcAddPhotos')
    ])
    await bcChooser.setFiles(['1.png', '2.png'])
    await p.waitForSelector('.bcRow >> nth=1')
    await p.click('#bcCommit')
    await p.waitForSelector('#toast:has-text("批量入库 2 张")')

    // 15. Test v3.3 Storage Box QR Sticker + QR Scanner Lookup + Restock Shopping List
    await p.locator('nav [data-page="spaces"]').click()
    await p.locator('.spaceNode:has-text("卧室")').first().click()
    await p.click('#genSpaceQr')
    await p.waitForSelector('#spaceQrCanvas')
    const [qrDl] = await Promise.all([
      p.waitForEvent('download'),
      p.click('#downloadSticker')
    ])
    assert.match(qrDl.suggestedFilename(), /-qr-sticker\.png$/)
    await p.click('#close')

    await p.click('#scanBoxQrBtn')
    await p.fill('#manualBoxForm [name=code]', 'mythings:space:sp-medbox')
    await p.click('#manualBoxForm [type=submit]')
    await p.waitForSelector('.spaceCrumb .current:has-text("药箱")')

    // Set minQty on an item and verify it appears in Restock modal & stepper works
    await p.locator('nav [data-page="0"]').click()
    await p.locator('.open:has-text("随手速记手电筒")').first().click()
    await p.locator('#flip').click()
    await p.locator('#edit').click()
    if (!(await p.locator('#moreFields').evaluate(el => el.open))) await p.click('#moreFields summary')
    await p.fill('[name=qty]', '1')
    await p.fill('[name=unit]', '把')
    await p.fill('[name=minQty]', '2')
    await p.click('[type=submit]')
    await p.locator('nav [data-page="home"]').click()
    await p.click('#homeRestockBtn')
    await p.waitForSelector('.restockRow:has-text("随手速记手电筒")')
    await p.locator('[data-refill]').first().click()
    await p.waitForSelector('#toast:has-text("已补足库存")')
    await p.click('#close')

    // 16. Test v4.0 Annual Collection Report & High-Res Poster PNG export
    await p.click('#homeReportBtn')
    await p.waitForSelector('.reportHero')
    const [reportDl] = await Promise.all([
      p.waitForEvent('download'),
      p.click('#exportReportPoster')
    ])
    assert.match(reportDl.suggestedFilename(), /^mythings-report-.*\.png$/)
    await p.click('#close')

    assert.equal(errors.length, 0, 'Unexpected page errors: ' + errors.map(String).join('; '))
    console.log('all v1.2 - v4.0 features passed')
  } finally {
    await b.close()
  }
})()
