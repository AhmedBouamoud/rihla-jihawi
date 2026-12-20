const CACHE_NAME = 'rihla-jihawi-gold-v22';
const APP_SHELL = [
  './',
  './index.html',
  './taqwim/',
  './taqwim/index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/logo-rihla.png',
  './contact.html',
  './comments.html',
  './success.html'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('rihla-jihawi-gold-') && k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  const req = event.request;
  // لا نعترض طلبات POST (نماذج Netlify)
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(async () => (await caches.match(req,{ignoreSearch:true})) || (new URL(req.url).pathname.startsWith('/taqwim') ? await caches.match('./taqwim/') : await caches.match('./index.html'))));
    return;
  }
  event.respondWith(caches.match(req).then(cached => cached || fetch(req)));
});
