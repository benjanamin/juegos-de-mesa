"""cartas.json + imagenes -> docs/four-souls/ (datos.json, idx.bin, img/). Uso: python scripts/publicar.py CARPETA_IMG  (desde herramientas/four-souls/)"""
import json,re,sys,pathlib,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
IMG=pathlib.Path(sys.argv[1]);D=pathlib.Path('../../docs/four-souls')
C=json.load(open('cartas.json',encoding='utf-8'))
NOM={'Base Game':'Juego base','Alt Art':'Arte alternativo'}
def marcas(c):
    out=[];sub=False
    for es,en in c['L']:
        t=''
        if re.match(r'^↷:',en): t='a'
        elif re.match(r'^\$:',en): t='p'
        elif re.match(r'^(\d|•|\(|-|Rewards?|Starting|Level|"|//|—)',en): t=''
        elif re.match(r'^As ',en) or re.match(r'^If .*\bwould\b',en) or (re.match(r'^(When|Each time)\b',en) and ' instead' in en): t='r'
        elif re.match(r'^(When|Each time|At the|The first time|The third time|Every other)\b',en):
            t='' if re.search(r'\bwould\b',en) and not re.search(r'roll\s*[-:]?$|rolls-$',en) else 'd'
        elif not sub and c['t']!='botin' and re.search(r"\b(have|has|can't|cost|costs|are|takes? no|may attack|may play|may purchase)\b|^\+\d (HP|AT)$",en): t='e'
        if t in('a','p','d'): sub=bool(re.search(r'[-:]$',en))
        out.append([es,en,t] if t else [es,en])
    return out
G={}
for c in C:
    L=marcas(c);k=json.dumps([c['n'],c['t'],L,c.get('hp'),c.get('dc'),c.get('at'),c.get('so')],ensure_ascii=False)
    g=G.setdefault(k,dict(n=c['n'],t=c['t'],L=L,s=[],i=[]))
    for a in('hp','dc','at','so'):
        if c.get(a): g[a]=c[a]
    s=NOM.get(c['s'],c['s'])
    if s and s not in g['s']: g['s'].append(s)
    g['i']+=[int(re.search(r'\d+',m)[0]) for m in c['img'] if int(re.search(r'\d+',m)[0]) not in g['i']]
cartas=list(G.values())
# Indice visual: rejilla 16x12 RGB de la ilustracion. app.js usa las mismas cajas.
W,H=16,12
def f(a):
    ci,n=a;im=Image.open(IMG/f'image{n}.png').convert('RGB');hz=im.width>im.height
    w,h=im.size;m=.045*min(w,h);im2=im.crop((round(m),round(m),round(w-m),round(h-m)))
    t=im2.copy();t.thumbnail((380,380) if hz else (270,400));t.save(D/f'img/{n}.webp',quality=72)
    x0,x1,y0,y1=(.08,.92,.06,.56) if hz else (.08,.92,.13,.58)
    a=im2.crop((round(x0*im2.width),round(y0*im2.height),round(x1*im2.width),round(y1*im2.height))).resize((W,H),Image.BOX)
    v=np.asarray(a,np.float32).reshape(-1,3);v=v-v.mean(0);v=v/(v.std()+1e-6);v=v/np.linalg.norm(v)
    return ci,n,hz,np.clip(np.round(v*600),-127,127).astype(np.int8).tobytes()
T=[(i,n) for i,c in enumerate(cartas) for n in c['i']]
with ThreadPoolExecutor(6) as p: R=list(p.map(f,T))
open(D/'idx.bin','wb').write(b''.join(r[3] for r in R))
json.dump(dict(cartas=cartas,idx=[[r[0],r[1],int(r[2])] for r in R]),open(D/'datos.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
import collections
print(len(cartas),'cartas',len(R),'imagenes',collections.Counter(l[2] if len(l)>2 else '' for c in cartas for l in c['L']))
