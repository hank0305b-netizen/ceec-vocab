// 遊戲預覽版專用：每次都先跟網站拿最新的，沒網路才用快取。範圍只有這個資料夾
const CACHE='bug-invader-preview';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{
    if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req.url.split('?')[0],copy)));}
    return r;
  }).catch(async()=>(await caches.match(req.url.split('?')[0],{cacheName:CACHE}))||Response.error()));
});
