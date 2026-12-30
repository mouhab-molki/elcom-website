/**
 * ظهور العناصر عند التمرير — يُفعَّل عبر [data-reveal]. يتكرر في الاتجاهين
 * (يظهر عند النزول ويختفي عند الصعود)، يحترم تقليل الحركة، ويعرض المحتوى
 * مباشرة إذا لم يدعم المتصفح IntersectionObserver.
 */
export function initReveal() {
  const items = Array.from(document.querySelectorAll('[data-reveal]'));
  if (items.length === 0) return;

  const isDesktop = window.matchMedia('(min-width: 701px)').matches;
  if (isDesktop) {
    items.forEach((item, i) => {
      item.dataset.revealFrom = (i % 2 === 0) ? 'left' : 'right';
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  // نترك الحالة المخفية تُرسم أولاً حتى يعمل الانتقال مع العناصر الظاهرة
  // أصلاً عند تحميل الصفحة.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            } else {
              entry.target.classList.remove('is-visible');
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      items.forEach((item) => observer.observe(item));
    });
  });
}
