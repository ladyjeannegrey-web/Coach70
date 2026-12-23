const CACHE='nexus-v5-5-0';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./recipe-images/poulet-citron-riz.webp','./recipe-images/omelette-champignons.webp','./recipe-images/salade-lentilles-feta.webp','./recipe-images/saumon-quinoa.webp','./recipe-images/skyr-fruits-rouges.webp','./recipe-images/chili-dinde.webp','./recipe-images/tofu-legumes.webp','./recipe-images/veloute-champignons.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.url.includes('openfoodfacts.org'))return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))) });
