/** تفاعل شبكة الهيرو والضوء مع المؤشر (الماوس واللمس). */
export function initHeroFx() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  // حساب إزاحة الشبكة وموضع الضوء انطلاقاً من موضع المؤشر.
  const update = (x, y) => {
    const r = hero.getBoundingClientRect();
    const px = ((x - r.left) / r.width - 0.5) * 24;
    const py = ((y - r.top) / r.height - 0.5) * 24;
    hero.style.setProperty('--hero-x', px.toFixed(1) + 'px');
    hero.style.setProperty('--hero-y', py.toFixed(1) + 'px');
    hero.style.setProperty('--mx', (x - r.left).toFixed(0) + 'px');
    hero.style.setProperty('--my', (y - r.top).toFixed(0) + 'px');
  };

  // إعادة الشبكة والضوء إلى الوضع الافتراضي عند خروج المؤشر.
  const reset = () => {
    hero.style.setProperty('--hero-x', '0px');
    hero.style.setProperty('--hero-y', '0px');
    hero.style.setProperty('--mx', '50%');
    hero.style.setProperty('--my', '50%');
  };

  hero.addEventListener('pointermove', (e) => update(e.clientX, e.clientY));
  hero.addEventListener('pointerleave', reset);

  // موجة دائرية عند النقر أو اللمس.
  hero.addEventListener('pointerdown', (e) => {
    const r = hero.getBoundingClientRect();
    const rx = (e.clientX - r.left).toFixed(0) + 'px';
    const ry = (e.clientY - r.top).toFixed(0) + 'px';
    const ripple = document.createElement('span');
    ripple.className = 'hero__ripple';
    ripple.style.left = rx;
    ripple.style.top = ry;
    hero.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });
}
