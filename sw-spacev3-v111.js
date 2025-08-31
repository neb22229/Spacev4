
self.addEventListener('install', e => {
  e.waitUntil(caches.open('spacev3-v111-1756613580').then(c => c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k!=='spacev3-v111-1756613580' && caches.delete(k)))));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).then(r => {
    const copy=r.clone();
    if(e.request.method==='GET' && r.status===200) caches.open('spacev3-v111-1756613580').then(c=>c.put(e.request,copy));
    return r;
  }).catch(()=>cached)));
});
