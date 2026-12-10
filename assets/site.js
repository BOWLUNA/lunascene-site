import { createMoon } from './moon.js';
import { setupMotion } from './motion.js';
import { createParallax } from './parallax.js';

const copy = {
  'zh-CN': {
    title: '月幕 LunaScene · AI 影像创作工作台',
    description: '月幕 LunaScene 是自主算力的 AI 影像画布（源码公开）：一张无限画布组织 ComfyUI 工作流、图片与视频，连接自有或租用 GPU，凭回执取回成片，并支持个人 MCP 与 CLI。当前发行 v0.1.0-rc.1。',
    skip: '跳到正文',
    homeLabel: '月幕 LunaScene 首页',
    navLabel: '主导航',
    navFeatures: '功能',
    navWorkflow: '工作流',
    navWhy: '为什么',
    navDocs: '文档',
    navRelease: '发行',
    navGithub: 'GitHub',
    languageLabel: '页面语言',
    heroCategory: '自主算力的 AI 影像画布 · 源码公开',
    heroSlogan: '让平台追着人走，而不是人追着平台走',
    heroDescription: '无限画布组织 ComfyUI 工作流、图片、视频与参数，改一版立刻再跑一版；自有显卡或任意租来的 GPU 实例都能接入，没有显卡的笔记本也能经 SSH 调度多台。',
    heroDownload: '下载 v0.1.0-rc.1',
    heroGithub: 'GitHub',
    heroWorkflow: '看工作流',
    heroScope: '当前发行 v0.1.0-rc.1 提供 Linux x64 运行包；支持平台与 SHA-256 详见发行页。',
    phaseLabel: '月相',
    phaseControls: '选择月相',
    phaseNew: '新月',
    phaseCrescent: '娥眉月',
    phaseQuarter: '上弦月',
    phaseGibbous: '盈凸月',
    phaseFull: '满月',
    phaseNewShort: '新月',
    phaseCrescentShort: '娥眉月',
    phaseQuarterShort: '上弦月',
    phaseGibbousShort: '盈凸月',
    phaseFullShort: '满月',
    phaseHint: '滚动推进月相',
    featuresTitle: '画布、算力、回执与 Agent',
    featuresIntro: '当前发行 v0.1.0-rc.1 的接入与取片已在自备机器与 AutoDL 租用实例上验证；模型与节点仍由你在 ComfyUI 中准备。',
    featureCanvasTitle: '画布与工作流',
    featureCanvasBody: '无限画布组织 ComfyUI 工作流、图片、视频与参数，改一版立刻再跑一版；原生双向同步，随时一键切回原生界面。',
    featureGpuTitle: '自有与租用 GPU 统筹',
    featureGpuBody: '连接自有显卡或任意租来的 GPU 实例（如 AutoDL、云主机），没有显卡的笔记本也能经 SSH 调度多台实例。',
    featureReceiptTitle: '回执取回与离线可续',
    featureReceiptBody: '每次运行生成独立回执，成片自动收录并可按原任务号找回；设备断开后仍可取回已收录成片，项目可导出重绑续编。',
    featureAgentTitle: '个人 MCP 与 CLI 驱动',
    featureAgentBody: '授权范围内由 Agent 直接通过个人 MCP 或 CLI 提交已保存画布，并按回执取回原片。',
    workflowTitle: '从接入算力到凭回执取回',
    workflowSteps: '工作流步骤',
    stepConnect: '接入算力',
    stepGenerate: '改一版再跑一版',
    stepReview: '凭回执取回',
    demoLabel: '流程示意',
    demoInstance: '执行实例',
    demoProject: '回执成片',
    descConnect: '在管理端配对自有显卡或租用的 GPU 实例；经已验证的 SSH 接入后，工作台即可看到该实例上真实运行的 ComfyUI。',
    descGenerate: '在画布上打开工作流、准备素材，改一个输入就再跑一版；随时一键切回原生 ComfyUI 界面继续深调。',
    descReview: '每次运行都有任务回执。成片自动收录，设备断开后仍可按原任务号取回；项目可导出重绑，接着续编。',
    whyTitle: '让平台追着人走，而不是人追着平台走',
    whyIntro: '显卡散在本地、租赁平台和云服务器上时，问题不只是「能不能连上」。月幕在提交前查清哪台机器有这张图要用的模型与节点，再把任务交给合适的设备，让结果回到原来的画布。',
    whyRoadmapLabel: '路线覆盖',
    whyRoadmap: '客户端路线覆盖 Windows、Linux、macOS、Android、iOS、鸿蒙、信创与小程序，尚未全部交付。',
    whyLink: '为什么选月幕',
    footerNavLabel: '站内与仓库入口',
    footerWhy: '为什么选月幕',
    footerDocs: '文档',
    footerRelease: '发行页',
    footerGithub: 'GitHub 仓库',
    menuLabel: '菜单',
    chapterNavLabel: '页面章节',
    chapterOpen: '开场',
    chapterPlatforms: '路线',
    chapterCanvas: '画布',
    chapterCompute: '算力',
    chapterReceipt: '回执',
    chapterAgent: 'Agent',
    chapterWorkflow: '工作流',
    chapterWhy: '为什么',
    statusShipping: '当前发行 · Linux x64',
    statusPlanned: '规划中',
    platformHarmony: '鸿蒙',
    platformXinchuang: '信创',
    platformMini: '小程序',
    studioLabel: '前往 BOWLUNA 网站',
    licenseIntro: '月幕自研软件采用',
    licenseDetails: ' 许可。个人与非商业使用免费；第三方组件和模型适用各自的许可。',
    copyright: 'Copyright (c) 2026 BOWLUNA',
    docsHref: 'https://github.com/BOWLUNA/LunaScene/blob/main/docs/guide/OVERVIEW.md',
    whyHref: 'https://github.com/BOWLUNA/LunaScene/blob/main/docs/guide/WHY.md',
  },
  en: {
    title: 'LunaScene · AI image and video canvas',
    description: 'LunaScene is a source-available AI image and video canvas that runs on compute you own: organize ComfyUI workflows on one endless canvas, attach GPUs you own or rent, recover renders by receipt, and drive it through personal MCP or the CLI. Current release v0.1.0-rc.1.',
    skip: 'Skip to content',
    homeLabel: 'LunaScene home',
    navLabel: 'Main navigation',
    navFeatures: 'Features',
    navWorkflow: 'Workflow',
    navWhy: 'Why',
    navDocs: 'Docs',
    navRelease: 'Release',
    navGithub: 'GitHub',
    languageLabel: 'Page language',
    heroCategory: 'Source-available AI image & video canvas with your own compute',
    heroSlogan: 'Make platforms follow people, not people chase platforms',
    heroDescription: 'One endless canvas for ComfyUI workflows, images, video, and parameters; revise a take and run the next one immediately. Bring your own card or any rented GPU instance; a laptop without a GPU can orchestrate several over SSH.',
    heroDownload: 'Download v0.1.0-rc.1',
    heroGithub: 'GitHub',
    heroWorkflow: 'See the workflow',
    heroScope: 'Current release v0.1.0-rc.1 provides a Linux x64 runtime; supported platforms and SHA-256 are listed on the release page.',
    phaseLabel: 'Lunar phase',
    phaseControls: 'Select a lunar phase',
    phaseNew: 'New moon',
    phaseCrescent: 'Waxing crescent',
    phaseQuarter: 'First quarter',
    phaseGibbous: 'Waxing gibbous',
    phaseFull: 'Full moon',
    phaseNewShort: 'New',
    phaseCrescentShort: 'Crescent',
    phaseQuarterShort: 'Quarter',
    phaseGibbousShort: 'Gibbous',
    phaseFullShort: 'Full',
    phaseHint: 'Scroll through the phases',
    featuresTitle: 'Canvas, compute, receipts, and agents',
    featuresIntro: 'Release v0.1.0-rc.1 has verified attachment and artifact recovery on self-hosted machines and rented AutoDL instances; you still prepare models and nodes in ComfyUI.',
    featureCanvasTitle: 'Canvas and workflows',
    featureCanvasBody: 'An endless canvas holds ComfyUI workflows, images, video, and parameters; revise a take and run the next one. Native two-way sync returns you to the real interface in one click.',
    featureGpuTitle: 'GPUs you own and rent',
    featureGpuBody: 'Attach your own card or any rented GPU instance such as AutoDL or a cloud host; a laptop without a GPU can orchestrate several instances over SSH.',
    featureReceiptTitle: 'Receipts and offline recovery',
    featureReceiptBody: 'Every run issues its own receipt; renders are collected automatically and retrievable by the original task number. Collected renders remain retrievable after a device disconnects, and a project can be exported, rebound, and continued.',
    featureAgentTitle: 'Personal MCP and CLI',
    featureAgentBody: 'Within the scope you authorize, an agent submits a saved canvas through personal MCP or the CLI and fetches the original render by receipt.',
    workflowTitle: 'From attaching compute to recovering the render',
    workflowSteps: 'Workflow steps',
    stepConnect: 'Attach compute',
    stepGenerate: 'Revise and rerun',
    stepReview: 'Recover by receipt',
    demoLabel: 'Workflow illustration',
    demoInstance: 'Execution instance',
    demoProject: 'Receipt and render',
    descConnect: 'Pair a local card or a rented GPU instance from the manager; once attached over verified SSH, the workbench sees the ComfyUI actually running there.',
    descGenerate: 'Open the workflow on the canvas, prepare its assets, change one input and run the next take; switch back to the native ComfyUI interface whenever you want to tune it deeply.',
    descReview: 'Every run carries a task receipt. Renders are collected automatically and stay retrievable by the original task number after a device disconnects; export and rebind the project to continue.',
    whyTitle: 'Make platforms follow people, not people chase platforms',
    whyIntro: 'Once your GPUs are spread across a local machine, a rental platform, and a cloud server, "can I connect" is no longer the question. LunaScene checks which machine holds the models and nodes this graph needs before you submit, hands the task to the right device, and brings the result back to the same canvas.',
    whyRoadmapLabel: 'Roadmap',
    whyRoadmap: 'Client coverage is planned for Windows, Linux, macOS, Android, iOS, HarmonyOS, Xinchuang platforms, and mini-programs; not all of it has shipped.',
    whyLink: 'Why LunaScene',
    footerNavLabel: 'Site and repository links',
    footerWhy: 'Why LunaScene',
    footerDocs: 'Docs',
    footerRelease: 'Release page',
    footerGithub: 'GitHub repository',
    menuLabel: 'Menu',
    chapterNavLabel: 'Page chapters',
    chapterOpen: 'Opening',
    chapterPlatforms: 'Roadmap',
    chapterCanvas: 'Canvas',
    chapterCompute: 'Compute',
    chapterReceipt: 'Receipt',
    chapterAgent: 'Agent',
    chapterWorkflow: 'Workflow',
    chapterWhy: 'Why',
    statusShipping: 'Shipping · Linux x64',
    statusPlanned: 'Planned',
    platformHarmony: 'HarmonyOS',
    platformXinchuang: 'Xinchuang',
    platformMini: 'Mini-programs',
    studioLabel: 'Visit the BOWLUNA website',
    licenseIntro: 'LunaScene’s original software is licensed under',
    licenseDetails: '. It is free for personal and noncommercial use; third-party components and models are covered by their own licenses.',
    copyright: 'Copyright (c) 2026 BOWLUNA',
    docsHref: 'https://github.com/BOWLUNA/LunaScene/blob/main/docs/guide/OVERVIEW.en.md',
    whyHref: 'https://github.com/BOWLUNA/LunaScene/blob/main/docs/guide/WHY.en.md',
  },
};

