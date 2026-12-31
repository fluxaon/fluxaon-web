// Guarda la última versión de la app para que abra aunque falle el internet. Nunca guarda datos.
const K='lavanderia-6',B='/lavanderia-essential';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll([B,B+'/app.css',B+'/app.js',B+'/logo.svg',B+'/marca.svg',B+'/tambor.svg'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lavanderia-')&&x!==K).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);const lib=u.host==='cdn.jsdelivr.net';if(e.request.method!=='GET'||!(lib||(u.origin===location.origin&&(u.pathname===B||u.pathname.startsWith(B+'/')))))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(K).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
