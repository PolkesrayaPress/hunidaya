/* HUNIDAYA v1.9.0-beta2: cache hanya untuk scope pemasangan ini. */
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'hunidaya-shell:' + SCOPE.href + ':';
const CACHE = PREFIX + '1.9.0-beta2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './assets/ux.css', './assets/action-ui.css', './assets/action-icons.js', './assets/ux.js', './assets/planning.js', './assets/reserve.js', './assets/mentor-guard.js', './assets/mentor-dashboard.js', './assets/test-store.js', './assets/mentor-dashboard.css', './backup.html', './assets/backup.css', './assets/backup-crypto.js', './assets/backup-ui.js', './assets/readiness.js', './assets/quiz.js', './assets/readiness.css', './assets/hero-fallback.svg', './assets/Housing.webp'].map(p => new URL(p,SCOPE).href);
const INDEX = new URL('index.html',SCOPE).href;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(url => new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Serve one installed shell version consistently. Activation waits for old clients to close.
const BACKUP = new URL('backup.html', SCOPE).href;
async function installed(url) {
  let hit;
  try { hit = await (await caches.open(CACHE)).match(url); } catch (error) { /* fail closed rather than mix versions */ }
  return hit || new Response('Cache HUNIDAYA tidak lengkap. Tutup tab aplikasi, coba buka kembali saat online. Jika tetap gagal, hubungi pengelola. Jangan hapus data pengguna.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin) return;
  if (req.mode === 'navigate') {
    if (url.pathname === SCOPE.pathname || url.pathname === new URL(INDEX).pathname) { e.respondWith(installed(INDEX)); return; }
    if (url.pathname === new URL(BACKUP).pathname) { e.respondWith(installed(BACKUP)); return; }
  }
  if (SHELL.includes(url.href)) e.respondWith(installed(url.href));
});
