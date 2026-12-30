// ربط عميل الـ API بوسيلة fetch.
import { API_CONFIG } from '../core/config.js';
import { ApiClient, fetchTransport } from './client.js';

export const apiClient = new ApiClient({
  baseUrl: API_CONFIG.baseUrl,
  timeoutMs: API_CONFIG.timeoutMs,
  retries: API_CONFIG.retries,
  transport: fetchTransport,
});

// اختصار لاستدعاء العميل.
export function request(endpoint, params, options) {
  return apiClient.request(endpoint, params, options);
}
