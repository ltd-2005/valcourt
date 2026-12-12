// Serves photos from its own cache at once and refreshes a copy in the background when it is over a day old.
// It never touches HTML, JS or CSS, so a deploy still shows immediately. Bump CACHE to drop every stored photo.
const CACHE = 'valcourt-photos-v1', DAY = 864e5;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('valcourt-photos-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !/\/images\/[^/]+\.(avif|webp|jpe?g|png)$/.test(url.pathname) || req.headers.has('range')) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req, { ignoreVary: true });
    const refresh = () => fetch(req).then((res) => { if (res.ok && res.status === 200) cache.put(req, res.clone()); return res; });
    if (!hit) return refresh();
    if (!(Date.now() - Date.parse(hit.headers.get('date') || '') < DAY)) e.waitUntil(refresh().catch(() => {}));
    return hit;
  }));
});
