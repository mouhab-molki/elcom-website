/**
 * خدمة متابعة الطلبات (type=5 القديم).
 * المدخلات: { phone, cityId?, filter? } -> tel (+ cityId/vFilter).
 * الناتج: { html: <tr>…</tr> (منظّف), isEmpty }
 */
import { request } from '../api/http.js';
import { ENDPOINTS } from '../api/endpoints.js';
import { sanitizeHtml } from '../utils/sanitize.js';
import { isTableFragmentEmpty } from './response.js';

export async function trackOrder({ phone = '', cityId = '', filter = '', signal } = {}) {
  const { html } = await request(ENDPOINTS.order, { phone, cityId, filter }, { signal });
  const clean = sanitizeHtml(html, 'table');
  return {
    html: clean,
    isEmpty: isTableFragmentEmpty(clean),
  };
}
