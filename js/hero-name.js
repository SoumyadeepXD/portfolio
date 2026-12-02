/*
 * Controls: Hero name per-letter split, rise-in stagger, and cursor-reactive weight/width.
 * Safe to edit: Adjust proximity radius or weight/width bounds.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initHeroName = () => {
  const { $, clamp, lerp, prefersReducedMotion, isFinePointer, pointer, addRafTask } = window.UTILS;
  const heroNameEl = $('#hero-name');
  if (!heroNameEl) return;

  const fullName = (window.PROFILE && window.PROFILE.name) || 'Soumyadeep Dolui';
  heroNameEl.setAttribute('aria-label', fullName);
  heroNameEl.textContent = '';

  const parts = fullName.trim().split(/\s+/);
  const lines = parts.length > 1 ? [parts[0], parts.slice(1).join(' ')] : [fullName];
  const chars = [];

  lines.forEach((lineText) => {
    const lineEl = document.createElement('span');
    lineEl.className = 'hero-name-line';
    for (const ch of lineText) {
      const span = document.createElement('span');
      span.className = 'hero-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      lineEl.appendChild(span);
      chars.push({
        el: span,
        wght: 300,
        wdth: 75,
        cx: 0,
        cy: 0
      });
    }
    heroNameEl.appendChild(lineEl);
  });

  function measure() {
    for (const item of chars) {
      const r = item.el.getBoundingClientRect();
      item.cx = r.left + r.width * 0.5;
      item.cy = r.top + r.height * 0.5;
    }
  }

  let ready = false;
  window.addEventListener('site:ready', () => {
    chars.forEach((item, idx) => {
      setTimeout(() => {
        item.el.classList.add('is-in');
      }, prefersReducedMotion ? 0 : idx * 32);
    });
    setTimeout(() => {
      measure();
      ready = true;
    }, prefersReducedMotion ? 0 : 950);
  });

  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('scroll', measure, { passive: true });

  if (!prefersReducedMotion && isFinePointer) {
    addRafTask(() => {
      if (!ready || !pointer.active) return;
      for (const item of chars) {
        const dist = Math.hypot(pointer.x - item.cx, pointer.y - item.cy);
        const influence = clamp(1 - dist / 220, 0, 1);
        const targetWght = 300 + influence * 500; // 300 to 800
        const targetWdth = 75 + influence * 25;  // 75 to 100
        item.wght = lerp(item.wght, targetWght, 0.14);
        item.wdth = lerp(item.wdth, targetWdth, 0.14);
        item.el.style.fontVariationSettings = `'wght' ${item.wght.toFixed(0)}, 'wdth' ${item.wdth.toFixed(1)}`;
      }
    });
  }
};
