import { ALBUM_THEMES, computeAchievements } from './achievements'
import {
  applyValidatedBackup,
  buildBackupPayload,
  buildIcsCalendar,
  defaultBackupFilename,
  parseAndPreviewBackup,
  triggerDownload
} from './backup'
import {
  buildFamilyShareBundle,
  defaultFamilyShareFilename,
  filterShareableFamilyData,
  importFamilyShareText
} from './family'
import { DEFAULT_SYNC_CONFIG, runBidirectionalSync } from './sync'
import { DEFAULT_AI_CONFIG } from './cloudai'
import { clearAllMeshes, getRollbackInfo, getStorageStats, restoreFromRollback } from './db'
import { checkLocal3dHealth, shutdownLocal3dServer } from './local3d'
import {
  previewNotifications,
  canInstallPwa,
  getRuntimePlatform,
  promptInstallPwa
} from './native'
import {
  getNotificationPermission,
  isNotificationSupported,
  requestNotificationPermission,
  sendTestNotification
} from './notify'
import { DEFAULT_CATS, date, esc, formatBytes } from './utils'

export function openFamilyExportPreviewModal(ctx) {
  const { modal, getState, openModal, toast } = ctx
  const state = getState()
  const members = state.family?.members || ['我', '家人']

  const renderPreview = targetMember => {
    const info = filterShareableFamilyData(state, { targetMember })
    openModal(
      '确认导出家庭共享包',
      `<div class="settings">
        <section class="settingGroup">
          <h3>隐私保护核对</h3>
          <label>接收成员（全家包不含指定成员备忘）
            <select id="shareTargetMember">
              <option value="">全部家庭成员</option>
              ${members
                .map(
                  m =>
                    `<option value="${esc(m)}" ${targetMember === m ? 'selected' : ''}>发送给：${esc(m)}</option>`
                )
                .join('')}
            </select>
          </label>
          <p class="scanHelp">文件包含共享物品及空间名称。成员筛选只控制导出内容，请仅发送给所选成员。</p>
          <div class="field"><span>将共享的物品</span><b>${info.sharedItems.length} 件（已自动排除 ${info.excludedPrivateItems} 件私密物品）</b></div>
          <div class="field"><span>将共享的备忘</span><b>${info.sharedNotes.length} 条（已自动排除 ${info.excludedPrivateNotes} 条私人备忘）</b></div>
          ${
            info.sharedItems.length
              ? `<p class="scanHelp" style="margin-top:8px">共享物品预览：${esc(
                  info.sharedItems
                    .slice(0, 6)
                    .map(i => i.name)
                    .join('、')
                )}${info.sharedItems.length > 6 ? ' 等' : ''}</p>`
              : ''
          }
          ${
            info.sharedNotes.length
              ? `<p class="scanHelp">共享备忘预览：${esc(
                  info.sharedNotes
                    .slice(0, 5)
                    .map(n => n.text)
                    .join('、')
                )}${info.sharedNotes.length > 5 ? ' 等' : ''}</p>`
              : '<p class="scanHelp">本次不包含任何私人备忘（仅标注为「家庭共享」或「指定成员可见」的备忘才会被导出）。</p>'
          }
        </section>
        <div class="row wrapRow">
          <button type="button" class="soft" id="backToSettings">返回</button>
          <button type="button" class="primary" id="confirmFamilyExport">确认导出家庭共享包</button>
        </div>
      </div>`
    )

    modal.querySelector('#shareTargetMember').onchange = e => renderPreview(e.target.value)
    modal.querySelector('#backToSettings').onclick = () => openSettingsModal(ctx)
    modal.querySelector('#confirmFamilyExport').onclick = async () => {
      const btn = modal.querySelector('#confirmFamilyExport')
      btn.disabled = true
      btn.textContent = '打包中…'
      try {
        if (state.rev !== getState().rev) throw Error('内容已变更，请重新预览再导出')
        const bundle = await buildFamilyShareBundle(state, { targetMember })
        if (state.rev !== getState().rev) throw Error('打包期间内容已变更，请重新预览再导出')
        triggerDownload(
          new Blob([JSON.stringify(bundle)], { type: 'application/json' }),
          defaultFamilyShareFilename()
        )
        toast(`已导出家庭共享包（${bundle.items.length} 件物品、${bundle.notes.length} 条共享备忘）`)
        openSettingsModal(ctx)
      } catch (e) {
        toast('导出失败：' + e.message)
        btn.disabled = false
        btn.textContent = '确认导出家庭共享包'
      }
    }
  }

  renderPreview('')
}

