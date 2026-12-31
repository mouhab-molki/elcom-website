// عميل الـ API: تجهيز الطلب، المهلة، النقل، التحليل، الأخطاء، إعادة المحاولة.
export class ApiError extends Error {
  constructor(message, { code = 'UNKNOWN', status = 0, retryable = false, cause } = {}) {
    super(message, cause ? { cause } : undefined);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.retryable = retryable;
  }

  // رسالة الخطأ المعروضة للمستخدم حسب اللغة.
  get userMessage() {
    const isEn = document.documentElement.lang === 'en';
    const messages = isEn
      ? {
          TIMEOUT: 'The server connection timed out. Check your connection and try again.',
          NETWORK: 'Could not reach the server. Check your internet connection and try again.',
          HTTP: 'A server error occurred while processing the request. Try again shortly.',
          PARSE: 'An invalid response was received from the server. Try again later.',
          BAD_RESPONSE: 'An incomplete response was received from the server. Try again later.',
          ABORTED: 'The request was cancelled.',
          UNKNOWN: 'Could not complete the request. Try again.',
        }
      : {
          TIMEOUT: 'يوجد مشكلة بالاتصال بالخادم. يرجى اعادة المحاولة لاحقاً وشكراً.',
          NETWORK: 'يوجد مشكلة بالاتصال بالخادم. يرجى اعادة المحاولة لاحقاً وشكراً.',
          HTTP: 'حدث خطأ في الخادم أثناء تنفيذ الطلب. أعد المحاولة بعد قليل.',
          PARSE: 'وصلت استجابة غير صالحة من الخادم. أعد المحاولة لاحقاً.',
          BAD_RESPONSE: 'وصلت استجابة غير مكتملة من الخادم. أعد المحاولة لاحقاً.',
          ABORTED: 'تم إلغاء الطلب.',
          UNKNOWN: 'يوجد مشكلة بالاتصال بالخادم. يرجى اعادة المحاولة لاحقاً وشكراً.',
        };
    return messages[this.code] || messages.UNKNOWN;
  }
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export class ApiClient {
  constructor({ baseUrl, timeoutMs = 12000, retries = 0, transport }) {
    if (typeof transport !== 'function') {
      throw new TypeError('ApiClient requires a transport function.');
    }
    this.baseUrl = baseUrl;
    this.timeoutMs = timeoutMs;
    this.retries = retries;
    this.transport = transport;
  }

  buildPayload(endpoint, params = {}) {
    const payload = new URLSearchParams();
    payload.set('type', String(endpoint.type));
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      payload.set(key, String(value));
    }
    return payload;
  }

  async request(endpoint, params = {}, { signal, retries = this.retries } = {}) {
    const built = typeof endpoint.build === 'function' ? endpoint.build(params) : params;
    const payload = this.buildPayload(endpoint, built);

    let attempt = 0;
    for (;;) {
      try {
        return await this.#send(endpoint, payload, signal);
      } catch (error) {
        const apiError =
          error instanceof ApiError
            ? error
            : new ApiError('Unexpected client error', { cause: error });
        const canRetry = attempt < retries && apiError.retryable && apiError.code !== 'ABORTED';
        if (!canRetry) throw apiError;
        attempt += 1;
        await wait(250 * attempt);
      }
    }
  }

  async #send(endpoint, payload, externalSignal) {
    const controller = new AbortController();
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, this.timeoutMs);

    const forwardAbort = () => controller.abort();

    if (externalSignal) {
      if (externalSignal.aborted) controller.abort();
      else externalSignal.addEventListener('abort', forwardAbort, { once: true });
    }

    try {
      const response = await this.transport({
        url: this.baseUrl,
        endpoint,
        payload: payload.toString(),
        signal: controller.signal,
      });

      if (!response || !response.ok) {
        const status = response ? response.status : 0;
        throw new ApiError(`HTTP ${status}`, {
          code: 'HTTP',
          status,
          retryable: status >= 500 || status === 408 || status === 429,
        });
      }

      let data;
      try {
        data = JSON.parse(response.text);
      } catch (cause) {
        throw new ApiError('Invalid JSON response', {
          code: 'PARSE',
          status: response.status,
          cause,
        });
      }

      const rdata = data ? data.rdata : undefined;
      if (typeof rdata !== 'string' && typeof rdata !== 'number') {
        throw new ApiError('Missing rdata field', {
          code: 'BAD_RESPONSE',
          status: response.status,
        });
      }

      return { html: String(rdata) };
    } catch (error) {
      if (error instanceof ApiError) {
        if (timedOut && (error.code === 'UNKNOWN' || error.code === 'ABORTED')) {
          throw new ApiError('Request timed out', {
            code: 'TIMEOUT',
            retryable: true,
            cause: error,
          });
        }
        throw error;
      }

      if (timedOut) {
        throw new ApiError('Request timed out', {
          code: 'TIMEOUT',
          retryable: true,
          cause: error,
        });
      }

      if (error && error.name === 'AbortError') {
        throw new ApiError('Request aborted', {
          code: 'ABORTED',
          retryable: false,
          cause: error,
        });
      }

      // fetch() يفشل بـ TypeError عند انقطاع الشبكة أو CORS.
      throw new ApiError('Network error', {
        code: 'NETWORK',
        retryable: true,
        cause: error,
      });
    } finally {
      clearTimeout(timer);
      if (externalSignal) externalSignal.removeEventListener('abort', forwardAbort);
    }
  }
}

// نقل المتصفح باستخدام fetch().
export async function fetchTransport({ url, payload, signal }) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      Accept: 'application/json',
    },
    body: payload,
    signal,
    cache: 'no-store',
  });
  const text = await response.text();
  return { ok: response.ok, status: response.status, text };
}