const fallbackLanguage = 'zh-CN';

function stringsFor(language) {
  return copy[language] ?? copy[fallbackLanguage];
}

function warn(message) {
  console.warn(`[LunaScene] ${message}`);
}

// A missing key must never reach the page as "undefined"; skip it and say so.
function pick(strings, key, origin) {
  const value = strings[key];
  if (typeof value !== 'string' || value === '') {
    warn(`missing copy for "${key}" (${origin})`);
    return null;
  }
  return value;
}

function setMeta(attribute, name, value) {
  const node = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!node) {
    warn(`missing meta ${attribute}="${name}"`);
    return;
  }
  node.setAttribute('content', value);
}

function setupLanguage(onChange) {
  const group = document.querySelector('[data-languages]');
  const buttons = [...group.querySelectorAll('[data-language]')];
  const textNodes = document.querySelectorAll('[data-copy]');
  const labels = document.querySelectorAll('[data-label]');
  const hrefs = document.querySelectorAll('[data-href]');
  const storageKey = 'lunascene-language';

  function select(language) {
    const strings = copy[language];
    if (!strings) {
      warn(`unknown language table "${language}"`);
      return;
    }
    const title = pick(strings, 'title', language);
    const description = pick(strings, 'description', language);

    document.documentElement.lang = language;
    if (title) document.title = title;
    if (description) setMeta('name', 'description', description);
    if (title) setMeta('property', 'og:title', title);
    if (description) setMeta('property', 'og:description', description);
    if (title) setMeta('name', 'twitter:title', title);
    if (description) setMeta('name', 'twitter:description', description);
    setMeta('property', 'og:locale', language === 'en' ? 'en_US' : 'zh_CN');

    textNodes.forEach(node => {
      const value = pick(strings, node.dataset.copy, 'data-copy');
      if (value) node.textContent = value;
    });
    labels.forEach(node => {
      const value = pick(strings, node.dataset.label, 'data-label');
      if (value) node.setAttribute('aria-label', value);
    });
    hrefs.forEach(node => {
      const value = pick(strings, node.dataset.href, 'data-href');
      if (value) node.setAttribute('href', value);
    });
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    onChange();
  }

  let language = fallbackLanguage;
  try {
    if (localStorage.getItem(storageKey) === 'en') language = 'en';
  } catch {
    // The switch also works when browser storage is unavailable.
  }
  if (language !== fallbackLanguage) select(language);
  group.addEventListener('click', event => {
    const button = event.target.closest('[data-language]');
    if (!button) return;
    select(button.dataset.language);
    try { localStorage.setItem(storageKey, button.dataset.language); } catch { /* Optional persistence. */ }
  });
  group.hidden = false;
}

