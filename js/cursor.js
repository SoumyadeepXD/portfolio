/*
 * Controls: Custom mint dot + lagging ring cursor and magnetic button/link pull.
 * Safe to edit: Adjust magnetic pull strength; lag comes from js/config.js.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initCursor = () => {
  const { $, $$, lerp, prefersReducedMotion, isFinePointer, pointer, addRafTask } = window.UTILS;
  if (!isFinePointer) return;

  document.body.classList.add('has-custom-cursor');

  const dot = $('#cursor-dot');
  const ring = $('#cursor-ring');
  let ringX = -999;
  let ringY = -999;
  let visible = false;

  window.addEventListener('pointermove', () => {
    if (!visible) {
      visible = true;
      ringX = pointer.x;
      ringY = pointer.y;
      if (dot) dot.style.opacity = '1';
      if (ring) ring.style.opacity = '1';
    }
  }, { passive: true });

  document.addEventListener('pointerover', (e) => {
    if (e.target.closest('a, button, label')) {
      document.body.classList.add('cursor-hover');
    } else {
      document.body.classList.remove('cursor-hover');
    }
  });

  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width * 0.5)) * 0.28;
      const dy = (e.clientY - (r.top + r.height * 0.5)) * 0.28;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });

  addRafTask(() => {
    if (!pointer.active || !dot || !ring) return;
    dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
    ringX = lerp(ringX, pointer.x, window.CONFIG.cursorLag);
    ringY = lerp(ringY, pointer.y, window.CONFIG.cursorLag);
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
  });
};
