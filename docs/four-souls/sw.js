const V = 'cuatro-almas-2', BASE = ['./', 'index.html', 'estilo.css', 'app.js', 'guia.js', 'manual.js', 'fuentes/londrina-400.woff2', 'fuentes/londrina-900.woff2', 'fuentes/nunito-400-900.woff2', 'pila.js', 'escaner.js', 'datos.json', 'idx.bin', 'manifest.json', 'icono.svg', 'icono.png'];
oninstall = e => { skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(BASE))); };
onactivate = e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('cuatro-almas-') && x !== V && x !== 'cuatro-almas-img').map(x => caches.delete(x)))).then(() => clients.claim()));
onfetch = e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const guardar = async r => { if (r.ok) { const c = await caches.open(u.pathname.includes('/img/') ? 'cuatro-almas-img' : V); await c.put(e.request, r.clone()); } return r; };
  // imágenes: primero lo guardado; el resto: primero la red, para recibir correcciones
  e.respondWith(u.pathname.includes('/img/') ? caches.match(e.request).then(r => r || fetch(e.request).then(guardar)) : fetch(e.request).then(guardar).catch(() => caches.match(e.request, { ignoreSearch: true })));
};
