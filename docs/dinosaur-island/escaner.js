/* Reconoce una carta o loseta comparándola entera con idx.bin. Todo ocurre en el dispositivo.
   Muchas solo se distinguen por el texto (objetivos, mejoras), así que primero va una rejilla gruesa en color
   para ubicar la carta y una fina, de contraste local, para distinguirla. Objetivos y solitario comparten hasta el
   dibujo: para esos hay un tercer paso que compara solo la zona del texto.
   Entrada: imagen RGBA con el marco guía centrado y un MARGEN extra alrededor. */
const MARGEN = .12, BORDE = .03, W = 16, H = 12, N = W * H * 3, FINO = { 0: [64, 48], 1: [48, 64], 2: [80, 30] }; // igual que publicar.py
const CAJA = { 1: [.09, .91, .555, .84], 2: [.04, .96, .17, .45] }, TX = [128, 52], BARRA = [.06, .94, .84, .97], BA = [48, 10];
let refs = null;

function preparar(idx, buf) {
  const b = new Int8Array(buf); refs = { 0: [], 1: [], 2: [] }; let o = 0;
  const leer = n => { const v = new Float32Array(n); let s = 0; for (let i = 0; i < n; i++) { v[i] = b[o++]; s += v[i] * v[i]; } s = Math.sqrt(s); for (let i = 0; i < n; i++) v[i] /= s; return v; };
  for (const [carta, img, fo, tx] of idx) refs[fo].push({ carta, img, tx, g: leer(N), f: leer(FINO[fo][0] * FINO[fo][1]), t: tx ? leer(TX[0] * TX[1]) : null, b: tx === 1 ? leer(BA[0] * BA[1]) : null });
}
function rotar(px, w, h, g) {
  if (!g) return px;
  const o = new Uint8ClampedArray(px.length), c = Math.cos(g), s = Math.sin(g), cx = w / 2, cy = h / 2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = Math.min(w - 1, Math.max(0, Math.round(cx + (x - cx) * c - (y - cy) * s)));
    const Y = Math.min(h - 1, Math.max(0, Math.round(cy + (x - cx) * s + (y - cy) * c)));
    const a = (y * w + x) * 4, b = (Y * w + X) * 4; o[a] = px[b]; o[a + 1] = px[b + 1]; o[a + 2] = px[b + 2];
  }
  return o;
}
function integral(px, w, h) { // R, V, A y gris
  const I = [0, 1, 2, 3].map(() => new Float64Array((w + 1) * (h + 1))), q = w + 1;
  for (let y = 0; y < h; y++) {
    let r = 0, g = 0, b = 0;
    for (let x = 0; x < w; x++) {
      const a = (y * w + x) * 4, k = (y + 1) * q + x + 1; r += px[a]; g += px[a + 1]; b += px[a + 2];
      I[0][k] = I[0][k - q] + r; I[1][k] = I[1][k - q] + g; I[2][k] = I[2][k - q] + b; I[3][k] = I[3][k - q] + .3 * r + .59 * g + .11 * b;
    }
  }
  return I;
}
const bordes = (a, b, n, m) => { const o = new Int32Array(n * 2); for (let i = 0; i < n; i++) { const l = Math.max(0, Math.min(m - 1, Math.round(a + (b - a) * i / n))); o[2 * i] = l; o[2 * i + 1] = Math.max(l + 1, Math.min(m, Math.round(a + (b - a) * (i + 1) / n))); } return o; };
function grueso(I, w, h, x0, x1, y0, y1, v) {
  const q = w + 1, X = bordes(x0, x1, W, w), Y = bordes(y0, y1, H, h), n = W * H;
  for (let c = 0; c < 3; c++) {
    let s = 0, s2 = 0; const J = I[c];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const a = Y[2 * j] * q, b = Y[2 * j + 1] * q, l = X[2 * i], r = X[2 * i + 1], m = (J[b + r] - J[a + r] - J[b + l] + J[a + l]) / ((Y[2 * j + 1] - Y[2 * j]) * (r - l));
      v[(j * W + i) * 3 + c] = m; s += m; s2 += m * m;
    }
    const me = s / n, d = Math.sqrt(Math.max(1e-6, s2 / n - me * me)) * Math.sqrt(3 * n);
    for (let i = 0; i < n; i++) v[i * 3 + c] = (v[i * 3 + c] - me) / d;
  }
}
function fino(I, w, h, x0, x1, y0, y1, A, B, v, R = 4) {
  const q = w + 1, X = bordes(x0, x1, A, w), Y = bordes(y0, y1, B, h), J = I[3], t = new Float32Array(A * B), P = new Float64Array((A + 1) * (B + 1));
  for (let j = 0; j < B; j++) {
    const a = Y[2 * j] * q, b = Y[2 * j + 1] * q, al = Y[2 * j + 1] - Y[2 * j]; let f = 0;
    for (let i = 0; i < A; i++) { const l = X[2 * i], r = X[2 * i + 1], m = (J[b + r] - J[a + r] - J[b + l] + J[a + l]) / (al * (r - l)); t[j * A + i] = m; f += m; P[(j + 1) * (A + 1) + i + 1] = P[j * (A + 1) + i + 1] + f; }
  }
  let s = 0, s2 = 0; const n = A * B;
  for (let j = 0; j < B; j++) {
    const a = Math.max(0, j - R), b = Math.min(B, j + R + 1);
    for (let i = 0; i < A; i++) { const l = Math.max(0, i - R), r = Math.min(A, i + R + 1), m = t[j * A + i] - (P[b * (A + 1) + r] - P[a * (A + 1) + r] - P[b * (A + 1) + l] + P[a * (A + 1) + l]) / ((b - a) * (r - l)); v[j * A + i] = m; s += m; s2 += m * m; }
  }
  const me = s / n, d = Math.sqrt(Math.max(1e-6, s2 - n * me * me)); for (let i = 0; i < n; i++) v[i] = (v[i] - me) / d;
}
const medio = (a, b) => { let s = 0; const n = a.length; for (let i = 0; i < n; i += 8) s += a[i] * b[i] + a[i + 1] * b[i + 1] + a[i + 2] * b[i + 2] + a[i + 3] * b[i + 3]; return s; }; // la mitad de los puntos, para la búsqueda gruesa
function punto(a, b) { let s = 0; const n = a.length; for (let i = 0; i < n; i += 4) s += a[i] * b[i] + a[i + 1] * b[i + 1] + a[i + 2] * b[i + 2] + a[i + 3] * b[i + 3]; return s; }

