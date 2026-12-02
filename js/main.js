/*
 * Controls: Application entry point — initializes all modules in order after DOM ready and starts the rAF loop.
 * Safe to edit: Change initialization order if you add new modules.
 */

document.addEventListener('DOMContentLoaded', () => {
  const app = window.PORTFOLIO || {};

  // Populate DOM content first so magnetic/cursor hooks see all links & buttons
  if (app.initContact) app.initContact();
  if (app.initProjects) app.initProjects();
  if (app.initMarquee) app.initMarquee();
  if (app.initScrollEffects) app.initScrollEffects();
  if (app.initRoleScramble) app.initRoleScramble();
  if (app.initHeroName) app.initHeroName();
  if (app.initPhotoDots) app.initPhotoDots();
  if (app.initParticles) app.initParticles();
  if (app.initCursor) app.initCursor();
  if (app.initPreloader) app.initPreloader();

  window.UTILS.startRafLoop();
});
