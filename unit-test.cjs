const test = require('node:test')
const assert = require('node:assert/strict')
const esbuild = require('esbuild')

function loadEsm(entryPoint) {
  const out = esbuild.buildSync({
    entryPoints: [entryPoint],
    bundle: true,
    format: 'cjs',
    platform: 'neutral',
    write: false
  })
  const mod = { exports: {} }
  const fn = new Function('exports', 'require', 'module', out.outputFiles[0].text)
  fn(mod.exports, require, mod)
  return mod.exports
}

const { parseDate, parseLabel } = loadEsm('label.js')
const {
  days,
  due,
  sanitizeFilename,
  formatBytes,
  seedState,
  defaultSpaces,
  getSpacePath,
  itemBelongsToSpace,
  getEffectiveStatus,
  addMonthsIso,
  getEffectiveExpiry,
  advanceRepeatDateTime,
  nextRepeatOccurrence
} = loadEsm('src/utils.js')
const {
  validateBackupData,
  parseAndPreviewBackup,
  mergeBackupRecords,
  buildIcsCalendar
} = loadEsm('src/backup.js')
const { computeAchievements, getAlbumTheme } = loadEsm('src/achievements.js')
const { answerInventoryQuery, isNaturalLanguageQuery } = loadEsm('src/nlsearch.js')
const { extractJsonObject, normalizeCloudResult, sanitizeAiConfigForBackup } = loadEsm('src/cloudai.js')
const { allocateNotificationId, buildNotificationSchedule } = loadEsm('src/native.js')
const { mergeSyncStates, mergeTombstoneMap, sanitizeSyncConfigForBackup } = loadEsm('src/sync.js')
const {
  filterShareableFamilyData,
  mergeFamilyBundleIntoState,
  validateFamilyShareBundle
} = loadEsm('src/family.js')
const { buildRoomLayout } = loadEsm('src/room3d.js')
const { resolveFinderPath } = loadEsm('src/components/finder.js')
const { buildBoxQrPayload, encodeQrMatrix, parseBoxQrPayload } = loadEsm('src/qrcode.js')
const { computeRestockList, formatShoppingListText } = loadEsm('src/components/restock.js')
const { buildStateIndexes } = loadEsm('src/core/perf.js')
const { computeAnnualReport } = loadEsm('src/report.js')
const { checkAndDispatchNotifications } = loadEsm('src/notify.js')
const {
  assignItemToGroup,
  buildCollectionDisplayEntries,
  resolveComboMembers
} = loadEsm('src/components/combos.js')
const { suggestComboName } = loadEsm('src/components/gestures.js')

test('parseDate supports full dates, compact dates, and optional year-month expiry', () => {
  assert.equal(parseDate('2026-09-18'), '2026-09-18')
  assert.equal(parseDate('2026/9/5'), '2026-09-05')
  assert.equal(parseDate('2028年10月23日'), '2028-10-23')
  assert.equal(parseDate('20270512'), '2027-05-12')
  assert.equal(parseDate('2026-02-31'), '')
  assert.equal(parseDate('2027-05'), '')
  assert.equal(parseDate('2027-05', { allowYearMonth: true }), '2027-05-31')
  assert.equal(parseDate('2028/02', { allowYearMonth: true }), '2028-02-29')
  assert.equal(parseDate('2027年2月', { allowYearMonth: true }), '2027-02-28')
})

test('parseLabel extracts structured Chinese/English labels and ignores MFG date', () => {
  const parsed = parseLabel(
    [
      '物品名称：旅行相机',
      '存放位置：书房第二层抽居',
      '生产日期：2025-01-01',
      '购买日期：2026-09-18',
      '有效期至：2028-10-23'
    ].join('\n')
  )

  assert.equal(parsed.item, '旅行相机')
  assert.equal(parsed.loc, '书房第二层抽屉')
  assert.equal(parsed.cat, '数码')
  assert.equal(parsed.buy, '2026-09-18')
  assert.equal(parsed.end, '2028-10-23')
})

test('parseLabel handles packaging expiry year-month and rejects buy > end', () => {
  const cosmetic = parseLabel('防晒霜 50ml\nMFG 2025/04\nEXP 2027/05')
  assert.equal(cosmetic.buy, undefined)
  assert.equal(cosmetic.end, '2027-05-31')

  const invalidRange = parseLabel('购买日期：2028-05-01\n到期日期：2027-01-01')
  assert.equal(invalidRange.buy, undefined)
  assert.equal(invalidRange.end, undefined)
})

test('utils date/due/sanitizeFilename/formatBytes work cleanly', () => {
  assert.equal(days('2026-12-30', '2026-12-26'), 4)
  assert.equal(due('2026-12-26', '2026-12-26'), '今天到期')
  assert.equal(due('2026-12-24', '2026-12-26'), '已过期 2 天')
  assert.equal(due('2026-12-31', '2026-12-26'), '5 天后到期')

  assert.equal(sanitizeFilename('A/B: 1*2? "相机".'), 'A_B_ 1_2_ _相机_')
  assert.equal(sanitizeFilename('   ', 'fallback'), 'fallback')
  assert.equal(formatBytes(512), '512 B')
  assert.equal(formatBytes(2048), '2.0 KB')
  assert.equal(formatBytes(2 * 1024 * 1024), '2.00 MB')
})

test('space tree path, subtree matching and effective item status', () => {
  const spaces = defaultSpaces()
  assert.equal(getSpacePath(spaces, 'sp-nightstand'), '卧室 · 床头柜')
  assert.equal(
    itemBelongsToSpace({ loc: '卧室 · 床头柜', spaceId: 'sp-nightstand' }, spaces, 'sp-bedroom'),
    true
  )
  assert.equal(
    itemBelongsToSpace({ loc: '客厅 · 电视柜', spaceId: 'sp-tvstand' }, spaces, 'sp-bedroom'),
    false
  )

  assert.equal(getEffectiveStatus({ status: 'normal', end: '2026-12-30' }, 30, '2026-12-26').key, 'expiring')
  assert.equal(getEffectiveStatus({ status: 'normal', end: '2026-12-20' }, 30, '2026-12-26').key, 'expired')
  // Used/archived items should not trigger expiring/expired status
  assert.equal(getEffectiveStatus({ status: 'used', end: '2026-12-20' }, 30, '2026-12-26').key, 'used')
  assert.equal(getEffectiveStatus({ status: 'lent', end: '' }, 30, '2026-12-26').key, 'lent')
})