/* Devuelve [{carta, img, p, z}]: p, parecido (0 a 1); z, seguridad frente a las demás cartas (0,5 = calza justo; 0 = empate). */
function reconocer(px, w, h, fo, cuantas = 4) {
  const R = refs[fo], [A, B] = FINO[fo], cw = w / (1 + 2 * MARGEN), ch = h / (1 + 2 * MARGEN), Is = new Map(), g3 = new Float32Array(N), k = .5 - BORDE;
  const I = g => { const c = Math.round(g * 200) / 200; if (!Is.has(c)) Is.set(c, integral(rotar(px, w, h, c), w, h)); return Is.get(c); };
  // pose: giro, ancho, alto, corrimiento x, corrimiento y
  const cj = ([, e, u, dx, dy]) => [w / 2 + (dx - k * e) * cw, w / 2 + (dx + k * e) * cw, h / 2 + (dy - k * u) * ch, h / 2 + (dy + k * u) * ch];
  const G = p => { grueso(I(p[0]), w, h, ...cj(p), g3); return g3; }, F = (p, v = new Float32Array(A * B)) => { fino(I(p[0]), w, h, ...cj(p), A, B, v); return v; };
  const mejor = new Float32Array(R.length).fill(-1), pose = new Array(R.length);
  for (const g of [0, -.06, .06]) for (const e of [.87, .94, 1.01, 1.08]) for (const q of fo === 2 ? [1] : [.97, 1.03]) for (let dx = -.06; dx < .07; dx += .04) for (let dy = -.06; dy < .07; dy += .04) {
    const p = [g, e * q, e / q, dx, dy], v = G(p); for (let i = 0; i < R.length; i++) { const s = punto(v, R[i].g); if (s > mejor[i]) { mejor[i] = s; pose[i] = p; } }
  }
  const subir = (p, val, pasos) => { // ascenso por coordenadas
    let s = val(p);
    for (const t of pasos) for (let r = 0; r < 3; r++) {
      let m = false;
      for (let c = 0; c < 5; c++) for (const d of [-t, t]) { const o = p.slice(); o[c] += c ? d : d * 1.5; const x = val(o); if (x > s) { s = x; p = o; m = true; } }
      if (!m) break;
    }
    return [p, s];
  };
  const orden = a => [...a.keys()].sort((x, y) => a[y] - a[x]), tmp = new Float32Array(A * B);
  let P = null, S = -1;
  for (const i of orden(mejor).slice(0, 3)) { // ubicar la carta
    const [p] = subir(pose[i], p => punto(G(p), R[i].g), [.02, .01]); const [u, s] = subir(p, p => punto(F(p, tmp), R[i].f), [.01, .005]); if (s > S) { S = s; P = u; }
  }
  // con la carta ubicada, comparar todas; luego ajustar las mejores
  let f = F(P), L = R.map((r, i) => ({ r, s: punto(f, r.f), g: mejor[i] })).sort((a, b) => b.s - a.s);
  for (const c of L.slice(0, 5)) { const [p, s] = subir(P, p => punto(F(p, tmp), c.r.f), [.01, .005]); c.s = s; c.p = p; }
  L.sort((a, b) => b.s - a.s);
  const q = L[0].p || P, tx = L[0].r.tx, total = L[0].s; f = F(q);
  if (tx) { // mismo dibujo: decide el texto
    const t = new Float32Array(TX[0] * TX[1]), leerT = (p, v = t, c = CAJA[tx], [A, B] = TX, R = 6) => {
      const [g, e, u, dx, dy] = p, x = z => w / 2 + (dx + (z - .5) * e) * cw, y = z => h / 2 + (dy + (z - .5) * u) * ch;
      fino(I(g), w, h, x(c[0]), x(c[1]), y(c[2]), y(c[3]), A, B, v, R); return v;
    };
    // las referencias están alineadas entre sí: basta afinar la posición con las mejores y comparar todas en ella
    const T = R.filter(r => r.tx === tx), base = [];
    for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) { const p = [q[0], q[1], q[2], q[3] + i * .011, q[4] + j * .008]; leerT(p); for (const r of T) base.push([medio(t, r.t), r, p]); }
    base.sort((a, b) => b[0] - a[0]); const ya = new Set(); let m = [q, -1];
    for (const [, r, p] of base) if (!ya.has(r)) { ya.add(r); const x = subir(p, p => punto(leerT(p), r.t), [.008, .004, .002]); if (x[1] > m[1]) m = x; if (ya.size > 3) break; }
    // la barra inferior dice si la partida es corta, normal o larga: ayuda a separar «3 mejoras», «4 mejoras» y «5 mejoras»
    const vb = tx === 1 && leerT(m[0], new Float32Array(BA[0] * BA[1]), BARRA, BA, 99); leerT(m[0]);
    L = T.map(r => { const s = punto(t, r.t); return { r, s, c: s + (vb ? .15 * punto(vb, r.b) : 0) }; }).sort((a, b) => b.c - a.c);
    const v = new Set(), out = [];
    for (const o of L) if (!v.has(o.r.carta)) { v.add(o.r.carta); out.push({ carta: o.r.carta, img: o.r.img, p: Math.min(total, o.s + .1), z: .5, c: o.c }); if (out.length > 5) break; }
    out[0].z = Math.min(.5, (out[0].c - out[1].c) * 4);
    return out.slice(0, cuantas);
  }
  const vistos = new Set(), out = [];
  for (const { r, s } of L) if (!vistos.has(r.carta)) {
    vistos.add(r.carta); const o = { carta: r.carta, img: r.img, p: s, z: .5 }, a = L[0].r.f, b = r.f;
    if (out.length) { let n = 0, d = 0; for (let i = 0; i < a.length; i++) { const x = a[i] - b[i]; n += f[i] * x; d += x * x; } out[0].z = Math.min(out[0].z, n / d); }
    out.push(o); if (out.length >= Math.max(6, cuantas)) break;
  }
  return out.slice(0, cuantas);
}
if (typeof WorkerGlobalScope !== 'undefined') onmessage = e => {
  const d = e.data;
  if (d.idx) { preparar(d.idx, d.buf); postMessage({ listo: true }); }
  else postMessage({ id: d.id, r: reconocer(new Uint8ClampedArray(d.px), d.w, d.h, d.fo) });
};
if (typeof module !== 'undefined') module.exports = { preparar, reconocer, MARGEN };
