const V = 'dino-island-1', IMG = 'dino-island-img', BASE = ['./', 'index.html', 'estilo.css', 'app.js', 'guia.js', 'jugar.js', 'escaner.js', 'datos.json', 'idx.bin', 'manifest.json', 'icono.svg', 'icono.png', 'fuentes/bungee.woff2', 'fuentes/bungee-inline.woff2', 'fuentes/nunito-400-900.woff2'];
oninstall = e => { skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(BASE))); };
onactivate = e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('dino-island-') && x !== V && x !== IMG).map(x => caches.delete(x)))).then(() => clients.claim()));
onfetch = e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const im = u.pathname.includes('/img/'), guardar = async r => { if (r.ok) await (await caches.open(im ? IMG : V)).put(e.request, r.clone()); return r; };
  // imágenes: primero lo guardado; el resto: primero la red, para recibir correcciones
  e.respondWith(im ? caches.match(e.request).then(r => r || fetch(e.request).then(guardar)) : fetch(e.request).then(guardar).catch(() => caches.match(e.request, { ignoreSearch: true })));
};
