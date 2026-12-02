/*
 * Controls: Scroll progress bar, About bio/facts population, word-by-word scroll reveal, masked heading reveals, and section spotlights.
 * Safe to edit: Adjust IntersectionObserver threshold or word reveal pacing.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initScrollEffects = () => {
  const { $, $$, clamp, prefersReducedMotion, isFinePointer } = window.UTILS;
  const profile = window.PROFILE || {};

  // Populate About paragraph and split into word spans
  const aboutPara = $('#about-paragraph');
  const aboutWords = [];
  if (aboutPara) {
    const text = (profile.about || '').trim();
    const words = text ? text.split(/\s+/) : [];
    aboutPara.textContent = '';
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'about-word';
      span.textContent = word;
      aboutPara.appendChild(span);
      if (i < words.length - 1) aboutPara.appendChild(document.createTextNode(' '));
      aboutWords.push(span);
    });
  }

  // Populate Facts list
  const factsList = $('#facts-list');
  if (factsList && Array.isArray(profile.facts)) {
    factsList.textContent = '';
    profile.facts.forEach((fact) => {
      const row = document.createElement('div');
      row.className = 'fact-row';

      const dt = document.createElement('dt');
      dt.className = 'fact-key';
      dt.textContent = fact.key;

      const dd = document.createElement('dd');
      dd.className = 'fact-val';
      dd.textContent = fact.value;

      row.append(dt, dd);
      factsList.appendChild(row);
    });
  }

  // Masked heading reveals
  const revealEls = $$('.reveal-heading, .contact-heading');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Cursor spotlight on About and Contact sections
  if (isFinePointer) {
    $$('.spotlight-section').forEach((sec) => {
      sec.addEventListener('pointermove', (e) => {
        const r = sec.getBoundingClientRect();
        sec.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
        sec.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
        sec.style.setProperty('--spot-op', '1');
      });
      sec.addEventListener('pointerleave', () => {
        sec.style.setProperty('--spot-op', '0');
      });
    });
  }

  // Progress bar + About word-by-word reveal
  const progressEl = $('#scroll-progress');
  function updateScroll() {
    if (progressEl) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = clamp(window.scrollY / maxScroll, 0, 1);
      progressEl.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (!prefersReducedMotion && aboutPara && aboutWords.length) {
      const r = aboutPara.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.25;
      const p = clamp((start - r.top) / (start - end + r.height * 0.45), 0, 1);
      const litCount = Math.floor(p * aboutWords.length);
      for (let i = 0; i < aboutWords.length; i++) {
        aboutWords[i].style.color = i <= litCount ? 'var(--fg)' : 'var(--mut)';
      }
    }
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll, { passive: true });
  updateScroll();
};
