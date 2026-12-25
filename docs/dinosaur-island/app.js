'use strict';
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICO = { az: 'azul', ro: 'rosa', vi: 'violeta', ve: 'verde', ma: 'rojo', am: 'amarillo', co: 'comida', pa: 'paseo', cm: 'complementos', ce: 'cercado', ex: 'expectación', pv: 'puntos de victoria', pe: 'amenaza', op: 'operario' };
const ic = k => `<img class="ic" src="img/i-${k}.${'ex pv pe op'.includes(k) ? 'svg' : 'webp'}" alt="${ICO[k]}">`, iconos = s => s.replace(/\{(\w\w)\}/g, (m, k) => ICO[k] ? ic(k) : m);
const TIPOS = { mejora: 'Mejora de laboratorio', atraccion: 'Atracción', especialista: 'Especialista', dino: 'Dinosaurio', objetivo: 'Objetivo', giro: 'Giro argumental', cercado: 'Cercado', solitario: 'Solitario' };
const PLURAL = { mejora: 'Mejoras', atraccion: 'Atracciones', especialista: 'Especialistas', dino: 'Dinosaurios', objetivo: 'Objetivos', giro: 'Giros', cercado: 'Cercados', solitario: 'Solitario' };
const CAPDE = { mejora: ['mejoras', 'Cómo funcionan las mejoras'], atraccion: ['atracciones', 'Cómo funcionan las atracciones'], especialista: ['especialistas', 'Cómo funcionan los especialistas'], dino: ['dinosaurios', 'Cómo funcionan los dinosaurios'], cercado: ['dinosaurios', 'Cómo funcionan los cercados'], objetivo: ['final', 'Cómo funcionan los objetivos'], giro: ['final', 'Cómo funcionan los giros'], solitario: ['solitario', 'Cómo se juega en solitario'] };
const CLASE = { co: 'comida', pa: 'paseo', cm: 'complementos' };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\|/g, ' ').replace(/[^a-z0-9$+ ]/g, '').replace(/\s+/g, ' ').trim();
const LS = { leer(k, d) { try { return JSON.parse(localStorage['di' + k]) ?? d; } catch { return d; } }, poner(k, v) { try { localStorage['di' + k] = JSON.stringify(v); } catch {} } };
let D = null, filtro = '', tope = 40, ingles = LS.leer('Ingles', false);

/* ---------- buscar ---------- */
const pares = s => { const o = new Set(); for (let i = 0; i < s.length - 1; i++) o.add(s.slice(i, i + 2)); return o; };
function buscar(q) {
  const n = norm(q), L = D.cartas.filter(c => !filtro || c.t === filtro); if (!n) return L;
  const pal = n.split(' '), r = [];
  for (const c of L) {
    let p = 0;
    for (const k of c.k) {
      if (k.n === n) p = Math.max(p, 100); else if (k.n.startsWith(n)) p = Math.max(p, 90); else if (k.n.includes(n)) p = Math.max(p, 80); else if (pal.every(w => k.n.includes(w))) p = Math.max(p, 70);
      else if (n.length > 2) { const a = pares(n); let m = 0; a.forEach(x => k.b.has(x) && m++); const d = 2 * m / (a.size + k.b.size); if (d > .5) p = Math.max(p, 40 + d * 25); }
    }
    if (p < 60 && n.length > 1 && pal.every(w => c.xx.includes(w))) p = Math.max(p, 60);
    if (p) r.push([p, c]);
  }
  return r.sort((a, b) => b[0] - a[0] || a[1].id - b[1].id).map(x => x[1]);
}
const receta = c => c.r.map(ic).join('');
function resumen(c) {
  if (c.t === 'dino') return receta(c);
  if (c.t === 'atraccion') return `${c.m}$ + fila · ${c.v ? c.v + (c.v > 1 ? ' visitantes' : ' visitante') : 'sin visitantes'}${c.pv ? ` · ${c.pv} al final` : ''}`;
  return iconos(esc([c.o ? `+${c.o} ${c.o > 1 ? 'operarios' : 'operario'}.` : '', ...(c.L || []).map(l => l[0]), ...(c.L ? [] : c.x || [])].join(' ').trim()));
}
const sub = c => c.t === 'dino' ? c.cl : c.t === 'atraccion' ? 'Atracción de ' + CLASE[c.k0] : c.t === 'objetivo' ? 'Objetivo, partida ' + c.d : TIPOS[c.t];
const conIngles = c => !['dino', 'objetivo', 'giro', 'solitario'].includes(c.t) && c.e !== c.n;
const fila = c => `<button class="res t-${c.t}" data-c="${c.id}"><img loading="lazy" src="img/${c.i[0]}.webp" alt=""><span class="tx"><b>${esc(c.n)}</b>${conIngles(c) ? `<em lang="en">${esc(c.e)}</em>` : ''}<i>${sub(c)}</i><span>${resumen(c)}</span></span></button>`;
function pintar() {
  $('#portada').hidden = !!$('#q').value;
  const r = buscar($('#q').value);
  $('#cuenta').textContent = r.length ? `${r.length} ${r.length === 1 ? 'resultado' : 'cartas y losetas'}` : 'No la encontré. Prueba con una sola palabra del nombre o del texto.';
  $('#lista').innerHTML = r.slice(0, tope).map(fila).join(''); $('#mas').hidden = r.length <= tope;
}

