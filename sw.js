// Auto Garage — Service Worker
// Bump CACHE_VERSION whenever app shell files change to force an update.
const CACHE_VERSION = 'auto-garage-v2';
// sample-data.json is intentionally NOT pre-cached. The demo loader
// requests it with `cache: 'no-store'` and we want that to actually
// hit the network so updates to the sample dataset are picked up
// without bumping CACHE_VERSION.
const APP_SHELL = [
  './',
  './index.html',
  './auto-garage.html',
  './manifest.webmanifest',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first for navigations (so users get fresh HTML when online,
// without requiring a CACHE_VERSION bump for every change).
// Cache-first for other same-origin GET requests; fall back to network
// and cache the response.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Always bypass the SW for sample-data.json so the demo loader's
  // `cache: 'no-store'` actually reaches the network and the latest
  // sample dataset is used.
  if (url.pathname.endsWith('/sample-data.json')) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('./auto-garage.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => {
          if (req.mode === 'navigate') return caches.match('./auto-garage.html');
        });
    })
  );
});
