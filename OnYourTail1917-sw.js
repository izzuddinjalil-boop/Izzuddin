const CACHE='onyourtail1917-v11',PAGE='OnYourTail1917.html';
const FILES=[PAGE,'OnYourTail1917.webmanifest','OnYourTail1917-android.webmanifest','OnYourTail1917-192.png','OnYourTail1917-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('onyourtail1917-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.includes('/OnYourTail1917'))return;
 // Saved copy first so the game opens at once; a newer copy is fetched behind it
 const key=u.origin+u.pathname,page=u.pathname.endsWith(PAGE);
 const old=caches.open(CACHE).then(c=>c.match(key));
 const before=old.then(r=>r&&page?r.clone().text():null);
 const net=before.then(()=>fetch(key,{cache:'no-cache'})).then(async r=>{if(r.ok){const c=await caches.open(CACHE),copy=r.clone(),b=await before;
  const t=page?await r.clone().text():null;await c.put(key,copy);
  if(b!==null&&t!==b)for(const w of await self.clients.matchAll({type:'window'}))w.postMessage('new')}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(old.then(r=>r||net))});
