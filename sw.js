// Always ask the server first (skipping the browser's own 10-minute cache), use the saved copy when offline.
// Bump C whenever the site changes: open pages then reload themselves into the new version.
const C = 'norway14-v4';
const FILES = ['./', 'css/style.css', 'js/app.js', 'js/data.js', 'js/map-data.js', 'js/photos.js', 'js/scenes.js', 'fonts/huninn-subset.woff2', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const old = (await caches.keys()).filter((x) => x.startsWith('norway14-') && x !== C);
  await Promise.all(old.map((x) => caches.delete(x)));
  await self.clients.claim();
  // Not awaited: a page's reload waits for this worker to finish activating.
  if (old.length) for (const w of await self.clients.matchAll({ type: 'window' })) w.navigate(w.url).catch(() => {});
})()));
self.addEventListener('fetch', (e) => {
  const q = e.request, url = new URL(q.url);
  if (q.method !== 'GET' || url.origin !== location.origin) return;
  const photo = url.pathname.includes('/photos/'); // large and rarely changed: let the browser cache them
  e.respondWith(fetch(photo ? q : new Request(q.url, { cache: 'no-cache', credentials: 'same-origin' }))
    .then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then((c) => c.put(q, k))); } return r; })
    .catch(() => caches.match(q, { ignoreSearch: true }).then((r) => r || (q.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
