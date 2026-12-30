/** نقطة تشغيل التطبيق — تُستخدم في كل الصفحات. */
import { initTheme } from './core/theme.js';
import { initNav } from './components/nav.js';
import { initReveal } from './components/reveal.js';
import { renderPricingViews } from './components/pricing-view.js';
import { initDataWidgets } from './components/data-widgets.js';
import { initPageNav } from './components/page-nav.js';
import { initAccordion } from './components/accordion.js';
import { initHeroFx } from './components/hero-fx.js';
import { initLangToggle } from './components/lang-toggle.js';
import { initHeroParticles } from './components/hero-particles.js';
import { initBackToTop } from './components/back-to-top.js';
import { initTextSkeleton } from './components/text-skeleton.js';

// تشغيل وحدات الموقع: الثيم، القائمة، الظهور عند التمرير، عرض الأسعار،
// الودجات، تنقل الصفحة، الأكورديون، تأثيرات الهيرو، اللغة، الجسيمات،
// زر العودة للأعلى، والهيكل النصي.
initTheme();
initNav();
initReveal();
renderPricingViews();
initDataWidgets();
initPageNav();
initAccordion();
initHeroFx();
initLangToggle();
initHeroParticles();
initBackToTop();
initTextSkeleton();

// إضافة الصنف is-loaded لصور التحميل المتأخر بعد اكتمال تحميلها.
document.querySelectorAll('img[loading="lazy"]').forEach(function(img){
  var done=function(){ img.classList.add('is-loaded'); };
  if (img.complete) done(); else { img.addEventListener('load', done, {once:true}); img.addEventListener('error', done, {once:true}); }
});