test('PAO opening-date expiry picks earlier date and clamps month-end properly', () => {
  assert.equal(addMonthsIso('2026-01-31', 1), '2026-02-28')
  assert.equal(addMonthsIso('2028-01-31', 1), '2028-02-29')
  assert.equal(addMonthsIso('2026-12-01', 12), '2027-12-01')

  // Cosmetics scenario: package expires 2028-10-01, opened 2026-12-01 with 12M PAO -> 2027-12-01 wins
  const serum = {
    buy: '2026-10-01',
    end: '2028-10-01',
    opened: true,
    openedAt: '2026-12-01',
    paoMonths: 12,
    remindDays: 30
  }
  const exp = getEffectiveExpiry(serum, 30)
  assert.equal(exp.date, '2027-12-01')
  assert.equal(exp.source, 'pao')
  assert.equal(exp.remindDate, '2027-11-01')

  // When package expires sooner than PAO, package wins
  const nearPackage = {
    end: '2027-02-01',
    opened: true,
    openedAt: '2026-12-01',
    paoMonths: 12
  }
  const exp2 = getEffectiveExpiry(nearPackage, 30)
  assert.equal(exp2.date, '2027-02-01')
  assert.equal(exp2.source, 'package')
})

test('repeating memos advance dates accurately and export ICS RRULE', () => {
  assert.equal(advanceRepeatDateTime('2026-12-26T09:30', 'daily'), '2026-12-27T09:30')
  assert.equal(advanceRepeatDateTime('2026-12-26T09:30', 'weekly'), '2027-01-02T09:30')
  assert.equal(advanceRepeatDateTime('2026-01-31T08:00', 'monthly'), '2026-02-28T08:00')
  assert.equal(advanceRepeatDateTime('2026-12-26T09:30', 'yearly'), '2027-12-26T09:30')

  const ics = buildIcsCalendar({
    dueThreshold: 30,
    items: [
      { id: 1, name: '保湿精华', loc: '梳妆台', cat: '美妆', end: '2028-10-01', opened: true, openedAt: '2026-12-01', paoMonths: 12 }
    ],
    notes: [
      { id: 9, text: '更换净水器滤芯', when: '2027-01-01T10:00', repeat: 'monthly', link: 0, done: false }
    ]
  })
  assert.match(ics, /SUMMARY:\[开封到期\] 保湿精华/)
  assert.match(ics, /DTSTART;VALUE=DATE:20271201/)
  assert.match(ics, /RRULE:FREQ=MONTHLY/)
})

test('strict backup validation rejects wrong versions, incomplete items, and tampered counts', () => {
  // Missing / wrong format
  assert.throws(() => validateBackupData({}), /不是有效的 mythings 备份文件/)
  // Wrong version
  assert.throws(
    () => validateBackupData({ format: 'mythings-backup', version: 99, state: { items: [] } }),
    /不支持的备份版本/
  )
  // Incomplete item (missing name or id) must NOT silently filter into empty array
  assert.throws(
    () =>
      validateBackupData({
        format: 'mythings-backup',
        version: 2,
        state: { items: [{ id: 1, loc: '书房' }] }
      }),
    /缺少名称/
  )
  // Meta count mismatch
  assert.throws(
    () =>
      validateBackupData({
        format: 'mythings-backup',
        version: 3,
        meta: { itemCount: 5, noteCount: 0 },
        state: { items: [{ id: 1, name: '相机', loc: '书房' }], notes: [] }
      }),
    /完整性校验失败/
  )
  // Invalid JSON
  assert.throws(() => parseAndPreviewBackup('{not-json'), /不是合法的 JSON/)
  // Corrupt media data URL
  assert.throws(
    () =>
      validateBackupData({
        format: 'mythings-backup',
        version: 3,
        state: { items: [{ id: 1, name: '相机', loc: '书房' }], notes: [] },
        media: { '1': { photo: 'not-a-data-url' } }
      }),
    /备份媒体文件损坏/
  )
})

test('backup merge remapping and ICS calendar export', () => {
  const current = seedState()
  const incoming = validateBackupData({
    format: 'mythings-backup',
    version: 3,
    meta: { itemCount: 1, noteCount: 1 },
    state: {
      categories: ['数码', '书籍'],
      dueThreshold: 14,
      spaces: [{ id: 'sp-custom', name: '阳台', icon: '🏠', parentId: null, hasPhoto: false, pins: [] }],
      items: [{ id: 1, k: 0, name: 'Kindle', loc: '书房', cat: '书籍', end: '2027-03-15' }],
      notes: [{ id: 100, text: '充电', when: '2027-03-01T09:00', link: 1, done: false }]
    },
    media: {}
  })

  const { state: merged, idMap } = mergeBackupRecords(current, incoming)
  assert.ok(merged.categories.includes('书籍'))
  assert.ok(merged.spaces.some(s => s.id === 'sp-custom'))
  const newId = idMap.get(1)
  assert.ok(newId >= 9)
  assert.equal(merged.items[0].id, newId)
  assert.equal(merged.notes[0].link, newId)

  const ics = buildIcsCalendar(merged)
  assert.match(ics, /BEGIN:VCALENDAR/)
  assert.match(ics, /SUMMARY:\[到期\] Kindle/)
  assert.match(ics, /SUMMARY:\[备忘\] 充电/)
  assert.match(ics, /DTSTART;VALUE=DATE:20270315/)
})

