/**
 * تنظيف أجزاء HTML القديمة (`rdata`) قبل إدراجها في الواجهة.
 * الـ API القديم يعيد HTML جاهزاً (خيارات أو صفوف جدول). للحفاظ على نفس
 * العقد مع منع حقن HTML، نحلل الجزء ضمن السياق الصحيح (select/table/div)
 * ونُبقي فقط الوسوم الآمنة.
 */

const BLOCKED_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'IFRAME',
  'OBJECT',
  'EMBED',
  'LINK',
  'META',
  'BASE',
  'FORM',
  'INPUT',
  'TEXTAREA',
  'SELECT',
  'BUTTON',
  'SVG',
  'MATH',
  'TEMPLATE',
]);

const URL_ATTRIBUTES = new Set(['href', 'src', 'xlink:href', 'action', 'formaction']);
const SAFE_URL = /^(https?:|mailto:|tel:|#|\/(?!\/))/i;

function cleanElementTree(root) {
  const elements = Array.from(root.querySelectorAll('*'));

  for (const el of elements) {
    if (!el.isConnected && !root.contains(el)) continue;

    if (BLOCKED_TAGS.has(el.tagName)) {
      el.remove();
      continue;
    }

    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();

      if (name.startsWith('on') || name === 'style' || name === 'srcdoc' || name === 'formaction') {
        el.removeAttribute(attr.name);
        continue;
      }

      if (URL_ATTRIBUTES.has(name)) {
        const value = attr.value.replace(/[\u0000-\u0020]/g, '');
        if (!SAFE_URL.test(value)) {
          el.removeAttribute(attr.name);
        }
      }
    }

    if (el.tagName === 'A' && el.getAttribute('target') === '_blank') {
      el.setAttribute('rel', 'noopener noreferrer');
    }
  }
}

/**
 * @param {string} html جزء HTML القديم الخام
 * @param {'select'|'table'|'div'} [context] سياق التحليل
 * @returns {string} HTML بعد التنظيف
 */
export function sanitizeHtml(html, context = 'div') {
  if (html === null || html === undefined) return '';
  const source = String(html).trim();
  if (!source) return '';
  if (typeof DOMParser === 'undefined') return '';

  let wrapper;
  if (context === 'table') wrapper = `<table><tbody>${source}</tbody></table>`;
  else if (context === 'select') wrapper = `<select>${source}</select>`;
  else wrapper = `<div>${source}</div>`;

  const doc = new DOMParser().parseFromString(wrapper, 'text/html');
  const root = doc.body.firstElementChild;
  if (!root) return '';

  cleanElementTree(root);

  if (context === 'table') {
    const tbody = root.querySelector('tbody');
    return tbody ? tbody.innerHTML : '';
  }
  return root.innerHTML;
}
