/** حقل جسيمات خفيف في الهيرو مرسوم على عنصر canvas. */
export function initHeroParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  // احترام تقليل الحركة: لا جسيمات متحركة.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (hero.dataset.particlesInit === '1') return;
  const mobile = window.innerWidth < 768;
  hero.dataset.particlesInit = '1';

  const canvas = document.createElement('canvas');
  canvas.className = 'hero__particles';
  canvas.setAttribute('aria-hidden', 'true');
  hero.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  // ضبط أبعاد اللوحة حسب حجم الهيرو ونسبة دقة الشاشة.
  const resize = () => {
    const r = hero.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  setTimeout(resize, 120);

  const pts = [];
  // إنشاء نقاط الجسيمات بعدد يتناسب مع مساحة الهيرو ونوع الجهاز.
  const buildPts = () => {
    if (pts.length) return;
    const N = mobile ? Math.min(48, Math.floor((w * h) / 16000)) : Math.min(100, Math.floor((w * h) / 12000));
    for (let i = 0; i < N; i++) {
      pts.push({
        x: Math.random() * (w || 1),
        y: Math.random() * (h || 1),
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      });
    }
  };

  let mx = -9999, my = -9999;
  let started = false;
  let onScreen = true;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
  });
  hero.addEventListener('pointerleave', () => { mx = -9999; my = -9999; });

  let raf;
  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    // تحديث مواضع الجسيمات وردّها عن المؤشر.
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      // تنافر الجسيمات عن المؤشر.
      const dx = p.x - mx, dy = p.y - my;
      const dist = Math.hypot(dx, dy);
      if (dist < 110 && dist > 0) {
        const force = (110 - dist) / 110 * 0.6;
        p.x += (dx / dist) * force;
        p.y += (dy / dist) * force;
      }
    }
    // رسم الخطوط بين الجسيمات المتقاربة.
    ctx.strokeStyle = 'rgba(124, 196, 242, 0.18)';
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < (mobile ? 90 : 120)) {
          ctx.globalAlpha = 1 - d / 120;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    // رسم نقاط الجسيمات.
    ctx.fillStyle = 'rgba(169, 228, 47, 0.7)';
    for (const p of pts) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    // لا نجدول إطاراً جديداً إن كان الهيرو خارج الشاشة أو التبويب مخفياً.
    if (onScreen && !document.hidden) raf = requestAnimationFrame(tick);
  };
  // بدء/إيقاف الحلقة دون تكرار الطلبات.
  const start = () => {
    if (!started || document.hidden || !onScreen) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };
  const tryStart = () => {
    resize();
    if (w > 0 && h > 0) {
      buildPts();
      if (pts.length) { started = true; start(); }
    } else {
      setTimeout(tryStart, 200);
    }
  };
  tryStart();
  window.addEventListener('load', tryStart, { once: true });

  const onResize = () => { resize(); };
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else start();
  });
  // إيقاف الرسم عندما يخرج الهيرو من الشاشة لتوفير المعالج والبطارية.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      onScreen = entries[0].isIntersecting;
      if (onScreen) start();
      else cancelAnimationFrame(raf);
    }).observe(hero);
  }
}
