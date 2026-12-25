/* Reconoce una carta comparando su ilustración con idx.bin. Todo ocurre en el dispositivo.
   Entrada: imagen RGBA con el marco guía centrado y un MARGEN extra alrededor. */
const W = 16, H = 12, N = W * H * 3, MARGEN = 0.12;
const CAJA = { 0: [.08, .92, .13, .58], 1: [.08, .92, .06, .56] }; // vertical, horizontal (igual que publicar.py)
let refs = null, orden = null;

function preparar(idx, buf) {
  const b = new Int8Array(buf); refs = { 0: [], 1: [] };
  idx.forEach(([carta, img, hz], k) => {
    const v = new Float32Array(N); let s = 0;
    for (let i = 0; i < N; i++) { v[i] = b[k * N + i]; s += v[i] * v[i]; }
    s = Math.sqrt(s); for (let i = 0; i < N; i++) v[i] /= s;
    refs[hz].push({ carta, img, v });
  });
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
function integral(px, w, h) {
  const I = [0, 1, 2].map(() => new Float64Array((w + 1) * (h + 1)));
  for (let c = 0; c < 3; c++) for (let y = 0; y < h; y++) {
    let f = 0; for (let x = 0; x < w; x++) { f += px[(y * w + x) * 4 + c]; I[c][(y + 1) * (w + 1) + x + 1] = I[c][y * (w + 1) + x + 1] + f; }
  }
  return I;
}
function describir(I, w, h, x0, x1, y0, y1, v) {
  const q = w + 1, lim = (a, m) => Math.max(0, Math.min(m, Math.round(a)));
  for (let c = 0; c < 3; c++) {
    let s = 0, s2 = 0;
    for (let j = 0; j < H; j++) {
      const a = lim(y0 + (y1 - y0) * j / H, h - 1), b = Math.max(a + 1, lim(y0 + (y1 - y0) * (j + 1) / H, h));
      for (let i = 0; i < W; i++) {
        const l = lim(x0 + (x1 - x0) * i / W, w - 1), r = Math.max(l + 1, lim(x0 + (x1 - x0) * (i + 1) / W, w));
        const m = (I[c][b * q + r] - I[c][a * q + r] - I[c][b * q + l] + I[c][a * q + l]) / ((b - a) * (r - l));
        v[(j * W + i) * 3 + c] = m; s += m; s2 += m * m;
      }
    }
    const n = W * H, me = s / n, d = Math.sqrt(Math.max(1e-6, s2 / n - me * me)) * Math.sqrt(3 * n);
    for (let i = 0; i < n; i++) v[i * 3 + c] = (v[i * 3 + c] - me) / d;
  }
}
function punto(a, b) { let s = 0; for (let i = 0; i < N; i += 4) s += a[i] * b[i] + a[i + 1] * b[i + 1] + a[i + 2] * b[i + 2] + a[i + 3] * b[i + 3]; return s; }

function reconocer(px, w, h, hz, cuantas = 4) {
  const R = refs[hz], mejor = new Float32Array(R.length).fill(-1), pose = new Array(R.length), v = new Float32Array(N), [a0, a1, b0, b1] = CAJA[hz];
  const cw = w / (1 + 2 * MARGEN), ch = h / (1 + 2 * MARGEN), giros = [0, -.06, .06], Is = {};
  const desc = (g, e, dx, dy) => {
    const I = Is[g] || (Is[g] = integral(rotar(px, w, h, g), w, h)), x = w / 2 + (dx - e / 2) * cw, y = h / 2 + (dy - e / 2) * ch;
    describir(I, w, h, x + a0 * e * cw, x + a1 * e * cw, y + b0 * e * ch, y + b1 * e * ch, v);
  };
  for (const g of giros) for (const e of [.86, .93, 1, 1.07]) for (let dx = -.06; dx < .07; dx += .04) for (let dy = -.06; dy < .07; dy += .04) {
    desc(g, e, dx, dy);
    for (let k = 0; k < R.length; k++) { const s = punto(v, R[k].v); if (s > mejor[k]) { mejor[k] = s; pose[k] = [g, e, dx, dy]; } }
  }
  const top = [...mejor.keys()].sort((a, b) => mejor[b] - mejor[a]).slice(0, 12);
  for (const k of top) for (const paso of [.02, .01]) {
    const [g, e, dx, dy] = pose[k];
    for (const de of [-paso, 0, paso]) for (const x of [-paso, 0, paso]) for (const y of [-paso, 0, paso]) {
      desc(g, e + de, dx + x, dy + y); const s = punto(v, R[k].v); if (s > mejor[k]) { mejor[k] = s; pose[k] = [g, e + de, dx + x, dy + y]; }
    }
  }
  top.sort((a, b) => mejor[b] - mejor[a]);
  const vistos = new Set(), out = [];
  for (const k of top) if (!vistos.has(R[k].carta)) { vistos.add(R[k].carta); out.push({ carta: R[k].carta, img: R[k].img, p: mejor[k] }); }
  return out.slice(0, cuantas);
}
if (typeof WorkerGlobalScope !== 'undefined') onmessage = e => {
  const d = e.data;
  if (d.idx) { preparar(d.idx, d.buf); postMessage({ listo: true }); }
  else postMessage({ id: d.id, r: reconocer(new Uint8ClampedArray(d.px), d.w, d.h, d.hz) });
};
if (typeof module !== 'undefined') module.exports = { preparar, reconocer, MARGEN };
