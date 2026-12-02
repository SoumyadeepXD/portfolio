/*
 * Controls: Shared DOM helpers, math utilities, CSS token reader, pointer state, and the single rAF loop registry.
 * Safe to edit: Add helper functions if needed; avoid removing existing exports.
 */

window.UTILS = (() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function getCssToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  // Shared pointer state
  const pointer = { x: -999, y: -999, active: false };
  if (isFinePointer) {
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });
  }

  // Single shared requestAnimationFrame loop registry
  const rafTasks = new Set();
  let loopStarted = false;

  function addRafTask(fn) {
    rafTasks.add(fn);
  }

  function removeRafTask(fn) {
    rafTasks.delete(fn);
  }

  function tick(now) {
    for (const task of rafTasks) {
      task(now);
    }
    requestAnimationFrame(tick);
  }

  function startRafLoop() {
    if (loopStarted) return;
    loopStarted = true;
    requestAnimationFrame(tick);
  }

  return {
    $,
    $$,
    clamp,
    lerp,
    easeOutCubic,
    prefersReducedMotion,
    isFinePointer,
    getCssToken,
    hexToRgb,
    pointer,
    addRafTask,
    removeRafTask,
    startRafLoop
  };
})();
