/*
 * Controls: Skills and outlined marquees powered by Web Animations API with scroll-velocity speed-up.
 * Safe to edit: Adjust velocity multiplier; base duration comes from js/config.js.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initMarquee = () => {
  const { $, lerp, prefersReducedMotion, addRafTask } = window.UTILS;
  const profile = window.PROFILE || {};

  function populateGroup(trackId, items) {
    const track = $(trackId);
    if (!track || !Array.isArray(items) || !items.length) return null;

    const group = document.createElement('div');
    group.className = 'marquee-group';

    items.forEach((label) => {
      const text = document.createElement('span');
      text.textContent = label;
      const sep = document.createElement('span');
      sep.className = 'marquee-sep';
      group.append(text, sep);
    });

    track.appendChild(group);

    if (!prefersReducedMotion) {
      const clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    }

    return track;
  }

  const skillsTrack = populateGroup('#marquee-skills', profile.skills);
  const outlinedTrack = populateGroup('#marquee-outlined', profile.secondaryMarquee);

  if (prefersReducedMotion) return;

  const animations = [];
  const baseMs = window.CONFIG.marqueeBaseSpeedMs;

  if (skillsTrack) {
    animations.push(
      skillsTrack.animate(
        [{ transform: 'translate3d(0, 0, 0)' }, { transform: 'translate3d(-50%, 0, 0)' }],
        { duration: baseMs, iterations: Infinity, easing: 'linear' }
      )
    );
  }

  if (outlinedTrack) {
    animations.push(
      outlinedTrack.animate(
        [{ transform: 'translate3d(-50%, 0, 0)' }, { transform: 'translate3d(0, 0, 0)' }],
        { duration: Math.round(baseMs * 1.15), iterations: Infinity, easing: 'linear' }
      )
    );
  }

  let lastY = window.scrollY;
  let velocity = 0;
  let rate = 1;

  window.addEventListener('scroll', () => {
    const nowY = window.scrollY;
    velocity = Math.min(180, Math.abs(nowY - lastY));
    lastY = nowY;
  }, { passive: true });

  addRafTask(() => {
    velocity *= 0.92;
    rate = lerp(rate, 1 + velocity * 0.045, 0.1);
    for (const anim of animations) {
      anim.playbackRate = rate;
    }
  });
};
