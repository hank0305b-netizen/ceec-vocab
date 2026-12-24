// 遊戲搬到 /bug-invader/ 了，這裡只負責把舊的離線程式移除。
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