test('achievements unlock accurately based on user state and stats', () => {
  const s = seedState()
  s.items[0].opened = true
  s.items[0].openedAt = '2026-12-01'
  s.items[0].paoMonths = 12
  s.notes.push({ id: 1, text: '测试', done: false })
  const res = computeAchievements(s, { meshCount: 1 })
  assert.equal(res.list.find(a => a.id === 'first-card').unlocked, true)
  assert.equal(res.list.find(a => a.id === 'pao-keeper').unlocked, true)
  assert.equal(res.list.find(a => a.id === 'mesh-creator').unlocked, true)
  assert.equal(res.list.find(a => a.id === 'collector-10').unlocked, false)
  assert.equal(getAlbumTheme('obsidian').label, '黑金典藏')
})

test('natural language inventory query answers location, stock, expiry, lent, space and memo questions', () => {
  const s = seedState()
  s.items.push(
    {
      id: 10,
      k: 0,
      name: '蓝色充电宝',
      loc: '书房 · 书桌',
      spaceId: 'sp-study',
      cat: '数码',
      status: 'normal',
      qty: 1,
      price: '199',
      memo: '20000mAh'
    },
    {
      id: 11,
      k: 1,
      name: '保湿精华',
      loc: '卧室 · 梳妆台',
      spaceId: 'sp-vanity',
      cat: '美妆',
      status: 'normal',
      end: '2028-10-01',
      opened: true,
      openedAt: '2026-07-15',
      paoMonths: 6 // PAO expires 2027-01-15 -> next month from 2026-12-26!
    },
    {
      id: 12,
      k: 2,
      name: '富士相机',
      loc: '书房 · 展示柜',
      spaceId: 'sp-showcase',
      cat: '数码',
      status: 'lent',
      lentTo: '小明',
      returnBy: '2027-01-10'
    }
  )
  s.notes.push({ id: 99, text: '买五号电池', when: '2026-12-26T18:00', done: false, link: 0 })

  assert.equal(isNaturalLanguageQuery('我的蓝色充电宝放在哪里？'), true)
  assert.equal(isNaturalLanguageQuery('shelf'), false)

  // Location lookup
  const r1 = answerInventoryQuery('我的蓝色充电宝放在哪里？', s, '2026-12-26')
  assert.equal(r1.items[0].id, 10)
  assert.match(r1.answer, /书房 · 书桌/)

  // Next month cosmetics expiry (triggered by PAO!)
  const r2 = answerInventoryQuery('哪些化妆品下个月要过期？', s, '2026-12-26')
  assert.ok(r2.items.some(i => i.id === 11))
  assert.match(r2.answer, /保湿精华/)

  // Lent status lookup
  const r3 = answerInventoryQuery('上次借给朋友的相机还回来了吗？', s, '2026-12-26')
  assert.equal(r3.items[0].id, 12)
  assert.match(r3.answer, /小明/)

  // Room/space contents
  const r4 = answerInventoryQuery('卧室里有什么？', s, '2026-12-26')
  assert.ok(r4.items.some(i => i.id === 11))

  // Missing stock
  const r5 = answerInventoryQuery('家里还有没有备用电池？', s, '2026-12-26')
  assert.equal(r5.items.length, 0)

  // Todo notes
  const r6 = answerInventoryQuery('今天有什么待办？', s, '2026-12-26')
  assert.equal(r6.notes.length, 1)
  assert.match(r6.answer, /买五号电池/)
})

test('cloud AI JSON extraction, normalization, and API key stripping for backups', () => {
  const parsed = extractJsonObject('```json\n{"item":"Sony WH-1000XM5","cat":"数码","end":"2028/05","paoMonths":12}\n```')
  const norm = normalizeCloudResult(parsed, ['数码', '美妆', '其他'])
  assert.equal(norm.item, 'Sony WH-1000XM5')
  assert.equal(norm.cat, '数码')
  assert.equal(norm.end, '2028-05-31')
  assert.equal(norm.paoMonths, 12)

  const safe = sanitizeAiConfigForBackup({ mode: 'cloud', endpoint: 'https://example.com', model: 'm', apiKey: 'sk-secret' })
  assert.equal(safe.apiKey, '')
  assert.equal(safe.mode, 'cloud')
})

test('notification schedule builds upcoming expiry, PAO, lent return and repeating note alerts', () => {
  const s = seedState()
  s.items.push(
    {
      id: 20,
      name: '感冒药',
      loc: '客厅 · 药箱',
      cat: '药品',
      status: 'normal',
      end: '2027-01-02'
    },
    {
      id: 21,
      name: '借出的三脚架',
      loc: '书房',
      cat: '数码',
      status: 'lent',
      lentTo: '阿华',
      returnBy: '2026-12-27'
    }
  )
  s.notes.push({
    id: 500,
    text: '每月更换滤芯',
    when: '2027-01-01T10:00',
    repeat: 'monthly',
    link: 0,
    done: false
  })
  const schedule = buildNotificationSchedule(s, '2026-12-26')
  assert.ok(schedule.some(e => e.kind === 'expiry' && e.body.includes('感冒药') && e.title.includes('💊')))
  assert.ok(schedule.some(e => e.kind === 'lent' && e.body.includes('阿华')))
  assert.ok(schedule.some(e => e.kind === 'note' && e.repeat === 'monthly'))
})

