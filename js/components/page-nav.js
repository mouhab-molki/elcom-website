/**
 * روابط التنقل داخل الصفحة (القائمة الجانبية في صفحات التفاصيل).
 * تميّز القسم الظاهر حالياً وتبقي الرابط متزامناً معه.
 */
export function initPageNav() {
  const navs = Array.from(document.querySelectorAll('[data-page-nav]'));
  if (navs.length === 0) return;

  navs.forEach((nav) => {
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const items = links
      .map((link) => ({ link, target: document.getElementById(link.hash.slice(1)) }))
      .filter((item) => item.target);

    if (items.length === 0) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const offset = (document.querySelector('[data-header]')?.offsetHeight || 76) + 90;
      let current = items[0];

      for (const item of items) {
        if (item.target.getBoundingClientRect().top <= offset) current = item;
      }

      items.forEach((item) => {
        if (item === current) item.link.setAttribute('aria-current', 'true');
        else item.link.removeAttribute('aria-current');
      });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('hashchange', onScroll, { passive: true });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        items.forEach((item) => item.link.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      });
    });

    update();
  });
}
