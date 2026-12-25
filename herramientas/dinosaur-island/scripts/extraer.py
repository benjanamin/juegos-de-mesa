"""Saca las cartas, losetas y tableros de los dos mods de Tabletop Simulator (inglés 2046639485, español 2042665650).
Uso: python scripts/extraer.py CARPETA_MODS SALIDA
CARPETA_MODS es «Tabletop Simulator/Mods», con los dos mods abiertos al menos una vez para que las imágenes estén en caché.
Deja SALIDA/{en,es}/N.png (cartas), sH_N.png (celdas de hojas) y tN.png (tableros y fichas)."""
import json, os, re, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
R, S = sys.argv[1].rstrip('/\\') + '/', sys.argv[2]
loc = {m[1]: R + 'Images/' + f for f in os.listdir(R + 'Images') if (m := re.search(r'ugc(\d+[0-9A-F]{40})', f))}
abrir = lambda u: Image.open(loc[''.join(re.search(r'ugc/(\d+)/([0-9A-F]+)', u).groups())]).convert('RGB')
celda = lambda im, a, b, x: im.crop((round(x % a * im.width / a), round(x // a * im.height / b), round((x % a + 1) * im.width / a), round((x // a + 1) * im.height / b)))
for n, l in (('2046639485', 'en'), ('2042665650', 'es')):
    C, T, G = {}, {}, {}
    def ver(o):
        for c in (o.get('CustomDeck') or {}).values():
            if c['NumWidth'] * c['NumHeight'] > 1: G.setdefault(c['FaceURL'], (c['NumWidth'], c['NumHeight']))
        if o['Name'] in ('Card', 'CardCustom') and o.get('CustomDeck'):
            c = o['CustomDeck'].get(str(o['CardID'] // 100)) or list(o['CustomDeck'].values())[0]; g = (c['NumWidth'], c['NumHeight'])
            C.setdefault((c['FaceURL'], o['CardID'] % 100 if g != (1, 1) else 0), g)
        if o.get('CustomImage'): T.setdefault(o['CustomImage']['ImageURL'])
        for c in o.get('ContainedObjects') or []: ver(c)
    for o in json.load(open(R + f'Workshop/{n}.json', encoding='utf8'))['ObjectStates']: ver(o)
    os.makedirs(f'{S}/{l}', exist_ok=True)
    for i, ((u, x), (a, b)) in enumerate(C.items()): celda(abrir(u), a, b, x).save(f'{S}/{l}/{i}.png')
    for i, u in enumerate(T): abrir(u).save(f'{S}/{l}/t{i}.png')
    for q, (u, (a, b)) in enumerate(G.items()):
        im = abrir(u)
        for x in range(a * b):
            y = celda(im, a, b, x)
            if max(y.resize((8, 8)).convert('L').getextrema()) >= 25: y.save(f'{S}/{l}/s{q}_{x}.png')
    print(l, len(C), 'cartas', len(T), 'fichas', len(G), 'hojas')
