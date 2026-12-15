// Sube el número cuando actualices index.html para que los teléfonos bajen la versión nueva.
const C='juegos-v7';
const F=['manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);for(const u of F){try{await c.add(u)}catch(_){}}self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith('http'))return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const k=res.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{})}
    return res}).catch(()=>caches.match('./'))));
});
