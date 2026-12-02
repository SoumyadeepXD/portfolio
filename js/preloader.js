/*
 * Controls: Full-screen 0-to-100 preloader counter, curtain exit, and the "site:ready" event.
 * Safe to edit: Adjust curtain delay if needed; speed is controlled by js/config.js.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initPreloader = () => {
  const { $, clamp, easeOutCubic, prefersReducedMotion, addRafTask, removeRafTask } = window.UTILS;
  const preloaderEl = $('#preloader');
  const countEl = $('#preloader-count');

  function fireReady() {
    window.dispatchEvent(new CustomEvent('site:ready'));
  }

  if (!preloaderEl || prefersReducedMotion) {
    if (preloaderEl) preloaderEl.classList.add('is-done');
    fireReady();
    return;
  }

  const start = performance.now();
  const duration = window.CONFIG.preloaderSpeed;
  let closing = false;

  function step(now) {
    if (closing) return;
    const p = clamp((now - start) / duration, 0, 1);
    if (countEl) {
      countEl.textContent = String(Math.round(easeOutCubic(p) * 100));
    }
    if (p >= 1) {
      closing = true;
      removeRafTask(step);
      preloaderEl.classList.add('is-done');
      setTimeout(fireReady, 260);
    }
  }

  addRafTask(step);
};