function setupWorkflow() {
  const workflow = document.querySelector('[data-workflow]');
  const tabList = workflow.querySelector('[data-workflow-tabs]');
  const tabs = [...tabList.querySelectorAll('[data-step]')];
  const panels = [...workflow.querySelectorAll('[data-panel]')];
  const demo = workflow.querySelector('[data-workflow-demo]');

  function select(tab) {
    const step = tab.dataset.step;
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== step; });
    demo.dataset.activeStep = step;
  }

  function activate(tab) {
    if (tab.hash !== window.location.hash) window.history.pushState(null, '', tab.hash);
    select(tab);
  }

  function selectFromLocation() {
    const tab = tabs.find(item => item.hash === window.location.hash);
    select(tab ?? tabs[0]);
    if (tab && !window.__lunasceneWorkflowScroll) document.getElementById(tab.hash.slice(1)).scrollIntoView();
  }

  tabList.setAttribute('role', 'tablist');
  tabList.setAttribute('aria-orientation', 'vertical');
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      activate(tab);
      window.__lunasceneWorkflowScroll?.(tab.dataset.step);
    });
    tab.addEventListener('keydown', event => {
      let next;
      switch (event.key) {
        case 'ArrowDown': next = (index + 1) % tabs.length; break;
        case 'ArrowUp': next = (index + tabs.length - 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        case ' ': next = index; break;
        default: return;
      }
      event.preventDefault();
      activate(tabs[next]);
      tabs[next].focus();
    });
  });
  window.addEventListener('hashchange', selectFromLocation);
  workflow.__selectStep = (name) => {
    const tab = tabs.find(item => item.dataset.step === name);
    if (tab && tab.getAttribute('aria-selected') !== 'true') select(tab);
  };
  selectFromLocation();
}

