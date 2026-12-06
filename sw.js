const CACHE_NAME = 'ruta-pwa-v15';
const PRECACHE = [
  './',
  './index.html',
  './styles.css?v=20261206v15',
  './assets/course-data.js?v=20261206v15',
  './app.js?v=20261206v15',
  './manifest.webmanifest',
  './assets/favicon.svg',
  './assets/hola-illustration.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/fonts/manrope.ttf'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  // Only the exact versioned bundle is cache-first. HTML and the service worker
  // stay network-first, so a new release can publish new asset URLs immediately.
  const cacheFirst = PRECACHE.slice(2, 5).some(p => new URL(p, self.location.href).href === url.href);
  const fromNetwork = () => fetch(req)
    .then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    })
    .catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
  event.respondWith(cacheFirst ? caches.match(req).then(hit => hit || fromNetwork()) : fromNetwork());
});
