const C='monkalbe-v10',F=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.url.includes('version.json')||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});