/* عامل خدمة للتنظيف فقط: يحذف كل الذاكرات ويلغي تسجيل نفسه. */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        // إعادة تحميل الصفحات المفتوحة لتأتي بملفات جديدة من الشبكة.
        clients.forEach((client) => {
          try {
            client.navigate(client.url).catch(() => {});
          } catch (e) {}
        });
      })
  );
});
