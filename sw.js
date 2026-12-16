/* Tiene una copia completa dell'app sul telefono: si apre anche senza rete. I dati degli allenamenti non passano da qui. */
const CACHE='registro-1.0.2-592e0aecdd';
const FILES=["./", "app.css", "app.js", "apple-touch-icon.png", "barlow-400.woff2", "barlow-500.woff2", "barlow-600.woff2", "barlow-condensed-600.woff2", "barlow-condensed-700.woff2", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('registro-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='aggiorna')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(c=>r.mode==='navigate'?c.match('./'):c.match(r,{ignoreSearch:true})).then(x=>x||fetch(r)))});
