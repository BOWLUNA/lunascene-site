import { createMoon } from './moon.js';
import { setupMotion } from './motion.js?v=rc1.3';
import { createParallax } from './parallax.js';

const copy = {
  'zh-CN': {
    title: '月幕 LunaScene · AI 影像创作工作台',
    description: '月幕 LunaScene 是自主算力的 AI 影像画布，可组织 ComfyUI 工作流、连接自有或租用的 GPU、凭回执取回成片，并支持个人 MCP 与 CLI。可下载 Linux x64 标准运行包 v0.1.0-rc.1。',
    imageAlt: '月幕 LunaScene — 自主算力的 AI 影像画布',
    skip: '跳到正文',
    homeLabel: '月幕 LunaScene 首页',
    navLabel: '主导航',
    navFeatures: '功能',
    navWorkflow: '工作流',
    navWhy: '为什么',
    navRelease: '下载',
    download: '下载 Linux 版',
    guide: '启动指南',
    checksum: '下载校验文件',
    checkDetails: '查看校验值',
    languageLabel: '页面语言',
    heroCategory: '自主算力的 AI 影像画布',
    heroSlogan: '让平台追着人走，而不是人追着平台走',
    heroDescription: '把 ComfyUI 工作流、图片、视频和参数放在一张无限画布上。用本机显卡创作，也可以从笔记本经 SSH 连接已配对的 GPU 实例。',
    heroScope: 'Linux x64 · v0.1.0-rc.1 · 8.25 MiB',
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
    featuresIntro: '工作台连接你的 ComfyUI 实例。请在实例上准备工作流所需的模型与节点。',
    featureCanvasTitle: '画布与工作流',
    featureCanvasBody: '在无限画布上整理 ComfyUI 工作流、图片、视频与参数。打开原生界面继续编辑，回到画布前先确认同步状态。',
    featureGpuTitle: '自有与租用 GPU 统筹',
    featureGpuBody: '连接自有显卡或支持 SSH 的租用实例。运行前先检查目标实例的节点、模型与可用状态。',
    featureReceiptTitle: '按任务号取回成片',
    featureReceiptBody: '回执记录提交的版本和产物。设备断开后，只要工作台和素材库可用且你仍有读取权限，就能按原任务号取回已收录的成片。',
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
    descGenerate: '在画布上准备素材，调整输入并再次运行。也可以从本机工作台打开原生 ComfyUI，细调节点参数。',
    descReview: '等工作台收录成片后再释放设备。只要素材库可用且你有读取权限，就能在工作台按原任务号取回原片。',
    whyTitle: '让平台追着人走，而不是人追着平台走',
    whyIntro: '显卡散在本地、租赁平台和云服务器上时，问题不只是「能不能连上」。月幕在提交前查清哪台机器有这张图要用的模型与节点，再把任务交给合适的设备，让结果回到原来的画布。',
    whyRoadmapLabel: '路线覆盖',
    whyRoadmap: '客户端路线覆盖 Windows、Linux、macOS、Android、iOS、鸿蒙、信创与小程序。',
    whyLink: '查看路线',
    releaseTitle: '下载与校验',
    releaseAvailability: 'Linux x64 标准运行包 · v0.1.0-rc.1',
    releaseScope: '含工作台网页和命令行工具。使用 Node.js 22.22.0 即可在本机打开。生成影像需另备 ComfyUI、模型和算力。',
    releaseNative: '从本机工作台打开原生 ComfyUI。管理端在另一台电脑上时，需先配置 SSH 端口转发。远程 HTTPS 页面无法直接打开原生界面。',
    releaseVerify: '文件大小为 8,653,498 字节。解压前请核对 SHA-256。',
    footerNavLabel: '页脚导航',
    footerWhy: '为什么选月幕',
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
    statusLinux: 'Linux x64 · RC1 可下载',
    statusPlanned: '规划中',
    platformHarmony: '鸿蒙',
    platformXinchuang: '信创',
    platformMini: '小程序',
    studioLabel: '前往 BOWLUNA 网站',
    licenseIntro: '月幕自研软件采用',
    licenseDetails: ' 许可。个人与非商业使用免费；第三方组件和模型适用各自的许可。',
    copyright: 'Copyright (c) 2026 BOWLUNA',
  },
  en: {
    title: 'LunaScene · AI image and video canvas',
    description: 'LunaScene is an AI image and video canvas for GPUs you own or rent. Organize ComfyUI workflows, recover renders by receipt, and use personal MCP or the CLI. Download v0.1.0-rc.1 for Linux x64.',
    imageAlt: 'LunaScene · AI image and video canvas with your own compute',
    skip: 'Skip to content',
    homeLabel: 'LunaScene home',
    navLabel: 'Main navigation',
    navFeatures: 'Features',
    navWorkflow: 'Workflow',
    navWhy: 'Why',
    navRelease: 'Download',
    download: 'Download for Linux',
    guide: 'Start guide',
    checksum: 'Get checksums',
    checkDetails: 'Verify download',
    languageLabel: 'Page language',
    heroCategory: 'AI image and video canvas with your own compute',
    heroSlogan: 'Make platforms follow people, not people chase platforms',
    heroDescription: 'Keep ComfyUI workflows, images, video and settings on one canvas. Use a local GPU or connect a laptop to a paired GPU instance over SSH.',
    heroScope: 'Linux x64 · v0.1.0-rc.1 · 8.25 MiB',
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
    featuresIntro: 'The workbench connects to your ComfyUI instances. Prepare the models and nodes each workflow needs on those instances.',
    featureCanvasTitle: 'Canvas and workflows',
    featureCanvasBody: 'Organize ComfyUI workflows, images, videos and settings on an infinite canvas. Edit in native ComfyUI and check the sync status before returning.',
    featureGpuTitle: 'GPUs you own and rent',
    featureGpuBody: 'Connect a local GPU or a rented instance with SSH access. Before each run, check the target’s nodes, models and availability.',
    featureReceiptTitle: 'Retrieve renders by task ID',
    featureReceiptBody: 'The receipt identifies the revision and its outputs. After disconnecting the device, use the original task ID to retrieve collected files while the workbench and library are available and you have read access.',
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
    descGenerate: 'Prepare assets on the canvas, adjust an input and run another take. Open native ComfyUI from the local workbench to fine-tune node settings.',
    descReview: 'Wait for the workbench to collect the render before releasing the device. With read access to the library, use the original task ID in the workbench to retrieve the file.',
    whyTitle: 'Make platforms follow people, not people chase platforms',
    whyIntro: 'Once your GPUs are spread across a local machine, a rental platform, and a cloud server, "can I connect" is no longer the question. LunaScene checks which machine holds the models and nodes this graph needs before you submit, hands the task to the right device, and brings the result back to the same canvas.',
    whyRoadmapLabel: 'Roadmap',
    whyRoadmap: 'The client roadmap covers Windows, Linux, macOS, Android, iOS, HarmonyOS, Xinchuang platforms, and mini-programs.',
    whyLink: 'See the roadmap',
    releaseTitle: 'Download and verify',
    releaseAvailability: 'Linux x64 standard runtime · v0.1.0-rc.1',
    releaseScope: 'Includes the web workbench and CLI. Open it locally with Node.js 22.22.0. Rendering requires your own ComfyUI installation, models and compute.',
    releaseNative: 'Open native ComfyUI from the local workbench. If Manager runs on another computer, configure SSH port forwarding first. The remote HTTPS page cannot open the native editor directly.',
    releaseVerify: 'The file is 8,653,498 bytes. Check its SHA-256 before extracting.',
    footerNavLabel: 'Footer navigation',
    footerWhy: 'Why LunaScene',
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
    statusLinux: 'Linux x64 · RC1 available',
    statusPlanned: 'Planned',
    platformHarmony: 'HarmonyOS',
    platformXinchuang: 'Xinchuang',
    platformMini: 'Mini-programs',
    studioLabel: 'Visit the BOWLUNA website',
    licenseIntro: 'LunaScene’s original software is licensed under',
    licenseDetails: '. It is free for personal and noncommercial use; third-party components and models are covered by their own licenses.',
    copyright: 'Copyright (c) 2026 BOWLUNA',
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
  const storageKey = 'lunascene-language';

  function select(language) {
    const strings = copy[language];
    if (!strings) {
      warn(`unknown language table "${language}"`);
      return;
    }
    const title = pick(strings, 'title', language);
    const description = pick(strings, 'description', language);
    const imageAlt = pick(strings, 'imageAlt', language);

    document.documentElement.lang = language;
    if (title) document.title = title;
    if (description) setMeta('name', 'description', description);
    if (title) setMeta('property', 'og:title', title);
    if (description) setMeta('property', 'og:description', description);
    if (imageAlt) setMeta('property', 'og:image:alt', imageAlt);
    if (title) setMeta('name', 'twitter:title', title);
    if (description) setMeta('name', 'twitter:description', description);
    setMeta('property', 'og:locale', language === 'en' ? 'en_US' : 'zh_CN');

    textNodes.forEach(node => {
      const value = pick(strings, node.dataset.copy, 'data-copy');
      if (value) node.textContent = value;
    });
    document.querySelectorAll('a[data-copy="guide"]').forEach(link => {
      link.href = language === 'en' ? '/guide/en/' : '/guide/';
    });
    labels.forEach(node => {
      const value = pick(strings, node.dataset.label, 'data-label');
      if (value) node.setAttribute('aria-label', value);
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

  const desktop = window.matchMedia('(min-width: 761px)');
  const group = nav.querySelector('.nav-group');
  const trigger = group.querySelector('[aria-controls="feature-links"]');
  function expand(open) {
    if (desktop.matches) trigger.setAttribute('aria-expanded', String(open));
    else trigger.removeAttribute('aria-expanded');
  }
  expand(false);
  desktop.addEventListener('change', closeMenu);
  group.addEventListener('pointerenter', () => expand(true));
  group.addEventListener('pointerleave', () => {
    if (!group.contains(document.activeElement)) expand(false);
  });
  group.addEventListener('focusin', () => expand(true));
  group.addEventListener('focusout', event => {
    if (!group.contains(event.relatedTarget)) expand(false);
  });

  function closeMenu() {
    expand(false);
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
    if (event.key !== 'Escape') return;
    if (desktop.matches && group.contains(document.activeElement)) trigger.focus();
    if (header.classList.contains('is-open')) toggle.focus();
    closeMenu();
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
