# 月幕 LunaScene

The static product homepage for [lunascene.bowluna.com](https://lunascene.bowluna.com), served from the repository root by GitHub Pages. The BOWLUNA studio site is [bowluna.com](https://bowluna.com).

## 版本状态 · Release status

LunaScene is an AI image and video canvas for GPUs you own or rent. One endless canvas holds ComfyUI workflows, images, video, and parameters. You can recover renders by their task receipts and drive the app through personal MCP or the CLI.

月幕是一款自主算力的 AI 影像画布。一张无限画布组织 ComfyUI 工作流、图片、视频与参数，连接自有或租用的 GPU，凭回执取回成片，并支持个人 MCP 与 CLI。

[Linux x64 standard runtime v0.1.0-rc.1](https://lunascene.bowluna.com/downloads/v0.1.0-rc.1/LunaScene-0.1.0-rc.1-runtime.tar.gz) · [SHA256SUMS.txt](https://lunascene.bowluna.com/downloads/v0.1.0-rc.1/SHA256SUMS.txt) · [Start guide](https://lunascene.bowluna.com/guide/en/) · [中文启动指南](https://lunascene.bowluna.com/guide/)

Save both files in an empty directory. Verify the archive before extraction with `sha256sum -c SHA256SUMS.txt`. The guide covers starting and stopping the workbench with Node.js 22.22.0.

请把 Linux x64 标准运行包和校验文件放在同一个空目录，用 `sha256sum -c SHA256SUMS.txt` 核验后再解压。指南说明如何使用 Node.js 22.22.0 启动和停止本机工作台。

Open native ComfyUI from the local workbench. If Manager runs on another computer, configure SSH port forwarding first. The remote HTTPS page cannot open the native editor directly. Forward the Manager port and the configured native relay ports to matching local ports.

从本机工作台打开原生 ComfyUI。管理端在另一台电脑上时，需先配置 SSH 端口转发。远程 HTTPS 页面无法直接打开原生界面。管理端端口和配置的原生中转端口均需转发到本机同号端口。

The homepage includes the feature overview at `/#features` and the workflow at `/#workflow`. The client roadmap at `/#platforms` covers Windows, Linux, macOS, Android, iOS, HarmonyOS, Xinchuang platforms, and mini-programs.

首页 `/#features` 介绍功能，`/#workflow` 展示使用流程。`/#platforms` 查看 Windows、Linux、macOS、Android、iOS、鸿蒙、信创与小程序的客户端路线。

LunaScene’s original software is licensed under [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0): free for personal and noncommercial use. Third-party components and models are covered by their own licenses.

月幕自研软件采用 [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) 许可，个人与非商业使用免费。第三方组件和模型适用各自的许可。

## Preview locally

Run `node --test _tests/release.test.mjs` to check the runtime digest, public links and bilingual commands.

```sh
python3 -m http.server --bind 127.0.0.1 8080
```

Open `http://127.0.0.1:8080/` for the homepage, `/guide/` and `/guide/en/` for the guides, or `/404.html` for the error page. The homepage covers the opening, roadmap, canvas, compute, receipt, agent, workflow, release status, and why. The wheel, keyboard, and chapter index move the document. GSAP ScrollTrigger (`assets/gsap/`, self-hosted, no build step) pins the hero on wide screens and scrubs the moon from crescent to full, pins the workflow while its three steps advance, and drifts layers at different rates.

Hero parallax is a small standalone module (`assets/parallax.js`) driven by `[data-parallax]` / `[data-parallax-layer]` attributes. Each layer declares its own `data-speed` and optional `data-drift-x`, plus `data-pointer` for a subtle mouse follow on fine pointers. On touch and on reduced motion the timeline is skipped and the layers stay at rest. A timeline plays the opening fade and the platform marquee. The marquee marks Linux x64 as available for RC1 and the other clients as planned. The page starts in Chinese on a fresh visit and remembers the selected language when browser storage is available. The language switch also updates the page title and description, and the Open Graph and Twitter title and description. With reduced motion enabled it shows a static full moon, skips entrance, reveal, pin, and marquee motion, and lays the platform list out as a wrapping row.

The sun and moon control switches between the graphite and warm ivory themes. The site starts in graphite and remembers the theme across the homepage, both guides and the 404 page when browser storage is available. The control remains usable when the browser blocks storage.

The Instrument Serif webfont is distributed under the [SIL Open Font License](assets/instrument-serif-OFL.txt). The Open Graph image lives at `assets/social-preview.png` (1280×640).
