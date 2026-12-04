/* RealStudio PWA service worker: cache local shell for offline reopening. */
const CACHE_NAME = 'realstudio-cotizador-v1';
const APP_SHELL = [
  new URL('./', self.registration.scope).href,
  new URL('index.html', self.registration.scope).href,
  new URL('manifest.webmanifest', self.registration.scope).href,
  new URL('assets/css/styles.css', self.registration.scope).href,
  new URL('assets/js/app.js', self.registration.scope).href,
  new URL('assets/icons/favicon.svg', self.registration.scope).href,
  new URL('assets/icons/icon-192.png', self.registration.scope).href,
  new URL('assets/icons/icon-512.png', self.registration.scope).href,
  new URL('assets/icons/apple-touch-icon.png', self.registration.scope).href
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('realstudio-cotizador-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(new URL('index.html', self.registration.scope).href, fresh.clone());
        }
        return fresh;
      } catch (error) {
        return (await caches.match(new URL('index.html', self.registration.scope).href)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
