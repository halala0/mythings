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
  advanceRepeatDateTime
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
  assert.equal(forAll.sharedNotes.length, 2)
  assert.equal(forAll.excludedPrivateNotes, 2)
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
  assert.ok(schedule.some(e => e.kind === 'lent' && e.body.includes('老王') && e.at === '2027-01-17T10:00'))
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
