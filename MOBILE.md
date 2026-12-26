# mythings 移动端安装与独立 App 打包指南（v2.0）

mythings 已同时支持 **PWA 零构建安装到手机桌面** 与 **Capacitor 打包为 Android APK / iOS IPA 原生应用**（含离线系统级本地通知调度与触觉反馈）。

## 方式一：PWA 直接安装到手机（推荐最快体验）

1. 在电脑运行本地服务（支持局域网访问）：
   ```powershell
   $env:MYTHINGS_BIND="0.0.0.0"
   python local3d/server.py
   ```
   （或部署至任意 HTTPS 静态托管，如 Cloudflare Pages / GitHub Pages / 局域网 HTTPS 反向代理）。
2. 手机浏览器访问页面后：
   - **Android Chrome / Edge**：点击顶部或设置中的「安装到主屏幕」即可作为独立全屏 App 离线使用。
   - **iOS Safari**：点击底部分享按钮 →「添加到主屏幕」。

## 方式二：打包 Android / iOS 独立原生安装包（支持关闭 App 后的系统本地通知）

项目已内置 [capacitor.config.json](capacitor.config.json)、原生桥接层 [src/native.js](src/native.js) 与一键打包脚本 [scripts/prepare-mobile.cjs](scripts/prepare-mobile.cjs)。

1. 构建最新前端并组装移动端资源包：
   ```bash
   npm run build
   npm run build:mobile
   ```
   （如需在原生 App 内置离线 AI 抠图与 OCR，先运行 `npm run build:ai` 再运行 `npm run build:mobile`）。

2. 安装 Capacitor CLI 与本地通知/触觉插件（首次执行）：
   ```bash
   npm install -D @capacitor/cli
   npm install @capacitor/core @capacitor/android @capacitor/ios @capacitor/local-notifications @capacitor/haptics
   ```

3. 初始化并同步原生工程：
   ```bash
   npx cap add android   # 生成 Android 工程（需要 Android Studio）
   npx cap add ios       # 生成 iOS 工程（需要 macOS + Xcode）
   npx cap sync
   ```

4. 打开原生 IDE 签名打包或真机调试：
   ```bash
   npx cap open android
   npx cap open ios
   ```

在原生 App 中开启「数据与设置 → 桌面/系统提醒通知」后，mythings 会自动通过 `@capacitor/local-notifications` 将所有物品有效期、PAO 开封到期日、借出归还日和重复备忘注册到手机系统闹钟队列中，即使完全关闭 App 也能准时推送提醒。