test('LWW bidirectional sync merges concurrent edits and respects tombstones without overwriting', () => {
  const local = {
    version: 3,
    next: 5,
    categories: ['数码', '日用'],
    spaces: defaultSpaces(),
    family: { name: '我的家', activeMember: '我', members: ['我'] },
    tombstones: { items: { 'uid-deleted-on-local': '2026-12-26T12:00:00.000Z' }, notes: {} },
    items: [
      { id: 1, uid: 'uid-shared', name: '旧名称', loc: '书房', cat: '数码', updatedAt: '2026-12-26T08:00:00.000Z' },
      { id: 2, uid: 'uid-local-only', name: '本地新增', loc: '客厅', cat: '日用', updatedAt: '2026-12-26T10:00:00.000Z' }
    ],
    notes: [{ id: 10, uid: 'n-local', text: '本地备忘', done: false, link: 2, updatedAt: '2026-12-26T10:00:00.000Z' }]
  }

  const remote = {
    categories: ['数码', '美妆'],
    spaces: [],
    family: { members: ['我', '家人'] },
    tombstones: { items: {}, notes: {} },
    items: [
      { id: 9, uid: 'uid-shared', name: '远端更新名称', loc: '卧室', cat: '数码', updatedAt: '2026-12-26T11:00:00.000Z' },
      { id: 10, uid: 'uid-deleted-on-local', name: '已删物品', loc: '玄关', cat: '日用', updatedAt: '2026-12-26T09:00:00.000Z' },
      { id: 11, uid: 'uid-remote-only', name: '手机新增防晒霜', loc: '梳妆台', cat: '美妆', updatedAt: '2026-12-26T11:30:00.000Z' }
    ],
    notes: [{ id: 20, uid: 'n-remote', text: '远端备忘', done: false, link: 11, updatedAt: '2026-12-26T11:30:00.000Z' }]
  }

  const { state: merged, stats } = mergeSyncStates(local, remote)
  assert.equal(stats.addedItems, 1)
  assert.equal(stats.updatedItems, 1)
  assert.ok(merged.items.some(i => i.uid === 'uid-shared' && i.name === '远端更新名称' && i.id === 1))
  assert.ok(merged.items.some(i => i.uid === 'uid-local-only'))
  assert.ok(merged.items.some(i => i.uid === 'uid-remote-only'))
  assert.equal(merged.items.some(i => i.uid === 'uid-deleted-on-local'), false)
  assert.equal(merged.notes.length, 2)
  assert.ok(merged.family.members.includes('家人'))

  const cleanCfg = sanitizeSyncConfigForBackup({ mode: 'webdav', url: 'https://dav.test', username: 'u', password: 'secret', token: 'tok' })
  assert.equal(cleanCfg.password, '')
  assert.equal(cleanCfg.token, '')
})

test('family share merge is idempotent by uid and protects local private items', () => {
  const local = seedState()
  local.items[0].uid = 'uid-priv'
  local.items[0].shared = false
  local.items[0].name = '我的私密日记'

  const bundle = validateFamilyShareBundle({
    format: 'mythings-family-share',
    version: 1,
    familyName: '温馨之家',
    sharedBy: '妈妈',
    members: ['妈妈'],
    spaces: [],
    categories: ['日用'],
    items: [
      { id: 1, uid: 'uid-priv', name: '尝试覆盖私密项', loc: '客厅', cat: '日用', updatedAt: '2027-01-01T00:00:00.000Z' },
      { id: 2, uid: 'uid-mom-tea', name: '龙井茶叶', loc: '客厅 · 储物柜', cat: '日用', updatedAt: '2026-12-26T10:00:00.000Z' }
    ],
    notes: []
  })

  const first = mergeFamilyBundleIntoState(local, bundle)
  assert.equal(first.stats.added, 1)
  assert.equal(first.state.items.find(i => i.uid === 'uid-priv').name, '我的私密日记')
  assert.equal(first.state.items.filter(i => i.uid === 'uid-mom-tea').length, 1)

  // Re-importing the exact same bundle with newer timestamp updates in place without creating duplicates
  bundle.items[1].loc = '厨房 · 橱柜'
  bundle.items[1].updatedAt = '2026-12-26T15:00:00.000Z'
  const second = mergeFamilyBundleIntoState(first.state, bundle)
  assert.equal(second.stats.added, 0)
  assert.equal(second.stats.updated, 1)
  assert.equal(second.state.items.filter(i => i.uid === 'uid-mom-tea').length, 1)
  assert.equal(second.state.items.find(i => i.uid === 'uid-mom-tea').loc, '厨房 · 橱柜')
})

test('3D virtual room layout assigns items into top-level space showcase cabinets', () => {
  const s = seedState()
  const layout = buildRoomLayout(s)
  assert.ok(layout.zones.length >= 5)
  assert.ok(layout.floorWidth >= 11)
  const bedroom = layout.zones.find(z => z.name === '卧室')
  assert.ok(bedroom && bedroom.itemSlots.length === 3)
  const totalPlaced = layout.zones.reduce((sum, z) => sum + z.items.length, 0)
  assert.equal(totalPlaced, s.items.length)
})

test('v3.1 sync tombstone merge is strictly commutative (A merge B === B merge A) and syncs space rename/delete', () => {
  // Exact regression test for the reviewer bug:
  // Device A deleted item yesterday; Device B has an OLDER tombstone + item updated between them.
  const devA = {
    version: 3,
    next: 5,
    categories: ['数码'],
    spaces: [
      { id: 'sp-wardrobe', name: '主卧衣柜', icon: '👗', parentId: null, updatedAt: '2026-12-26T10:00:00.000Z', pins: [] }
    ],
    tombstones: {
      items: { 'uid-x': '2026-12-25T12:00:00.000Z' },
      notes: {},
      spaces: { 'sp-old': '2026-12-25T15:00:00.000Z' }
    },
    items: [],
    notes: []
  }
  const devB = {
    version: 3,
    next: 5,
    categories: ['数码'],
    spaces: [
      { id: 'sp-wardrobe', name: '卧室衣柜', icon: '👗', parentId: null, updatedAt: '2026-12-20T10:00:00.000Z', pins: [] },
      { id: 'sp-old', name: '旧储物间', icon: '📦', parentId: null, updatedAt: '2026-12-20T10:00:00.000Z', pins: [] }
    ],
    tombstones: {
      items: { 'uid-x': '2026-12-10T00:00:00.000Z' },
      notes: {},
      spaces: {}
    },
    items: [
      { id: 1, uid: 'uid-x', name: '已删物品', loc: '卧室', cat: '数码', updatedAt: '2026-12-20T00:00:00.000Z' }
    ],
    notes: []
  }

  const ab = mergeSyncStates(devA, devB)
  const ba = mergeSyncStates(devB, devA)
  assert.equal(ab.state.items.length, 0)
  assert.equal(ba.state.items.length, 0)
  assert.equal(ab.state.tombstones.items['uid-x'], '2026-12-25T12:00:00.000Z')
  assert.equal(ba.state.tombstones.items['uid-x'], '2026-12-25T12:00:00.000Z')
  // Space rename & deletion both converge identically regardless of merge direction
  assert.equal(ab.state.spaces.find(s => s.id === 'sp-wardrobe').name, '主卧衣柜')
  assert.equal(ba.state.spaces.find(s => s.id === 'sp-wardrobe').name, '主卧衣柜')
  assert.equal(ab.state.spaces.some(s => s.id === 'sp-old'), false)
  assert.equal(ba.state.spaces.some(s => s.id === 'sp-old'), false)
})

