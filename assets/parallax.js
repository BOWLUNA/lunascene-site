// Scroll-linked parallax for LunaScene.
// Layers move on yPercent (and optional xPercent) with one scrubbed timeline.
// Scroll stays native: no pin, no snap, no wheel hijack.
// prefers-reduced-motion skips the timeline and leaves layers at rest.

const POINTER_RANGE = 18;
const MOBILE_SCALE = 0.6;
const cleanups = new WeakMap();

function engine() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) {
    console.warn("[LunaScene parallax] Load gsap and ScrollTrigger before createParallax().");
    return null;
  }
  if (!engine.registered) {
    gsap.registerPlugin(ScrollTrigger);
    engine.registered = true;
  }
  return gsap;
}

function readNumber(element, name) {
  const raw = element.getAttribute(name);
  if (raw == null || raw.trim() === "") return 0;
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    console.warn(`[LunaScene parallax] ${name}="${raw}" is not a number.`);
    return 0;
  }
  return value;
}

function attachPointer(gsap, root, layers) {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!fine.matches) return () => {};

  const tracked = [];
  layers.forEach(layer => {
    const amount = readNumber(layer, "data-pointer");
    if (!amount) return;
    const range = amount * POINTER_RANGE;
    tracked.push({
      range,
      x: gsap.quickTo(layer, "x", { duration: 0.45, ease: "power3.out" }),
      y: gsap.quickTo(layer, "y", { duration: 0.45, ease: "power3.out" }),
    });
  });
  if (!tracked.length) return () => {};

  const move = (nx, ny) => {
    tracked.forEach(({ x, y, range }) => {
      x(nx * range);
      y(ny * range);
    });
  };
  const onMove = event => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width * 2 - 1;
    const ny = (event.clientY - rect.top) / rect.height * 2 - 1;
    move(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)));
  };
  const onLeave = () => move(0, 0);

  root.addEventListener("pointermove", onMove, { passive: true });
  root.addEventListener("pointerleave", onLeave);
  return () => {
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerleave", onLeave);
    onLeave();
  };
}

function setup(root, gsap) {
  const previous = cleanups.get(root);
  if (previous) previous();

  const mm = gsap.matchMedia();
  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 800px)",
    },
    context => {
      if (!context.conditions.motion) return undefined;

      const scale = context.conditions.desktop ? 1 : MOBILE_SCALE;
      const layers = [...root.querySelectorAll("[data-parallax-layer]")];
      const timeline = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: root,
          start: root.getAttribute("data-parallax-start") || "top bottom",
          end: root.getAttribute("data-parallax-end") || "bottom top",
          scrub: true,
        },
      });

      layers.forEach(layer => {
        const speed = readNumber(layer, "data-speed") * scale;
        const driftX = readNumber(layer, "data-drift-x") * scale;
        const from = {};
        const to = {};
        if (speed) {
          from.yPercent = speed / 2;
          to.yPercent = -speed / 2;
        }
        if (driftX) {
          from.xPercent = driftX / 2;
          to.xPercent = -driftX / 2;
        }
        if (!Object.keys(to).length) return;
        timeline.fromTo(layer, from, to, 0);
      });

      const detachPointer = attachPointer(gsap, root, layers);
      return () => detachPointer();
    },
  );

  const cleanup = () => {
    mm.revert();
    cleanups.delete(root);
  };
  cleanups.set(root, cleanup);
  return cleanup;
}

let refreshBound = false;
function refreshAfterLayout() {
  if (refreshBound || !window.ScrollTrigger) return;
  refreshBound = true;
  const refresh = () => window.ScrollTrigger.refresh();
  window.addEventListener("load", refresh, { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
}

// target: a [data-parallax] element, a parent to search, or omit for the whole document.
// Returns a function that reverts every timeline this call created.
export function createParallax(target = document) {
  const gsap = engine();
  if (!gsap) return () => {};

  const roots = target instanceof Element && target.matches("[data-parallax]")
    ? [target]
    : [...target.querySelectorAll("[data-parallax]")];
  const stops = roots.map(root => setup(root, gsap));
  refreshAfterLayout();
  return () => stops.forEach(stop => stop());
}
