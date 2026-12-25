"""Fotos simuladas para medir el escáner. Uso: python scripts/simular.py SALIDA_DE_EXTRAER CARPETA [SEMILLA]"""
import sys, json, pathlib, cv2, numpy as np
r = np.random.default_rng(int(sys.argv[3]) if len(sys.argv) > 3 else 7); I = pathlib.Path(sys.argv[1]); O = pathlib.Path(sys.argv[2]); O.mkdir(exist_ok=True)
D = json.load(open('../../docs/dinosaur-island/datos.json', encoding='utf-8')); X = D['idx']; M = .12; out = []
AN = {0: (480, 356), 1: (400, 556), 2: (520, 193)}                 # marco de cada formato
LE = lambda n: cv2.imread(str(I / n[:2] / (n[2:] + '.png')))
fondos = [LE(X[i][1]) for i in r.choice(len(X), 12)]
for q, s in enumerate(X + [None] * 45):
    fo = s[2] if s else q % 3; cw, ch = AN[fo]; W, H = round(cw * (1 + 2 * M)), round(ch * (1 + 2 * M))
    if q % 2: bg = np.full((H, W, 3), r.integers(20, 200, 3), np.float32) + r.normal(0, 12, (H, W, 3))
    else: bg = cv2.GaussianBlur(cv2.resize(fondos[q % 12][::-1, ::-1], (W, H)), (0, 0), 4).astype(np.float32)
    im = bg
    if s:
        c = LE(s[1]); h, w = c.shape[:2]; z = min(1, 900 / max(h, w)); c = cv2.resize(c, None, fx=z, fy=z, interpolation=cv2.INTER_AREA); h, w = c.shape[:2]
        e = r.uniform(.88, 1.05); aw = min(cw, ch * w / h); ah = aw * h / w; t = r.uniform(-.07, .07)   # la carta conserva su proporción real
        P = np.float32([[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) * [aw * e, ah * e]
        P = P @ np.float32([[np.cos(t), np.sin(t)], [-np.sin(t), np.cos(t)]]) + [W / 2 + r.uniform(-.045, .045) * cw, H / 2 + r.uniform(-.045, .045) * ch]
        P = np.float32(P + r.uniform(-.015, .015, (4, 2)) * cw)
        T = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), P)
        a = cv2.warpPerspective(np.ones((h, w), np.float32), T, (W, H)); k = cv2.warpPerspective(c, T, (W, H), flags=cv2.INTER_AREA).astype(np.float32); im = bg * (1 - a[..., None]) + k * a[..., None]
    y, x = np.mgrid[0:H, 0:W]; a = r.uniform(0, 6.3); g = 1 + r.uniform(0, .35) * ((x / W - .5) * np.cos(a) + (y / H - .5) * np.sin(a)) * 2
    im = im * g[..., None] * r.uniform(.55, 1.1) * r.uniform(.85, 1.15, 3)
    if r.random() < .5: im += r.uniform(40, 120) * np.exp(-(((x - r.uniform(.2, .8) * W) / (.13 * W)) ** 2 + ((y - r.uniform(.1, .9) * H) / (.1 * H)) ** 2))[..., None]
    im = cv2.GaussianBlur(im, (0, 0), r.uniform(.6, 2.4)) + r.normal(0, 6, im.shape); im = np.clip(im, 0, 255).astype(np.uint8)
    if q % 24 == 0: cv2.imwrite(str(O / f'{q}.png'), im)
    cv2.cvtColor(im, cv2.COLOR_BGR2RGBA).tofile(O / f'{q}.raw'); out.append([W, H, fo, s[0] if s else -1])
json.dump(out, open(O / 'lista.json', 'w'))
