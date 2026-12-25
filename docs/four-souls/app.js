'use strict';
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TIPOS = { botin: 'Botín', tesoro: 'Tesoro', monstruo: 'Monstruo', personaje: 'Personaje', inicial: 'Objeto inicial', sala: 'Sala', alma: 'Alma extra', promo: 'Promo', desafio: 'Desafío', fuera: 'Especial' };
const ETQ = { a: ['Activada ↷', 'a'], p: ['Pago $', 'p'], d: ['Disparada', 'd'], r: ['Reemplazo: sin pila', ''], e: ['Siempre activa: sin pila', ''] };
const CAPDE = { botin: ['botin', 'Cómo funciona el botín'], tesoro: ['tesoros', 'Cómo funcionan los tesoros'], monstruo: ['monstruos', 'Cómo funcionan los monstruos'], personaje: ['personaje', 'Cómo funciona tu personaje'], inicial: ['personaje', 'Cómo funciona el objeto inicial'], sala: ['salas', 'Cómo funcionan las salas'], alma: ['almas', 'Cómo funcionan las almas'] };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9¢+ ]/g, '').replace(/\s+/g, ' ').trim();
let D = null, filtro = '', tope = 40, ingles = localStorage.fsIngles === '1';

/* ---------- buscar ---------- */
const pares = s => { const o = new Set(); for (let i = 0; i < s.length - 1; i++) o.add(s.slice(i, i + 2)); return o; };
function buscar(q) {
  const n = norm(q), L = D.cartas.filter(c => !filtro || c.t === filtro);
  if (!n) return L.map(c => c).sort((a, b) => a.n.localeCompare(b.n, 'en', { ignorePunctuation: true }));
  const pal = n.split(' '), r = [];
  for (const c of L) {
    let p = 0;
    if (c.k === n) p = 100; else if (c.k.startsWith(n)) p = 90; else if (c.k.includes(n)) p = 80;
    else if (pal.every(w => c.k.includes(w))) p = 70;
    else {
      if (n.length > 2) { const a = pares(n); let k = 0; a.forEach(x => c.b.has(x) && k++); const d = 2 * k / (a.size + c.b.size); if (d > .5) p = 40 + d * 25; }
      if (p < 55 && n.length > 2 && pal.every(w => c.x.includes(w))) p = Math.max(p, 45);
    }
    if (p) r.push([p, c]);
  }
  return r.sort((a, b) => b[0] - a[0] || a[1].n.localeCompare(b[1].n)).map(x => x[1]);
}
const mini = c => c.i.length ? `<img loading="lazy" src="img/${c.i[0]}.webp" alt="">` : '<img alt="" src="icono.svg">';
const resumen = c => c.L.map(l => l[0]).join(' ');
const fila = c => `<button class="res t-${c.t}" data-c="${c.id}">${mini(c)}<div><b>${esc(c.n)}</b><i class="tipo">${TIPOS[c.t]}</i><span>${esc(resumen(c))}</span></div></button>`;
function pintar() {
  $('#portada').hidden = !!$('#q').value;
  const r = buscar($('#q').value);
  $('#cuenta').textContent = r.length ? `${r.length} ${r.length === 1 ? 'carta' : 'cartas'}` : 'No encontré esa carta. Prueba con una sola palabra del nombre.';
  $('#lista').innerHTML = r.slice(0, tope).map(fila).join(''); $('#mas').hidden = r.length <= tope;
}

