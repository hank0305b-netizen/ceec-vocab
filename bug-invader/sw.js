// 只管 bug-invader/：先抓網路上的最新版，沒網路才用快取。（上層單字網站有自己的 sw.js）
const CACHE='bug-invader';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>{
    if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)));}
    return r;
  }).catch(async()=>(await caches.match(req,{cacheName:CACHE,ignoreSearch:true}))||Response.error()));
});
