const CACHE_NAME = 'basepro-drumpads-offline-v1';
const NOTES = [24,26,35,36,37,44,47,48,52,54,58,61,62,65,67,73];
const ASSETS = ['./', './index.html', './manifest.json', './icon-512.png'];
for (let k = 1; k <= 3; k++) {
  for (let n of NOTES) ASSETS.push(`./snd/kit${k}/${n}.mp3`);
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => Promise.allSettled(ASSETS.map(url => cache.add(url))))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(e.request, copy));
      return res;
    }).catch(() => cached))
  );
});
