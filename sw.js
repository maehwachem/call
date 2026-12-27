// Retire only the former /call/ offline app. No fetch handler or navigation.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    if (new URL(self.registration.scope).pathname !== '/call/') return;
    try {
      await Promise.allSettled([
        caches.delete('attend-pwa-v1'),
        caches.delete('attend-pwa-v3')
      ]);
    } finally {
      await self.registration.unregister();
    }
  })());
});
