// ظهور العناصر عند التمرير عبر [data-reveal] (IntersectionObserver).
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

  // تأخير لتطبيق transition على العناصر الظاهرة عند التحميل.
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
