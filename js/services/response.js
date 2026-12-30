/**
 * دوال مساعدة مشتركة لاستجابات الخدمات.
 * الخدمات تعيد دائماً { html, isEmpty } لتستقل الواجهات عن طريقة الجلب وعن
 * مصدر البيانات (تجريبي أو حقيقي).
 */

const EMPTY_MESSAGE = /^(لا يوجد|لا توجد|لاتوجد|لايوجد|no data|empty|none)\b/i;

/** يكتشف أجزاء الجداول التي لا تحتوي صفوفاً حقيقية. */
export function isTableFragmentEmpty(html) {
  if (!html) return true;

  const plainText = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!plainText) return true;

  const rows = html.match(/<tr[\s>]/gi) || [];
  if (rows.length === 0) return true;

  // الصف الوحيد الذي يحمل رسالة "لا توجد نتائج" يُعد حالة فراغ.
  if (rows.length === 1 && EMPTY_MESSAGE.test(plainText)) return true;

  return false;
}
