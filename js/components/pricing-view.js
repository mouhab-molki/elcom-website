/**
 * يرسم كل جداول الأسعار في صفحات التفاصيل من js/data/pricing.js (المصدر
 * الوحيد): جدول ADSL، جدول Turbo، بطاقات الشحن، وجدول باقات التلفزيون.
 */
import {
  PRICING_META,
  ADSL_PLANS,
  TURBO_PLANS,
  RECHARGE_CARDS,
  TV_PACKAGES,
  TV_INSTALL_FEE,
} from '../data/pricing.js';

const isEn = document.documentElement.lang === 'en';
const currency = isEn ? 'S.P' : PRICING_META.currency;

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((el) => {
    el.textContent = value;
  });
}

function formatNumber(value) {
  return Number(value).toLocaleString('en-US');
}

export function renderPricingViews() {
  setText('[data-pricing-date]', PRICING_META.effectiveDate);
  setText('[data-tv-fee]', String(TV_INSTALL_FEE));

  /* جدول أسعار اشتراك ADSL */
  const adslRows = document.querySelector('[data-adsl-rows]');
  if (adslRows) {
    adslRows.innerHTML = ADSL_PLANS.map(
      (plan) =>
        '<tr>' +
        `<td><span class="speed">${plan.speed}</span></td>` +
        `<td class="num" dir="ltr">${plan.quota}</td>` +
        `<td><span class="price">${plan.price} <small>${currency}</small></span></td>` +
        `<td><span class="speed">${plan.after}</span></td>` +
        '</tr>',
    ).join('');
  }

  /* جدول باقات Elcom Turbo */
  const turboRows = document.querySelector('[data-turbo-rows]');
  if (turboRows) {
    turboRows.innerHTML = TURBO_PLANS.map(
      (plan) =>
        '<tr>' +
        `<td><span class="speed" dir="ltr">${plan.speed}${isEn ? ' Turbo' : ' توربو'}</span></td>` +
        `<td class="num" dir="ltr">${plan.quota}</td>` +
        `<td><span class="price">${plan.price} <small>${currency}</small></span></td>` +
        '</tr>',
    ).join('');
  }

  /* جدول بطاقات الشحن */
  const rechargeRows = document.querySelector('[data-recharge-rows]');
  if (rechargeRows) {
    rechargeRows.innerHTML = RECHARGE_CARDS.map(
      (card) =>
        '<tr>' +
        `<td class="num" dir="ltr">${card.size}</td>` +
        `<td><span class="price">${card.price} <small>${currency}</small></span></td>` +
        '</tr>',
    ).join('');
  }

  /* جدول باقات E-lcom TV */
  const tvRows = document.querySelector('[data-tv-rows]');
  if (tvRows) {
    tvRows.innerHTML = TV_PACKAGES.map((pkg) => {
      const monthly = (pkg.period === 'شهرياً' || pkg.period === 'monthly') ? `${formatNumber(pkg.price)} ${currency}` : '—';
      const yearly = (pkg.period === 'سنوياً' || pkg.period === 'yearly') ? `${formatNumber(pkg.price)} ${currency}` : '—';
      return (
        '<tr>' +
        `<td><span class="tv-pkg__name">${pkg.name}</span> <a class="link-arrow" href="${pkg.pdf}" target="_blank" rel="noopener">` +
        (isEn ? 'Click here' : 'اضغط هنا') + ' <svg class="icon" aria-hidden="true"><use href="#icon-doc"></use></svg></a></td>' +
        `<td class="num" dir="ltr">${pkg.channels}</td>` +
        `<td class="num">${monthly}</td>` +
        `<td class="num">${yearly}</td>` +
        '</tr>'
      );
    }).join('');
  }
}
