import { createMoon } from './moon.js';

const copy = {
  'zh-CN': {
    title: '月幕 LunaScene · AI 影像创作工作台',
    description: '月幕 LunaScene 的 Alpha 产品预览面向个人与小团队。在画布上组织工作流和影像素材，使用一台已配置的 ComfyUI 实例运行工作流。',
    skip: '跳到正文',
    homeLabel: '月幕 LunaScene 首页',
    navLabel: '主导航',
    navFeatures: '功能',
    navWorkflow: '工作流',
    languageLabel: '页面语言',
    heroCategory: 'AI 影像创作工作台 · Alpha 预览',
    heroDescription: '在一张画布上组织工作流、图片与视频。连接一台已配置的 ComfyUI 实例，提交工作流并在项目中查看结果。',
    heroAction: '看工作流',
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
    featuresTitle: '画布、算力与素材',
    featuresIntro: 'Alpha 预览面向个人与小团队。运行工作流前，请在 ComfyUI 中准备所需的模型和节点。',
    featureCanvasTitle: '画布与工作流',
    featureCanvasBody: '在项目画布上打开 ComfyUI 工作流，查看节点并整理输入素材。',
    featureGpuTitle: '连接 ComfyUI',
    featureGpuBody: 'Alpha 预览支持连接一台已配置的 ComfyUI 实例，由这台实例运行画布提交的工作流。',
    featureMediaTitle: '查看项目结果',
    featureMediaBody: '工作流生成结果后，可以在项目中查看可用的图片或视频。',
    workflowTitle: '从连接实例到查看结果',
    workflowSteps: '工作流步骤',
    stepConnect: '连接实例',
    stepGenerate: '运行工作流',
    stepReview: '查看结果',
    demoLabel: '流程示意',
    demoInstance: '已配置实例',
    demoProject: '项目结果',
    descConnect: '在月幕中连接一台已配置的 ComfyUI 实例，并确认工作流所需的模型和节点已就绪。',
    descGenerate: '在画布上打开工作流、准备输入素材，然后提交给已连接的实例。',
    descReview: '工作流有可用输出后，回到项目中查看结果。',
    studioLabel: '前往 BOWLUNA 网站',
    licenseIntro: '月幕自研软件采用',
    licenseDetails: '。第三方组件和模型适用各自的许可。',
  },
  en: {
    title: 'LunaScene · AI image and video workbench',
    description: 'LunaScene is an AI image and video workbench for individuals and small teams. In the Alpha preview, organize media on a canvas and run workflows on one configured ComfyUI instance.',
    skip: 'Skip to content',
    homeLabel: 'LunaScene home',
    navLabel: 'Main navigation',
    navFeatures: 'Features',
    navWorkflow: 'Workflow',
    languageLabel: 'Page language',
    heroCategory: 'AI image and video workbench · Alpha preview',
    heroDescription: 'Organize workflows, images, and video on one canvas. Connect one configured ComfyUI instance, submit workflows, and review their outputs in the project.',
    heroAction: 'Explore the workflow',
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
    featuresTitle: 'A canvas for the whole process',
    featuresIntro: 'The Alpha preview is for individuals and small teams. Set up the required models and nodes in ComfyUI before running a workflow.',
    featureCanvasTitle: 'Workflows on the canvas',
    featureCanvasBody: 'Open a ComfyUI workflow on the project canvas to inspect its nodes and organize input media.',
    featureGpuTitle: 'Connect ComfyUI',
    featureGpuBody: 'The Alpha preview connects to one configured ComfyUI instance that runs workflows submitted from the canvas.',
    featureMediaTitle: 'Review project outputs',
    featureMediaBody: 'When a workflow produces outputs, review the available images or videos in the project.',
    workflowTitle: 'From connection to output',
    workflowSteps: 'Workflow steps',
    stepConnect: 'Connect an instance',
    stepGenerate: 'Run a workflow',
    stepReview: 'Review the result',
    demoLabel: 'Workflow illustration',
    demoInstance: 'Configured instance',
    demoProject: 'Project outputs',
    descConnect: 'Connect one configured ComfyUI instance in LunaScene and check that its workflow models and nodes are ready.',
    descGenerate: 'Open the workflow on the canvas, prepare its input media, and submit it to the connected instance.',
    descReview: 'Once the workflow has outputs available, return to the project to review them.',
    studioLabel: 'Visit the BOWLUNA website',
    licenseIntro: 'LunaScene’s original software is licensed under',
    licenseDetails: '. Third-party components and models are covered by their own licenses.',
  },
};

function setupLanguage(onChange) {
  const group = document.querySelector('[data-languages]');
  const buttons = [...group.querySelectorAll('[data-language]')];
  const textNodes = document.querySelectorAll('[data-copy]');
  const labels = document.querySelectorAll('[data-label]');
  const description = document.querySelector('meta[name="description"]');
  const storageKey = 'lunascene-language';

  function select(language) {
    const strings = copy[language];
    document.documentElement.lang = language;
    document.title = strings.title;
    description.content = strings.description;
    textNodes.forEach(node => { node.textContent = strings[node.dataset.copy]; });
    labels.forEach(node => { node.setAttribute('aria-label', strings[node.dataset.label]); });
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    onChange();
  }

  let language = 'zh-CN';
  try {
    if (localStorage.getItem(storageKey) === 'en') language = 'en';
  } catch {
    // The switch also works when browser storage is unavailable.
  }
  if (language !== 'zh-CN') select(language);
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
    if (tab) document.getElementById(tab.hash.slice(1)).scrollIntoView();
  }

  tabList.setAttribute('role', 'tablist');
  tabList.setAttribute('aria-label', copy[document.documentElement.lang].workflowSteps);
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
  selectFromLocation();
}

const phases = [0, 0.14, 0.5, 0.75, 1];
const phaseNames = ['phaseNew', 'phaseCrescent', 'phaseQuarter', 'phaseGibbous', 'phaseFull'];
const openingPhase = phases[1];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const phaseCaption = document.querySelector('[data-current-phase]');
const phaseName = phaseCaption.querySelector('[data-phase-name]');

function translatePhase() {
  phaseName.textContent = copy[document.documentElement.lang][phaseNames[phaseCaption.dataset.currentPhase]];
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

  function measure() {
    if (!renderer || reduced.matches) return;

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
    const scroll = pinned ? clamp((window.scrollY - start) / distance, 0, 1) : 0;
    const complete = scroll > 0.997;
    if (scroll > 0.003) showNewMoon = false;
    let targetPhase = flowPhase;
    if (pinned) targetPhase = showNewMoon ? 0 : openingPhase + scroll * (1 - openingPhase);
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
    updateRail(pinned ? phase : flowPhase);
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
    if (pinned) {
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

setupLanguage(translatePhase);
setupWorkflow();
setupMoon();
