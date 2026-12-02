# 月幕 LunaScene

The static product homepage for [lunascene.bowluna.com](https://lunascene.bowluna.com), served from the repository root by GitHub Pages. The BOWLUNA studio site is [bowluna.com](https://bowluna.com).

## Product preview · 产品预览

The Alpha preview connects to one configured ComfyUI instance. The workflow illustration shows how to submit a workflow from the canvas and review its available outputs in the project.

Alpha 预览连接一台已配置的 ComfyUI 实例。首页示意展示如何从画布提交工作流，并在项目中查看可用结果。

LunaScene’s original software is licensed under [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0). Third-party components and models are covered by their own licenses.

月幕自研软件采用 [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) 许可。第三方组件和模型适用各自的许可。

## Preview locally

```sh
python3 -m http.server --bind 127.0.0.1 8080
```

Open `http://127.0.0.1:8080/`. Use the phase controls to inspect individual phases. When the hero fits the viewport, scrolling through it also advances the moon. The page starts in Chinese on a fresh visit and remembers the selected language when browser storage is available. With reduced motion enabled it shows a static full moon.

The Instrument Serif webfont is distributed under the [SIL Open Font License](assets/instrument-serif-OFL.txt).