/* ---------- ficha ---------- */
const dato = (i, v, t) => `<div>${i ? ic(i) : ''}<b>${v}</b><span>${t}</span></div>`;
function cuerpo(c) {
  let h = '';
  if (c.t === 'atraccion') h += `<div class="datos">${dato(c.k0, `${c.m}$`, 'precio impreso')}${dato('op', c.v, c.v === 1 ? 'lugar para visitantes' : 'lugares para visitantes')}${dato('pv', c.pv, 'puntos al final')}</div><p>Se paga el precio impreso más el de su fila del mercado: entre <b>${c.m + 2}$ y ${c.m + 5}$</b>.</p>`
    + `<p>${!c.v ? 'No recibe visitantes. Sirve por sus puntos al final de la partida y para los objetivos de atracciones.' : c.k0 === 'co' ? 'Por cada cliente que sobreviva aquí eliges: 1 punto o 2$.' : 'Cada cliente que sobreviva aquí da 1 punto.'}</p>`;
  if (c.t === 'dino') h += `<div class="receta"><span>Crear 1 cuesta</span>${receta(c)}</div><div class="datos">${dato('ex', '+' + c.ex, 'expectación')}${dato('pv', c.pv, 'puntos al final por cada uno')}${dato('pe', '+' + c.pe, 'amenaza')}</div>`
    + `<p>Para conseguir la receta hace falta ${({ h: 'cualquier científico', p: 'el científico 2 o el 3', g: 'el científico 3' })[c.g]}. Ocupa 2 zonas del parque.</p><p>Al final, si la exposición está vacía, pierdes 10 puntos.</p>`;
  if (c.o) h += `<p class="ope">${ic('op').repeat(c.o)} Ganas ${c.o} ${c.o > 1 ? 'operarios' : 'operario'} al contratar.</p>`;
  h += (c.L || []).map(([es, en]) => `<p class="txt">${iconos(esc(es))}${ingles ? `<small lang="en">${esc(en)}</small>` : ''}</p>`).join('');
  if (c.h) h += `<div class="casillas"><b>${c.h.length > 1 ? 'Casillas' : 'Casilla'}</b>${c.h.map(x => `<span>${x}</span>`).join('')}</div>`;
  if (c.t === 'objetivo') h += `<p class="ope">${ic('pv')} ${c.pv ? `Vale ${c.pv} puntos` : 'No da puntos'} · partida ${c.d}</p>`;
  if (c.t === 'solitario') h += `<h3>Si sale del mazo de la IA</h3><p>Esta ronda se retira:</p><table><tr><th>Dados (de izquierda a derecha)</th><td>${c.q[0].replaceAll('/', ', ')}</td></tr><tr><th>Recetas</th><td>${c.q[1].split('/').map(x => ['', 'herbívoro', 'pequeño carnívoro', 'gran carnívoro'][x]).join(' y ')}</td></tr>${['Atracción', 'Mejora', 'Especialista'].map((t, i) => `<tr><th>${t}</th><td>${c.q[i + 2] === '-' ? 'ninguna'.replace(/a$/, i === 2 ? 'o' : 'a') : 'la de la fila de ' + c.q[i + 2] + '$'}</td></tr>`).join('').replace('Especialista</th><td>la de', 'Especialista</th><td>el de')}</table>`;
  return h;
}
function abrir(id) {
  const c = D.cartas[id], d = $('#ficha'), g = CAPDE[c.t], x = [...(c.x || [])];
  if (c.j) x.push(`Lleva la marca ${c.j}+: en partidas de menos de ${c.j} jugadores se deja en la caja.`);
  d.innerHTML = `<div class="cab t-${c.t}"><div><h2>${esc(c.n)}</h2><p>${conIngles(c) ? `<span lang="en">${esc(c.e)}</span> · ` : ''}${sub(c)}</p></div><button class="sec" data-x="cerrar">Cerrar</button></div><div class="dc">
  <div class="loseta">${cuerpo(c)}</div>
  ${x.length ? `<div class="nota"><b>Para tener en cuenta</b>${x.map(y => `<p>${iconos(esc(y))}</p>`).join('')}</div>` : ''}
  <div class="fila">${c.L ? `<button class="sec" data-x="en" data-c="${id}">${ingles ? 'Ocultar inglés' : 'Ver en inglés'}</button>` : ''}<button class="sec" data-g="${g[0]}">${g[1]}</button></div>
  <div class="fotos">${c.i.filter((_, k) => !k || k === c.ie).map(i => `<figure><img src="img/${i}.webp" alt="${esc(c.n)}">${c.ie ? `<figcaption>${i.startsWith('es') ? 'Versión en español' : 'Versión en inglés'}</figcaption>` : ''}</figure>`).join('')}</div></div>`;
  if (!d.open) d.showModal(); d.scrollTop = 0;
}
document.addEventListener('click', e => {
  const b = e.target.closest('button,a[data-g]'); if (!b) return; if (b.href) e.preventDefault(); const x = b.dataset.x;
  if (x === 'cerrar') $('#ficha').close();
  else if (x === 'en') { ingles = !ingles; LS.poner('Ingles', ingles); abrir(+b.dataset.c); }
  else if (b.dataset.g !== undefined) { if ($('#ficha').open) $('#ficha').close(); ver('guia', b.dataset.g); }
  else if (b.dataset.img) { const c = D?.cartas.find(c => c.i.includes(b.dataset.img)); if (c) abrir(c.id); }
  else if (b.dataset.v) ver(b.dataset.v, b.dataset.sub || '');
  else if (b.dataset.c) abrir(+b.dataset.c);
});

