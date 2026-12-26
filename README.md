# mythings · 实体物品 3D 闪卡收藏册与虚拟收藏房间（v3.0）

mythings 是一个本地优先（local-first）的实体物品管理与 3D 收藏应用，用**收集、把玩 3D 闪卡与逛虚拟收藏房间**的乐趣驱动日常物品整理、空间收纳、开封到期提醒与多设备家庭共享。

## 快速开始

- **推荐主入口（桌面端 / 局域网同步 / 本地 3D 建模）**：双击「[启动mythings.cmd](启动mythings.cmd)」，自动查找本机 Python 环境并在 `http://127.0.0.1:47831/` 打开应用。关闭后台服务可双击「[停止mythings.cmd](停止mythings.cmd)」或在「数据与设置」中关闭。
- **手机端安装 / 独立 App**：支持 **PWA 一键添加到主屏幕离线使用**，并内置 Capacitor Android / iOS 原生工程配置与离线系统本地通知调度，详见 [MOBILE.md](MOBILE.md)。
- **纯静态打开**：直接用 Edge 或 Chrome 打开 `index.html`（保留同目录 `app.js`、`style.css`、`0–7.png`、`icons/`）。

## 全功能一览（v1.0 → v3.0）

- **首页智能看板与自然语言查物（v1.3 + v1.6）**：时间问候、今日关注摘要、统计卡片、最近收藏、临期与待办速览；支持**自然语言离线查物**（如「我的蓝色充电宝放在哪里？」「哪些化妆品下个月要过期？」「上次借给朋友的相机还回来了吗？」「卧室里有什么？」）与 Web Speech **语音搜索**。
- **3D 虚拟收藏房间与可视化空间管理（v1.3 + v3.0）**：
  - **2D 空间树与实景标注**：`房间 → 家具 → 抽屉/层板` 多级空间树，支持上传实景照片并点击照片放置坐标锚点，直达子空间或物品闪卡。
  - **3D 虚拟收藏房间**：基于 Three.js 实时渲染专属 3D 家居展柜，真实陈列预制 3D 模型与实拍闪卡立牌，带状态发光指示点、暖木日光 / 赛博暗夜 / 极简画廊三套光照、环绕拖拽缩放与点击展品直达 3D 闪卡。
- **闪卡收集感与 3D 模型（v1.5 + TripoSR）**：4 种镭射材质、立体浮出动效、浅色/深色/自动主题、网格/卡堆滑动/时间轴三视图、自定义收藏册封面、收藏成就徽章墙、手机陀螺仪感应、高清 `900×1320` 分享海报导出，以及本机 TripoSR 单图转 3D（支持阶段进度、取消建模与 GLB 导出）。
- **物品状态、PAO 开封管理与重复备忘（v1.3 + v1.4）**：支持正常/借出（借给谁+归还日）/闲置/已用完/已归档/找不到与位置变更历史时间线；化妆品/药品分别记录包装到期与开封后期限（PAO 3M～24M）自动取较早日期提醒；到期页按紧急度分级并支持一键「已用完/已归还」；重复备忘（日/周/月/年）完成后自动顺延并导出带 `RRULE` 的 `.ics` 日历。
- **数据安全、多设备同步与家庭共享（v1.2 + v2.0 + v2.1）**：
  - IndexedDB 分离式 Blob 存储 + 事务内原子增量更新 + `BroadcastChannel` 多标签页实时同步；
  - 备份导入前严格校验版本/结构/媒体完整性并预览，覆盖恢复前自动保存一键回滚快照；
  - 支持 **WebDAV（坚果云 / Nextcloud / NAS）/ 局域网私有中枢 (`/sync/snapshot`) / 自定义 HTTP** 双向 LWW 时间戳 + 墓碑合并同步；
  - 支持家庭成员归属、私密物品隔离与按全局 `uid` 幂等合并的家庭共享包；
  - 移动端 PWA Service Worker 离线缓存 + Capacitor 系统本地通知调度与触觉反馈。
- **本地 / 云端双模式智能识别（v1.1 + v1.6）**：默认 100% 本地离线 U²-Net 抠图 + MobileNetV2 分类 + Tesseract 中英文 OCR（Worker 持久化复用）；可选配置自定义 OpenAI 兼容视觉接口识别品牌型号与复杂包装（API Key 仅存本机且备份自动脱敏，异常自动回退本地）。

## 开发与测试

需要 Node.js 20+：

```bash
npm ci
npm run build           # 构建前端 bundle (app.js)
npm run build:mobile    # 构建并组装移动端 dist-web/ 包
npm run generate-icons  # 重新生成 icons/icon-192.png & icon-512.png
npm run setup:ai        # 下载并校验 segment.onnx 与 classify.onnx
npm run build:ai        # 重建 ai/offline.js 与 ai/text.js
```

全套自动化测试：

```bash
npm run test:unit       # 16 项 Node 单元测试（OCR、PAO、重复备忘、严格备份、成就、自然语言、同步、家庭共享、3D 房间布局）
npm test                # Edge 基础 UI 与 375px 移动端触控测试
npm run test:features   # v1.2～v3.0 全特性端到端测试（含双窗口并发、备份回滚、空间打点、3D 房间等）
npm run test:ai         # 离线视觉抠图与分类测试
npm run test:label      # 离线中文标签 OCR 自动填写测试
npm run test:3d         # 本机 TripoSR 3D 生成测试（需先启动本地服务）
python -m unittest discover -s local3d -p "test_*.py" -v  # 本地服务安全、静态托管与 /sync/snapshot 测试
```

### 核心模块结构

- `main.js` — 应用入口、首页看板、收藏册三视图、状态与表单协调
- `src/db.js` — IndexedDB 分离式 Blob 存储、事务内原子增量更新、跨标签页同步与回滚快照
- `src/backup.js` — 严格备份校验、恢复预览、合并/覆盖恢复与 `.ics` 日历生成
- `src/sync.js` — LWW 双向多设备同步引擎（WebDAV / 局域网中枢 / 自定义 HTTP）
- `src/family.js` — 家庭成员管理、私密隔离与幂等家庭共享包合并
- `src/spaces.js` — 多级空间树、实景照片打点标注与 3D 房间切换入口
- `src/room3d.js` — Three.js 交互式 3D 虚拟收藏房间引擎（展柜、微型模型、闪卡立牌、射线拾取）
- `src/viewer.js` — 闪卡 3D 详情弹窗、状态/PAO/位置历史、陀螺仪与海报导出
- `src/poster.js` / `src/gyro.js` / `src/achievements.js` — 高清海报导出、陀螺仪倾角驱动、成就系统
- `src/nlsearch.js` / `src/voice.js` / `src/cloudai.js` — 离线自然语言查物、语音搜索、云端视觉增强识别
- `src/native.js` / `src/notify.js` — PWA 安装、Service Worker、Capacitor 原生通知调度与触觉反馈
- `src/settings.js` / `src/local3d.js` / `src/utils.js` — 数据与设置中心、本机 3D 服务桥接与通用工具
- `models.js` / `recognition.js` / `label.js` — Three.js 预制模型、离线 ONNX 视觉与 Tesseract OCR
- `local3d/server.py` / `local3d/generate.py` — 跨平台本地静态托管、`/sync/snapshot` 局域网同步与 TripoSR 推理服务