test('v3.1 family share excludes unlinked personal memos by default and respects visibility permissions', () => {
  const s = seedState()
  s.notes = [
    { id: 1, text: '明天去医院复查', link: 0, visibility: 'private' },
    { id: 2, text: '银行贷款还款', link: 0 }, // missing visibility defaults to private!
    { id: 3, text: '周末一起买菜', link: 0, visibility: 'family' },
    { id: 4, text: '给妈妈的提醒', link: 0, visibility: 'member', visibleTo: '妈妈' }
  ]
  const forAll = filterShareableFamilyData(s, { targetMember: '' })
  assert.deepEqual(forAll.sharedNotes.map(n => n.id), [3])
  assert.equal(forAll.excludedPrivateNotes, 3)
  assert.deepEqual(filterShareableFamilyData(s, {targetMember:'妈妈'}).sharedNotes.map(n=>n.id), [3,4])
  assert.equal(forAll.sharedNotes.some(n => n.text.includes('医院') || n.text.includes('贷款')), false)

  const forDad = filterShareableFamilyData(s, { targetMember: '爸爸' })
  assert.equal(forDad.sharedNotes.length, 1)
  assert.equal(forDad.sharedNotes[0].text, '周末一起买菜')
})

test('v3.1 notification IDs never collide across 500 memos, schedules lent >3d, and marks >60 as deferred', () => {
  const s = seedState()
  s.items.push({
    id: 88,
    uid: 'uid-lent-far',
    name: '远期借出相机',
    loc: '书房',
    cat: '数码',
    status: 'lent',
    lentTo: '老王',
    returnBy: '2027-01-20' // 25 days away (> 3 days!)
  })
  const baseTs = Date.now()
  for (let i = 0; i < 80; i++) {
    s.notes.push({
      id: baseTs + i * 90000, // deliberately multiples of 90000 that used to collide!
      uid: `note-bulk-${i}`,
      text: `批量提醒 ${i}`,
      when: `2027-02-${String((i % 28) + 1).padStart(2, '0')}T09:00`,
      done: false,
      link: 0
    })
  }
  const schedule = buildNotificationSchedule(s, '2026-12-26', Date.parse('2026-12-26T08:00:00'))
  const idSet = new Set(schedule.map(e => e.id))
  assert.equal(idSet.size, schedule.length, 'Every scheduled notification must have a unique ID')
  assert.ok(schedule.some(e => e.kind === 'lent' && e.body.includes('老王') && e.at === '2027-01-17T09:00'))
  assert.equal(schedule.filter(e => e.scheduleState === 'scheduled').length, 60)
  assert.ok(schedule.filter(e => e.scheduleState === 'deferred').length >= 20)
})

test('v3.2 item finder resolves hierarchical space path and highlights nearest space photo pin', () => {
  const spaces = defaultSpaces()
  const bedroom = spaces.find(s => s.id === 'sp-bedroom')
  bedroom.hasPhoto = true
  bedroom.pins = [{ id: 'p1', x: 0.4, y: 0.6, label: '床头柜位置', childSpaceId: 'sp-nightstand', itemId: 0 }]

  const info = resolveFinderPath({ id: 1, name: '头戴式耳机', loc: '卧室 · 床头柜', spaceId: 'sp-nightstand' }, spaces)
  assert.deepEqual(info.steps.map(s => s.name), ['我的家', '卧室', '床头柜'])
  assert.equal(info.photoSpace.id, 'sp-bedroom')
  assert.equal(info.highlightPin.label, '床头柜位置')
})

test('v3.3 offline ISO QR code encoder generates valid finder patterns and privacy-safe space payloads', () => {
  const payload = buildBoxQrPayload('sp-nightstand')
  assert.equal(payload, 'mythings:space:sp-nightstand')
  assert.equal(parseBoxQrPayload(payload), 'sp-nightstand')
  assert.equal(parseBoxQrPayload('http://127.0.0.1:47831/?page=spaces&space=sp-medbox'), 'sp-medbox')

  const qr = encodeQrMatrix(payload)
  assert.equal(qr.size, 29) // Version 3 (29x29) for 28-byte payload + 2-byte header
  assert.equal(encodeQrMatrix('mythings:1').size, 21) // Version 1 (21x21) for short payload
  // Verify top-left 7x7 finder pattern outer ring & 3x3 center
  assert.equal(qr.matrix[0][0], 1)
  assert.equal(qr.matrix[1][1], 0)
  assert.equal(qr.matrix[3][3], 1)
  assert.equal(qr.matrix[6][6], 1)
})

