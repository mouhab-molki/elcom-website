/**
 * AsyncRegion — يرسم حالات التحميل والنجاح والفراغ والخطأ داخل حاوية
 * محددة. تستدعيه الواجهات، وهو لا يجلب البيانات بنفسه.
 */
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
const isEn = document.documentElement.lang === 'en';

export class AsyncRegion {
  constructor(root) {
    if (!root) throw new Error('AsyncRegion requires a root element.');
    this.root = root;
    this.root.setAttribute('aria-live', 'polite');
    this.root.setAttribute('aria-busy', 'false');
  }

  #setBusy(value) {
    this.root.setAttribute('aria-busy', String(value));
  }

  loading(title = (isEn ? 'Loading data…' : 'جارٍ تحميل البيانات…')) {
    this.#setBusy(true);
    this.root.innerHTML =
      '<div class="state" role="status">' +
      '<span class="spinner" aria-hidden="true"></span>' +
      '<span class="state__title"></span>' +
      '</div>';
    this.root.querySelector('.state__title').textContent = title;
  }

  idle({ title, text }) {
    this.#setBusy(false);
    this.root.innerHTML =
      '<div class="state">' +
      `<span class="state__icon">${icon('pin')}</span>` +
      '<span class="state__title"></span>' +
      '<p class="state__text"></p>' +
      '</div>';
    this.root.querySelector('.state__title').textContent = title;
    this.root.querySelector('.state__text').textContent = text;
  }

  empty({ title, text }) {
    this.#setBusy(false);
    this.root.innerHTML =
      '<div class="state state--empty">' +
      `<span class="state__icon">${icon('inbox')}</span>` +
      '<span class="state__title"></span>' +
      '<p class="state__text"></p>' +
      '</div>';
    this.root.querySelector('.state__title').textContent = title;
    this.root.querySelector('.state__text').textContent = text;
  }

  error(error, { onRetry, retryLabel = (isEn ? 'Retry' : 'إعادة المحاولة') } = {}) {
    this.#setBusy(false);
    this.root.innerHTML =
      '<div class="state state--error" role="alert">' +
      `<span class="state__icon">${icon('alert')}</span>` +
      '<span class="state__title">' + (isEn ? 'Could not load data' : 'تعذّر تحميل البيانات') + '</span>' +
      '<p class="state__text"></p>' +
      '</div>';

    const state = this.root.querySelector('.state');
    const text = this.root.querySelector('.state__text');
    text.textContent =
      error && typeof error.userMessage === 'string'
        ? error.userMessage
        : (isEn ? 'Could not complete the request. Try again.' : 'تعذّر إكمال الطلب. أعد المحاولة.');

    if (typeof onRetry === 'function') {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn--outline btn--sm';
      button.innerHTML = `<svg class="icon icon--sm" aria-hidden="true"><use href="#icon-refresh"></use></svg><span></span>`;
      button.querySelector('span').textContent = retryLabel;
      button.addEventListener('click', onRetry);
      state.append(button);
    }
  }

  /** يعرض جزء HTML منظّفاً مسبقاً (حالة النجاح). */
  content(html) {
    this.#setBusy(false);
    this.root.innerHTML = html;
  }
}
