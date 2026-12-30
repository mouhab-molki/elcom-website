/**
 * المصدر الوحيد لكل الأسعار المعروضة على الموقع.
 *
 * عدّل القيمة هنا مرة واحدة؛ كل الجداول (أسعار ADSL، بطاقات الشحن، باقات
 * التلفزيون، التواريخ والرسوم) تُعاد قراءتها من هنا في صفحات التفاصيل.
 * الأرقام مطابقة لمحتوى الموقع https://e-lcom.sy.
 */
// بيانات عامة للأسعار: تاريخ النفاذ والعملة.
export const PRICING_META = Object.freeze({
  effectiveDate: "1/9/2024",
  currency: "ل.س",
});

// باقات ADSL العادية.
export const ADSL_PLANS = Object.freeze([
  {
    id: "512",
    label: "512 Kb/s",
    speed: "512 Kbps",
    quota: "30 GB",
    price: 140,
    after: "256 Kbps",
    afterShort: "256 Kb/s",
  },
  {
    id: "1m",
    label: "1 Mb/s",
    speed: "1 Mbps",
    quota: "50 GB",
    price: 185,
    after: "256 Kbps",
    afterShort: "256 Kb/s",
  },
  {
    id: "2m",
    label: "2 Mb/s",
    speed: "2 Mbps",
    quota: "85 GB",
    price: 240,
    after: "256 Kbps",
    afterShort: "256 Kb/s",
  },
  {
    id: "4m",
    label: "4 Mb/s",
    speed: "4 Mbps",
    quota: "140 GB",
    price: 380,
    after: "512 Kbps",
    afterShort: "512 Kb/s",
  },
  {
    id: "8m",
    label: "8 Mb/s",
    speed: "8 Mbps",
    quota: "175 GB",
    price: 640,
    after: "1 Mbps",
    afterShort: "1 Mb/s",
  },
  {
    id: "16m",
    label: "16 Mb/s",
    speed: "16 Mbps",
    quota: "225 GB",
    price: 830,
    after: "2 Mbps",
    afterShort: "2 Mb/s",
  },
]);

// باقات Elcom Turbo الجديدة.
export const TURBO_PLANS = Object.freeze([
  {
    id: "4m-turbo",
    speed: "4 Mbps",
    quota: "150 GB",
    price: 650,
  },
  {
    id: "8m-turbo",
    speed: "8 Mbps",
    quota: "185 GB",
    price: 1100,
  },
]);

// بطاقات شحن الاستهلاك الإضافي.
export const RECHARGE_CARDS = Object.freeze([
  { size: "5 GB", price: 18 },
  { size: "10 GB", price: 33 },
  { size: "20 GB", price: 57 },
  { size: "30 GB", price: 76 },
  { size: "50 GB", price: 115 },
  { size: "75 GB", price: 135 },
  { size: "100 GB", price: 190 },
  { size: "200 GB", price: 350 },
]);

// باقات E-lcom TV.
export const TV_PACKAGES = Object.freeze([
  {
    name: "PREMIUM",
    channels: 125,
    price: 290,
    period: "شهرياً",
    pdf: "assets/docs/premium.pdf",
  },
  {
    name: "FAMILY",
    channels: 112,
    price: 220,
    period: "شهرياً",
    pdf: "assets/docs/family.pdf",
  },
  {
    name: "SPORT",
    channels: 99,
    price: 175,
    period: "شهرياً",
    pdf: "assets/docs/sport.pdf",
  },
  {
    name: "DIAMOND",
    channels: 130,
    price: 290,
    period: "شهرياً",
    pdf: "assets/docs/diamond.pdf",
  },
  {
    name: "FAMILY PLUS",
    channels: 101,
    price: 220,
    period: "شهرياً",
    pdf: "assets/docs/family-plus.pdf",
  },
  {
    name: "SUPER SPORT",
    channels: 91,
    price: 175,
    period: "شهرياً",
    pdf: "assets/docs/super-sport.pdf",
  },
  {
    name: "X-Treme yearly",
    channels: 133,
    price: 3940,
    period: "سنوياً",
    pdf: "assets/docs/x-treme.pdf",
  },
  {
    name: "Elite yearly",
    channels: 130,
    price: 3190,
    period: "سنوياً",
    pdf: "assets/docs/elite.pdf",
  },
]);

// رسم تركيب E-lcom TV.
export const TV_INSTALL_FEE = 75;
