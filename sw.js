// Red primero; si no hay internet, usa la copia guardada
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('gastos').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
self.addEventListener('install',e=>e.waitUntil(caches.open('gastos').then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.png']))));