/* ---------- escáner ---------- */
let flujo = null, fo = 0, ocupado = false, listo = false, racha = [null, 0], obrero = null, pedido = 0, bucle = 0, ultima = null;
const lienzo = document.createElement('canvas'), MARGEN = .12, MARCO = [[480, 356], [400, 556], [520, 193]];
function marco() {
  const v = $('#visor'), r = MARCO[fo][0] / MARCO[fo][1], W = v.clientWidth * .84, H = v.clientHeight * .78, w = Math.min(W, H * r);
  $('#marco').style.width = w + 'px'; $('#marco').style.height = w / r + 'px'; return [w, w / r];
}
async function iniciarObrero() {
  if (obrero) return; obrero = new Worker('escaner.js');
  obrero.onmessage = e => { if (e.data.listo) { listo = true; return; } ocupado = false; if (e.data.id === pedido && flujo) resultado(e.data.r); };
  const buf = await (await fetch('idx.bin')).arrayBuffer(); obrero.postMessage({ idx: D.idx, buf }, [buf]);
}
async function encender() {
  if (flujo) return apagar();
  if (!D) { $('#aviso').textContent = 'Todavía se están cargando las cartas. Prueba en un momento.'; return; }
  if (!navigator.mediaDevices?.getUserMedia) { $('#aviso').textContent = 'La cámara solo funciona si la página se abre con https.'; return; }
  try {
    flujo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } });
  } catch (e) {
    $('#aviso').textContent = e.name === 'NotAllowedError' ? 'No hay permiso de cámara. Actívalo en los ajustes del navegador.' : 'No pude abrir la cámara: ' + e.name; return;
  }
  $('#video').srcObject = flujo; await $('#video').play(); $('#camara').textContent = 'Apagar cámara'; $('#aviso').textContent = 'Buscando…'; racha = [null, 0]; ultima = null;
  try { await iniciarObrero(); } catch (e) { $('#aviso').textContent = 'No pude cargar los datos del escáner. Revisa la conexión.'; obrero = null; return; }
  clearInterval(bucle); bucle = setInterval(cuadro, 250);
}
function apagar() { clearInterval(bucle); flujo?.getTracks().forEach(t => t.stop()); flujo = null; pedido++; $('#video').srcObject = null; $('#camara').textContent = 'Encender cámara'; $('#aviso').textContent = 'Cámara apagada'; }
function cuadro() {
  const v = $('#video'); if (!listo || ocupado || !v.videoWidth || $('#ficha').open) return;
  const [mw, mh] = marco(), cw = v.clientWidth, ch = v.clientHeight, e = Math.max(cw / v.videoWidth, ch / v.videoHeight), k = 1 + 2 * MARGEN;
  const sw = mw * k / e, sh = mh * k / e, sx = v.videoWidth / 2 - sw / 2, sy = v.videoHeight / 2 - sh / 2, w = Math.round(MARCO[fo][0] * k), h = Math.round(MARCO[fo][1] * k);
  lienzo.width = w; lienzo.height = h; const g = lienzo.getContext('2d', { willReadFrequently: true }); g.drawImage(v, sx, sy, sw, sh, 0, 0, w, h);
  const px = g.getImageData(0, 0, w, h).data.buffer; ocupado = true; obrero.postMessage({ id: ++pedido, px, w, h, fo }, [px]);
}
function resultado(r) {
  const a = r[0], seguro = a.p >= .55 && a.z >= .2;
  if (a.p < .45 || (seguro && a.carta !== ultima)) ultima = null; // la misma no se reabre hasta retirarla
  racha = seguro && racha[0] === a.carta ? [a.carta, racha[1] + 1] : [seguro ? a.carta : null, seguro ? 1 : 0];
  if (a.p > .45) { $('#cands').innerHTML = r.filter(x => x.p > a.p - .3).map(x => fila(D.cartas[x.carta])).join(''); $('#aviso').textContent = seguro ? D.cartas[a.carta].n : '¿Es alguna de estas? Tócala abajo'; }
  else $('#aviso').textContent = 'Buscando…';
  if (racha[1] >= 2 && a.carta !== ultima) { racha = [null, 0]; ultima = a.carta; navigator.vibrate?.(40); abrir(a.carta); }
}

