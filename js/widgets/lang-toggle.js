/** زر تبديل اللغة: عربي <-> إنكليزي. */
export function initLangToggle() {
  const btn = document.querySelector('[data-lang-toggle]');
  if (!btn) return;
  const isEn = document.documentElement.lang === 'en';
  btn.textContent = isEn ? 'AR' : 'EN';
  // اسم الوصول يبدأ بالنص الظاهر ثم يوضح نتيجة الزر.
  btn.setAttribute('aria-label', isEn ? 'AR — Switch to Arabic' : 'EN — تبديل اللغة');
  btn.addEventListener('click', () => {
    try { localStorage.setItem('elcom-lang', isEn ? 'ar' : 'en'); } catch (e) {}
    const path = window.location.pathname;
    const file = path.split('/').pop() || 'index.html';
    if (isEn) {
      window.location.href = '../' + file;
    } else {
      window.location.href = 'en/' + file;
    }
  });
}

/* تحويل تلقائي حسب اللغة المحفوظة (يعمل في كل صفحة). */
(function () {
  try {
    const pref = localStorage.getItem('elcom-lang');
    if (!pref) return;
    const isEn = document.documentElement.lang === 'en';
    const inEnDir = /\/en\//.test(window.location.pathname);
    if (pref === 'en' && !inEnDir) {
      const file = window.location.pathname.split('/').pop() || 'index.html';
      window.location.replace('en/' + file);
    } else if (pref === 'ar' && inEnDir) {
      const file = window.location.pathname.split('/').pop() || 'index.html';
      window.location.replace('../' + file);
    }
  } catch (e) {}
})();
