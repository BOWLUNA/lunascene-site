import { createMoon } from './moon.js';

const copy = {
  'zh-CN': {
    title: '月幕 LunaScene · AI 影像创作工作台',
    description: '月幕 LunaScene 是面向个人和小团队的 AI 影像创作工作台。在一张画布上组织 ComfyUI 工作流、图片与视频，用自己的 GPU 实例完成创作。',
    skip: '跳到正文',
    homeLabel: '月幕 LunaScene 首页',
    navLabel: '主导航',
    navFeatures: '功能',
    navWorkflow: '工作流',
    languageLabel: '页面语言',
    heroCategory: 'AI 影像创作工作台',
    heroDescription: '在一张画布上组织 ComfyUI 工作流、图片与视频，用自己的 GPU 实例完成创作。',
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
    featuresIntro: '月幕为个人与小团队的 AI 影像创作而设计。',
    featureCanvasTitle: '画布与工作流',
    featureCanvasBody: '把 ComfyUI 工作流放到画布上，连同节点、图片、视频和生成结果一起查看。',
    featureGpuTitle: '接入自备 GPU',
    featureGpuBody: '连接本地或租用的 GPU 实例，在画布上选择要运行工作流的实例。',
    featureMediaTitle: '结果回到项目',
    featureMediaBody: '在项目里回看生成的影像，把需要的结果下载下来，或留在画布上继续创作。',
    workflowTitle: '从接入到出片',
    workflowSteps: '工作流步骤',
    stepConnect: '连接实例',
    stepGenerate: '运行工作流',
    stepReview: '查看结果',
    demoLabel: '流程示意',
    demoInstance: 'GPU 实例',
    demoProject: '项目素材',
    descConnect: '在月幕里连接已有的 GPU 实例，然后打开该实例上的 ComfyUI 工作流。',
    descGenerate: '在画布上组织工作流与输入素材，选择实例，提交一次生成。',
    descReview: '生成完成后，在项目里回看结果，或下载文件继续编辑。',
    studioLabel: '前往 BOWLUNA 网站',
  },
  en: {
    title: 'LunaScene · AI image and video workbench',
    description: 'LunaScene is an AI image and video workbench for individuals and small teams. Organize ComfyUI workflows, images, and video on one canvas and run them on your own GPUs.',
    skip: 'Skip to content',
    homeLabel: 'LunaScene home',
    navLabel: 'Main navigation',
    navFeatures: 'Features',
    navWorkflow: 'Workflow',
    languageLabel: 'Page language',
    heroCategory: 'AI image and video workbench',
    heroDescription: 'Organize ComfyUI workflows, images, and video on one canvas. Create on your own GPU instances.',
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
    featuresIntro: 'Designed for solo creators and small teams working with AI imagery and video.',
    featureCanvasTitle: 'Workflows on the canvas',
    featureCanvasBody: 'Bring ComfyUI workflows onto the canvas to see your nodes, images, clips, and outputs together.',
    featureGpuTitle: 'Bring your own GPU',
    featureGpuBody: 'Connect a local or rented GPU instance and choose where to run a workflow from the canvas.',
    featureMediaTitle: 'Keep outputs in the project',
    featureMediaBody: 'Review generated media in your project, download what you need, or keep working with it on the canvas.',
    workflowTitle: 'From instance to output',
    workflowSteps: 'Workflow steps',
    stepConnect: 'Connect an instance',
    stepGenerate: 'Run a workflow',
    stepReview: 'Review the result',
    demoLabel: 'Workflow illustration',
    demoInstance: 'GPU instance',
    demoProject: 'Project assets',
    descConnect: 'Connect your GPU instance in LunaScene and open a ComfyUI workflow from it.',
    descGenerate: 'Set up your workflow and inputs on the canvas, choose an instance, and submit a run.',
    descReview: 'Review the finished output in your project or download it for further editing.',
    studioLabel: 'Visit the BOWLUNA website',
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
      event.preventDefault();
      select(tab);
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
      select(tabs[next]);
      tabs[next].focus();
    });
  });
  select(tabs.find(tab => tab.hash === window.location.hash) ?? tabs[0]);
}

const phases = [0, 0.14, 0.5, 0.75, 1];
const phaseNames = ['phaseNew', 'phaseCrescent', 'phaseQuarter', 'phaseGibbous', 'phaseFull'];
const openingPhase = phases[1];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function setupMoon() {
  const hero = document.querySelector('[data-hero]');
  const pin = hero.querySelector('[data-hero-pin]');
  const header = document.querySelector('[data-site-header]');
  const figure = hero.querySelector('[data-moon-figure]');
  const canvas = figure.querySelector('[data-moon]');
  const rail = hero.querySelector('[data-phases]');
  const buttons = [...rail.querySelectorAll('[data-phase]')];
  const caption = hero.querySelector('[data-current-phase]');
  const phaseName = hero.querySelector('[data-phase-name]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 760px), (pointer: coarse)');
  let renderer;
  let visible = true;
  let animationFrame = 0;
  let needResize = true;
  let start = 0;
  let distance = 1;
  let phase = openingPhase;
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

  function translatePhase() {
    phaseName.textContent = copy[document.documentElement.lang][phaseNames[activePhase]];
  }

  function updateRail() {
    const upper = phases.findIndex(stop => stop >= phase);
    const between = upper === 0 ? 0 : (phase - phases[upper - 1]) / (phases[upper] - phases[upper - 1]);
    const position = Math.max(0, upper - 1 + between) * 25;
    if (Math.abs(position - railPosition) > 0.05 || (phase === 1 && railPosition !== 100)) {
      railPosition = position;
      rail.style.setProperty('--phase-progress', `${position}%`);
    }

    const index = phase >= 0.99 ? 4 : phase > 0.55 ? 3 : phase >= 0.45 ? 2 : phase > 0.03 ? 1 : 0;
    if (activePhase === index) return;
    buttons[activePhase].setAttribute('aria-pressed', 'false');
    buttons[index].setAttribute('aria-pressed', 'true');
    activePhase = index;
    caption.dataset.currentPhase = String(index);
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
    start = window.scrollY + hero.getBoundingClientRect().top - header.offsetHeight;
    distance = Math.max(1, hero.offsetHeight - pin.offsetHeight);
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
    const scroll = clamp((window.scrollY - start) / distance, 0, 1);
    const complete = scroll > 0.997;
    if (scroll > 0.003) showNewMoon = false;
    let targetPhase = openingPhase + scroll * (1 - openingPhase);
    if (showNewMoon) targetPhase = 0;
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
    updateRail();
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
      stopPainting();
      figure.classList.remove('has-canvas');
    }
  }

  rail.addEventListener('click', event => {
    const button = event.target.closest('[data-phase]');
    if (!button) return;
    const next = Number(button.dataset.phase);
    showNewMoon = next === 0;
    const scroll = clamp((next - openingPhase) / (1 - openingPhase), 0, 1);
    window.scrollTo(0, start + distance * scroll);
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
  return translatePhase;
}

const translatePhase = setupMoon();
setupLanguage(translatePhase);
setupWorkflow();
