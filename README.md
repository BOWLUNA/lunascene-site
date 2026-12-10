# 月幕 LunaScene

The static product homepage for [lunascene.bowluna.com](https://lunascene.bowluna.com), served from the repository root by GitHub Pages. The BOWLUNA studio site is [bowluna.com](https://bowluna.com).

## 正式上线版 · v0.1.0-rc.1

This site presents `v0.1.0-rc.1`, the current release of LunaScene: a source-available AI image and video canvas with your own compute. One endless canvas holds ComfyUI workflows, images, video, and parameters; you can attach GPUs you own or rent, recover renders by their task receipt, and drive the app through personal MCP or the CLI.

本页对应 `v0.1.0-rc.1` 正式上线版：自主算力的 AI 影像画布（源码公开，非 OSI 开源许可）。一张无限画布组织 ComfyUI 工作流、图片、视频与参数，连接自有或任意租来的 GPU 实例，凭回执取回成片，并支持个人 MCP 与 CLI。

- 发行页 · Release: <https://github.com/BOWLUNA/LunaScene/releases/tag/v0.1.0-rc.1>
- 文档 · Docs: [OVERVIEW](https://github.com/BOWLUNA/LunaScene/blob/main/docs/guide/OVERVIEW.md) / [OVERVIEW.en](https://github.com/BOWLUNA/LunaScene/blob/main/docs/guide/OVERVIEW.en.md)
- 为什么选月幕 · Why: [WHY](https://github.com/BOWLUNA/LunaScene/blob/main/docs/guide/WHY.md) / [WHY.en](https://github.com/BOWLUNA/LunaScene/blob/main/docs/guide/WHY.en.md)

Supported platforms and SHA-256 are listed on the release page. The client roadmap (Windows, Linux, macOS, Android, iOS, HarmonyOS, Xinchuang platforms, mini-programs) is described in the homepage 「为什么」 section; not every client has shipped.

支持平台与 SHA-256 以发行页为准。客户端路线覆盖（Windows、Linux、macOS、Android、iOS、鸿蒙、信创与小程序）见首页「为什么」板块，尚未全部交付。

LunaScene’s original software is licensed under [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0): free for personal and noncommercial use. Third-party components and models are covered by their own licenses.

月幕自研软件采用 [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) 许可，个人与非商业使用免费；第三方组件和模型适用各自的许可。

## Preview locally

```sh
python3 -m http.server --bind 127.0.0.1 8080
```

Open `http://127.0.0.1:8080/`. The page is a sequence of chapters (opening, roadmap, canvas, compute, receipt, agent, workflow, why). Scrolling stays native: the wheel, keyboard, and chapter index move the document. GSAP ScrollTrigger (`assets/gsap/`, self-hosted, no build step) pins the hero on wide screens and scrubs the moon from crescent to full, pins the workflow while its three steps advance, and drifts layers at different rates.

Hero parallax is a small standalone module (`assets/parallax.js`) driven by `[data-parallax]` / `[data-parallax-layer]` attributes: each layer declares its own `data-speed` and optional `data-drift-x`, plus `data-pointer` for a subtle mouse follow on fine pointers. On touch and on reduced motion the timeline is skipped and the layers stay at rest, so the static composition has to look right on its own. A timeline plays the opening fade and the platform marquee. The marquee lists the planned clients; Linux x64 is marked as the current release and the others as planned, next to the line that says the roadmap has not all shipped. The page starts in Chinese on a fresh visit and remembers the selected language when browser storage is available; the language switch also updates `og:title`, `og:description`, `og:locale` and the Chinese/English docs links. With reduced motion enabled it shows a static full moon, skips entrance, reveal, pin, and marquee motion, and lays the platform list out as a wrapping row.

The Instrument Serif webfont is distributed under the [SIL Open Font License](assets/instrument-serif-OFL.txt). The Open Graph image lives at `assets/social-preview.png` (1280×640).
