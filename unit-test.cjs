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
  getEffectiveStatus
} = loadEsm('src/utils.js')
const {
  validateBackupData,
  parseAndPreviewBackup,
  mergeBackupRecords,
  buildIcsCalendar
} = loadEsm('src/backup.js')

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
