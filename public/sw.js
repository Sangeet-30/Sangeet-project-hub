/**
 * Sangeet's Project Hub - Service Worker
 * Safe caching strategy for App Shell and local static assets.
 */

const CACHE_NAME = 'sangeet-hub-v4';

const STATIC_PRECACHE = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/favicon.ico',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  '/projects/todoflow.webp',
  '/projects/airbnb-backend.webp',
  '/projects/airbnb-backend-v1.webp',
  '/projects/airbnb-backend-v2.webp',
  '/projects/airbnb-backend-v3.webp',
  '/projects/airbnb-backend-v4.webp',
  '/projects/myntra-clone.webp',
  '/projects/shopping-website.webp',
  '/projects/weather-app.webp',
  '/projects/currency-converter.webp',
  '/projects/react-todo-app.webp',
  '/projects/react-calculator.webp',
  '/projects/rock-paper-scissors.webp',
  '/projects/stopwatch.webp',
  '/projects/countdown-timer.webp'
];

// Install: Pre-cache App Shell and core assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_PRECACHE);
    }).then(() => self.skipWaiting())
  );
});

// Activate: Clean up previous caches and claim clients immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: Strategy
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Only handle GET requests and requests to our own origin
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  // Navigation requests (HTML): Network first with cached App Shell fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const networkResponse = await fetch(event.request);
          if (networkResponse && networkResponse.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        } catch (error) {
          // Network failed: safely check cached App Shell entries
          const cache = await caches.open(CACHE_NAME);
          const cachedIndex = await cache.match('/index.html');
          if (cachedIndex) return cachedIndex;

          const cachedRoot = await cache.match('/');
          if (cachedRoot) return cachedRoot;

          const cachedRequest = await cache.match(event.request);
          if (cachedRequest) return cachedRequest;

          // Safe fallback response if cache entry is missing
          return new Response(
            '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Offline - Sangeet\'s Project Hub</title><style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#0b0f19;color:#f8fafc;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:1.5rem;box-sizing:border-box;text-align:center;}h1{font-size:1.75rem;margin-bottom:0.75rem;color:#38bdf8;}p{color:#94a3b8;font-size:1rem;line-height:1.6;max-width:440px;margin:0 auto 1.5rem;}.btn-retry{display:inline-block;background:#38bdf8;color:#0b0f19;font-weight:600;padding:0.6rem 1.2rem;border-radius:8px;text-decoration:none;cursor:pointer;border:none;}</style></head><body><div><h1>Offline Mode</h1><p>You are currently offline. Check your network connection and reload to view live demos and fresh project updates.</p><button class="btn-retry" onclick="window.location.reload()">Retry Connection</button></div></body></html>',
            {
              headers: { 'Content-Type': 'text/html; charset=utf-8' },
              status: 503,
              statusText: 'Service Unavailable'
            }
          );
        }
      })()
    );
    return;
  }

  // Static assets (images, css, js, icons): Stale-While-Revalidate
  event.respondWith(
    (async () => {
      const cachedResponse = await caches.match(event.request);

      const fetchPromise = fetch(event.request)
        .then(async (networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(() => null);

      return cachedResponse || (await fetchPromise) || new Response(null, { status: 404, statusText: 'Not Found' });
    })()
  );
});

// Listen for skip waiting message from app
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

