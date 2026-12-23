const C='kaada-v23',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
if(e.request.mode==='navigate'){const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('index.html',k))}return r});
 e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,3500))]).catch(()=>caches.match('index.html').then(h=>h||net)));return}e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request).then(r=>{const u=e.request.url;if(r.ok&&/fonts\.(googleapis|gstatic)/.test(u)){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})))});