export function openBackupPreviewModal(incoming, mode, ctx) {
  const { modal, getState, openModal, toast, onStateReplaced } = ctx
  const s = incoming.summary
  const exportedLabel = incoming.exportedAt
    ? new Date(incoming.exportedAt).toLocaleString('zh-CN')
    : '未知时间'

  openModal(
    mode === 'replace' ? '确认覆盖恢复' : '确认合并导入',
    `<div class="settings">
      <div class="settingGroup">
        <h3>备份文件校验通过 ✓</h3>
        <div class="field"><span>备份版本</span><b>v${incoming.version}</b></div>
        <div class="field"><span>导出时间</span><b>${esc(exportedLabel)}</b></div>
        <div class="field"><span>物品 / 备忘 / 空间</span><b>${s.itemCount} 件 · ${s.noteCount} 条 · ${s.spaceCount} 个</b></div>
        <div class="field"><span>图片 / 3D 模型</span><b>${s.imageCount} 份 · ${s.meshCount} 个</b></div>
        ${
          s.sampleNames.length
            ? `<p class="scanHelp" style="margin-top:10px">示例物品：${esc(s.sampleNames.join('、'))}${s.itemCount > 5 ? ' 等' : ''}</p>`
            : ''
        }
      </div>
      <p class="scanHelp">${
        mode === 'replace'
          ? '⚠️ 覆盖恢复将替换当前数据。系统会先自动保存一份回滚快照，如发现误操作可在「数据与设置」中一键回滚。'
          : '合并导入会把备份中的物品、空间与备忘追加到当前收藏中，不会删除现有内容。'
      }</p>
      <div class="row wrapRow">
        <button type="button" class="soft" id="cancelImport">取消</button>
        <button type="button" class="${mode === 'replace' ? 'primary dangerBg' : 'primary'}" id="confirmImport">${
          mode === 'replace' ? '确认覆盖恢复' : '确认合并导入'
        }</button>
      </div>
    </div>`
  )

  modal.querySelector('#cancelImport').onclick = () => openSettingsModal(ctx)
  modal.querySelector('#confirmImport').onclick = async () => {
    const btn = modal.querySelector('#confirmImport')
    btn.disabled = true
    btn.textContent = '导入中…'
    try {
      const result = await applyValidatedBackup(getState(), incoming, mode)
      onStateReplaced(
        result.state,
        `已${mode === 'replace' ? '恢复' : '导入'} ${result.importedItems} 件物品和 ${result.importedNotes} 条备忘`
      )
    } catch (e) {
      toast('导入失败：' + e.message)
      btn.disabled = false
      btn.textContent = mode === 'replace' ? '确认覆盖恢复' : '确认合并导入'
    }
  }
}

