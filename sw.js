/* HUNIDAYA v1.6.7: cache hanya untuk scope pemasangan ini. */
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'hunidaya-shell:' + SCOPE.href + ':';
const CACHE = PREFIX + '1.6.7';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './assets/ux.css', './assets/ux.js', './assets/hero-fallback.svg', './assets/Housing.webp'].map(p => new URL(p,SCOPE).href);
const INDEX = new URL('index.html',SCOPE).href;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(url => new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' && (url.origin === SCOPE.origin && (url.pathname === SCOPE.pathname || url.pathname === new URL(INDEX).pathname))) {
    // Do not overwrite a known-good installed shell with an arbitrary network response.
    e.respondWith(fetch(req).catch(async () => (await (await caches.open(CACHE)).match(INDEX)) || Response.error()));
    return;
  }
  if (SHELL.includes(url.href)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req)).then(hit => hit || fetch(req)));
  }
});
