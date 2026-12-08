const C='tinc-app',T='tinc-tiles';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;const u=new URL(e.request.url);
 if(u.hostname.endsWith('tile.openstreetmap.org')){e.respondWith(caches.open(T).then(async c=>{const m=await c.match(e.request);const f=fetch(e.request).then(r=>{if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r}).catch(()=>m);return m||f}))}
 else if(u.origin==location.origin||u.hostname=='cdnjs.cloudflare.com'||u.hostname.endsWith('wikipedia.org')||u.hostname=='nominatim.openstreetmap.org'){e.respondWith(fetch(e.request).then(r=>{const x=r.clone();if(r.ok)caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))}});