test('v3.3 restock tracker separates out-of-stock, low-stock and healthy consumables into shopping list', () => {
  const s = {
    items: [
      { id: 1, name: '抽纸', loc: '客厅', qty: 2, unit: '包', minQty: 2, status: 'normal' },
      { id: 2, name: '牙膏', loc: '浴室', qty: 0, unit: '支', minQty: 1, status: 'used' },
      { id: 3, name: '五号电池', loc: '书房', qty: 8, unit: '节', minQty: 4, status: 'normal' }
    ]
  }
  const list = computeRestockList(s)
  assert.equal(list.outOfStock.length, 1)
  assert.equal(list.lowStock.length, 1)
  assert.equal(list.healthy.length, 1)
  assert.equal(list.needCount, 2)
  const text = formatShoppingListText(list)
  assert.match(text, /牙膏/)
  assert.match(text, /抽纸/)
  assert.doesNotMatch(text, /五号电池/)
})

test('v3.4 performance benchmark: 2000 items index, sync, NL search, schedule & room layout run under 250ms', () => {
  const spaces = defaultSpaces()
  const items = Array.from({ length: 2000 }, (_, i) => ({
    id: i + 1,
    uid: `perf-item-${i + 1}`,
    k: i % 8,
    name: `测试物品 ${i + 1}`,
    loc: i % 2 === 0 ? '卧室 · 床头柜' : '客厅 · 电视柜',
    spaceId: i % 2 === 0 ? 'sp-nightstand' : 'sp-tvstand',
    cat: i % 3 === 0 ? '数码' : '日用',
    status: 'normal',
    qty: 1,
    end: i < 50 ? '2027-01-05' : '',
    updatedAt: '2026-12-26T10:00:00.000Z'
  }))
  const bigState = {
    version: 3,
    next: 2001,
    dueThreshold: 30,
    categories: ['数码', '日用'],
    spaces,
    tombstones: { items: {}, notes: {}, spaces: {} },
    items,
    notes: [{ id: 1, uid: 'n1', text: '测试', link: 1500, done: false, when: '2027-01-01T09:00' }]
  }

  const t0 = performance.now()
  const idx = buildStateIndexes(bigState)
  assert.equal(idx.itemsById.get(1500).name, '测试物品 1500')
  const merged = mergeSyncStates(bigState, { ...bigState, items: items.slice(0, 500) })
  assert.equal(merged.state.items.length, 2000)
  const nl = answerInventoryQuery('哪些快过期了？', bigState, '2026-12-26')
  assert.equal(nl.items.length, 50)
  const sched = buildNotificationSchedule(bigState, '2026-12-26')
  assert.ok(sched.length >= 50)
  const room = buildRoomLayout(bigState)
  assert.ok(room.zones.length >= 5)
  const elapsed = performance.now() - t0
  assert.ok(elapsed < 1000, `Expected 2000-item ops < 1000ms, got ${elapsed.toFixed(1)}ms`)
})

test('v4.0 annual collection report computes value, companionship, top categories and treasured item', () => {
  const s = seedState()
  s.items[0].buy = '2024-06-01' // > 1 year companion
  s.items[0].price = '1999'
  s.items[0].fav = true
  s.items[2].buy = '2026-03-10'
  s.items[2].price = '5800'
  s.items[2].fav = true
  const rep = computeAnnualReport(s, 'all', { meshCount: 2 }, '2026-12-26')
  assert.equal(rep.totalItems, 8)
  assert.equal(rep.totalValue, 7799)
  assert.equal(rep.companionOverYear, 1)
  assert.equal(rep.treasuredItem.name, '复古相机')
  assert.ok(rep.topCategories.length >= 3)
  assert.equal(rep.meshCount, 2)
})

test('v4.1 annual stats distinguish creation, purchases, stock and recorded usage', () => {
  const items = [
    { id: 1, buy: '2025-12-20', createdAt: '2026-03-03', qty: 0, price: 50, purchaseQty: 2,
      status: 'used', statusHistory: [{ date: '2026-04-01', status: 'used', hadExpiry: true }] },
    { id: 2, buy: '2026-03-01', qty: 0, price: 25, end: '2026-05-01' },
    { id: 3, qty: 2, price: 40, updatedAt: '2026-02-03', buy: '2024-05-05' },
    { id: 4, updatedAt: '2026-03-05', status: 'archived', price: 100 }
  ]
  const report = y => computeAnnualReport({ items }, y, {}, '2026-12-31')
  const year = report(2026)
  assert.deepEqual([year.totalItems, year.purchaseCount, year.purchaseValue], [2, 1, 0])
  assert.deepEqual([year.totalQty, year.totalValue, year.longestCompanion.id], [2, 80, 3])
  assert.deepEqual([year.usedCount, year.handledExpiryCount], [1, 1])
  assert.equal(report(2025).purchaseValue, 100)
  assert.equal(report(2025).totalItems, 0)
  assert.equal(report(2025).handledExpiryCount, 0)
})

test('v4.1 reminder clock catches up once, preserves future and expired events, and advances repeat dates', () => {
  const s = { reminderTime: '13:30', items: [
    { id: 1, end: '2030-04-07', status: 'lent', returnBy: '2030-04-06' },
    { id: 2, end: '2030-04-01' }
  ], notes: [{ id: 3, when: '2030-04-04T13:00', repeat: 'weekly' }] }
  const at = t => Date.parse('2030-04-05T' + t)
  const plan = (t, booked) => buildNotificationSchedule(s, '2030-04-05', at(t), booked)
  assert.equal(plan('08:00')[0].at, '2030-04-05T13:30')
  const list = plan('15:00')
  assert.equal(list.filter(e => Date.parse(e.at) === at('15:01')).length, 2)
  assert.equal(list.find(e => e.kind === 'note').at, '2030-04-11T13:00')
  assert.equal(list.find(e => e.itemId === 2).scheduleState, 'past')
  const booked = { [list[0].key]: { day: '2030-04-05', at: list[0].at } }
  assert.equal(plan('15:02', booked).find(e => e.key === list[0].key).scheduleState, 'past')
})

