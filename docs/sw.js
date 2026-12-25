// Solo la portada. Cada juego tiene su propio sw.js en su carpeta.
const V = 'juegos-portada-2', BASE = ['./', 'manifest.json', 'icono.svg', 'icono.png', 'four-souls/fuentes/londrina-900.woff2', 'four-souls/fuentes/nunito-400-900.woff2', 'four-souls/img/67.webp', 'four-souls/img/755.webp', 'four-souls/img/20.webp', 'dinosaur-island/img/es39.webp', 'dinosaur-island/img/es57.webp', 'dinosaur-island/img/es102.webp'];
const URLS = BASE.map(u => new URL(u, location.href).href);
oninstall = e => { skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(BASE))); };
onactivate = e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('juegos-portada-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim()));
onfetch = e => {
  const u = e.request.url.split(/[?#]/)[0].replace(/index\.html$/, '');
  if (e.request.method !== 'GET' || !URLS.includes(u)) return;
  e.respondWith(fetch(e.request).then(async r => { if (r.ok) await (await caches.open(V)).put(u, r.clone()); return r; }).catch(() => caches.match(u)));
};
