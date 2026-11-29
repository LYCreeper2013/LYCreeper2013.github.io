# Kernel-Web

KKMCL（Kernel Key Launcher）官网，拆成了多个页面，每个页面一个 HTML 文件。

纯静态、零依赖：双击 `index.html` 就能在本地翻页，不需要起任何服务器。

## 页面

| 文件 | 内容 |
|------|------|
| `index.html` | 首页：Hero、6 项功能预览、一张截图、快速开始 |
| `features.html` | 完整功能列表（12 项） |
| `gallery.html` | 截图页，5 个标签切换（个性化 / 自定义主页 / 联机 / 下载 / 鸣谢） |
| `kernel.html` | Kernel 素材文件夹说明 + 目录树 |
| `changelog.html` | 版本历史（v1.2.0 / v1.1.0） |
| `download.html` | 下载：Windows / macOS / Linux + 上手前确认事项 |
| `faq.html` | 常见问题（8 条） |

## 目录

```
Kernel-Web/
├── index.html
├── features.html
├── gallery.html
├── kernel.html
├── changelog.html
├── download.html
├── faq.html
├── KKMCL.ico             站点图标（favicon 直接用它）
├── assets/
│   ├── style.css          共用样式（配色变量在 :root）
│   ├── app.js             导航、版本号、截图切换、入场动画
│   ├── icon.png           从 KKMCL.ico 导出的 48×48 PNG，页头 / 页脚用
│   └── shots/*.png        5 张界面截图
└── README.md
```

所有链接和资源都是相对路径，整个目录拷到哪里都能直接打开。

## 图标

- 浏览器标签页图标：`KKMCL.ico`（7 个页面都写了 `<link rel="icon">`、`shortcut icon` 和 `apple-touch-icon`）
- 页头 / 页脚的小图标：`assets/icon.png`，是从 `KKMCL.ico` 里取 48×48 那帧转的 PNG（因为 ico 直接放进 `<img>` 有的浏览器会取错尺寸）

换图标时把新的 `KKMCL.ico` 放到根目录覆盖即可；如果新 ico 尺寸大于 48，建议重新导出一份 `assets/icon.png`，页头会更清楚：

```powershell
Add-Type -AssemblyName System.Drawing
$ico = New-Object System.Drawing.Icon('F:\Kernel-Web\KKMCL.ico', 256, 256)
$ico.ToBitmap().Save('F:\Kernel-Web\assets\icon.png', [System.Drawing.Imaging.ImageFormat]::Png)
```

## 部署

| 方式 | 做法 |
|------|------|
| GitHub Pages | 整个目录推到仓库根，Settings → Pages → 分支 `main` / `/ (root)`，首页自动是 `index.html` |
| 任意静态托管 | 上传整个目录（Vercel / Netlify / Cloudflare Pages / 对象存储） |
| 本地看 | 双击 `index.html` |

## 改内容

- **导航**：7 个页面共用同一份导航，改的时候每个 HTML 都要改（搜 `class="nav"`）；`class="on"` 标记当前页。
- **版本号**：搜 `latestVersion`。页面会自动请求 GitHub 最新 release 覆盖它，拿不到就用 HTML 里的值。
- **截图**：换 `assets/shots/` 里同名文件即可；加一张要同时改 `gallery.html` 的按钮和 `assets/app.js` 里的 `captions`。
- **配色**：`assets/style.css` 里 `--acc` / `--acc-dk` / `--acc-soft`。
- **功能卡片**：在 `features.html` 里复制一段 `<article class="card">`，图标是内联 SVG。
- **下载链接**：全部指向 `releases/latest`，发新版不用改。

页面上「已知问题」保留了加载器版本列表未修好的说明，修好后记得删掉那条。