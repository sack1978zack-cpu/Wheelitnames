/* Wheel It Names service worker.
 *
 * Cache-first for the app shell so the app opens instantly and works offline.
 * Stale-while-revalidate for content pages so guides stay readable offline and
 * still pick up edits on the next visit.
 *
 * Bump CACHE_VERSION with any change to the shell.
 */
const CACHE_VERSION = 'win-v1';
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const CONTENT_CACHE = `${CACHE_VERSION}-content`;

const SHELL = [
  '/assets/main-Dt8eEoOb.css',
  '/assets/main-8aXGOsh4.js',
  '/app/',
  '/manifest.webmanifest',
  '/brand/icon-192.png',
  '/brand/icon-512.png',
  '/brand/tabs/wheel.png',
  '/brand/tabs/add.png',
  '/brand/tabs/search.png',
  '/brand/tabs/practise.png',
  '/brand/tabs/settings.png',
  '/brand/empty-no-people.png',
  '/brand/empty-no-results.png',
  '/brand/empty-no-places.png',
  '/brand/empty-caught-up.png',
  '/brand/noise.png',
  '/fonts/fredoka-500.woff2',
  '/fonts/fredoka-600.woff2',
  '/fonts/fredoka-700.woff2',
  '/fonts/manrope-400.woff2',
  '/fonts/manrope-500.woff2',
  '/fonts/manrope-600.woff2',
  '/fonts/manrope-700.woff2',
  '/fonts/dm-mono-400.woff2',
  '/fonts/dm-mono-500.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      // Add the shell one file at a time so a single 404 cannot fail the whole
      // install, and fetch the app page with the hashed bundle it needs.
      .then((cache) => Promise.allSettled(SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => !key.startsWith(CACHE_VERSION)).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isApp = url.pathname.startsWith('/app') || url.pathname.startsWith('/assets/') || url.pathname.startsWith('/fonts/');
  if (isApp) {
    event.respondWith(
      caches.match(request).then((cached) =>
        cached ||
        fetch(request).then((response) => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
          return response;
        }).catch(() => caches.match('/app/'))
      )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CONTENT_CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => cached || caches.match('/'));
      return cached || network;
    })
  );
});
