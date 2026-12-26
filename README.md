# mythings · 本地收藏卡与离线 3D 物品管理（v1.3）

mythings 是一个本地优先（local-first）的实体物品 3D 闪卡收藏与空间管理应用，支持独立首页看板、可视化空间树与实景照片打点、物品状态与位置变更历史、多标签页并发安全同步、严格备份恢复与自动回滚、离线视觉抠图与 OCR，以及本机 TripoSR 单图转 3D 建模。

## 快速开始

- **推荐主入口（稳定存储 + 本地 3D）**：双击「[启动mythings.cmd](启动mythings.cmd)」，自动查找 Python 环境并在 `http://127.0.0.1:47831/` 打开页面。关闭后台服务可双击「[停止mythings.cmd](停止mythings.cmd)」或在页面「数据与设置」中关闭。
- **纯静态打开**：直接用 Edge 或 Chrome 打开 `index.html`（保留同目录 `app.js`、`style.css` 和 `0–7.png`）。若此前曾在 `file://` 录入数据并切换至 `127.0.0.1:47831`，可点击页面顶部的迁移提示一键导出/导入迁移包。

## 核心功能

- **独立首页看板**：时间问候、今日关注计数、全局快速搜索、全部物品/即将过期/待办统计卡片、最近收藏闪卡、临期提醒、待办备忘、借出/遗失关注及空间快捷入口。
- **可视化空间管理**：支持 `房间 → 家具 → 抽屉/层板` 多级空间树，统计每个区域及子空间的物品数量；可为任意空间上传实景照片并点击照片放置坐标标注点，点击标注直接跳转子空间或打开对应物品 3D 闪卡。
- **物品状态与位置变更历史**：支持正常、借出（记录借给谁与预计归还日）、闲置、已用完、已归档、找不到，结合到期日期自动展示即将过期/已过期提示；每次修改位置自动记录变更时间线并在卡背展示。
- **3D 闪卡与本机 TripoSR 建模**：支持 4 种镭射材质、四元数旋转、滚轮/双指/按钮缩放、重置视角与键盘方向键控制；支持照片离线抠图/识别、OCR 标签与 `YYYY-MM` 到期日期解析，以及本机 TripoSR 建模（带实时阶段进度与取消能力）。
- **数据安全与多窗口一致性**：IndexedDB 采用分离式 Blob 存储 + 事务内原子增量更新 + `BroadcastChannel`/聚焦跨标签页同步，多窗口并发操作不再覆盖彼此数据；备份导入前严格校验版本、结构与媒体完整性并展示恢复预览，覆盖恢复前自动保存一键回滚快照。

## 开发与测试

需要 Node.js 20+：

```bash
npm ci
npm run build         # 将 main.js 与 src/ 构建为 app.js
npm run setup:ai      # 下载并校验 segment.onnx (U2-Net) 与 classify.onnx (MobileNetV2)
npm run build:ai      # 重建 ai/offline.js 与 ai/text.js
npm run preview-models # 重绘 0-7.png 静态缩略图
```

运行测试：

```bash
npm run test:unit     # Node 单元测试（OCR、工具函数、空间树、严格备份校验、ICS）
npm test              # Edge 浏览器基础 UI 与触控测试
npm run test:features # v1.2/v1.3 全特性测试（多窗口并发、异常备份拦截与回滚、首页、空间打点、状态与历史）
npm run test:ai       # 离线视觉抠图与分类测试（需先 build:ai）
npm run test:label    # 离线中文标签 OCR 自动填写测试（需先 build:ai）
npm run test:3d       # 本地 TripoSR 3D 生成测试（需先启动本地服务）
python -m unittest discover -s local3d -p "test_*.py" -v  # 本地服务安全与接口测试
```

### 目录结构

- `main.js` — 应用入口、首页看板、收藏册、状态流与跨标签页同步
- `src/utils.js` — 通用工具、状态/空间树辅助函数、日期与缩略图处理
- `src/db.js` — IndexedDB 分离式 Blob 存储、事务内原子更新、跨标签页同步与回滚快照
- `src/backup.js` — 严格备份校验、预览摘要、合并/覆盖恢复与 `.ics` 导出
- `src/spaces.js` — 层级空间树管理、实景照片上传与交互式打点标注
- `src/viewer.js` — 闪卡 3D 详情弹窗、状态/位置历史展示与 GLB 导出
- `src/settings.js` — 数据与设置弹窗（恢复预览、一键回滚、自定义分类、缓存与服务管理）
- `src/local3d.js` — 本地 3D 服务健康检查、进度轮询、取消与关闭接口
- `models.js` — Three.js 预制模型与 GLB 渲染
- `recognition.js` / `label.js` — 离线 ONNX 视觉识别与 Tesseract OCR
- `local3d/server.py` / `local3d/generate.py` — 跨平台本地静态托管与 TripoSR 推理服务
