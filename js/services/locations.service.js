/**
 * خدمة المواقع (type=1 القديم) — قائمة المحافظات.
 * الناتج: { html: <option>…</option> (منظّف), isEmpty }
 */
import { request } from '../api/http.js';
import { ENDPOINTS } from '../api/endpoints.js';
import { sanitizeHtml } from '../utils/sanitize.js';

export async function getCities({ signal } = {}) {
  const { html } = await request(ENDPOINTS.cities, {}, { signal });
  const clean = sanitizeHtml(html, 'select');
  return {
    html: clean,
    isEmpty: !/<option[\s>]/i.test(clean),
  };
}
