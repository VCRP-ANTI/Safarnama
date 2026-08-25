// SAFARNAMA PWA Service Worker for Offline Yatra Companion Cache
const CACHE_NAME = 'safarnama-cache-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './styles.css',
  './bundle.js',
  './badrinath.svg',
  './gangotri.svg',
  './kedarnath.svg',
  './assets/temples/kedarnath.svg',
  './assets/temples/badrinath.svg',
  './assets/temples/somnath.svg',
  './assets/temples/tirupati.svg',
  './assets/temples/jagannath-puri.svg',
  './assets/temples/dwarka.svg',
  './assets/temples/mahakaleshwar.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).catch(() => {
        // Offline fallback
        return caches.match('./index.html');
      });
    })
  );
});
