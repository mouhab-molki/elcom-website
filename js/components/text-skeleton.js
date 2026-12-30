/** هيكل تحميل (shimmer) قصير على نصوص المحتوى والفوتر (والهيرو) أثناء التحميل. */
export function initTextSkeleton() {
  // نستهدف نصوص المحتوى ونصوص الفوتر (لون الهيكل يتبع خلفية كل قسم).
  var targets = document.querySelectorAll('main :is(h1,h2,h3,h4,p,li,td,th), main :is(.service-row__icon, .info-card__icon, .contact-channel__icon), .site-footer :is(h2,h3,p,li)');
  var els = [];
  targets.forEach(function (el) {
    if (el.closest('[data-no-skeleton]')) return;
    els.push(el);
  });
  els.forEach(function (el) { el.classList.add('skeleton-text'); });

  function done() {
    setTimeout(function () {
      els.forEach(function (el) { el.classList.remove('skeleton-text'); });
    }, 400);
  }
  if (document.readyState === 'complete') done();
  else window.addEventListener('load', done, { once: true });
}
