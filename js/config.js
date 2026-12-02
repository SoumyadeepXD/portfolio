/*
 * Controls: All tweakable animation speeds, counts, thresholds, and offsets.
 * Safe to edit: Change any number here to tune how the site feels.
 */

window.CONFIG = {
  // Portrait dot matrix
  gridColumns: 64,
  dotThreshold: 0.2,
  dotFlyInMs: { min: 1500, max: 2800 },
  dotDelayMaxMs: 1500,
  dotRepelRadius: 80,
  photoHeightVh: 44,

  // Background constellation
  particleCount: 90,

  // Text & tooltips
  typingSpeedMs: 24,
  roleChangeMs: 2800,
  tooltipOffset: { x: 28, y: 22 },

  // Marquee & preloader & cursor
  marqueeBaseSpeedMs: 45000,
  preloaderSpeed: 1150,
  cursorLag: 0.16
};
