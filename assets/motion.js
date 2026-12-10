import { horizontalLoop } from './gsap/horizontal-loop.js';

const openingPhase = 0.14;
const workflowSteps = ['connect', 'generate', 'review'];

function phaseProgress(phase) {
  if (phase <= 0) return 0;
  return gsap.utils.clamp(0, 1, (phase - openingPhase) / (1 - openingPhase));
}

function scrollTo(target, offsetY) {
  gsap.to(window, {
    duration: 0.7,
    ease: 'power2.inOut',
    overwrite: 'auto',
    scrollTo: { y: target, offsetY, autoKill: true },
  });
}

function bindInPageLinks(header) {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    if (link.dataset.step) return;
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const id = link.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      scrollTo(target, header.offsetHeight + 8);
      document.querySelector('[data-site-header]')?.classList.remove('is-open');
      document.querySelector('[data-nav-toggle]')?.setAttribute('aria-expanded', 'false');
    });
  });
}

function markChapter(chapter, chapterLinks, navLinks) {
  const name = chapter?.dataset.chapter;
  chapterLinks.forEach(link => {
    if (link.dataset.chapterLink === name) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  navLinks.forEach(link => {
    const active = link.dataset.navFor.split(/\s+/).includes(name);
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

export function setupMotion() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const ScrollToPlugin = window.ScrollToPlugin;
  if (!gsap || !ScrollTrigger || !ScrollToPlugin) return;

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  const header = document.querySelector('[data-site-header]');
  const hero = document.querySelector('[data-hero]');
  const pin = hero?.querySelector('[data-hero-pin]');
  const progress = document.querySelector('[data-scroll-progress]');
  const chapters = gsap.utils.toArray('[data-chapter]');
  const chapterLinks = gsap.utils.toArray('[data-chapter-link]');
  const navLinks = gsap.utils.toArray('[data-nav-for]');
  const marquee = document.querySelector('[data-marquee]');
  const workflow = document.querySelector('[data-workflow]');

  bindInPageLinks(header);

  ScrollTrigger.create({
    start: 8,
    end: 'max',
    onToggle: self => header.classList.toggle('is-scrolled', self.isActive),
  });

  if (progress) {
    gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' });
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => gsap.set(progress, { scaleX: self.progress }),
    });
  }

  chapters.forEach(chapter => {
    ScrollTrigger.create({
      trigger: chapter,
      start: 'top 42%',
      end: 'bottom 42%',
      onToggle: self => { if (self.isActive) markChapter(chapter, chapterLinks, navLinks); },
    });
  });

  const motion = gsap.matchMedia();

  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const intro = gsap.timeline({ defaults: { duration: 0.45, ease: 'power2.out' } });
    intro
      .fromTo('.hero-category', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0 })
      .fromTo('.hero h1', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55 }, '-=0.28')
      .fromTo('.hero-slogan', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0 }, '-=0.32')
      .fromTo('.hero-description', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0 }, '-=0.3')
      .fromTo('.hero-actions', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0 }, '-=0.28')
      .fromTo('.hero-scope', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0 }, '-=0.24')
      .fromTo('.moon-figure', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.12)
      .fromTo('.phase-panel', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, '-=0.3');

    gsap.set('.reveal, .reveal-fade', { autoAlpha: 0, y: 16 });
    ScrollTrigger.batch('.reveal-fade', {
      start: 'top 88%',
      once: true,
      onEnter: batch => gsap.to(batch, {
        autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out', overwrite: true,
      }),
    });
    ScrollTrigger.batch('.reveal', {
      start: 'top 80%',
      once: true,
      onEnter: batch => gsap.to(batch, {
        autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out', overwrite: true,
      }),
    });

    const items = gsap.utils.toArray('.marquee-list .platform');
    const loop = items.length ? horizontalLoop(items, { repeat: -1, speed: 0.42, paddingRight: 12 }) : null;
    let hovering = false;
    let inView = true;
    const syncLoop = () => {
      if (!loop) return;
      if (hovering || !inView) loop.pause();
      else loop.play();
    };
    const enter = () => { hovering = true; syncLoop(); };
    const leave = () => { hovering = false; syncLoop(); };
    marquee?.addEventListener('mouseenter', enter);
    marquee?.addEventListener('mouseleave', leave);
    marquee?.addEventListener('focusin', enter);
    marquee?.addEventListener('focusout', leave);
    if (marquee && loop) {
      ScrollTrigger.create({
        trigger: '#platforms',
        start: 'top 85%',
        end: 'bottom 15%',
        refreshPriority: 1,
        onToggle: self => { inView = self.isActive; syncLoop(); },
      });
    }

    return () => {
      marquee?.removeEventListener('mouseenter', enter);
      marquee?.removeEventListener('mouseleave', leave);
      marquee?.removeEventListener('focusin', enter);
      marquee?.removeEventListener('focusout', leave);
    };
  });

  motion.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
    if (hero && pin) {
      hero.__gsapDrivesPhase = true;
      hero.classList.add('is-phase-scroll');
      hero.__setMoonProgress?.(0);
      hero.classList.remove('is-pinned');
      const trigger = ScrollTrigger.create({
        id: 'moon-phase',
        trigger: pin,
        start: () => `top ${header.offsetHeight}px`,
        end: '+=70%',
        pin: pin,
        pinSpacing: true,
        scrub: 0.45,
        refreshPriority: -2,
        onUpdate: self => hero.__setMoonProgress?.(self.progress),
        onRefresh: self => hero.__setMoonProgress?.(self.progress),
      });
      window.__lunasceneMoonScroll = (phase) => {
        const y = trigger.start + (trigger.end - trigger.start) * phaseProgress(phase);
        gsap.to(window, { scrollTo: y, duration: 0.55, ease: 'power2.inOut', overwrite: 'auto' });
      };

      gsap.to('.moon-shift', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.to('.moon-grid, .moon-orbit, .moon-crosshair', {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-copy-shift', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top bottom', end: 'bottom top', scrub: true },
      });

      const figure = hero.querySelector('[data-moon-figure]');
      const xTo = gsap.quickTo('.moon-orbit', 'x', { duration: 0.5, ease: 'power3' });
      const yTo = gsap.quickTo('.moon-orbit', 'y', { duration: 0.5, ease: 'power3' });
      const onPointer = event => {
        if (event.pointerType === 'touch') return;
        const box = figure.getBoundingClientRect();
        xTo((event.clientX - box.left - box.width / 2) * 0.04);
        yTo((event.clientY - box.top - box.height / 2) * 0.03);
      };
      const onLeave = () => { xTo(0); yTo(0); };
      figure.addEventListener('pointermove', onPointer);
      figure.addEventListener('pointerleave', onLeave);

      gsap.utils.toArray('.depth').forEach(element => {
        gsap.fromTo(element, { yPercent: 8 }, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: element.closest('.chapter') || element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      const releasePointer = () => {
        figure.removeEventListener('pointermove', onPointer);
        figure.removeEventListener('pointerleave', onLeave);
      };
      const releasePhase = () => {
        hero.__gsapDrivesPhase = false;
        hero.__setMoonProgress?.(null);
        hero.classList.remove('is-phase-scroll');
        delete window.__lunasceneMoonScroll;
        releasePointer();
      };
      // Returned cleanup runs with the matchMedia revert.
      trigger.__release = releasePhase;
      return releasePhase;
    }
    return undefined;
  });

  motion.add('(max-width: 760px) and (prefers-reduced-motion: no-preference)', () => {
    if (!hero) return undefined;
    hero.__gsapDrivesPhase = true;
    hero.classList.add('is-phase-scroll');
    const trigger = ScrollTrigger.create({
      id: 'moon-phase',
      trigger: hero,
      start: 'top 65%',
      end: 'bottom 40%',
      scrub: 0.4,
      refreshPriority: -2,
      onUpdate: self => hero.__setMoonProgress?.(self.progress),
      onRefresh: self => hero.__setMoonProgress?.(self.progress),
    });
    window.__lunasceneMoonScroll = (phase) => {
      const y = trigger.start + (trigger.end - trigger.start) * phaseProgress(phase);
      gsap.to(window, { scrollTo: y, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' });
    };
    return () => {
      hero.__gsapDrivesPhase = false;
      hero.__setMoonProgress?.(null);
      hero.classList.remove('is-phase-scroll');
      delete window.__lunasceneMoonScroll;
    };
  });

  motion.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
    document.querySelectorAll('.nav-group').forEach(group => {
      const panel = group.querySelector('.nav-flyout');
      const trigger = group.querySelector('[aria-haspopup]');
      if (!panel || !trigger) return;
      gsap.set(panel, { autoAlpha: 0, y: -8 });
      const tl = gsap.timeline({ paused: true, defaults: { duration: 0.3, ease: 'power2.out' } });
      tl.to(panel, { autoAlpha: 1, y: 0 });
      const open = () => {
        tl.play();
        trigger.setAttribute('aria-expanded', 'true');
      };
      const close = () => {
        tl.reverse();
        trigger.setAttribute('aria-expanded', 'false');
      };
      group.addEventListener('pointerenter', open);
      group.addEventListener('pointerleave', close);
      group.addEventListener('focusin', open);
      group.addEventListener('focusout', event => {
        if (!group.contains(event.relatedTarget)) close();
      });
    });
  });

  motion.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
    if (!workflow) return undefined;
    const fits = workflow.offsetHeight <= window.innerHeight * 1.08;
    const trigger = ScrollTrigger.create({
      id: 'workflow-story',
      trigger: workflow,
      start: () => `top ${header.offsetHeight}px`,
      end: fits ? '+=160%' : 'bottom 30%',
      pin: fits,
      scrub: true,
      refreshPriority: -1,
      onUpdate: self => {
        const index = Math.min(workflowSteps.length - 1, Math.floor(self.progress * workflowSteps.length));
        workflow.__selectStep?.(workflowSteps[index]);
      },
    });
    window.__lunasceneWorkflowScroll = (name) => {
      const index = workflowSteps.indexOf(name);
      if (index < 0) return;
      const y = trigger.start + (trigger.end - trigger.start) * ((index + 0.02) / workflowSteps.length);
      gsap.to(window, { scrollTo: y, duration: 0.5, ease: 'power2.inOut', overwrite: 'auto' });
    };
    return () => { delete window.__lunasceneWorkflowScroll; };
  });

  motion.add('(max-width: 760px) and (prefers-reduced-motion: no-preference)', () => {
    if (!workflow) return undefined;
    const trigger = ScrollTrigger.create({
      id: 'workflow-story',
      trigger: workflow,
      start: 'top 70%',
      end: 'bottom 35%',
      scrub: true,
      refreshPriority: -1,
      onUpdate: self => {
        const index = Math.min(workflowSteps.length - 1, Math.floor(self.progress * workflowSteps.length));
        workflow.__selectStep?.(workflowSteps[index]);
      },
    });
    window.__lunasceneWorkflowScroll = (name) => {
      const index = workflowSteps.indexOf(name);
      if (index < 0) return;
      const y = trigger.start + (trigger.end - trigger.start) * ((index + 0.02) / workflowSteps.length);
      gsap.to(window, { scrollTo: y, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' });
    };
    return () => { delete window.__lunasceneWorkflowScroll; };
  });

  document.addEventListener('lunascene-language', () => window.dispatchEvent(new Event('resize')));
  ScrollTrigger.refresh();
}
