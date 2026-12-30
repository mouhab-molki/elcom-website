/**
 * إعدادات التطبيق.
 *
 * وضع الـ API:
 *   - الافتراضي: "live" (يستدعي النقطة الحقيقية wsCallAPI.php عبر العميل
 *     والخدمات والعروض المشتركة).
 *   - افتح الصفحة مع ?api=mock لاستخدام بيانات تجريبية من js/mock/.
 *   - ?state=error و ?state=empty يعملان في وضع mock لمعاينة حالات الواجهة.
 */
const params = new URLSearchParams(window.location.search);

export const APP_CONFIG = Object.freeze({
  name: 'E-LCOM',
  year: 2027,
});

export const API_CONFIG = Object.freeze({
  /** النقطة القديمة (كما يستخدمها الموقع الحالي تماماً). */
  baseUrl: 'http://e-lcom.sy/PhApps/wsCallAPI.php',
  mode: params.get('api') === 'mock' ? 'mock' : 'live',
  timeoutMs: 12000,
  /** عدد المحاولات التلقائية عند الأخطاء القابلة للإعادة؛ الواجهة توفر أيضاً إعادة يدوية. */
  retries: 0,
});

export const IS_MOCK = API_CONFIG.mode === 'mock';
