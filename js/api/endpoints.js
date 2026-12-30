/**
 * نقاط النهاية — خريطة مطابقة لعقد wsCallAPI.php القديم.
 *
 * السكربت القديم يستخدم نقطة POST واحدة فيها حقل `type`:
 *   1 -> المحافظات (HTML خيارات)
 *   2 -> البوابات المتوفرة (HTML صفوف)           المعاملات: cityId, vFilter
 *   3 -> نقاط البيع والتسديد (HTML صفوف)         المعاملات: cityId, vFilter
 *   5 -> متابعة الطلب (HTML صفوف)                المعاملات: tel (+ cityId/vFilter)
 *
 * `build()` يحافظ على نفس المدخلات حتى لا نحتاج تعديل الواجهات عند التحويل
 * إلى النقطة الحقيقية.
 */
export const ENDPOINTS = Object.freeze({
  cities: Object.freeze({
    name: 'cities',
    type: 1,
    build: () => ({}),
  }),
  gates: Object.freeze({
    name: 'gates',
    type: 2,
    build: ({ cityId = '', filter = '' } = {}) => ({
      cityId,
      vFilter: filter,
    }),
  }),
  points: Object.freeze({
    name: 'points',
    type: 3,
    build: ({ cityId = '', filter = '' } = {}) => ({
      cityId,
      vFilter: filter,
    }),
  }),
  order: Object.freeze({
    name: 'order',
    type: 5,
    build: ({ phone = '', cityId = '', filter = '' } = {}) => ({
      cityId,
      vFilter: filter,
      tel: phone,
    }),
  }),
});
