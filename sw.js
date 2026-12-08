/* Mega Reader offline support.
   Online: always fetch the newest files (so new books and pictures show up
   straight away) and keep a copy. Offline: use the saved copy. */
const CACHE = 'mega-reader-v1';
const SHELL = [
  './',
  'index.html',
  'styles.css',
  'app.js',
  'books.js',
  'manifest.webmanifest',
  'icons/icon-180.png',
  'icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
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
  const isFont = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== self.location.origin && !isFont) return;

  event.respondWith(caches.open(CACHE).then((cache) => {
    const fromNetwork = () => fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    });

    // Fonts never change: saved copy first.
    if (isFont) return cache.match(req).then((hit) => hit || fromNetwork());

    // Everything else: network first, saved copy if offline.
    return fromNetwork().catch(() =>
      cache.match(req, { ignoreSearch: true }).then((hit) =>
        hit || (req.mode === 'navigate' ? cache.match('index.html') : Response.error())
      )
    );
  }));
});
