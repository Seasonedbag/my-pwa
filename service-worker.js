
const CACHE_NAME = 'actual-offline-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/static/js/app.js'
];

// Install - cache files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(URLS_TO_CACHE))
  );
  self.skipWaiting();
});

// Activate - clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

// Fetch - serve from cache first, then network, and cache new requests.
self.addEventListener('fetch', event => {
  const req = event.request;
  // Only handle GET requests
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(response => {
        // Put a copy in cache
        return caches.open(CACHE_NAME).then(cache => {
          try { cache.put(req, response.clone()); } catch(e) {}
          return response;
        });
      }).catch(() => {
        // Fallback to index.html for navigation requests (SPA)
        if (req.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});
