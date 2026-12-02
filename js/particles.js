/*
 * Controls: Fixed background particle constellation with connecting lines and cursor repulsion.
 * Safe to edit: Adjust connection distance or drift speed; particle count comes from js/config.js.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initParticles = () => {
  const { $, prefersReducedMotion, isFinePointer, getCssToken, hexToRgb, pointer, addRafTask } = window.UTILS;
  const canvas = $('#constellation');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const fgRgb = hexToRgb(getCssToken('--fg') || '#eceef4');
  const vRgb = hexToRgb(getCssToken('--v') || '#8f7bff');

  const particles = [];
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);

    if (particles.length === 0) {
      for (let i = 0; i < window.CONFIG.particleCount; i++) {
        particles.push({
          x: Math.random() * viewW,
          y: Math.random() * viewH,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1 + Math.random() * 1.4
        });
      }
    }
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  addRafTask(() => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReducedMotion) {
        if (isFinePointer && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d > 0 && d < 120) {
            const force = (1 - d / 120) * 1.4;
            p.x += (dx / d) * force;
            p.y += (dy / d) * force;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = viewW;
        else if (p.x > viewW) p.x = 0;
        if (p.y < 0) p.y = viewH;
        else if (p.y > viewH) p.y = 0;
      }

      ctx.fillStyle = `rgba(${fgRgb.r}, ${fgRgb.g}, ${fgRgb.b}, 0.28)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 115) {
          const alpha = (1 - dist / 115) * 0.13;
          ctx.strokeStyle = `rgba(${vRgb.r}, ${vRgb.g}, ${vRgb.b}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }
  });
};
