const CACHE = 'idle-f1d6bbdc89';
const FILES = ["./","data.json","figs.json","figs_0.png","figs_1.png","figs_2.png","figs_3.png","figs_4.png","figs_5.png","figs_6.png","figs_7.png","figs_8.png","figs_9.png","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","icons.txt","index.html","manifest.webmanifest","sprites.txt"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('idle-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) c.put(e.request, r.clone()); return r; }))));
});
