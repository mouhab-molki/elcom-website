/**
 * نقل تجريبي لعميل الـ API — للعرض التجريبي فقط.
 * يحاكي تأخر الشبكة لتظهر حالات التحميل، ويعيد نفس شكل fetchTransport
 * `{ ok, status, text }`. لا يُستخدم عند ?api=live.
 */
import { ApiError } from '../api/client.js';
import { resolveMock } from './resolve.js';

const MOCK_LATENCY_MS = 450;

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const abortError = () => {
      const error = new Error('Aborted');
      error.name = 'AbortError';
      return error;
    };

    if (signal && signal.aborted) {
      reject(abortError());
      return;
    }

    const timer = setTimeout(() => {
      if (signal) signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      reject(abortError());
    }

    if (signal) signal.addEventListener('abort', onAbort, { once: true });
  });
}

export async function mockTransport({ endpoint, payload, signal }) {
  const pageParams = new URLSearchParams(window.location.search);
  const state = pageParams.get('state') || '';

  await wait(MOCK_LATENCY_MS, signal);

  if (state === 'error') {
    throw new ApiError('Mock network failure', { code: 'NETWORK', retryable: true });
  }

  const params = Object.fromEntries(new URLSearchParams(payload).entries());
  const rdata = resolveMock(endpoint.name, params, state);

  return {
    ok: true,
    status: 200,
    text: JSON.stringify({ rdata }),
  };
}
