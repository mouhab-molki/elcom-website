// إعدادات التطبيق (الـ API يُستدعى من http://e-lcom.sy/PhApps/wsCallAPI.php).

export const APP_CONFIG = Object.freeze({
  name: 'E-LCOM',
  year: 2027,
});

export const API_CONFIG = Object.freeze({
  baseUrl: 'http://e-lcom.sy/PhApps/wsCallAPI.php',
  timeoutMs: 12000,
  // إعادة المحاولات (0 = يدوية فقط).
  retries: 0,
});
