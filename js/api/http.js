/**
 * ربط عميل الـ API بوسيلة النقل.
 * وضع mock يستخدم js/mock/transport.js، ووضع live يستخدم fetch() على النقطة
 * القديمة. الخدمات تستورد `request` من هنا ولا تتغير.
 */
import { API_CONFIG } from '../core/config.js';
import { ApiClient, fetchTransport } from './client.js';
import { mockTransport } from '../mock/transport.js';

const transport = API_CONFIG.mode === 'live' ? fetchTransport : mockTransport;

export const apiClient = new ApiClient({
  baseUrl: API_CONFIG.baseUrl,
  timeoutMs: API_CONFIG.timeoutMs,
  retries: API_CONFIG.retries,
  transport,
});

/** @see ApiClient.request */ // اختصار لاستدعاء العميل
export function request(endpoint, params, options) {
  return apiClient.request(endpoint, params, options);
}
