// تبديل الوضع الليلي/النهاري: يتبع إعداد الجهاز حتى يختار المستخدم، ثم يحفظ اختياره.
const STORAGE_KEY = 'elcom-theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');

export function initTheme() {
  const root = document.documentElement;
  const toggles = Array.from(document.querySelectorAll('[data-theme-toggle]'));
  const meta = document.querySelector('meta[name="theme-color"]');

  // قراءة الاختيار المحفوظ إن وُجد.
  function getSaved() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  }

  function apply(theme, persist = false) {
    const isDark = theme === 'dark';
    root.dataset.theme = isDark ? 'dark' : 'light';

    // حفظ اختيار المستخدم عند التبديل اليدوي فقط.
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, root.dataset.theme);
      } catch {
        /* التخزين محظور؛ التبديل يبقى في الصفحة الحالية. */
      }
    }

    const actionLabel = isDark ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي';

    toggles.forEach((button) => {
      button.setAttribute('aria-pressed', String(isDark));
      button.setAttribute('aria-label', actionLabel);
      const label = button.querySelector('[data-theme-label]');
      if (label) label.textContent = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
    });

    if (meta) {
      meta.setAttribute('content', isDark ? '#051e2d' : '#042030');
    }
  }

  // البداية: الاختيار المحفوظ، وإلا إعداد الجهاز.
  apply(getSaved() || (media.matches ? 'dark' : 'light'));

  // متابعة الجهاز فقط ما دام لم يحفظ اختياراً.
  const onMediaChange = (event) => {
    if (getSaved()) return;
    apply(event.matches ? 'dark' : 'light');
  };
  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', onMediaChange);
  } else if (typeof media.addListener === 'function') {
    media.addListener(onMediaChange);
  }

  // التبديل اليدوي يحفظ اختيار المستخدم.
  toggles.forEach((button) => {
    button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  });
}
