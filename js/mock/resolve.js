/**
 * مُحلّل البيانات التجريبية — يبني نفس أجزاء HTML التي يعيدها الـ API القديم
 * (`rdata`) لاختبار الخدمات والواجهات بنفس شكل الاستجابة الحقيقي.
 * للعرض التجريبي فقط، ولا يُستخدم في الوضع الحقيقي.
 */
import { MOCK_CITIES, MOCK_POINTS, MOCK_GATES, MOCK_ORDERS } from './data.js';

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[char];
  });

const cityOptionsHtml = () =>
  MOCK_CITIES.map((city) => `<option value="${escapeHtml(city.id)}">${escapeHtml(city.name)}</option>`).join('');

function matches(row, params) {
  const cityId = String(params.cityId ?? '');
  const term = String(params.vFilter ?? '').trim().toLowerCase();

  if (cityId && cityId !== '0' && row.cityId !== cityId) return false;
  if (!term) return true;

  const haystack = [row.name, row.address, row.area, row.phone].filter(Boolean).join(' ').toLowerCase();
  return haystack.includes(term);
}

function pointsHtml(rows) {
  return rows
    .map(
      (row) =>
        `<tr><td class="cell-strong">${escapeHtml(row.name)}</td>` +
        `<td dir="ltr">${escapeHtml(row.landline)}</td>` +
        `<td dir="ltr">${escapeHtml(row.mobile)}</td>` +
        `<td class="cell-wrap">${escapeHtml(row.address)}</td></tr>`,
    )
    .join('');
}

function gatesHtml(rows) {
  return rows
    .map(
      (row) =>
        `<tr><td class="cell-strong">${escapeHtml(row.area)}</td>` +
        `<td>${escapeHtml(row.gates)}</td>` +
        `<td>${escapeHtml(row.status)}</td></tr>`,
    )
    .join('');
}

function ordersHtml(rows) {
  return rows
    .map(
      (row) =>
        `<tr><td class="cell-strong">${escapeHtml(row.name)}</td>` +
        `<td dir="ltr">${escapeHtml(row.phone)}</td>` +
        `<td>${escapeHtml(row.status)}</td></tr>`,
    )
    .join('');
}

/**
 * @param {'cities'|'gates'|'points'|'order'} name اسم النقطة
 * @param {Record<string, string>} params معاملات الطلب
 * @param {'empty'|'error'|''} [state] تجاوز اختياري لمعاينة الحالة (?state=empty)
 */
export function resolveMock(name, params = {}, state = '') {
  if (name === 'cities') return cityOptionsHtml();

  if (state === 'empty') return '';

  if (name === 'points') return pointsHtml(MOCK_POINTS.filter((row) => matches(row, params)));
  if (name === 'gates') return gatesHtml(MOCK_GATES.filter((row) => matches(row, params)));
  if (name === 'order') {
    const phone = String(params.tel ?? '').trim();
    if (!phone) return ordersHtml(MOCK_ORDERS);
    return ordersHtml(MOCK_ORDERS.filter((row) => row.phone === phone));
  }

  return '';
}
