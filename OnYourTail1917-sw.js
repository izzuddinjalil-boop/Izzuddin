const CACHE='onyourtail1917-v1';
const FILES=['OnYourTail1917.html','OnYourTail1917.webmanifest','OnYourTail1917-192.png','OnYourTail1917-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('onyourtail1917-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.includes('/OnYourTail1917'))return;
 // Network first so updates arrive; saved copy when offline
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(u.origin+u.pathname,c))}return r}).catch(()=>caches.match(u.origin+u.pathname)))});
