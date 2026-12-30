// نقطة تشغيل الموقع — تُستدعى في كل صفحة.
import { initTheme } from './core/theme.js';
import { initNav } from './widgets/nav.js';
import { initReveal } from './widgets/reveal.js';
import { renderPricingViews } from './widgets/pricing-view.js';
import { initDataWidgets } from './widgets/data-widgets.js';
import { initPageNav } from './widgets/page-nav.js';
import { initAccordion } from './widgets/accordion.js';
import { initHeroFx } from './widgets/hero-fx.js';
import { initLangToggle } from './widgets/lang-toggle.js';
import { initHeroParticles } from './widgets/hero-particles.js';
import { initBackToTop } from './widgets/back-to-top.js';
import { initTextSkeleton } from './widgets/text-skeleton.js';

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

// إضافة الصنف is-loaded لصور التحميل المتأخر.
document.querySelectorAll('img[loading="lazy"]').forEach(function(img){
  var done=function(){ img.classList.add('is-loaded'); };
  if (img.complete) done(); else { img.addEventListener('load', done, {once:true}); img.addEventListener('error', done, {once:true}); }
});