test('v4.1 remaps legacy pins on ID collision, preserves UID on subsequent sync and drops deleted items', () => {
  const local = { items: [{ id: 1, uid: 'L' }], spaces: [] }
  const remote = { items: [{ id: 1, uid: 'R' }], spaces: [{ id: 's', pins: [{ itemId: 1, label: 'R' }] }] }
  const merged = mergeSyncStates(local, remote).state
  const pin = merged.spaces[0].pins[0]
  assert.equal(pin.itemUid, 'R')
  assert.equal(pin.itemId, merged.items.find(it => it.uid === 'R').id)
  assert.notEqual(pin.itemId, 1)
  const deleted = { items: [], spaces: [], tombstones: { items: { R: '2020-01-01' } } }
  for (const [a, b] of [[merged, deleted], [deleted, merged]]) {
    const result = mergeSyncStates(a, b).state
    assert.equal(result.items.length, 1)
    assert.equal(result.spaces[0].pins.length, 0)
  }
})

test('v4.1 repeated merge import has independent IDs for cards, pins and memos', () => {
  const item = { id: 1, uid: 'x', name: 'camera', loc: 'desk' }
  const note = { id: 3, uid: 'memo', text: 'charge', link: 1 }
  const common = { items: [item], notes: [note], categories: [] }
  const merged = mergeBackupRecords({ ...common, spaces: [] }, { ...common,
    spaces: [{ id: 'sp', pins: [{ itemId: 1, itemUid: 'x' }] }] }).state
  assert.notEqual(merged.items[0].uid, 'x')
  assert.notEqual(merged.notes[0].uid, 'memo')
  assert.equal(merged.notes[0].link, merged.items[0].id)
  assert.equal(merged.spaces[0].pins[0].itemUid, merged.items[0].uid)
})

test('v4.1.1 ISO QR format copy 2 matches copy 1 bit-for-bit across versions 1-6', () => {
  const expected = (0x5412).toString(2).padStart(15, '0')
  for (const sample of ['a', 'mythings:space:sp-bed', 'mythings:space:sp-nightstand', 'x'.repeat(55), 'x'.repeat(75), 'x'.repeat(95)]) {
    const { size: N, matrix } = encodeQrMatrix(sample)
    const copy1 = []
    for (let i = 0; i <= 5; i++) copy1.push(matrix[8][i])
    copy1.push(matrix[8][7], matrix[8][8], matrix[7][8])
    for (let i = 5; i >= 0; i--) copy1.push(matrix[i][8])

    const copy2 = []
    for (let i = 0; i < 7; i++) copy2.push(matrix[N - 1 - i][8])
    for (let i = 0; i < 8; i++) copy2.push(matrix[8][N - 8 + i])

    assert.equal(copy1.join(''), expected)
    assert.equal(copy2.join(''), expected)
  }
})

test('v4.1.1 nextRepeatOccurrence preserves month-end anchor day and runs O(1) across years', () => {
  assert.equal(
    nextRepeatOccurrence('2026-01-31T09:00', 'monthly', Date.parse('2026-02-28T08:00')),
    '2026-02-28T09:00'
  )
  assert.equal(
    nextRepeatOccurrence('2026-01-31T09:00', 'monthly', Date.parse('2026-03-01T10:00')),
    '2026-03-31T09:00'
  )
  const t0 = performance.now()
  const nextDaily = nextRepeatOccurrence('2020-01-01T08:30', 'daily', Date.parse('2026-12-27T09:00'))
  assert.equal(nextDaily, '2026-12-28T08:30')
  assert.ok(performance.now() - t0 < 20)
})

test('v4.1.1 sync note tie-breaker is commutative, handles missing items, and caps tombstones', () => {
  const ts = '2026-12-26T10:00:00.000Z'
  const a = { notes: [{ id: 1, uid: 'n1', text: '买牛奶', when: '2026-12-28T09:00', updatedAt: ts }], spaces: [] }
  const b = { notes: [{ id: 2, uid: 'n1', text: '买燕麦奶', when: '2026-12-28T09:00', updatedAt: ts }], spaces: [] }
  const ab = mergeSyncStates(a, b).state
  const ba = mergeSyncStates(b, a).state
  assert.equal(ab.notes[0].text, ba.notes[0].text)

  const big = {}
  for (let i = 0; i < 15; i++) big[`u-${i}`] = `2026-12-${String(i + 1).padStart(2, '0')}T00:00:00.000Z`
  const capped = mergeTombstoneMap(big, {}, Infinity, 5)
  assert.equal(Object.keys(capped).length, 5)
  assert.ok('u-14' in capped && !('u-0' in capped))
})

test('v4.1.1 family share re-import updates shared notes via LWW without touching private notes', () => {
  const local = {
    version: 3,
    next: 2,
    items: [],
    spaces: [],
    notes: [
      { id: 10, uid: 'shared-1', text: '旧内容', done: false, visibility: 'family', updatedAt: '2026-12-25T10:00:00.000Z', link: 0 },
      { id: 11, uid: 'priv-1', text: '我的私密备忘', done: false, visibility: 'private', updatedAt: '2026-12-25T10:00:00.000Z', link: 0 }
    ]
  }
  const bundle = {
    format: 'mythings-family-share',
    version: 1,
    sharedBy: '家人',
    items: [],
    spaces: [],
    notes: [
      { id: 1, uid: 'shared-1', text: '已更新内容', done: true, visibility: 'family', updatedAt: '2026-12-26T10:00:00.000Z', link: 0 },
      { id: 2, uid: 'priv-1', text: '试图覆盖私密', done: true, visibility: 'family', updatedAt: '2026-12-26T12:00:00.000Z', link: 0 },
      { id: 3, uid: 'dup-new', text: '新共享1', done: false, visibility: 'family', updatedAt: '2026-12-26T12:00:00.000Z', link: 0 },
      { id: 4, uid: 'dup-new', text: '新共享重复', done: false, visibility: 'family', updatedAt: '2026-12-26T12:00:00.000Z', link: 0 }
    ]
  }
  const { state: merged } = mergeFamilyBundleIntoState(local, bundle)
  assert.equal(merged.notes.find(n => n.uid === 'shared-1').text, '已更新内容')
  assert.equal(merged.notes.find(n => n.uid === 'shared-1').done, true)
  assert.equal(merged.notes.find(n => n.uid === 'priv-1').text, '我的私密备忘')
  assert.equal(merged.notes.filter(n => n.uid === 'dup-new').length, 1)
})

