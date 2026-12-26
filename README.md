# mythings 本地原型

用 Edge 或 Chrome 打开 index.html，保留同目录的 app.js、style.css 和 0–7.png。点击示例卡，拖动模型查看不同角度。页脚可清除示例，编辑保存过的卡会保留。

添加物品时可选一个预制模型，或用设备的图片选择器添加照片。照片在本地缩放到最长边 1400 像素以内。选模型会替换照片。记录仅存当前浏览器的 IndexedDB，清理浏览器数据可能导致丢失，请另存重要原件。到期页显示 30 天内及已过期的物品。备忘可记录计划时间，暂不发送系统通知。

## 开发

用 Node.js 22 运行 npm ci，再用 npm run build 将 main.js 和 models.js 构建到 app.js。修改模型后运行 npm run preview-models 重绘静态缩略图。npm test 通过本机 Edge 的临时浏览器环境验证上传、刷新、搜索、编辑、备忘和清除示例。实机相机和手机触控仍需验证。

## 下一步验证

使用同一件实物的正面和背面照片测试单图建模。只提交正面，背面用来对照，记录形状错误、耗时、模型大小和单次费用。模型生成失败时保留照片卡。接入前需决定第三方照片处理方式，服务密钥只保存在服务端。

## 闪卡交互

从收藏册点开卡片，拖动正面模型可旋转，轻点正面或按下翻面按钮可查看背面的日期、位置和关联备忘。在背面编辑物品可切换虹彩、冰晶、玫瑰与黑金材质。保存新卡会触发入册扫光。开启系统的减少动态效果选项后，卡片直接切换正反面，仍可手动旋转模型。

测试使用 Edge 桌面与模拟触控环境。运行 npm test 可生成 check.png、front.png、back.png 和 mobile.png 四张预览图。

## v0.3 本地照片识别

打开 index.html 后选「添加物品 → 拍照或选择照片」。设备支持时可以从系统图片选择器调用相机。首次选图时页面按需载入同目录 ai/offline.js（约 40 MB），无需联网。浏览器在后台提取显著主体并识别物品大类。透明素材直接使用已有透明通道。选择「原图」或「抠图」预览，再填写位置并核对名称和分类。保存后可从卡片背面编辑、切换图片或重新识别。原图选项保存的是最长边 1400 像素的本地压缩副本，重要原件请另存。模型处理期间可直接保存当前状态，识别结果不会在保存后回写。

优先使用背景简洁、主体居中的单件物品照片。识别覆盖部分常见物品，可能误判，不识别具体药名、规格或日期。未识别时可手动填写。抠图是透明二维图片。没有调用云端服务或生成三维模型。

开发时运行 npm run build:ai 可用 ai/ 下的两个 ONNX 文件与 worker.js 重建离线包，npm run build 构建界面。npm run test:ai 在 Edge 中离线测试，使用项目内模型渲染图加渐变背景合成样本，覆盖抠图、手动覆盖名称、保存与原图切换、模型不可用时的手动保存。

### 模型来源

- [U²-Net 小型模型](https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2netp.onnx) 存为 ai/segment.onnx
- [MobileNet V2](https://media.githubusercontent.com/media/onnx/models/main/validated/vision/classification/mobilenet/model/mobilenetv2-12.onnx) 存为 ai/classify.onnx
- 推理由 onnxruntime-web 1.20.1 在浏览器 Worker 中执行。模型校验值见 ai/build.cjs。

## 拍照自动填写与可选日期

添加物品时可选择拍照或导入相册照片。浏览器会在本机读取中英文标签，并结合主体和场景识别建议名称、分类与位置。清晰的「存放位置」标签优先，简单场景只尝试识别书柜、衣柜、冰箱等大致位置。层数和房间请核对。无法判断时手动补充名称和位置。

购买和到期日期都可留空。明确标注的完整日期可自动带入，日期区会展开供核对。未标注日期、生产日期和照片拍摄时间不会自动当作购买日期。识别可能出错，尤其注意核对包装日期。手动修改的字段不会被识别结果覆盖。

离线文件 ai/text.js 包含 Tesseract.js 的 LSTM 核心和 chi_sim、eng 语言数据。npm run build:ai 同时重建视觉和文字识别包。npm run test:label 用合成中文标签验证自动填写及删除日期后保存。

## 照片转 3D（本机 Windows 版）

双击「启动mythings.cmd」，它会在本机启动轻量 Python 服务，并用默认浏览器打开 index.html。使用保存物品时的同一浏览器和配置文件，避免因浏览器不同而看不到原有数据。已启动服务时可直接刷新原页面。

1. 用画面中只有一件物品、光线均匀、主体完整的照片建卡，建议等抠图完成后保存。现有照片卡也可以直接打开。
2. 点开照片卡，按「生成 3D」。程序优先使用抠图，无抠图时使用原照片的本地压缩副本。每次只生成一件，等待期间可关卡片，保持网页打开。
3. 完成后拖动旋转，点「查看照片」对照，或下载 GLB。生成结果保存在同一浏览器的 IndexedDB 中。替换照片或更换抠图后，旧模型会失效。已有的预制模型仍可直接旋转。

单图重建的遮挡部分和背面由模型推测，复杂文字、镜面、透明或纤细物品可能失真。请保留照片。建议重要模型额外下载备份。

### 本机服务

服务只接受发往 127.0.0.1:47831 的本地建模请求。关闭网页后服务仍在后台等待，不常驻加载模型。实际推理由子进程执行，结束后释放显存。照片经本机回环传输，不发送至云端。启动脚本使用本机 D:\miniconda 环境。服务运行时，npm run test:3d 会用独立测试浏览器建卡，真实生成模型并测试下载、切换、刷新和旋转。

- [TripoSR 源码](https://github.com/VAST-AI-Research/TripoSR) 的本地适配版放在 local3d/tsr，许可证见 local3d/LICENSE-TripoSR。使用本地 DINO 配置、PyMCubes 等值面提取与权重只读加载。
- [模型权重](https://huggingface.co/stabilityai/TripoSR/resolve/main/model.ckpt) 位于 local3d/model.ckpt，SHA256 为 429e2c6b22a0923967459de24d67f05962b235f79cde6b032aa7ed2ffcd970ee。权重与 local3d/deps 均未纳入 Git。
- 当前环境为 Python 3.11 和 PyTorch 2.5.1+cu121。重装本项目的额外依赖可使用 python -m pip install --no-deps --target local3d/deps -r local3d/requirements.txt。基础环境需要 torch、numpy、scipy、Pillow、PyYAML、regex、requests、tqdm、filelock 和 fsspec。
