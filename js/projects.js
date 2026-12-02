/*
 * Controls: Renders the project list from data/projects.js, handles expand/collapse, and drives the typing hover tooltip.
 * Safe to edit: Adjust layout of project cards; project data lives in data/projects.js and typing speed in js/config.js.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initProjects = () => {
  const { $, $$, clamp, lerp, prefersReducedMotion, isFinePointer, pointer, addRafTask } = window.UTILS;
  const listEl = $('#projects-list');
  const tooltipEl = $('#terminal-tooltip');
  const tooltipTextEl = $('#terminal-text');
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

  if (!listEl) return;

  let typingTimer = null;
  let tooltipVisible = false;
  let tipX = -999;
  let tipY = -999;

  function stopTyping() {
    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }

  function startTooltip(useCase) {
    if (!isFinePointer || prefersReducedMotion || !tooltipEl || !tooltipTextEl) return;
    stopTyping();
    tooltipTextEl.textContent = '';
    tooltipVisible = true;
    tipX = pointer.x + window.CONFIG.tooltipOffset.x;
    tipY = pointer.y + window.CONFIG.tooltipOffset.y;
    tooltipEl.classList.add('is-visible');

    let idx = 0;
    typingTimer = setInterval(() => {
      idx += 1;
      tooltipTextEl.textContent = useCase.slice(0, idx);
      if (idx >= useCase.length) stopTyping();
    }, window.CONFIG.typingSpeedMs);
  }

  function hideTooltip() {
    stopTyping();
    tooltipVisible = false;
    if (tooltipEl) tooltipEl.classList.remove('is-visible');
  }

  addRafTask(() => {
    if (!isFinePointer || !tooltipVisible || !tooltipEl) return;
    const offset = window.CONFIG.tooltipOffset;
    const maxX = window.innerWidth - tooltipEl.offsetWidth - 12;
    const maxY = window.innerHeight - tooltipEl.offsetHeight - 12;
    const targetX = clamp(pointer.x + offset.x, 12, Math.max(12, maxX));
    const targetY = clamp(pointer.y + offset.y, 12, Math.max(12, maxY));
    tipX = lerp(tipX, targetX, 0.2);
    tipY = lerp(tipY, targetY, 0.2);
    tooltipEl.style.transform = `translate3d(${tipX.toFixed(1)}px, ${tipY.toFixed(1)}px, 0)`;
  });

  listEl.textContent = '';

  projects.forEach((proj, index) => {
    const item = document.createElement('article');
    item.className = 'project-item';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'project-trigger';
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', `project-panel-${index}`);

    const titleSpan = document.createElement('span');
    titleSpan.className = 'project-title';
    titleSpan.textContent = proj.name;

    const taglineSpan = document.createElement('span');
    taglineSpan.className = 'project-tagline';
    taglineSpan.textContent = proj.tagline;

    trigger.append(titleSpan, taglineSpan);

    const panel = document.createElement('div');
    panel.className = 'project-panel';
    panel.id = `project-panel-${index}`;

    const inner = document.createElement('div');
    inner.className = 'project-panel-inner';

    const details = document.createElement('div');
    details.className = 'project-details';

    const desc = document.createElement('p');
    desc.className = 'project-desc';
    desc.textContent = proj.description;

    const tagsWrap = document.createElement('div');
    tagsWrap.className = 'project-tags';
    (proj.tags || []).forEach((tag) => {
      const chip = document.createElement('span');
      chip.className = 'tag-chip';
      chip.textContent = tag;
      tagsWrap.appendChild(chip);
    });

    const linksWrap = document.createElement('div');
    linksWrap.className = 'project-links';

    const repoLink = document.createElement('a');
    repoLink.className = 'project-link';
    repoLink.href = proj.repoUrl || '#';
    if (proj.repoUrl && proj.repoUrl !== '#') {
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
    }
    repoLink.textContent = 'Open on GitHub';
    linksWrap.appendChild(repoLink);

    if (proj.demoUrl && proj.demoUrl.trim() !== '') {
      const demoLink = document.createElement('a');
      demoLink.className = 'project-link';
      demoLink.href = proj.demoUrl;
      demoLink.target = '_blank';
      demoLink.rel = 'noopener noreferrer';
      demoLink.textContent = 'Live demo';
      linksWrap.appendChild(demoLink);
    }

    details.append(desc, tagsWrap, linksWrap);
    inner.appendChild(details);
    panel.appendChild(inner);
    item.append(trigger, panel);
    listEl.appendChild(item);

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      $$('.project-item', listEl).forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = $('.project-trigger', other);
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    trigger.addEventListener('pointerenter', () => startTooltip(proj.useCase || ''));
    trigger.addEventListener('pointerleave', hideTooltip);
  });
};
