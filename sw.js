const C='entradas-v25';
const F=['./','index.html','manifest.json','pdf.min.js','pdf.worker.min.js','calavera-192.png','calavera-512.png','cinzel.woff2','fondo.jpg','calavera.gif','jsqr.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n))))));
