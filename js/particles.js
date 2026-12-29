(function () {
  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const hero = canvas.closest('.hero');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId = null;
  let heroVisible = true;
  const mouse = { x: -9999, y: -9999 };

  function getPalette() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return isDark
      ? {
          dot: 'rgba(45, 212, 191, 0.55)',
          line: 'rgba(45, 212, 191, 0.16)',
          mouseLine: 'rgba(96, 165, 250, 0.42)'
        }
      : {
          dot: 'rgba(15, 118, 110, 0.42)',
          line: 'rgba(15, 118, 110, 0.14)',
          mouseLine: 'rgba(29, 78, 216, 0.30)'
        };
  }

  let palette = getPalette();
  const LINK_DISTANCE = 115;
  const MOUSE_DISTANCE = 150;

  function particleCount() {
    return Math.min(95, Math.max(32, Math.floor((width * height) / 15000)));
  }

  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.7 + 0.8
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: particleCount() }, createParticle);
    if (reduceMotion.matches) drawFrame(false);
  }

  function drawFrame(advance) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (advance) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = palette.dot;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);

        if (dist < LINK_DISTANCE) {
          ctx.globalAlpha = 1 - dist / LINK_DISTANCE;
          ctx.strokeStyle = palette.line;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }

      const mdx = p.x - mouse.x;
      const mdy = p.y - mouse.y;
      const mDist = Math.hypot(mdx, mdy);

      if (mDist < MOUSE_DISTANCE) {
        ctx.globalAlpha = 1 - mDist / MOUSE_DISTANCE;
        ctx.strokeStyle = palette.mouseLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }

  function loop() {
    drawFrame(true);
    animationId = requestAnimationFrame(loop);
  }

  function start() {
    if (animationId || reduceMotion.matches || !heroVisible || document.hidden) return;
    animationId = requestAnimationFrame(loop);
  }

  function stop() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  function updateState() {
    const shouldRun = !reduceMotion.matches && heroVisible && !document.hidden;
    if (shouldRun) {
      start();
    } else {
      stop();
      if (reduceMotion.matches) drawFrame(false);
    }
  }

  if (hero) {
    hero.addEventListener('pointermove', (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    });

    hero.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        heroVisible = entries[0].isIntersecting;
        updateState();
      });

      observer.observe(hero);
    }
  }

  document.addEventListener('visibilitychange', updateState);

  if (typeof reduceMotion.addEventListener === 'function') {
    reduceMotion.addEventListener('change', updateState);
  } else if (typeof reduceMotion.addListener === 'function') {
    reduceMotion.addListener(updateState);
  }

  window.addEventListener('resize', resize);

  if ('MutationObserver' in window) {
    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
      drawFrame(false);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  resize();
  start();
})();
