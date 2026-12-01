const CACHE_NAME = 'puresci-v1';

// Install event: activates the service worker immediately
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// Activate event: cleans up any old caches when you update CACHE_NAME
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event: network-first so your games and updates always stay fresh
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