export function openSettingsModal(ctx) {
  const { modal, getState, openModal, toast, onStateReplaced, onMutate } = ctx
  const state = getState()
  const isFileOrigin = location.protocol === 'file:'
  const album = state.album || { title: '我的收藏', subtitle: '把日常物品变成可把玩的 3D 闪卡', cover: 'aurora' }
  const ai = { ...DEFAULT_AI_CONFIG, ...(state.aiConfig || {}) }
  const sync = { ...DEFAULT_SYNC_CONFIG, ...(state.syncConfig || {}) }
  const family = state.family || { name: '我的家', activeMember: '我', members: ['我', '家人'] }
  const sharedCount = state.items.filter(i => i.shared !== false).length
  const privateCount = state.items.length - sharedCount
  const privacyMode = state.privacyMode === 'cloud' ? 'cloud' : 'local'

  openModal(
    '数据与设置',
    `<div class="settings">
      <section class="settingGroup">
        <h3>🔒 使用与隐私模式</h3>
        <p class="scanHelp">默认启用「纯本地隐私模式」：拍照制卡（2.5D 悬浮抠图 / 原图直出）、OCR、空间与顺子组合全部在本机离线完成，照片绝不上传云端。</p>
        <div class="privacyModeGrid" role="group" aria-label="选择本地或云端模式">
          <button type="button" class="privacyOption ${privacyMode === 'local' ? 'on' : ''}" data-privacy-mode="local">
            <b>🔒 纯本地隐私（推荐）</b>
            <small>零联网上传 · 本机 2.5D 制卡或原图直出 · 隐私完全自主</small>
          </button>
          <button type="button" class="privacyOption ${privacyMode === 'cloud' ? 'on' : ''}" data-privacy-mode="cloud">
            <b>☁️ 开启云端扩展</b>
            <small>允许按需启用下方云端 AI 增强识别与自定义同步</small>
          </button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>外观主题与收藏册封面</h3>
        <div class="row wrapRow">
          <label>界面主题
            <select id="themeSelect">
              <option value="auto" ${state.theme === 'auto' ? 'selected' : ''}>跟随系统</option>
              <option value="light" ${state.theme === 'light' ? 'selected' : ''}>浅色模式</option>
              <option value="dark" ${state.theme === 'dark' ? 'selected' : ''}>深色模式</option>
            </select>
          </label>
          <label>收藏册封面风格
            <select id="albumCoverSelect">
              ${ALBUM_THEMES.map(
                t => `<option value="${t.key}" ${album.cover === t.key ? 'selected' : ''}>${t.label}</option>`
              ).join('')}
            </select>
          </label>
        </div>
        <div class="row wrapRow">
          <label>收藏册标题<input id="albumTitleInput" maxlength="24" value="${esc(album.title)}"></label>
          <label>副标题<input id="albumSubInput" maxlength="50" value="${esc(album.subtitle)}"></label>
        </div>
        <button type="button" class="soft slim" id="saveAppearance">保存外观与封面</button>
      </section>

      <section class="settingGroup">
        <div class="row between">
          <h3>🏆 收藏成就与纪念徽章</h3>
          <small id="achieveSummary" class="scanHelp" style="margin:0"></small>
        </div>
        <div id="achieveGrid" class="achieveGrid"></div>
      </section>

      <section class="settingGroup">
        <h3>启动来源与跨入口迁移</h3>
        <p class="scanHelp">${
          isFileOrigin
            ? '当前通过本地文件 (file://) 打开。若后续改用「启动mythings.cmd」(http://127.0.0.1:47831)，浏览器会隔离两者的本地数据，请先在此导出备份包，再于 127.0.0.1 页面导入。'
            : '当前运行在本地服务 (http://127.0.0.1:47831)，这是推荐主入口。如果你曾在旧版直接打开 index.html 录入过物品，可从旧页面导出备份后在此合并导入。'
        }</p>
      </section>

      <section class="settingGroup">
        <h3>数据备份与安全恢复</h3>
        <p class="scanHelp">导入前会严格校验版本与完整性并展示预览；覆盖恢复前会自动保存回滚快照。</p>
        <label class="inlineCheck"><input type="checkbox" id="includeMeshes"> 导出备份时包含 3D 模型（文件较大）</label>
        <div class="row wrapRow">
          <button type="button" class="primary" id="exportBackup">导出备份 (.json)</button>
          <button type="button" class="soft" id="importMerge">合并导入</button>
          <button type="button" class="soft danger" id="importReplace">覆盖恢复</button>
        </div>
        <div id="rollbackRow" class="row wrapRow" hidden>
          <button type="button" class="soft" id="rollbackBtn"></button>
        </div>
        <div class="row wrapRow">
          <button type="button" class="soft" id="exportIcs">导出提醒与备忘日历 (.ics)</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>到期与归还提醒</h3>
        <div class="row wrapRow">
          <label>到期提前天数（单品可单独设置）
            <input type="number" id="dueDays" min="1" max="365" value="${state.dueThreshold || 30}">
          </label>
          <label>提醒时间<input type="time" id="reminderTime" value="${state.reminderTime || '09:00'}"></label>
          <button type="button" class="soft" id="saveDueDays" style="align-self:flex-end;height:42px">保存</button>
        </div>
        <p class="scanHelp">归还提前 3 天提醒。备忘沿用各自的提醒时间。</p>
        <label class="inlineCheck">
          <input type="checkbox" id="toggleNotify" ${state.notificationsEnabled ? 'checked' : ''} ${
            isNotificationSupported() ? '' : 'disabled'
          }>
          开启系统提醒（浏览器版需要保持页面运行）
        </label>
        <p class="scanHelp" id="notifyStatus"></p>
        ${
          isNotificationSupported()
            ? '<div class="row wrapRow"><button type="button" class="soft slim" id="testNotify">发送测试通知</button></div>'
            : ''
        }
        <details id="schedulePreview" style="margin-top:8px">
          <summary style="cursor:pointer;font-size:13px;color:var(--muted)">查看即将触发的提醒计划队列</summary>
          <div id="scheduleList" class="scanHelp" style="margin-top:6px"></div>
        </details>
      </section>

      <section class="settingGroup">
        <h3>📱 移动端安装与独立 App（PWA / Capacitor）</h3>
        <p class="scanHelp">当前运行环境：<b>${esc(getRuntimePlatform().toUpperCase())}</b>。在手机浏览器中可将 mythings 安装到主屏幕离线使用；原生 Android/iOS 安装包支持离线系统级本地通知（详见 MOBILE.md）。</p>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="installPwaBtn" ${canInstallPwa() ? '' : 'hidden'}>📲 安装到主屏幕 / 桌面</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>自定义分类</h3>
        <div class="tagList" id="catList"></div>
        <div class="row">
          <input id="newCatInput" maxlength="20" placeholder="输入新分类名称，例如 书籍、服饰">
          <button type="button" class="soft" id="addCatBtn" style="flex-shrink:0">添加</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>☁️ 云端备份与多设备双向同步</h3>
        <p class="scanHelp">同步会传输全部物品与备忘，包括私密内容。与家人分享部分内容请使用家庭共享包。</p>
        <p class="scanHelp">支持 WebDAV（坚果云 / Nextcloud / 群晖 NAS）、本机局域网中枢或自定义 HTTP 端点。同一张卡以较新的修改为准。并发上传保护需要服务器支持版本检查。${
          sync.lastSyncAt ? `上次同步：${new Date(sync.lastSyncAt).toLocaleString('zh-CN')}` : ''
        }</p>
        <label>同步方式
          <select id="syncModeSelect">
            <option value="lan" ${sync.mode === 'lan' ? 'selected' : ''}>本机 / 局域网私有中枢 (/sync/snapshot)</option>
            <option value="webdav" ${sync.mode === 'webdav' ? 'selected' : ''}>WebDAV 云盘（坚果云 / Nextcloud / NAS）</option>
            <option value="custom" ${sync.mode === 'custom' ? 'selected' : ''}>自定义 HTTP JSON 接口</option>
          </select>
        </label>
        <label>同步地址 URL
          <input id="syncUrl" type="url" placeholder="http://127.0.0.1:47831/sync/snapshot" value="${esc(sync.url)}">
        </label>
        <div id="webdavFields" class="row wrapRow" ${sync.mode === 'webdav' ? '' : 'hidden'}>
          <label>账号<input id="syncUser" value="${esc(sync.username)}"></label>
          <label>应用密码<input id="syncPass" type="password" value="${esc(sync.password)}"></label>
        </div>
        <div id="tokenField" ${sync.mode === 'webdav' ? 'hidden' : ''}>
          <label>访问令牌 Token（局域网留空自动读取本机密钥）
            <input id="syncToken" type="password" placeholder="选填 Bearer Token" value="${esc(sync.token)}">
          </label>
        </div>
        <label class="inlineCheck">
          <input type="checkbox" id="syncIncludeMeshes" ${sync.includeMeshes ? 'checked' : ''}>
          同步时包含 3D 模型 GLB（体积较大，建议局域网/高速云盘开启）
        </label>
        <div class="row wrapRow">
          <button type="button" class="soft slim" id="saveSyncConfig">保存同步配置</button>
          <button type="button" class="primary slim" id="runSyncNow">🔄 立即双向同步</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>👨‍👩‍👧 家庭共享与成员管理</h3>
        <p class="scanHelp">当前共 ${sharedCount} 件家庭共享物品、${privateCount} 件个人私密物品。导出共享包会自动剔除所有私密物品，家人导入时按全局 ID 幂等合并、绝不重复。</p>
        <label class="inlineCheck"><input type="checkbox" id="defaultShared" ${state.defaultShared ? 'checked' : ''}>新建物品默认加入家庭共享</label>
        <p class="scanHelp">适用于快速记录、批量拍照和完整表单。已有物品的设置保持不变。</p>
        <div class="row wrapRow">
          <label>家庭名称<input id="familyNameInput" maxlength="24" value="${esc(family.name)}"></label>
          <label>当前默认归属成员
            <select id="activeMemberSelect">
              ${family.members
                .map(m => `<option value="${esc(m)}" ${family.activeMember === m ? 'selected' : ''}>${esc(m)}</option>`)
                .join('')}
            </select>
          </label>
        </div>
        <div class="tagList" id="memberList"></div>
        <div class="row">
          <input id="newMemberInput" maxlength="16" placeholder="输入成员名，例如 妈妈">
          <button type="button" class="soft" id="addMemberBtn" style="flex-shrink:0">添加</button>
        </div>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="exportFamilyShare">导出家庭共享包 (.json)</button>
          <button type="button" class="soft slim" id="importFamilyShare">导入家人共享包</button>
        </div>
      </section>

      <section class="settingGroup">
        <h3>🤖 智能识别模式（本地 / 云端）</h3>
        <label>识别引擎
          <select id="aiModeSelect">
            <option value="local" ${ai.mode === 'local' ? 'selected' : ''}>本地离线识别（默认 · 零费用、照片不出本机）</option>
            <option value="cloud" ${ai.mode === 'cloud' ? 'selected' : ''}>云端增强识别（支持品牌型号与复杂包装，失败自动回退本地）</option>
          </select>
        </label>
        <div id="cloudAiFields" ${ai.mode === 'cloud' ? '' : 'hidden'}>
          <label>OpenAI 兼容接口地址
            <input id="aiEndpoint" type="url" placeholder="https://api.openai.com/v1/chat/completions" value="${esc(ai.endpoint)}">
          </label>
          <div class="row wrapRow">
            <label>视觉模型名
              <input id="aiModel" placeholder="gpt-4o-mini" value="${esc(ai.model)}">
            </label>
            <label>API Key（仅存本机浏览器，不随备份导出）
              <input id="aiKey" type="password" placeholder="sk-..." value="${esc(ai.apiKey)}">
            </label>
          </div>
          <p class="scanHelp">开启云端模式后，拍照识别时会将压缩副本发送至上述接口以识别品牌型号和开封周期；本地抠图仍在本机完成。</p>
        </div>
        <button type="button" class="soft slim" id="saveAiConfig">保存识别设置</button>
      </section>

      <section class="settingGroup">
        <h3>本地存储与 3D 服务</h3>
        <div id="storageInfo" class="scanHelp">正在统计本地存储占用…</div>
        <div id="serviceInfo" class="scanHelp">正在检测本地 3D 服务…</div>
        <div class="row wrapRow">
          <button type="button" class="soft" id="clearMeshes">清理全部 3D 缓存</button>
          <button type="button" class="soft danger" id="stopLocal3d" hidden>关闭本地 3D 服务</button>
        </div>
      </section>
    </div>`
  )

  const renderCategories = () => {
    const cur = getState()
    const list = modal.querySelector('#catList')
    if (!list) return
    list.innerHTML = cur.categories
      .map(
        c => `<span class="tag">${esc(c)}${
          c !== '其他'
            ? `<button type="button" class="tagDel" data-del-cat="${esc(c)}" aria-label="删除分类 ${esc(c)}">×</button>`
            : ''
        }</span>`
      )
      .join('')
    list.querySelectorAll('[data-del-cat]').forEach(btn => {
      btn.onclick = async () => {
        const target = btn.dataset.delCat
        await onMutate(
          latest => {
            const nextCats = latest.categories.filter(c => c !== target)
            if (!nextCats.length) nextCats.push(...DEFAULT_CATS)
            return {
              ...latest,
              categories: nextCats,
              items: latest.items.map(it => (it.cat === target ? { ...it, cat: '其他' } : it))
            }
          },
          `已删除分类「${target}」`,
          { keepModal: true }
        )
        renderCategories()
      }
    })
  }
  renderCategories()

  modal.querySelector('#addCatBtn').onclick = async () => {
    const input = modal.querySelector('#newCatInput')
    const name = input.value.trim()
    if (!name) return
    if (getState().categories.includes(name)) {
      toast('该分类已存在')
      return
    }
    await onMutate(
      latest => ({ ...latest, categories: [...new Set([...latest.categories, name])] }),
      `已添加分类「${name}」`,
      { keepModal: true }
    )
    input.value = ''
    renderCategories()
  }

  modal.querySelector('#saveDueDays').onclick = async () => {
    const val = Math.min(365, Math.max(1, Math.round(Number(modal.querySelector('#dueDays').value) || 30)))
    const reminderTime = modal.querySelector('#reminderTime').value || '09:00'
    await onMutate(latest => ({ ...latest, dueThreshold: val, reminderTime }), `到期提前 ${val} 天，${reminderTime} 提醒`, {
      keepModal: true
    })
    renderSchedule()
  }

  const toggleNotify = modal.querySelector('#toggleNotify')
  if (toggleNotify) {
    toggleNotify.onchange = async () => {
      const want = toggleNotify.checked
      if (want) {
        const perm = await requestNotificationPermission()
        if (perm !== 'granted') {
          toggleNotify.checked = false
          toast('未获得通知权限')
          return
        }
      }
      await onMutate(
        latest => ({ ...latest, notificationsEnabled: want }),
        want ? '已开启提醒通知' : '已关闭提醒通知',
        { keepModal: true }
      )
      renderSchedule()
    }
  }
  const scheduleList = modal.querySelector('#scheduleList')
  function renderSchedule() {
    if (!scheduleList) return
    const current = getState()
    const permission = getNotificationPermission()
    modal.querySelector('#notifyStatus').textContent = !isNotificationSupported()
      ? (isFileOrigin ? '直接打开文件无法发送通知，请通过「启动mythings.cmd」运行。' : '当前设备或浏览器不支持系统通知。')
      : permission === 'denied' ? '通知权限已关闭，请在系统或站点设置中允许通知。'
      : !current.notificationsEnabled ? '通知未开启，仍可查看提醒计划。'
      : permission === 'native' ? '已开启本地通知，请在提醒管理中心核对提交结果。'
      : permission === 'granted' ? '桌面提醒已开启，请保持页面运行。' : '尚未获得浏览器通知权限。'
    const queue = previewNotifications(current)
    const scheduled = queue.filter(e => e.scheduleState === 'scheduled')
    const deferred = queue.filter(e => e.scheduleState === 'deferred')
    const header = `<p style="margin-bottom:6px">共 ${queue.length} 条提醒 · 计划提醒 <b>${scheduled.length}</b> 条${
      deferred.length ? ` · 超系统 60 条上限顺延 <b>${deferred.length}</b> 条` : ''
    }</p>`
    scheduleList.innerHTML = queue.length
      ? header +
        queue
          .slice(0, 10)
          .map(ev => {
            const tag =
              ev.scheduleState === 'scheduled'
                ? '计划提醒'
                : ev.scheduleState === 'deferred'
                ? '⏳ 顺延'
                : '已过点'
            return `<div class="field" style="padding:6px 0"><span>${esc(ev.title)} <small>[${tag}]</small></span><b>${esc(
              ev.at.replace('T', ' ')
            )}</b></div>`
          })
          .join('')
      : '暂无待触发的提醒计划。'
  }
  renderSchedule()
  const installBtn = modal.querySelector('#installPwaBtn')
  if (installBtn) {
    installBtn.onclick = async () => {
      const outcome = await promptInstallPwa()
      if (outcome === 'accepted') {
        installBtn.hidden = true
        toast('已添加到主屏幕')
      }
    }
  }
  const testNotifyBtn = modal.querySelector('#testNotify')
  if (testNotifyBtn) {
    testNotifyBtn.onclick = async () => {
      const perm = await requestNotificationPermission()
      if (perm !== 'granted') {
        toast('请先允许通知权限')
        return
      }
      toast(await sendTestNotification() ? '已发送测试通知' : '测试通知发送失败')
    }
  }

  modal.querySelector('#exportBackup').onclick = async () => {
    const btn = modal.querySelector('#exportBackup')
    btn.disabled = true
    btn.textContent = '打包中…'
    try {
      const includeMeshes = modal.querySelector('#includeMeshes').checked
      const payload = await buildBackupPayload(getState(), { includeMeshes })
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' })
      triggerDownload(blob, defaultBackupFilename())
      toast('备份文件已导出')
    } catch (e) {
      toast('导出失败：' + e.message)
    } finally {
      btn.disabled = false
      btn.textContent = '导出备份 (.json)'
    }
  }

  const pickImport = mode => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json,application/json'
    input.onchange = async () => {
      if (!input.files?.length) return
      try {
        const text = await input.files[0].text()
        const incoming = parseAndPreviewBackup(text)
        openBackupPreviewModal(incoming, mode, ctx)
      } catch (e) {
        toast('备份校验失败：' + e.message)
      }
    }
    input.click()
  }
  modal.querySelector('#importMerge').onclick = () => pickImport('merge')
  modal.querySelector('#importReplace').onclick = () => pickImport('replace')

  getRollbackInfo()
    .then(info => {
      const row = modal.querySelector('#rollbackRow')
      const btn = modal.querySelector('#rollbackBtn')
      if (!info || !row || !btn) return
      const timeLabel = new Date(info.savedAt).toLocaleString('zh-CN')
      btn.textContent = `↩ 回滚至覆盖前自动备份（${timeLabel} · ${info.itemCount} 件物品）`
      row.hidden = false
      btn.onclick = async () => {
        btn.disabled = true
        try {
          const restored = await restoreFromRollback()
          onStateReplaced(restored, '已回滚至覆盖前的自动备份')
        } catch (e) {
          toast('回滚失败：' + e.message)
          btn.disabled = false
        }
      }
    })
    .catch(() => {})

  modal.querySelector('#exportIcs').onclick = () => {
    const ics = buildIcsCalendar(getState())
    triggerDownload(
      new Blob([ics], { type: 'text/calendar;charset=utf-8' }),
      `mythings-reminders-${date()}.ics`
    )
    toast('日历文件已导出')
  }

  modal.querySelector('#saveAppearance').onclick = async () => {
    const theme = modal.querySelector('#themeSelect').value
    const cover = modal.querySelector('#albumCoverSelect').value
    const title = modal.querySelector('#albumTitleInput').value.trim() || '我的收藏'
    const subtitle = modal.querySelector('#albumSubInput').value.trim() || '把日常物品变成可把玩的 3D 闪卡'
    await onMutate(
      latest => ({ ...latest, theme, album: { title, subtitle, cover } }),
      '外观与收藏册封面已更新',
      { keepModal: true }
    )
  }

  const syncModeSel = modal.querySelector('#syncModeSelect')
  const webdavFields = modal.querySelector('#webdavFields')
  const tokenField = modal.querySelector('#tokenField')
  syncModeSel.onchange = () => {
    webdavFields.hidden = syncModeSel.value !== 'webdav'
    tokenField.hidden = syncModeSel.value === 'webdav'
  }
  const readSyncForm = () => ({
    mode: syncModeSel.value,
    url: modal.querySelector('#syncUrl').value.trim(),
    username: modal.querySelector('#syncUser').value.trim(),
    password: modal.querySelector('#syncPass').value,
    token: modal.querySelector('#syncToken').value.trim(),
    includeMeshes: modal.querySelector('#syncIncludeMeshes').checked,
    lastSyncAt: getState().syncConfig?.lastSyncAt || ''
  })
  modal.querySelector('#saveSyncConfig').onclick = async () => {
    const cfg = readSyncForm()
    await onMutate(latest => ({ ...latest, syncConfig: cfg }), '同步配置已保存', { keepModal: true })
  }
  modal.querySelector('#runSyncNow').onclick = async () => {
    const btn = modal.querySelector('#runSyncNow')
    const cfg = readSyncForm()
    btn.disabled = true
    btn.textContent = '同步中…'
    try {
      const res = await runBidirectionalSync(getState(), cfg, { includeMeshes: cfg.includeMeshes })
      const st = res.stats
      const conflictHint = st.conflicts ? `（检测到 ${st.conflicts} 处并发编辑已按最新时间自动合并）` : ''
      onStateReplaced(
        res.state,
        res.createdRemote
          ? '首次同步完成，已上传本机快照'
          : `同步完成：物品 +${st.addedItems}/更新${st.updatedItems}/删${st.deletedItems} · 空间更新${st.updatedSpaces}${conflictHint}`
      )
    } catch (e) {
      toast('同步失败：' + e.message)
      btn.disabled = false
      btn.textContent = '🔄 立即双向同步'
    }
  }

  const renderMembers = () => {
    const cur = getState().family || { name: '我的家', activeMember: '我', members: ['我', '家人'] }
    const list = modal.querySelector('#memberList')
    const sel = modal.querySelector('#activeMemberSelect')
    if (list) {
      list.innerHTML = cur.members
        .map(
          m => `<span class="tag">${esc(m)}${
            cur.members.length > 1
              ? `<button type="button" class="tagDel" data-del-member="${esc(m)}" aria-label="移除成员 ${esc(m)}">×</button>`
              : ''
          }</span>`
        )
        .join('')
      list.querySelectorAll('[data-del-member]').forEach(btn => {
        btn.onclick = async () => {
          const target = btn.dataset.delMember
          await onMutate(
            latest => {
              const nextMembers = latest.family.members.filter(m => m !== target)
              return {
                ...latest,
                family: {
                  ...latest.family,
                  members: nextMembers.length ? nextMembers : ['我'],
                  activeMember:
                    latest.family.activeMember === target ? nextMembers[0] || '我' : latest.family.activeMember
                }
              }
            },
            `已移除成员「${target}」`,
            { keepModal: true }
          )
          renderMembers()
        }
      })
    }
    if (sel) {
      sel.innerHTML = cur.members
        .map(m => `<option value="${esc(m)}" ${cur.activeMember === m ? 'selected' : ''}>${esc(m)}</option>`)
        .join('')
    }
  }
  renderMembers()

  modal.querySelector('#defaultShared').onchange = e => {
    const defaultShared = e.target.checked
    onMutate(latest => ({ ...latest, defaultShared }), '已更新新物品共享范围', { keepModal: true })
  }
  modal.querySelector('#familyNameInput').onchange = async e => {
    const name = e.target.value.trim() || '我的家'
    await onMutate(latest => ({ ...latest, family: { ...latest.family, name } }), '家庭名称已更新', {
      keepModal: true
    })
  }
  modal.querySelector('#activeMemberSelect').onchange = async e => {
    const activeMember = e.target.value
    await onMutate(latest => ({ ...latest, family: { ...latest.family, activeMember } }), '', {
      keepModal: true
    })
  }
  modal.querySelector('#addMemberBtn').onclick = async () => {
    const input = modal.querySelector('#newMemberInput')
    const name = input.value.trim()
    if (!name) return
    await onMutate(
      latest => ({
        ...latest,
        family: { ...latest.family, members: [...new Set([...latest.family.members, name])] }
      }),
      `已添加成员「${name}」`,
      { keepModal: true }
    )
    input.value = ''
    renderMembers()
  }
  modal.querySelector('#exportFamilyShare').onclick = () => {
    openFamilyExportPreviewModal(ctx)
  }
  modal.querySelector('#importFamilyShare').onclick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json,application/json'
    input.onchange = async () => {
      if (!input.files?.length) return
      try {
        const text = await input.files[0].text()
        const res = await importFamilyShareText(getState(), text)
        onStateReplaced(
          res.state,
          `已合并来自「${res.stats.sharedBy}」的共享：新增 ${res.stats.added} 件、更新 ${res.stats.updated} 件`
        )
      } catch (e) {
        toast('家庭共享包导入失败：' + e.message)
      }
    }
    input.click()
  }

  modal.querySelectorAll('[data-privacy-mode]').forEach(btn => {
    btn.onclick = async () => {
      const nextMode = btn.dataset.privacyMode === 'cloud' ? 'cloud' : 'local'
      modal.querySelectorAll('[data-privacy-mode]').forEach(b =>
        b.classList.toggle('on', b.dataset.privacyMode === nextMode)
      )
      await onMutate(
        latest => ({
          ...latest,
          privacyMode: nextMode,
          aiConfig:
            nextMode === 'local'
              ? { ...(latest.aiConfig || DEFAULT_AI_CONFIG), mode: 'local' }
              : latest.aiConfig
        }),
        nextMode === 'local'
          ? '已开启纯本地隐私模式（照片绝不上传云端）'
          : '已启用进阶云端扩展（可在下方按需配置）',
        { keepModal: true }
      )
      if (nextMode === 'local') {
        const aiSel = modal.querySelector('#aiModeSelect')
        const cloudBox = modal.querySelector('#cloudAiFields')
        if (aiSel) aiSel.value = 'local'
        if (cloudBox) cloudBox.hidden = true
      }
    }
  })

  const aiModeSel = modal.querySelector('#aiModeSelect')
  const cloudFields = modal.querySelector('#cloudAiFields')
  aiModeSel.onchange = () => {
    cloudFields.hidden = aiModeSel.value !== 'cloud'
  }
  modal.querySelector('#saveAiConfig').onclick = async () => {
    const mode = aiModeSel.value === 'cloud' ? 'cloud' : 'local'
    const endpoint = modal.querySelector('#aiEndpoint').value.trim() || DEFAULT_AI_CONFIG.endpoint
    const model = modal.querySelector('#aiModel').value.trim() || DEFAULT_AI_CONFIG.model
    const apiKey = modal.querySelector('#aiKey').value.trim()
    if (mode === 'cloud' && !apiKey) {
      toast('云端模式需要填写 API Key')
      return
    }
    await onMutate(
      latest => ({
        ...latest,
        privacyMode: mode === 'cloud' ? 'cloud' : latest.privacyMode,
        aiConfig: { mode, endpoint, model, apiKey }
      }),
      mode === 'cloud' ? '已切换至云端增强识别模式' : '已切换至本地离线识别模式',
      { keepModal: true }
    )
  }

  const refreshStats = () => {
    getStorageStats()
      .then(s => {
        const el = modal.querySelector('#storageInfo')
        if (el) {
          el.textContent = `共 ${getState().items.length} 件物品 · 图片缓存 ${s.photoCount} 份 (${formatBytes(s.photoBytes)}) · 3D 模型 ${s.meshCount} 个 (${formatBytes(s.meshBytes)})`
        }
        const ach = computeAchievements(getState(), s)
        const summary = modal.querySelector('#achieveSummary')
        const grid = modal.querySelector('#achieveGrid')
        if (summary) summary.textContent = `已解锁 ${ach.unlockedCount} / ${ach.totalCount}`
        if (grid) {
          grid.innerHTML = ach.list
            .map(
              a => `<div class="achieveCard ${a.unlocked ? 'unlocked' : 'locked'}">
                <span class="achieveIcon">${a.icon}</span>
                <div><b>${esc(a.title)}</b><small>${esc(a.desc)} · ${esc(a.progress)}</small></div>
              </div>`
            )
            .join('')
        }
      })
      .catch(() => {})
  }
  refreshStats()

  modal.querySelector('#clearMeshes').onclick = async () => {
    const removed = await clearAllMeshes()
    toast(removed ? `已清理 ${removed} 个 3D 模型缓存` : '当前没有 3D 模型缓存')
    refreshStats()
  }

  checkLocal3dHealth().then(info => {
    const el = modal.querySelector('#serviceInfo')
    const stopBtn = modal.querySelector('#stopLocal3d')
    if (!el) return
    if (info.ok) {
      el.textContent = `本地 3D 服务运行中（PID ${info.pid}，状态：${info.busy ? '建模中' : '空闲'}）`
      stopBtn.hidden = false
      stopBtn.onclick = async () => {
        try {
          await shutdownLocal3dServer()
          el.textContent = '本地 3D 服务已安全关闭'
          stopBtn.hidden = true
          toast('本地 3D 服务已关闭')
        } catch {
          toast('关闭服务失败，请检查权限或使用停止脚本')
        }
      }
    } else {
      el.textContent = '本地 3D 服务未启动（双击「启动mythings.cmd」即可启用）'
    }
  })
}
