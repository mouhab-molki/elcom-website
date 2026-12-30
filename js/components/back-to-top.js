/** زر عائم للعودة إلى أعلى الصفحة. */
export function initBackToTop() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Back to top' : 'العودة إلى أعلى الصفحة');
  btn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-chevron-down"></use></svg>';
  document.body.appendChild(btn);

  const update = () => {
    if (window.scrollY > 320) btn.classList.add('is-visible');
    else btn.classList.remove('is-visible');
  };
  window.addEventListener('scroll', update, { passive: true });
  update();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
