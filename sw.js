// 讓網站在離線時也能開：先用快取，背景再更新。
const CACHE='ceec-v1';
const CORE=['./','index.html','words.json','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(req,{ignoreSearch:true});
    const net=fetch(req).then(r=>{if(r&&r.ok&&(new URL(req.url).origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(req.url)))c.put(req,r.clone());return r;}).catch(()=>hit);
    return hit||net;
  }));
});
