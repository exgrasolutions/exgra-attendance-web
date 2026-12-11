const cache='exgra-pages-v1',paths=['./','./app.js','./style.css','./manifest.webmanifest','./icon192.png','./icon512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(paths))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&paths.includes(e.request.url))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
