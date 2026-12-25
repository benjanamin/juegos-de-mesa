"""cartas.py + imágenes -> docs/dinosaur-island/ (datos.json, idx.bin, img/).
Uso, desde herramientas/dinosaur-island/: python scripts/publicar.py SALIDA_DE_EXTRAER"""
import sys, json, pathlib, cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
sys.path.insert(0, '.'); from cartas import C
Image.MAX_IMAGE_PIXELS = None
I = pathlib.Path(sys.argv[1]); D = pathlib.Path('../../docs/dinosaur-island'); (D / 'img').mkdir(parents=True, exist_ok=True)
FORMA = dict(objetivo=1, giro=1, dino=2)                      # 0 horizontal, 1 vertical, 2 receta (muy ancha)
FINO = {0: (64, 48), 1: (48, 64), 2: (80, 30)}; GR = (16, 12); BORDE = .03   # iguales en escaner.js
TEXTO = dict(objetivo=1, solitario=2); CAJA = {1: (.09, .91, .555, .84), 2: (.04, .96, .17, .45)}; TX = (128, 52); BARRA = (.06, .94, .84, .97); BA = (48, 10)  # zona del texto, igual en escaner.js
nom = lambda p: p.replace('/', '')
def norma(v): v = v - v.mean(0); return v / (np.linalg.norm(v) + 1e-6)
def caja(a, r):                                               # media en ventana (2r+1)², recortada en los bordes
    P = np.pad(a.cumsum(0).cumsum(1), ((1, 0), (1, 0))); h, w = a.shape; y, x = np.arange(h), np.arange(w)
    y0, y1, x0, x1 = np.maximum(0, y - r), np.minimum(h, y + r + 1), np.maximum(0, x - r), np.minimum(w, x + r + 1)
    return (P[y1][:, x1] - P[y0][:, x1] - P[y1][:, x0] + P[y0][:, x0]) / ((y1 - y0)[:, None] * (x1 - x0)[None])
# Objetivos y solitario: el dibujo es el mismo, pero cada escaneo quedó recortado distinto. Se alinean todos a una plantilla.
PLA = {1: ('es/39', (600, 832)), 2: ('en/s5_4', (820, 586))}; TAPA = {1: (.08, .92, .54, .95), 2: (.03, .97, .15, .47)}
def gris(p, z): return cv2.GaussianBlur(cv2.cvtColor(np.asarray(Image.open(I / (p + '.png')).convert('RGB').resize(z, Image.LANCZOS)), cv2.COLOR_RGB2GRAY), (0, 0), 2)
def alinear(im, p, tx):
    b, (w, h) = PLA[tx]; z = (w, h); im = im.resize(z, Image.LANCZOS)
    if p == b: return im
    m = np.full((h, w), 255, np.uint8); x0, x1, y0, y1 = TAPA[tx]; m[round(y0 * h):round(y1 * h), round(x0 * w):round(x1 * w)] = 0
    c, T = cv2.findTransformECC(gris(b, z), gris(p, z), np.eye(2, 3, dtype=np.float32), cv2.MOTION_AFFINE, (3, 150, 1e-6), m, 5)
    if c < .85: print('  alineación dudosa', p, round(c, 2))
    return Image.fromarray(cv2.warpAffine(np.asarray(im), T, z, flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE))
def f(a):
    ci, p, fo, tx = a; im = Image.open(I / (p + '.png')).convert('RGB'); w, h = im.size
    t = im.copy(); t.thumbnail((560, 420) if fo != 1 else (400, 560)); t.save(D / f'img/{nom(p)}.webp', quality=74)
    if tx: im = alinear(im, p, tx); w, h = im.size
    ent = im
    im = im.crop((round(BORDE * w), round(BORDE * h), round((1 - BORDE) * w), round((1 - BORDE) * h)))
    g = np.asarray(im.resize(GR, Image.BOX), np.float32).reshape(-1, 3); g = g - g.mean(0); g = g / (g.std(0) + 1e-6); g = g / np.linalg.norm(g)
    x = np.asarray(im.resize(FINO[fo], Image.BOX), np.float32) @ np.float32([.3, .59, .11]); x = norma((x - caja(x, 4)).ravel())
    q = lambda v: np.clip(np.round(v / np.abs(v).max() * 127), -127, 127).astype(np.int8).tobytes()
    r = q(g.ravel()) + q(x)
    if tx:
        for (x0, x1, y0, y1), z, v in [(CAJA[tx], TX, 6)] + ([(BARRA, BA, 99)] if tx == 1 else []):
            y = np.asarray(ent.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h))).resize(z, Image.BOX), np.float32) @ np.float32([.3, .59, .11]); r += q(norma((y - caja(y, v)).ravel()))
    return r
T = [(i, p, FORMA.get(c['t'], 0), TEXTO.get(c['t'], 0)) for i, c in enumerate(C) for p in c['es'] + c['en']]
with ThreadPoolExecutor(8) as ex: R = list(ex.map(f, T))
(D / 'idx.bin').write_bytes(b''.join(R))
out = []
for c in C:
    d = {k: v for k, v in c.items() if k not in ('es', 'en') and v not in ([], None)}; d['i'] = [nom(p) for p in c['es'] + c['en']]
    if c['es'] and c['en']: d['ie'] = len(c['es'])            # las primeras «ie» imágenes son de la versión en español
    out.append(d)
json.dump(dict(cartas=out, idx=[[i, nom(p), fo, tx] for i, p, fo, tx in T]), open(D / 'datos.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
# tableros para la guía
for p, n, z in (('es/t11', 'fase1', 1100), ('es/t12', 'fase2', 1100), ('es/t13', 'marcas', 1000), ('es/t19', 'lab', 1200), ('es/t20', 'parque', 1100), ('en/92', 'rondas', 582)):
    im = Image.open(I / (p + '.png')).convert('RGB')
    if n == 'fase2': im = im.rotate(-90, expand=True)
    im.thumbnail((z, z)); im.save(D / f'img/{n}.webp', quality=76)
# iconos
def ic(p, n, k, x, y, r, giro=0):
    im = Image.open(I / (p + '.png')).convert('RGB'); k = im.width / k
    im.crop([round(v * k) for v in (x - r, y - r, x + r, y + r)]).resize((72, 72), Image.LANCZOS).rotate(giro).save(D / f'img/i-{n}.webp', quality=88)
for n, x, y in (('az', 1068, 710), ('ro', 1184, 710), ('vi', 1299, 710), ('ve', 1068, 884), ('ma', 1184, 884), ('am', 1299, 884)): ic('es/t11', n, 1900, x, y, 46)
for n, x, y in (('co', 1134, 1001), ('pa', 1010, 1099), ('cm', 1134, 1197)): ic('es/t12', n, 1900, x, y, 66, -90)
ic('es/87', 'ce', 390, 194, 172, 36)
print(len(out), 'cartas', len(T), 'imágenes', (D / 'idx.bin').stat().st_size // 1024, 'KB de índice')
