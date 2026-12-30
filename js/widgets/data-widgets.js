// ودجات البحث في صفحات التفاصيل (points/gates) — تستخدم طبقة الخدمات و AsyncRegion.
import {
  getCities,
  getAvailableGates,
  getPointsOfSale,
} from '../services/index.js';
import { AsyncRegion } from './async-region.js';
const isEn = document.documentElement.lang === 'en';

// إعدادات كل ودجت: دالة التحميل، الأعمدة، ونصوص الحالات بالعربية أو الإنكليزية.
const WIDGETS = {
  points: {
    load: (params) => getPointsOfSale(params),
    needsCity: true,
    columns: isEn ? ['Center', 'Landline', 'Mobile', 'Address'] : ['اسم المركز', 'رقم الهاتف الأرضي', 'رقم الموبايل', 'العنوان'],
    tableCaption: isEn ? 'Sales and payment points results' : 'نتائج نقاط البيع والتسديد',
    emptyTitle: isEn ? 'No matching sales points' : 'لا توجد نقاط بيع مطابقة',
    emptyText: isEn ? 'Try another province or adjust the search.' : 'جرّب محافظة أخرى أو عدّل عبارة البحث.',
    liveNote: isEn ? 'Source: E-LCOM sales and payment points service.' : 'المصدر: خدمة نقاط البيع والتسديد في E-LCOM.',
  },
  gates: {
    load: (params) => getAvailableGates(params),
    needsCity: true,
    columns: isEn ? ['Central', 'Gates', 'Status'] : ['المقسم', 'البوابات', 'الحالة'],
    tableCaption: isEn ? 'Available gates in centrals' : 'البوابات المتوفرة في المقاسم',
    emptyTitle: isEn ? 'No matching gates' : 'لا توجد بوابات مطابقة',
    emptyText: isEn ? 'Try another province or adjust the search.' : 'جرّب محافظة أخرى أو عدّل عبارة البحث.',
    liveNote: isEn ? 'Source: E-LCOM available gates service.' : 'المصدر: خدمة البوابات المتوفرة في E-LCOM.',
  },
};

function renderTable(config, rowsHtml) {
  const head = config.columns.map((column) => `<th scope="col">${column}</th>`).join('');
  return (
    '<div class="table-wrap">' +
    '<table class="data-table">' +
    `<caption class="visually-hidden">${config.tableCaption}</caption>` +
    `<thead><tr>${head}</tr></thead>` +
    `<tbody>${rowsHtml}</tbody>` +
    '</table>' +
    '</div>' +
    `<p class="tool-panel__meta">${config.liveNote}</p>`
  );
}

function initWidget(root) {
  const type = root.dataset.widget;
  const config = WIDGETS[type];
  if (!config) return;

  const form = root.querySelector('[data-widget-form]');
  const citySelect = root.querySelector('[data-widget-city]');
  const input = root.querySelector('[data-widget-input]');
  const submitButton = root.querySelector('[data-widget-submit]');
  const resultsRoot = root.querySelector('[data-widget-results]');
  if (!form || !resultsRoot) return;

  const region = new AsyncRegion(resultsRoot);

  let citiesController = null;
  let lookupController = null;

  const setEnabled = (enabled) => {
    if (citySelect) citySelect.disabled = !enabled;
    if (submitButton) submitButton.disabled = !enabled;
  };

  const showInitial = () => {
    if (type === 'points') {
      region.idle({
        title: isEn ? 'Choose a province first' : 'اختر المحافظة أولاً',
        text: isEn ? 'Choose a province from the list, then click search to show sales and payment points.' : 'اختر محافظة من القائمة، ثم اضغط بحث لعرض نقاط البيع والتسديد.',
      });
    } else if (type === 'gates') {
      region.idle({
        title: isEn ? 'Choose a province first' : 'اختر المحافظة أولاً',
        text: isEn ? 'Choose a province from the list to show available gates in its centrals.' : 'اختر محافظة من القائمة لعرض البوابات المتوفرة في مقاسمها.',
      });
    }
  };

  // تنفيذ البحث/المتابعة مع إلغاء أي طلب سابق وعرض حالات الواجهة.
  async function lookup() {
    const cityId = citySelect ? citySelect.value : '';
    const value = input ? input.value.trim() : '';

    if (config.needsCity && (!cityId || cityId === '0')) {
      showInitial();
      if (citySelect) citySelect.focus();
      return;
    }

    if (input) input.removeAttribute('aria-invalid');

    if (lookupController) lookupController.abort();
    lookupController = new AbortController();

    if (submitButton) submitButton.disabled = true;
    region.loading(
      type === 'points'
        ? (isEn ? 'Searching for sales points…' : 'جارٍ البحث عن نقاط البيع…')
        : (isEn ? 'Searching for gates…' : 'جارٍ البحث عن البوابات…'),
    );

    try {
      const params = { cityId, filter: value, signal: lookupController.signal };

      const result = await config.load(params);

      if (result.isEmpty) {
        region.empty({ title: config.emptyTitle, text: config.emptyText });
        return;
      }

      region.content(renderTable(config, result.html));
    } catch (error) {
      if (error && error.code === 'ABORTED') return;
      region.error(error, { onRetry: lookup });
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  }

  // تحميل قائمة المحافظات وتعبئة القائمة المنسدلة.
  async function loadCities() {
    if (!citySelect) return;
    if (citiesController) citiesController.abort();
    citiesController = new AbortController();

    setEnabled(false);
    region.loading(isEn ? 'Loading provinces…' : 'جارٍ تحميل المحافظات…');

    try {
      const result = await getCities({ signal: citiesController.signal });

      if (result.isEmpty) {
        citySelect.innerHTML = '<option value="">' + (isEn ? 'Choose province' : 'اختر المحافظة') + '</option>';
        region.empty({
          title: isEn ? 'Could not show provinces' : 'تعذّر عرض المحافظات',
          text: isEn ? 'No provinces arrived from the server. Try again later.' : 'لم تصل أي محافظات من الخادم. أعد المحاولة لاحقاً.',
        });
        return;
      }

      citySelect.innerHTML = result.html;

      const firstOption = citySelect.options[0];
      if (firstOption && (firstOption.value === '' || firstOption.value === '0')) {
        firstOption.textContent = isEn ? 'Choose province' : 'اختر المحافظة';
        citySelect.value = firstOption.value;
      } else {
        citySelect.insertAdjacentHTML('afterbegin', '<option value="">' + (isEn ? 'Choose province' : 'اختر المحافظة') + '</option>');
        citySelect.value = '';
      }

      setEnabled(true);
      showInitial();
    } catch (error) {
      if (error && error.code === 'ABORTED') return;
      citySelect.innerHTML = '<option value="">' + (isEn ? 'Choose province' : 'اختر المحافظة') + '</option>';
      region.error(error, { onRetry: loadCities });
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    lookup();
  });

  if (citySelect) {
    citySelect.addEventListener('change', () => {
      if (citySelect.value && citySelect.value !== '0') lookup();
      else showInitial();
    });
  }

  if (input) {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true' && input.value.trim()) {
        input.removeAttribute('aria-invalid');
      }
    });
  }

  loadCities();
}

export function initDataWidgets() {
  document.querySelectorAll('[data-widget]').forEach(initWidget);
}
