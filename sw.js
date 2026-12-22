// rede primeiro; cópia guardada para abrir sem internet
const C='contas-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','firebase-config.js','manifest.webmanifest','icone-192.png'])))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||(u.origin!==location.origin&&u.host!=='www.gstatic.com'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
