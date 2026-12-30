// خدمة البوابات المتوفرة (type=2): { cityId, filter }.
import { request } from '../api/http.js';
import { ENDPOINTS } from '../api/endpoints.js';
import { sanitizeHtml } from '../utils/sanitize.js';
import { isTableFragmentEmpty } from './response.js';

export async function getAvailableGates({ cityId = '', filter = '', signal } = {}) {
  const { html } = await request(ENDPOINTS.gates, { cityId, filter }, { signal });
  const clean = sanitizeHtml(html, 'table');
  return {
    html: clean,
    isEmpty: isTableFragmentEmpty(clean),
  };
}