const phases = [0, 0.14, 0.5, 0.75, 1];
const phaseNames = ['phaseNew', 'phaseCrescent', 'phaseQuarter', 'phaseGibbous', 'phaseFull'];
const openingPhase = phases[1];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const phaseCaption = document.querySelector('[data-current-phase]');
const phaseName = phaseCaption.querySelector('[data-phase-name]');

function translatePhase() {
  const strings = stringsFor(document.documentElement.lang);
  const key = phaseNames[phaseCaption.dataset.currentPhase];
  const value = pick(strings, key, 'phase caption');
  if (value) phaseName.textContent = value;
}

function setupMoon() {
  if (typeof ResizeObserver !== 'function' || typeof IntersectionObserver !== 'function' || typeof window.matchMedia !== 'function') return;

  const hero = document.querySelector('[data-hero]');
  const pin = hero.querySelector('[data-hero-pin]');
  const header = document.querySelector('[data-site-header]');
  const figure = hero.querySelector('[data-moon-figure]');
  const canvas = figure.querySelector('[data-moon]');
  const rail = hero.querySelector('[data-phases]');
  const buttons = [...rail.querySelectorAll('[data-phase]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 760px), (pointer: coarse)');
  if (typeof reduced.addEventListener !== 'function') return;

  let renderer;
  let visible = true;
  let pinned = false;
  let drivenProgress = null;
  let animationFrame = 0;
  let needResize = true;
  let start = 0;
  let distance = 1;
  let phase = openingPhase;
  let flowPhase = openingPhase;
  let lastPaint = 0;
  let elapsed = 0;
  let breatheUntil = 0;
  let activePhase = 1;
  let railPosition = 25;
  let showNewMoon = false;
  let pointerX = 0;
  let pointerY = 0;
  let drawnX = 0;
  let drawnY = 0;

  function updateRail(currentPhase) {
    const upper = phases.findIndex(stop => stop >= currentPhase);
    const between = upper === 0 ? 0 : (currentPhase - phases[upper - 1]) / (phases[upper] - phases[upper - 1]);
    const position = Math.max(0, upper - 1 + between) * 25;
    if (Math.abs(position - railPosition) > 0.05 || (currentPhase === 1 && railPosition !== 100)) {
      railPosition = position;
      rail.style.setProperty('--phase-progress', `${position}%`);
    }

    const index = currentPhase >= 0.99 ? 4 : currentPhase > 0.55 ? 3 : currentPhase >= 0.45 ? 2 : currentPhase > 0.03 ? 1 : 0;
    if (activePhase === index) return;
    buttons[activePhase].setAttribute('aria-pressed', 'false');
    buttons[index].setAttribute('aria-pressed', 'true');
    activePhase = index;
    phaseCaption.dataset.currentPhase = String(index);
    translatePhase();
  }

  function requestPaint(breathe = false) {
    if (!renderer || reduced.matches || !visible || document.hidden) return;
    if (breathe) breatheUntil = performance.now() + 3500;
    if (!animationFrame) animationFrame = requestAnimationFrame(paint);
  }

  function stopPainting() {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  hero.__setMoonProgress = (progress) => {
    drivenProgress = progress;
    visible = true;
    requestPaint(true);
  };

  function measure() {
    if (!renderer || reduced.matches) return;
    if (hero.__gsapDrivesPhase) {
      pinned = false;
      hero.classList.remove('is-pinned');
      needResize = true;
      requestPaint();
      return;
    }

    const fits = pin.offsetHeight + header.offsetHeight <= document.documentElement.clientHeight;
    if (pinned && !fits) flowPhase = phase;
    pinned = fits;
    hero.classList.toggle('is-pinned', pinned);
    if (pinned) {
      start = window.scrollY + hero.getBoundingClientRect().top - header.offsetHeight;
      distance = Math.max(1, hero.offsetHeight - pin.offsetHeight);
    }
    needResize = true;
    requestPaint();
  }

  function paint(now) {
    animationFrame = 0;
    const frameInterval = compact.matches ? 32 : 16;
    if (!needResize && now - lastPaint < frameInterval - 1) {
      requestPaint();
      return;
    }
    const delta = lastPaint ? Math.min(now - lastPaint, 50) : frameInterval;
    const easing = 1 - Math.exp(-delta / 75);
    const driving = pinned || drivenProgress != null;
    const scroll = drivenProgress == null
      ? (pinned ? clamp((window.scrollY - start) / distance, 0, 1) : 0)
      : drivenProgress;
    const complete = scroll > 0.997;
    if (scroll > 0.003) showNewMoon = false;
    let targetPhase = flowPhase;
    if (driving) targetPhase = showNewMoon ? 0 : openingPhase + scroll * (1 - openingPhase);
    if (complete) targetPhase = 1;
    const phaseDelta = targetPhase - phase;
    phase = complete || Math.abs(phaseDelta) < 0.001 ? targetPhase : phase + phaseDelta * easing;
    drawnX += (pointerX - drawnX) * easing;
    drawnY += (pointerY - drawnY) * easing;
    if (needResize) {
      renderer.resize({ compact: compact.matches, pixelRatio: window.devicePixelRatio });
      needResize = false;
    }
    elapsed += delta / 1000;
    renderer.draw(phase, elapsed, drawnX, drawnY);
    figure.classList.add('has-canvas');
    updateRail(pinned || drivenProgress != null ? phase : flowPhase);
    lastPaint = now;
    const moving = Math.abs(phase - targetPhase) >= 0.001;
    const followingPointer = Math.abs(drawnX - pointerX) > 0.01 || Math.abs(drawnY - pointerY) > 0.01;
    if (moving || followingPointer || now < breatheUntil) requestPaint();
  }

  function syncMotion() {
    if (!reduced.matches && renderer === undefined) renderer = createMoon(canvas);
    const interactive = Boolean(renderer) && !reduced.matches;
    hero.classList.toggle('is-interactive', interactive);
    rail.hidden = !interactive;
    if (interactive) {
      measure();
      requestPaint(true);
    } else {
      pinned = false;
      hero.classList.remove('is-pinned');
      stopPainting();
      figure.classList.remove('has-canvas');
    }
  }

  rail.addEventListener('click', event => {
    const button = event.target.closest('[data-phase]');
    if (!button) return;
    const next = Number(button.dataset.phase);
    if (hero.__gsapDrivesPhase && window.__lunasceneMoonScroll) {
      showNewMoon = next === 0;
      window.__lunasceneMoonScroll(next);
    } else if (pinned) {
      showNewMoon = next === 0;
      const scroll = clamp((next - openingPhase) / (1 - openingPhase), 0, 1);
      window.scrollTo(0, start + distance * scroll);
    } else {
      flowPhase = next;
      updateRail(flowPhase);
      const { top, bottom } = button.getBoundingClientRect();
      if (top < header.offsetHeight || bottom > document.documentElement.clientHeight) {
        button.scrollIntoView({ block: 'nearest' });
      }
    }
    requestPaint(true);
  });

  figure.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reduced.matches) return;
    const { left, top, width, height } = figure.getBoundingClientRect();
    pointerX = clamp(2 * (event.clientX - left) / width - 1, -1, 1);
    pointerY = clamp(2 * (event.clientY - top) / height - 1, -1, 1);
    requestPaint(true);
  });
  figure.addEventListener('pointerleave', () => {
    pointerX = 0;
    pointerY = 0;
    requestPaint();
  });
  window.addEventListener('scroll', () => requestPaint(true), { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('pagehide', stopPainting);
  window.addEventListener('pageshow', measure);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopPainting();
    else requestPaint();
  });
  reduced.addEventListener('change', syncMotion);
  compact.addEventListener('change', measure);

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) requestPaint();
    else stopPainting();
  });
  visibility.observe(figure);
  const resize = new ResizeObserver(measure);
  resize.observe(figure);
  resize.observe(pin);
  syncMotion();
}

function setupMenu() {
  const header = document.querySelector('[data-site-header]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('#site-nav');
  if (!header || !toggle || !nav) return;

  function closeMenu() {
    header.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    if (open && window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.gsap.fromTo(nav, { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    }
  });
  header.addEventListener('click', event => {
    if (event.target.closest('.site-nav a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (!header.classList.contains('is-open') || header.contains(event.target)) return;
    closeMenu();
  });
}

setupLanguage(() => {
  translatePhase();
  document.dispatchEvent(new CustomEvent('lunascene-language'));
});
setupWorkflow();
setupMoon();
setupMenu();
setupMotion();
createParallax();