/* ---------- ficha ---------- */
function comoSeUsa(c) {
  const t = c.L.map(l => l[2] || ''), en = c.L.map(l => l[1]).join(' '), o = [];
  if (c.t === 'botin') {
    o.push('Se juega desde la mano cuando tienes prioridad y una jugada de botín disponible. Fuera de tu turno, la jugada suele venir de girar tu personaje (↷).');
    o.push('Va a la pila: todos pueden responder antes de que haga efecto. Si la cancelan, va al descarte sin hacer nada.');
    if (/-Trinket|, Trinket-/.test(en)) o.push('Es baratija: al resolverse se queda en juego como objeto tuyo.');
    if (/-Ambush-/.test(en)) o.push('Es emboscada: al resolverse se convierte en un monstruo que el jugador activo debe atacar.');
  }
  if (t.includes('a')) o.push('↷ Activada: gírala cuando tengas prioridad, también en el turno de otro. Debe estar cargada (vertical). Va a la pila.');
  if (t.includes('p')) o.push('$ De pago: úsala cuando tengas prioridad, tantas veces como puedas pagar, incluso con la carta girada. Va a la pila.');
  if (t.includes('d')) o.push('Disparada: ocurre sola cuando se cumple la condición. Va a la pila y se puede responder.');
  if (t.includes('e')) o.push('Siempre activa: funciona mientras está en juego. No usa la pila, así que no se puede responder ni cancelar.');
  if (t.includes('r')) o.push('Reemplazo: cambia lo que iba a ocurrir en ese mismo momento, sin pasar por la pila.');
  if (c.t === 'monstruo' && !c.hp) o.push('Es un evento o una maldición: no se ataca. Su efecto se dispara al salir y va a la pila.');
  return o;
}
function abrir(id) {
  const c = D.cartas[id], d = $('#ficha');
  const st = c.hp ? `<div class="st"><span>❤ Vida ${esc(c.hp)}</span>${c.dc ? `<span>⚄ Evasión ${esc(c.dc)}</span>` : ''}<span>⚔ Ataque ${esc(c.at)}</span></div>` : '';
  const L = c.L.map(([es, en, t]) => `<p class="${/^Recompensa/.test(es) ? 'rec pre' : ''}">${esc(es)}${t ? ` <span class="et ${ETQ[t][1]}">${ETQ[t][0]}</span>` : ''}${ingles ? `<small lang="en">${esc(en)}</small>` : ''}</p>`).join('');
  const uso = comoSeUsa(c), ini = c.t === 'personaje' && c.L.map(l => /^Starting item: (.+)/.exec(l[1])).find(Boolean), io = ini && D.cartas.find(x => x.t === 'inicial' && norm(x.n) === norm(ini[1]));
  d.innerHTML = `<div class="cab t-${c.t}"><h2>${esc(c.n)}</h2><button class="sec" data-x="cerrar">Cerrar</button></div><div class="dc">
  <div class="papel">${st}${L}${c.so ? `<p class="rec">Vale ${c.so} ${c.so > 1 ? 'almas' : 'alma'}</p>` : ''}</div>
  ${uso.length ? `<div class="nota"><b>¿Cuándo se usa? ¿Va a la pila?</b>${uso.map(x => `<p>${esc(x)}</p>`).join('')}</div>` : ''}
  <div class="fila"><button data-x="pila" data-c="${id}">Poner en la pila</button><button class="sec" data-x="en" data-c="${id}">${ingles ? 'Ocultar inglés' : 'Ver en inglés'}</button>${io ? `<button class="sec" data-c="${io.id}">Ver ${esc(io.n)}</button>` : ''}${CAPDE[c.t] ? `<button class="sec" data-g="${CAPDE[c.t][0]}">${CAPDE[c.t][1]}</button>` : ''}</div>
  <div class="arte">${c.i.map(i => `<img src="img/${i}.webp" alt="${esc(c.n)}" onload="this.width>this.height&&this.classList.add('h')">`).join('')}</div>
  <p class="tenue">${TIPOS[c.t]}${c.s.length ? ' · ' + esc(c.s.join(', ')) : ''}</p></div>`;
  if (!d.open) d.showModal(); d.scrollTop = 0;
}
document.addEventListener('click', e => {
  const b = e.target.closest('button,a[data-g]'); if (!b) return; if (b.href) e.preventDefault(); const x = b.dataset.x;
  if (x === 'cerrar') $('#ficha').close();
  else if (x === 'en') { ingles = !ingles; localStorage.fsIngles = ingles ? '1' : '0'; abrir(+b.dataset.c); }
  else if (x === 'pila') { $('#ficha').close(); Pila.agregarCarta(D.cartas[+b.dataset.c]); ver('pila'); }
  else if (b.dataset.g !== undefined) { if ($('#ficha').open) $('#ficha').close(); ver('guia', b.dataset.g); }
  else if (b.dataset.img) { const c = D?.cartas.find(c => c.i.includes(+b.dataset.img)); if (c) abrir(c.id); }
  else if (b.dataset.ej) { ver('pila'); Pila.ejemplo(+b.dataset.ej); }
  else if (b.dataset.v) ver(b.dataset.v);
  else if (b.dataset.c) abrir(+b.dataset.c);
});

