/* Naikkan angka VERSION setiap kali ada perubahan file, agar cache lama diganti. */
const VERSION='vaultpulse-v1';
const FILES=['./','./index.html','./css/ui.css','./js/storage.js','./js/splitter.js','./js/patternLock.js','./js/ui.js','./js/pwa.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(VERSION).then(ch=>ch.put(e.request,c));return n}).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):undefined)))});