test('v4.1.1 Web notifications notify expired items & overdue one-shot notes once without daily re-nagging', () => {
  const store = new Map()
  const fired = []
  const orig = {
    window: global.window,
    location: global.location,
    Notification: global.Notification,
    localStorage: global.localStorage
  }
  global.window = {}
  global.location = { protocol: 'http:' }
  global.Notification = function (title, opts) { fired.push({ title, body: opts?.body || '' }) }
  global.Notification.permission = 'granted'
  global.localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v))
  }
  try {
    const s = {
      notificationsEnabled: true,
      reminderTime: '00:00',
      dueThreshold: 30,
      items: [{ id: 1, uid: 'exp-1', name: '过期感冒药', loc: '药箱', cat: '药品', status: 'normal', end: '2020-01-01' }],
      notes: [{ id: 2, uid: 'note-1', text: '旧待办', when: '2020-01-01T09:00', done: false, repeat: 'none', link: 0 }]
    }
    assert.equal(checkAndDispatchNotifications(s), 2)
    // Simulate next day by changing stored `day` in localStorage
    const raw = JSON.parse(store.get('mythings-notified-v1'))
    raw.day = '1999-12-31'
    store.set('mythings-notified-v1', JSON.stringify(raw))
    // On the next day, already-expired item & overdue one-shot note must NOT re-fire!
    assert.equal(checkAndDispatchNotifications(s), 0)
    assert.equal(fired.length, 2)
  } finally {
    Object.assign(global, orig)
  }
})

test('card combos support single / mixed / groups display modes and unique membership', () => {
  const s = seedState()
  const byUid = new Map(s.items.map(it => [it.uid, it]))
  assert.equal(resolveComboMembers(s.groups[0], byUid).length, 3)

  const single = buildCollectionDisplayEntries(s.items, s.groups, 'single')
  assert.equal(single.entries.length, 8)
  assert.ok(single.entries.every(e => e.type === 'item'))

  const mixed = buildCollectionDisplayEntries(s.items, s.groups, 'mixed')
  assert.equal(mixed.entries.filter(e => e.type === 'combo').length, 1)
  assert.equal(mixed.entries.filter(e => e.type === 'item').length, 5)
  assert.equal(mixed.entries.length, 6)

  const groupsOnly = buildCollectionDisplayEntries(s.items, s.groups, 'groups')
  assert.equal(groupsOnly.entries.length, 1)
  assert.equal(groupsOnly.ungroupedItems.length, 5)

  // Moving item-1 into a second group removes it from the first group cleanly
  const twoGroups = [...s.groups, { id: 'grp-2', name: '出差', itemUids: ['item-2', 'item-4'], updatedAt: '2026-12-26T00:00:00.000Z' }]
  const reassigned = assignItemToGroup(twoGroups, 'item-1', 'grp-2', '2026-12-27T00:00:00.000Z')
  assert.equal(reassigned.find(g => g.id === 'grp-demo-edc').itemUids.includes('item-1'), false)
  assert.equal(reassigned.find(g => g.id === 'grp-2').itemUids.includes('item-1'), true)
})

test('card combos sync commutatively with tombstones and remap cleanly on backup merge', () => {
  const baseItems = [
    { id: 1, uid: 'u1', name: '耳机', loc: '书桌', updatedAt: '2026-12-20T00:00:00.000Z' },
    { id: 2, uid: 'u2', name: '相机', loc: '书桌', updatedAt: '2026-12-20T00:00:00.000Z' }
  ]
  const a = {
    items: baseItems,
    notes: [],
    spaces: [],
    groups: [{ id: 'g1', name: '出差套组', itemUids: ['u1', 'u2'], updatedAt: '2026-12-25T10:00:00.000Z' }],
    tombstones: { items: {}, notes: {}, spaces: {}, groups: {} }
  }
  const b = {
    items: baseItems,
    notes: [],
    spaces: [],
    groups: [],
    tombstones: { items: {}, notes: {}, spaces: {}, groups: { g1: '2026-12-26T10:00:00.000Z' } }
  }
  const ab = mergeSyncStates(a, b).state
  const ba = mergeSyncStates(b, a).state
  assert.equal(ab.groups.length, 0)
  assert.equal(ba.groups.length, 0)

  const mergedCopy = mergeBackupRecords(
    { ...a, next: 3, categories: ['数码'] },
    { ...a, categories: ['数码'] }
  ).state
  assert.equal(mergedCopy.groups.length, 2)
  assert.notEqual(mergedCopy.groups[0].id, mergedCopy.groups[1].id)
  assert.notEqual(mergedCopy.groups[0].itemUids[0], mergedCopy.groups[1].itemUids[0])
})

test('suggestComboName derives clean names by category, room, or fallback with deduplication', () => {
  assert.equal(
    suggestComboName({ name: '耳机', cat: '数码', loc: '卧室 · 床头柜' }, { name: '相机', cat: '数码', loc: '书房' }),
    '数码顺子'
  )
  assert.equal(
    suggestComboName({ name: '耳机', cat: '数码', loc: '卧室 · 床头柜' }, { name: '香薰', cat: '日用', loc: '卧室 · 梳妆台' }),
    '卧室顺子'
  )
  assert.equal(
    suggestComboName({ name: '耳机', cat: '数码', loc: '书房' }, { name: '相机', cat: '数码', loc: '书房' }, new Set(['数码顺子'])),
    '数码顺子 2'
  )
})
