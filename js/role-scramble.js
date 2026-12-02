/*
 * Controls: Intro line and scramble-text role rotator cycling through PROFILE.roles.
 * Safe to edit: Change scramble characters or duration; interval comes from js/config.js.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initRoleScramble = () => {
  const { $, clamp, prefersReducedMotion, addRafTask } = window.UTILS;
  const introEl = $('#hero-intro');
  const roleEl = $('#hero-role');
  const profile = window.PROFILE || {};

  if (introEl && profile.intro) {
    introEl.textContent = profile.intro;
  }

  const roles = Array.isArray(profile.roles) && profile.roles.length ? profile.roles : ['SDE'];
  if (!roleEl) return;
  roleEl.textContent = roles[0];

  if (prefersReducedMotion || roles.length < 2) return;

  const glyphs = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_';
  let roleIndex = 0;
  let scramble = null;

  addRafTask((now) => {
    if (!scramble) return;
    const p = clamp((now - scramble.start) / scramble.duration, 0, 1);
    const settled = Math.floor(p * scramble.target.length);
    let out = '';
    for (let i = 0; i < scramble.len; i++) {
      if (i < settled) {
        out += scramble.target[i] || '';
      } else if (i < scramble.target.length) {
        out += glyphs[Math.floor(Math.random() * glyphs.length)];
      }
    }
    roleEl.textContent = p < 1 ? out : scramble.target;
    if (p >= 1) scramble = null;
  });

  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    const target = roles[roleIndex];
    scramble = {
      target,
      start: performance.now(),
      duration: 560,
      len: Math.max((roleEl.textContent || '').length, target.length)
    };
  }, window.CONFIG.roleChangeMs);
};
