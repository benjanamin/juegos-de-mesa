import json,sys,zipfile,io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
C=json.load(open(sys.argv[2],encoding='utf-8'));N=sorted({m for c in C for m in c['img']})
D={n:zipfile.ZipFile(sys.argv[1]).read('xl/media/'+n) for n in []}
z=zipfile.ZipFile(sys.argv[1])
def f(a):
    n,b=a;im=Image.open(io.BytesIO(b));s=im.size;im=im.convert('RGBA');bg=Image.new('RGBA',im.size,(0,0,0,255));bg.alpha_composite(im);im=bg.convert('RGB');im.thumbnail((700,700));im.save(f'{sys.argv[3]}/{n[:-4]}.png');return n,s
with ThreadPoolExecutor(6) as p: R=dict(p.map(f,((n,z.read('xl/media/'+n)) for n in N)))
import collections;print(len(R),collections.Counter(R.values()).most_common(15))