/* ---------- escáner ---------- */
let flujo = null, hz = 0, ocupado = false, listo = false, racha = [null, 0], obrero = null, pedido = 0, bucle = 0, ultima = null;
const lienzo = document.createElement('canvas'), MARGEN = .12;
function marco() {
  const v = $('#visor'), r = hz ? 88 / 63 : 63 / 88, W = v.clientWidth * .8, H = v.clientHeight * .8, w = Math.min(W, H * r);
  $('#marco').style.width = w + 'px'; $('#marco').style.height = w / r + 'px'; return [w, w / r];
}
async function iniciarObrero() {
  if (obrero) return; obrero = new Worker('escaner.js');
  obrero.onmessage = e => { if (e.data.listo) { listo = true; return; } ocupado = false; if (e.data.id === pedido && flujo) resultado(e.data.r); };
  const buf = await (await fetch('idx.bin')).arrayBuffer(); obrero.postMessage({ idx: D.idx, buf }, [buf]);
}
async function encender() {
  if (flujo) return apagar();
  if (!navigator.mediaDevices?.getUserMedia) { $('#aviso').textContent = 'La cámara solo funciona si la página se abre con https.'; return; }
  try {
    flujo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } });
  } catch (e) {
    $('#aviso').textContent = e.name === 'NotAllowedError' ? 'No hay permiso de cámara. Actívalo en los ajustes del navegador.' : 'No pude abrir la cámara: ' + e.name; return;
  }
  $('#video').srcObject = flujo; await $('#video').play(); $('#camara').textContent = 'Apagar cámara'; $('#aviso').textContent = 'Buscando carta…'; racha = [null, 0]; ultima = null;
  try { await iniciarObrero(); } catch (e) { $('#aviso').textContent = 'No pude cargar los datos del escáner. Revisa la conexión.'; obrero = null; return; }
  clearInterval(bucle); bucle = setInterval(cuadro, 300);
}
function apagar() { clearInterval(bucle); flujo?.getTracks().forEach(t => t.stop()); flujo = null; pedido++; $('#video').srcObject = null; $('#camara').textContent = 'Encender cámara'; $('#aviso').textContent = 'Cámara apagada'; }
function cuadro() {
  const v = $('#video'); if (!listo || ocupado || !v.videoWidth || $('#ficha').open) return;
  const [mw, mh] = marco(), cw = v.clientWidth, ch = v.clientHeight, e = Math.max(cw / v.videoWidth, ch / v.videoHeight), k = 1 + 2 * MARGEN;
  const sw = mw * k / e, sh = mh * k / e, sx = v.videoWidth / 2 - sw / 2, sy = v.videoHeight / 2 - sh / 2;
  const w = Math.round((hz ? 330 : 235) * k), h = Math.round(w * mh / mw); lienzo.width = w; lienzo.height = h;
  const g = lienzo.getContext('2d', { willReadFrequently: true }); g.drawImage(v, sx, sy, sw, sh, 0, 0, w, h);
  const px = g.getImageData(0, 0, w, h).data.buffer; ocupado = true; obrero.postMessage({ id: ++pedido, px, w, h, hz }, [px]);
}
function resultado(r) {
  const a = r[0], m = a.p - (r[1]?.p || 0), seguro = a.p >= .75 && m >= .05;
  if (a.p < .6 || (seguro && a.carta !== ultima)) ultima = null; // la misma carta no se reabre hasta retirarla
  racha = seguro && racha[0] === a.carta ? [a.carta, racha[1] + 1] : [seguro ? a.carta : null, seguro ? 1 : 0];
  if (a.p > .6) { $('#cands').innerHTML = r.filter(x => x.p > .5).map(x => fila(D.cartas[x.carta])).join(''); $('#aviso').textContent = seguro ? D.cartas[a.carta].n : '¿Es alguna de estas? Tócala abajo'; }
  else $('#aviso').textContent = 'Buscando carta…';
  if (racha[1] >= 2 && a.carta !== ultima) { racha = [null, 0]; ultima = a.carta; navigator.vibrate?.(40); abrir(a.carta); }
}

