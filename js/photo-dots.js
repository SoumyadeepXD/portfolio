/*
 * Controls: Dotted portrait canvas behind the hero, fly-in formation, cursor scatter, and local photo preview.
 * Safe to edit: Adjust bust shading or breathing amplitude; grid/timing numbers come from js/config.js.
 */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.initPhotoDots = () => {
  const {
    $,
    clamp,
    easeOutCubic,
    prefersReducedMotion,
    isFinePointer,
    getCssToken,
    hexToRgb,
    pointer,
    addRafTask
  } = window.UTILS;
  const cfg = window.CONFIG;

  const canvas = $('#portrait-canvas');
  const heroEl = $('#hero');
  const frameEl = $('#portrait-frame');
  const uploadInput = $('#photo-upload');
  if (!canvas || !heroEl || !frameEl) return;

  document.documentElement.style.setProperty('--portrait-h', `${cfg.photoHeightVh}vh`);

  const ctx = canvas.getContext('2d');
  const cStart = hexToRgb(getCssToken('--v') || '#8f7bff');
  const cEnd = hexToRgb(getCssToken('--acc') || '#66f2c9');
  const palette = Array.from({ length: 8 }, (_, i) => {
    const t = i / 7;
    const r = Math.round(cStart.r + (cEnd.r - cStart.r) * t);
    const g = Math.round(cStart.g + (cEnd.g - cStart.g) * t);
    const b = Math.round(cStart.b + (cEnd.b - cStart.b) * t);
    return `rgb(${r}, ${g}, ${b})`;
  });

  let buckets = Array.from({ length: 8 }, () => []);
  let dotsReady = false;
  let siteReady = prefersReducedMotion;
  let formationStart = 0;
  let dpr = 1;
  let canvasW = 0;
  let canvasH = 0;
  let heroRectCached = heroEl.getBoundingClientRect();
  let activeSource = null; // null = auto priority, string = user-picked data URL

  function createPlaceholderBustCanvas() {
    const w = 160;
    const h = 200;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const g = off.getContext('2d');

    g.fillStyle = '#000000';
    g.fillRect(0, 0, w, h);

    // Torso
    const torsoGrad = g.createRadialGradient(72, 148, 8, 80, 170, 72);
    torsoGrad.addColorStop(0, '#cfcfcf');
    torsoGrad.addColorStop(0.6, '#6e6e6e');
    torsoGrad.addColorStop(1, '#141414');
    g.fillStyle = torsoGrad;
    g.beginPath();
    g.moveTo(18, 200);
    g.bezierCurveTo(20, 148, 44, 132, 80, 132);
    g.bezierCurveTo(116, 132, 140, 148, 142, 200);
    g.closePath();
    g.fill();

    // Neck
    g.fillStyle = '#7c7c7c';
    g.beginPath();
    g.roundRect(64, 106, 32, 34, 12);
    g.fill();

    // Head
    const faceGrad = g.createRadialGradient(70, 66, 6, 80, 74, 48);
    faceGrad.addColorStop(0, '#f2f2f2');
    faceGrad.addColorStop(0.55, '#9e9e9e');
    faceGrad.addColorStop(1, '#2b2b2b');
    g.fillStyle = faceGrad;
    g.beginPath();
    g.ellipse(80, 74, 34, 44, 0, 0, Math.PI * 2);
    g.fill();

    // Hair silhouette
    g.fillStyle = '#383838';
    g.beginPath();
    g.moveTo(46, 68);
    g.bezierCurveTo(46, 34, 114, 34, 114, 68);
    g.bezierCurveTo(110, 48, 96, 42, 80, 42);
    g.bezierCurveTo(64, 42, 50, 48, 46, 68);
    g.closePath();
    g.fill();

    // Subtle rim light
    const rimGrad = g.createRadialGradient(108, 56, 2, 100, 62, 42);
    rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
    rimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    g.fillStyle = rimGrad;
    g.beginPath();
    g.ellipse(80, 74, 34, 44, 0, 0, Math.PI * 2);
    g.fill();

    return off;
  }

  function sampleSourceToDots(source, replay) {
    heroRectCached = heroEl.getBoundingClientRect();
    const frameRect = frameEl.getBoundingClientRect();

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = heroRectCached.width;
    canvasH = heroRectCached.height;
    canvas.width = Math.max(1, Math.floor(canvasW * dpr));
    canvas.height = Math.max(1, Math.floor(canvasH * dpr));

    const cols = cfg.gridColumns;
    const rows = Math.round(cols * 1.25); // 4:5 ratio
    const off = document.createElement('canvas');
    off.width = cols;
    off.height = rows;
    const offCtx = off.getContext('2d', { willReadFrequently: true });

    const srcW = source.width || source.naturalWidth || 160;
    const srcH = source.height || source.naturalHeight || 200;
    const srcRatio = srcW / srcH;
    const gridRatio = cols / rows;
    let sx = 0, sy = 0, sw = srcW, sh = srcH;
    if (srcRatio > gridRatio) {
      sw = srcH * gridRatio;
      sx = (srcW - sw) * 0.5;
    } else {
      sh = srcW / gridRatio;
      sy = (srcH - sh) * 0.5;
    }

    offCtx.drawImage(source, sx, sy, sw, sh, 0, 0, cols, rows);

    // Will throw SecurityError if canvas is tainted by file:// image
    const pixels = offCtx.getImageData(0, 0, cols, rows).data;

    const targetX0 = frameRect.left - heroRectCached.left;
    const targetY0 = frameRect.top - heroRectCached.top;
    const cellW = frameRect.width / cols;
    const cellH = frameRect.height / rows;
    const maxRadius = Math.min(cellW, cellH) * 0.48;
    const diag = Math.hypot(canvasW, canvasH);

    const nextBuckets = Array.from({ length: 8 }, () => []);
    let totalDots = 0;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = (r * cols + c) * 4;
        const lum = (0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2]) / 255;
        if (lum <= cfg.dotThreshold) continue;

        const tx = targetX0 + (c + 0.5) * cellW;
        const ty = targetY0 + (r + 0.5) * cellH;
        const radius = clamp((lum - 0.12) * maxRadius * 1.15, 0.9, maxRadius);
        const bucketIdx = Math.min(7, Math.floor(((c / cols + r / rows) * 0.5) * 8));

        const angle = Math.random() * Math.PI * 2;
        const dist = diag * (0.7 + Math.random() * 0.15);
        const startX = tx + Math.cos(angle) * dist;
        const startY = ty + Math.sin(angle) * dist;
        const curve = (Math.random() - 0.5) * diag * 0.35;

        nextBuckets[bucketIdx].push({
          tx,
          ty,
          x: prefersReducedMotion || !replay ? tx : startX,
          y: prefersReducedMotion || !replay ? ty : startY,
          vx: 0,
          vy: 0,
          sx: startX,
          sy: startY,
          curve,
          r: radius,
          delay: Math.random() * cfg.dotDelayMaxMs,
          duration: cfg.dotFlyInMs.min + Math.random() * (cfg.dotFlyInMs.max - cfg.dotFlyInMs.min),
          phase: Math.random() * Math.PI * 2
        });
        totalDots++;
      }
    }

    return { nextBuckets, totalDots };
  }

  function applySample(source, replay) {
    const { nextBuckets } = sampleSourceToDots(source, replay);
    buckets = nextBuckets;
    dotsReady = true;
    formationStart = replay && !prefersReducedMotion ? performance.now() : performance.now() - 10000;
  }

  function loadImageUrl(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }

  async function buildDots(replay = true) {
    if (activeSource) {
      try {
        const img = await loadImageUrl(activeSource);
        applySample(img, replay);
        return;
      } catch {
        // Fall through to default priority
      }
    }

    // Priority 1: window.PHOTO_DATA_URL
    if (window.PHOTO_DATA_URL && window.PHOTO_DATA_URL.trim() !== '') {
      try {
        const img = await loadImageUrl(window.PHOTO_DATA_URL);
        applySample(img, replay);
        return;
      } catch {
        // Fall through
      }
    }

    // Priority 2: assets/photo.jpg (works over http; catches tainted canvas on file://)
    try {
      const img = await loadImageUrl('assets/photo.jpg');
      const { nextBuckets, totalDots } = sampleSourceToDots(img, replay);
      if (totalDots >= 10) {
        buckets = nextBuckets;
        dotsReady = true;
        formationStart = replay && !prefersReducedMotion ? performance.now() : performance.now() - 10000;
        return;
      }
    } catch {
      // Tainted canvas or missing image — fall through to generated bust
    }

    // Priority 3: generated placeholder bust
    applySample(createPlaceholderBustCanvas(), replay);
  }

  if (uploadInput) {
    uploadInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          activeSource = reader.result;
          buildDots(true);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  window.addEventListener('site:ready', () => {
    siteReady = true;
    formationStart = performance.now();
  });

  window.addEventListener('scroll', () => {
    heroRectCached = heroEl.getBoundingClientRect();
  }, { passive: true });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildDots(false);
    }, 120);
  });

  addRafTask((now) => {
    if (!dotsReady || !siteReady) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvasW, canvasH);

    const elapsed = now - formationStart;
    const localMouseX = pointer.x - heroRectCached.left;
    const localMouseY = pointer.y - heroRectCached.top;

    for (let b = 0; b < 8; b++) {
      const bucket = buckets[b];
      if (bucket.length === 0) continue;
      ctx.fillStyle = palette[b];
      ctx.beginPath();

      for (let i = 0; i < bucket.length; i++) {
        const d = bucket[i];
        if (prefersReducedMotion) {
          ctx.moveTo(d.tx + d.r, d.ty);
          ctx.arc(d.tx, d.ty, d.r, 0, Math.PI * 2);
          continue;
        }

        const tRaw = (elapsed - d.delay) / d.duration;
        if (tRaw < 0) continue;

        if (tRaw < 1) {
          const e = easeOutCubic(tRaw);
          const arc = Math.sin(tRaw * Math.PI) * d.curve;
          const dx = d.tx - d.sx;
          const dy = d.ty - d.sy;
          const len = Math.hypot(dx, dy) || 1;
          d.x = d.sx + dx * e + (-dy / len) * arc;
          d.y = d.sy + dy * e + (dx / len) * arc;
        } else {
          const breathX = Math.sin(now * 0.0014 + d.phase) * 1.4;
          const breathY = Math.cos(now * 0.0012 + d.phase) * 1.4;
          const targetX = d.tx + breathX;
          const targetY = d.ty + breathY;

          if (isFinePointer && pointer.active) {
            const mx = d.x - localMouseX;
            const my = d.y - localMouseY;
            const mDist = Math.hypot(mx, my);
            if (mDist > 0 && mDist < cfg.dotRepelRadius) {
              const push = (1 - mDist / cfg.dotRepelRadius) * 18;
              d.vx += (mx / mDist) * push * 0.22;
              d.vy += (my / mDist) * push * 0.22;
            }
          }

          d.vx += (targetX - d.x) * 0.1;
          d.vy += (targetY - d.y) * 0.1;
          d.vx *= 0.78;
          d.vy *= 0.78;
          d.x += d.vx;
          d.y += d.vy;
        }

        ctx.moveTo(d.x + d.r, d.y);
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      }

      ctx.fill();
    }
  });

  buildDots(!prefersReducedMotion);
};
