// guarda o app no aparelho para abrir sem internet
const C='revisao-900d507c52',A=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('revisao-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.open(C).then(c=>c.match('./')).then(r=>r||Response.error())));
else e.respondWith(caches.open(C).then(c=>c.match(q)).then(r=>r||fetch(q)))});
