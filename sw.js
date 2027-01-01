/* VK STUDY ZONE Service Worker — Reliable Offline Shell (GitHub Pages + Vite) */
const CACHE_NAME = 'vk-study-zone-v2';

function scopeUrl(relPath) {
  return new URL(relPath, self.registration.scope).href;
}

const PRECACHE_PATHS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon.svg',
  'pwa-192x192.png',
  'pwa-512x512.png',
  'pwa-maskable-512x512.png',
  'apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_PATHS.map((p) => {
            const full = scopeUrl(p);
            return fetch(new Request(full, { cache: 'reload' }))
              .then((res) => (res && res.ok ? cache.put(full, res) : null))
              .catch(() => null);
          })
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('vk-study-zone-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function shouldBypass(url, request) {
  if (request.method !== 'GET') return true;
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return true;
  const host = url.hostname.toLowerCase();
  if (
    host.includes('firebaseio.com') ||
    host.includes('firebasedatabase.app') ||
    host.includes('firebaseapp.com') ||
    (host.includes('googleapis.com') && !host.includes('fonts.googleapis.com')) ||
    (host.includes('gstatic.com') && url.pathname.includes('/firebasejs/')) ||
    host.includes('google-analytics.com') ||
    host.includes('googletagmanager.com') ||
    host.includes('identitytoolkit')
  ) {
    return true;
  }
  return false;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  let url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }

  if (shouldBypass(url, request)) return;

  const isNav =
    request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html');

  // Network-first for HTML navigations so Admin updates show up immediately when online
  if (isNav) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && url.origin === self.location.origin) {
            const copy = response.clone();
            const key = scopeUrl('index.html');
            caches.open(CACHE_NAME).then((cache) => cache.put(key, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.open(CACHE_NAME).then((cache) =>
            cache.match(request)
              .then((hit) => hit || cache.match(scopeUrl('index.html')))
              .then((hit) => hit || cache.match(scopeUrl('./')))
          )
        )
    );
    return;
  }

  // Cache-first for Google Fonts & same-origin static icons/manifest
  const isFont =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';
  const isSameOrigin = url.origin === self.location.origin;

  if (isFont || isSameOrigin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && (response.ok || response.type === 'opaque')) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
            }
            return response;
          })
          .catch(() => cached);
      })
    );
  }
});
