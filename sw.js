/* Cgifev service worker: app shell saja. API & video TIDAK di-cache di sini (Chip Cache urus video). */
const CACHE='cgife-shell-v56';
const SHELL=['./','./index.html','./manifest.webmanifest','./banner-cgifev.webp','./banner-buat.webp','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET')return;
 if(u.pathname.includes('/api/')||u.pathname.endsWith('/health'))return; /* API selalu jaringan */
 if(e.request.mode==='navigate'){ /* halaman: jaringan dulu, cache cadangan offline */
  e.respondWith(fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('./index.html',c));return r}).catch(()=>caches.match('./index.html')));
  return;
 }
 if(u.origin===location.origin&&(u.pathname.includes('/icons/')||u.pathname.endsWith('manifest.webmanifest')||u.pathname.endsWith('.webp'))){
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
 }
});
