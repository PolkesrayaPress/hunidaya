/* HUNIDAYA v3.0.0-alpha1: verify release bytes before installing. */
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'hunidaya-shell:' + SCOPE.href + ':';
const CACHE = PREFIX + '3.0.0-alpha1';
const EXPECTED = {
  "assets/Housing.webp": "ab7d8a93dbde43b359ba313ec53c425a3497567f739efdb10b5077d2f6cfc6f0",
  "assets/action-icons.js": "22a2ccafebba6f29d2ec64866d73f27171c2949e9fa05c9b9ca3fe0e74c4aa80",
  "assets/action-plan.js": "5d8cec8df13cac36d351cd8c7f24339e6d35ce289a6181873fe7353caa1517d4",
  "assets/action-ui.css": "80af94d47077933631e7c9e20a97b91e8c9da6609f39c84c8b3be5adacf8f124",
  "assets/backup-crypto.js": "6d80e331b8d51de341fc06b2d78f81410506d32c7a84d76ca86ee993cbd24a3e",
  "assets/backup-ui.js": "1bd7f47fa1220cd170676c78c1ebd8a4d35f801aababcf8b051f8c61be2c2fe7",
  "assets/backup.css": "62bf9cff85879ebe5eb16105761a7f26144d5dcdb7804171a6a9218018a12db4",
  "assets/device-check.js": "66dd395877f41793a00042f0d183b83ffc226f90c21effe7965332dd091adeac",
  "assets/ecosystem.js": "04af44b7b904865cba7e1ecfc39bdc8200b354f66ff28826763cbaeb89c504a7",
  "assets/hero-fallback.svg": "fc7bad2aa4f9f92833d259da5cbc46a8d68175b35df709f2ee81c65891b698da",
  "assets/journey.js": "a98ee24e055f91d8682a535934a79c886466793cfd29838aca923c6ab6ca5996",
  "assets/mentor-dashboard.css": "520a2b930cc1c5c6ac5ac83a27b742d644cc1c8a02c26fafba3e95bf8a59b377",
  "assets/mentor-dashboard.js": "2a82820e06a632e70667f5eaa9a84c4d0b1dbb88aac187f2db052e9dfe373ca1",
  "assets/mentor-guard.js": "ba242ce33243139f260c2b78e59b37d3afcadaff9bba35403a2f2b9c948e0dc2",
  "assets/planning.js": "573386076ed5be07f99cfb7bb10d71a512535d1291d79303ef5e6b43bd864ea2",
  "assets/quiz.js": "76d09b118e6f602c03fa17cfdc102f59c32bb5afe6afde0c638f2cd4a8ec88d2",
  "assets/readiness.css": "afd0cf0d6c79754273e643a27f1178586725d5974bc5660fce72634ad10caca4",
  "assets/readiness.js": "ef3fb3ddb736023151ee438242a91ac7e9ca79024b31491bb03c78fdfc57cea4",
  "assets/reserve.js": "7ee581dcfa6f2695c50a7bf9630afa21ae1f53a81088fadfa075923875ab40e8",
  "assets/test-store.js": "37565bc6334bc19d21d5d53661dc3bd4437f17879e051db725ccb91b4b9b8936",
  "assets/ux.css": "88e642f461238e63f80cc86bd6fbc3efc7cb9b7c26759b0bd439d718b1e63e51",
  "assets/ux.js": "89809876da1b2f79beeae4b89ee421240e7ef9b38e5f6518b9d6dc364b4c1060",
  "backup.html": "334e2dce768b2e92af58c4dedb3cfacef47cea47f08c277dffd27f3f40ef4166",
  "icons/apple-touch-icon.png": "7892d5ce939f4b5b9494321e3648e506a229ec49dd564263861e0b6386467195",
  "icons/icon-192.png": "a1d42f96d6c3f13d093ee68a52d53a26d83e4d2719ab49fa5d7eeccd365ccf96",
  "icons/icon-512.png": "e8c6e968ab0c20ada0c162999ce01c62fe6a8af9f9ffecae5c8b01a8309c6296",
  "icons/maskable-512.png": "c050abecc6019ebe19fa2a825c1a3e0ca8d35c88086731a1318bd5515cfcfb2e",
  "index.html": "126c3ca799bbe4fe4ce18d878335c10088f7b729eef59399a0250329054c0ce1",
  "manifest.webmanifest": "6a341e9ed30f81692ea1c3ee53ad36b877c20fcecb55826a757ac413ccce7568"
};
const FILES = new Map(Object.entries(EXPECTED).map(([path, hash]) => [new URL(path, SCOPE).href, hash]));
const INDEX = new URL('index.html', SCOPE).href;
const BACKUP = new URL('backup.html', SCOPE).href;
async function verifyResponse(url, expected) {
  const response = await fetch(new Request(url, {cache:'reload', redirect:'error', credentials:'same-origin'}));
  if (!response.ok || response.status !== 200 || response.redirected) throw new Error('HUNIDAYA: invalid response ' + url);
  const bytes = await response.clone().arrayBuffer();
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), b => b.toString(16).padStart(2,'0')).join('');
  if (digest !== expected) throw new Error('HUNIDAYA: release hash mismatch ' + url);
  return [url, response];
}
async function installRelease() {
  // Do not open or write the candidate cache until every file is verified.
  const verified = [];
  for (const [url, expected] of FILES) verified.push(await verifyResponse(url, expected));
  const cache = await caches.open(CACHE);
  for (const [url, response] of verified) await cache.put(url, response);
  // A failed write rejects installation; the previous active worker is untouched.
}
self.addEventListener('install', e => e.waitUntil(installRelease()));
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function installed(url) {
  let hit;
  try { hit = await (await caches.open(CACHE)).match(url); } catch (error) { /* fail closed */ }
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
  if (url.pathname === SCOPE.pathname) { e.respondWith(installed(INDEX)); return; }
  // Known runtime assets always use installed bytes, even with a query string.
  url.search = ''; url.hash = '';
  if (FILES.has(url.href)) e.respondWith(installed(url.href));
});