/* ---------- navegación e inicio ---------- */
let actual = '', bajada = '', alto = 0; // bajada: texto del progreso mientras se descarga
function ver(v, sub = '', historia = true) {
  if (actual === '#guia') alto = scrollY;
  for (const s of document.querySelectorAll('main>section')) s.hidden = s.id !== v;
  for (const b of document.querySelectorAll('nav button')) b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  if (v === 'escanear') marco(); else if (flujo) apagar();
  if (v === 'guia') { $('#guia').innerHTML = Guia.html(sub); Guia.calc(); if (bajada) avance(bajada, true); }
  if (v === 'pila') Pila.pintar(); scrollTo(0, v === 'guia' && !sub && actual.startsWith('#guia/') ? alto : 0);
  const h = '#' + v + (sub ? '/' + sub : ''); if (historia && h !== actual) history[actual ? 'pushState' : 'replaceState'](null, '', h); actual = h;
}
const ruta = historia => { const [v, sub] = location.hash.slice(1).split('/'); ver(['buscar', 'escanear', 'pila', 'guia'].includes(v) ? v : 'buscar', sub, historia); };
function avance(txt, fijo) { const b = $('#descargar'); if (b) { b.textContent = txt; b.disabled = fijo; } }
async function descargar() {
  let n = 0, mal = 0; const L = D.idx.map(x => x[1]), T = L.length; avance(bajada = 'Descargando…', true);
  const uno = async () => { while (L.length) { try { if (!(await fetch(`img/${L.pop()}.webp`)).ok) mal++; } catch { mal++; } avance(bajada = `Descargando ${++n} de ${T}`, true); } };
  await Promise.all([fetch('idx.bin').catch(() => mal++), uno(), uno(), uno(), uno(), uno(), uno()]);
  bajada = ''; avance(mal ? `Faltaron ${mal}. Reintentar` : 'Listo: ya funciona sin internet', !mal);
}
(async () => {
  $('#filtros').innerHTML = [['', 'Todas'], ...Object.entries(TIPOS)].map(([k, n]) => `<button data-f="${k}" aria-pressed="${!k}">${n}</button>`).join('');
  addEventListener('popstate', () => { if ($('#ficha').open) $('#ficha').close(); ruta(false); });
  ruta(true);
  try { D = await (await fetch('datos.json')).json(); } catch { $('#cuenta').textContent = 'No pude cargar las cartas. Revisa la conexión y recarga la página.'; return; }
  D.cartas.forEach((c, i) => { c.id = i; c.k = norm(c.n); c.b = pares(c.k); c.x = norm(c.L.map(l => l[0] + ' ' + l[1]).join(' ')); });
  Pila.iniciar(); if (!$('#pila').hidden) Pila.pintar(); pintar();
  $('#q').oninput = () => { tope = 40; pintar(); }; $('#mas').onclick = () => { tope += 60; pintar(); };
  $('#filtros').onclick = e => { const b = e.target.closest('button'); if (!b) return; filtro = b.dataset.f; tope = 40; for (const x of $('#filtros').children) x.setAttribute('aria-pressed', x === b); pintar(); };
  $('#camara').onclick = encender;
  $('#orienta').onclick = () => { hz = 1 - hz; $('#orienta').textContent = 'Carta horizontal: ' + (hz ? 'sí' : 'no'); $('#orienta').setAttribute('aria-pressed', !!hz); racha = [null, 0]; pedido++; $('#cands').innerHTML = ''; marco(); };
  addEventListener('resize', () => !$('#escanear').hidden && marco());
  document.addEventListener('visibilitychange', () => document.hidden && flujo && apagar());
  $('#guia').addEventListener('click', e => { if (e.target.id === 'descargar') descargar(); });
  $('#guia').addEventListener('input', () => Guia.calc());
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
