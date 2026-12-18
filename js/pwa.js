/* ===== pwa.js : daftar service worker (hanya di http/https) ===== */
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