/* ---------- navegación e inicio ---------- */
let actual = '', bajada = '', alto = 0;
function ver(v, s = '', historia = true) {
  if (actual === '#guia') alto = scrollY;
  for (const x of document.querySelectorAll('main>section')) x.hidden = x.id !== v;
  for (const b of document.querySelectorAll('nav button')) b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  if (v === 'escanear') marco(); else if (flujo) apagar();
  if (v === 'guia') { $('#guia').innerHTML = iconos(Guia.html(s)); if (bajada) avance(bajada, true); }
  if (v === 'jugar') Jugar.pintar(s);
  scrollTo(0, v === 'guia' && !s && actual.startsWith('#guia/') ? alto : 0);
  const h = '#' + v + (s ? '/' + s : ''); if (historia && h !== actual) history[actual ? 'pushState' : 'replaceState'](null, '', h); actual = h;
}
const ruta = historia => { const [v, s] = location.hash.slice(1).split('/'); ver(['buscar', 'escanear', 'jugar', 'guia'].includes(v) ? v : 'buscar', s, historia); };
function avance(t, fijo) { const b = $('#descargar'); if (b) { b.textContent = t; b.disabled = fijo; } }
async function descargar() {
  if (!D) return; let n = 0, mal = 0;
  const L = [...D.idx.map(x => x[1] + '.webp'), ...Guia.imagenes, ...Object.keys(ICO).map(k => ic(k).match(/img\/([^"]+)/)[1])], T = L.length; avance(bajada = 'Descargando…', true);
  const uno = async () => { while (L.length) { try { if (!(await fetch('img/' + L.pop())).ok) mal++; } catch { mal++; } avance(bajada = `Descargando ${++n} de ${T}`, true); } };
  await Promise.all([fetch('idx.bin').catch(() => mal++), uno(), uno(), uno(), uno(), uno(), uno()]);
  bajada = ''; avance(mal ? `Faltaron ${mal}. Reintentar` : 'Listo: ya funciona sin internet', !mal);
}
(async () => {
  $('#filtros').innerHTML = [['', 'Todas'], ...Object.entries(PLURAL)].map(([k, n]) => `<button data-f="${k}" aria-pressed="${!k}">${n}</button>`).join('');
  addEventListener('popstate', () => { if ($('#ficha').open) $('#ficha').close(); ruta(false); });
  Jugar.iniciar(); ruta(true);
  try { D = await (await fetch('datos.json')).json(); } catch { $('#cuenta').textContent = 'No pude cargar las cartas. Revisa la conexión y recarga la página.'; return; }
  D.cartas.forEach((c, i) => { c.id = i; c.k0 = c.k; c.k = [...new Set([norm(c.n), norm(c.e)])].map(n => ({ n, b: pares(n) }));
    c.xx = norm([c.n, c.e, ...(c.L || []).flat(), sub(c), c.t === 'dino' ? 'receta ' + c.r.map(k => ICO[k]).join(' ') : ''].join(' '));
  });
  if (!$('#jugar').hidden) Jugar.pintar(location.hash.split('/')[1]); pintar();
  $('#q').oninput = () => { tope = 40; pintar(); }; $('#mas').onclick = () => { tope += 60; pintar(); };
  $('#filtros').onclick = e => { const b = e.target.closest('button'); if (!b) return; filtro = b.dataset.f; tope = 40; for (const x of $('#filtros').children) x.setAttribute('aria-pressed', x === b); pintar(); };
  $('#camara').onclick = encender;
  $('#formas').onclick = e => { const b = e.target.closest('button'); if (!b) return; fo = +b.dataset.fo; for (const x of $('#formas').children) x.setAttribute('aria-pressed', x === b); racha = [null, 0]; pedido++; $('#cands').innerHTML = ''; marco(); };
  addEventListener('resize', () => !$('#escanear').hidden && marco());
  document.addEventListener('visibilitychange', () => document.hidden && flujo && apagar());
  $('#guia').addEventListener('click', e => { if (e.target.id === 'descargar') descargar(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
