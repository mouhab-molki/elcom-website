/**
 * سلوك الهيدر: حالة التمرير، قائمة الهاتف (إدارة التركيز، Escape، قفل
 * التمرير)، إغلاق القوائم المنسدلة، وتمييز القسم النشط.
 */
export function initNav() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  const toggle = document.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-drawer]');
  const closeButton = drawer ? drawer.querySelector('[data-drawer-close]') : null;
  const desktopQuery = window.matchMedia('(min-width: 1121px)');

  /* ---------- حالة الهيدر عند التمرير ---------- */
  const updateScrolled = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  updateScrolled();
  window.addEventListener('scroll', updateScrolled, { passive: true });

  /* ---------- قائمة الهاتف الجانبية ---------- */
  let lastFocused = null;

  const isDrawerOpen = () => Boolean(drawer && drawer.classList.contains('is-open'));

  function setDrawer(open) {
    if (!drawer) return;

    drawer.classList.toggle('is-open', open);
    drawer.toggleAttribute('inert', !open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('is-locked', open);

    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
    }

    if (open) {
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (closeButton) closeButton.focus();
    } else if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  if (toggle && drawer) {
    toggle.addEventListener('click', () => setDrawer(!isDrawerOpen()));
    if (closeButton) closeButton.addEventListener('click', () => setDrawer(false));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  /* ---------- القائمة المنسدلة (عناصر details الأصلية) ---------- */
  const closeDropdowns = (except = null) => {
    document.querySelectorAll('.nav-drop details[open]').forEach((details) => {
      if (details !== except) details.removeAttribute('open');
    });
  };

  document.addEventListener('click', (event) => {
    document.querySelectorAll('.nav-drop details[open]').forEach((details) => {
      if (!details.contains(event.target)) details.removeAttribute('open');
    });
  });

  /* ---------- مفاتيح لوحة المفاتيح العامة ---------- */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const openDetails = document.querySelector('.nav-drop details[open]');
      if (openDetails) {
        openDetails.removeAttribute('open');
        const summary = openDetails.querySelector('summary');
        if (summary) summary.focus();
      }
      if (isDrawerOpen()) setDrawer(false);
      return;
    }

    if (event.key !== 'Tab' || !isDrawerOpen() || !drawer) return;

    const focusable = Array.from(
      drawer.querySelectorAll('a[href], button:not([disabled])'),
    ).filter((el) => el.offsetParent !== null);

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const onBreakpointChange = (event) => {
    if (event.matches && isDrawerOpen()) setDrawer(false);
    if (event.matches) closeDropdowns();
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', onBreakpointChange);
  }

  /* ---------- تمييز القسم النشط ---------- */
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const sections = new Map();

  navLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (!href.startsWith('#') || href.length < 2) return;
    const section = document.querySelector(href);
    if (section) sections.set(section, link);
  });

  if (sections.size > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeLink = sections.get(entry.target);
          if (!activeLink) return;
          navLinks.forEach((link) => link.removeAttribute('aria-current'));
          activeLink.setAttribute('aria-current', 'true');
        });
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((_link, section) => observer.observe(section));
  }
}
