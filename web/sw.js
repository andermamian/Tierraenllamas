// Service worker: guarda el juego en el celular para jugar sin internet después de la primera vez.
const CACHE = 'tierra-en-llamas-v7';
const CORE = ['./', './index.html', './game.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './assets/humans/hombre.glb', './assets/humans/soldado.glb', './assets/voz/index.json', './assets/voz/combate.bin'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fresh = /\.(html|js|json|webmanifest)$/.test(u.pathname) || u.pathname.endsWith('/');
  // código: red primero (para recibir actualizaciones); recursos pesados: caché primero
  e.respondWith(fresh
    ? fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request))
    : caches.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; })));
});
