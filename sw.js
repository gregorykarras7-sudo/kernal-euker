// Kernal Euker service worker — installable, auto-updating, offline-capable.
// IMPORTANT: only same-origin GET requests are handled. MQTT CDN scripts
// (unpkg/jsdelivr/cdnjs — never cached here, so a stale/broken copy can't stick),
// and the MQTT relay websocket are never intercepted, so
// online play is unaffected.
const CACHE = 'kernal-euker-v1.3.6';
const PRECACHE = [
  './',
  './index.html',
  './vr/',
  './vr/index.html',
  './manifest.json',
  './icon-192.svg',
  './icon-512.svg',
  './apple-touch-icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map(u => new Request(u, {cache: 'reload'}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never touch cross-origin requests (PeerJS CDN, signaling, etc.).
  if (url.origin !== self.location.origin) return;

  // Navigations / HTML: network-first so updates land immediately,
  // cache fallback when offline.
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req, {cache: 'no-store'})  // bypass HTTP cache: updates land now
        .then((res) => {
          const copy = res.clone();
          const key = url.pathname.includes('/vr') ? './vr/index.html' : './index.html';
          caches.open(CACHE).then((cache) => cache.put(key, copy));
          return res;
        })
        .catch(() => caches.match(url.pathname.includes('/vr') ? './vr/index.html' : './index.html'))
    );
    return;
  }

  // Static assets (icons, manifest): cache-first, refresh in background.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
