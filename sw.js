const V='daanish-4f1d7595',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('daanish-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(V).then(async c=>{const k=e.request.mode==='navigate'?'./':e.request;const h=await c.match(k);if(h)return h;const r=await fetch(e.request);if(r.ok&&new URL(e.request.url).origin===location.origin)c.put(k,r.clone());return r}))});
