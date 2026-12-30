/**
 * خدمة نقاط البيع والتسديد (type=3 القديم).
 * المدخلات مطابقة للنداءات القديمة: { cityId, filter } -> cityId, vFilter.
 * الناتج: { html: <tr>…</tr> (منظّف), isEmpty }
 */
import { request } from '../api/http.js';
import { ENDPOINTS } from '../api/endpoints.js';
import { sanitizeHtml } from '../utils/sanitize.js';
import { isTableFragmentEmpty } from './response.js';

export async function getPointsOfSale({ cityId = '', filter = '', signal } = {}) {
  const { html } = await request(ENDPOINTS.points, { cityId, filter }, { signal });
  const clean = sanitizeHtml(html, 'table');
  return {
    html: clean,
    isEmpty: isTableFragmentEmpty(clean),
  };
}
