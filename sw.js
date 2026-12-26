// VBM-12 offline cache (own cache name, apart from VBM-16). Bump VERSION when files change.
const VERSION='vbm12-v0.3.1';
const FILES=['./','index.html','tutorial.html','manual.html','cast.js','peerjs.min.js','manifest.webmanifest','vbm12-ko-icon-180.png','vbm12-ko-icon-192.png','vbm12-ko-icon-512.png','vbm12-ko-icon-maskable-512.png','https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// network first so updates show up, cache when offline.
// Same-site files skip the browser's short-term cache (GitHub Pages keeps pages up to 10 minutes), so a new version shows on the next open.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const same=new URL(e.request.url).origin===location.origin;
  e.respondWith((same?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{const copy=r.clone();caches.open(VERSION).then(c=>c.put(e.request,copy)).catch(()=>{});return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});
