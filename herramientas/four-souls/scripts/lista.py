import json,re,sys,collections
sys.stdout.reconfigure(encoding='utf-8')
H=json.load(open(sys.argv[1],encoding='utf-8'))
T={'2':('personaje','D','F'),'3':('inicial','D','F'),'4':('tesoro','C','H'),'5':('botin','C','F'),'6':('monstruo','C','F'),'7':('alma','C',None),'8':('fuera','D',None),'9':('sala','D',None),'10':('desafio','D',None),'12':('promo','D',None)}
C=[];odd=[]
for k,(t,b,v) in T.items():
    st=None;img=collections.defaultdict(list)
    for r,c,m in H[k]['A']: img[r].append((c,m.split('/')[-1]))
    for r in H[k]['R']:
        n=r.get('A','').strip()
        if r['_r']<=2: continue
        if not n:
            x=[y for q,y in r.items() if q!='_r' and isinstance(y,str)]
            if len(x)==1 and len(x[0])<60: st=x[0].strip()
            else: odd.append((k,r['_r'],str(r)[:90]))
            continue
        if n=='Name': continue
        C.append(dict(t=t,s=st,n=re.sub(r'\s+',' ',n),x=r.get(b,'').strip(),x2=(r.get('E') or r.get('F') or '') if k in('8','10') else '',cat=r.get({'4':'F','5':'D','6':'D'}.get(k,'_'),''),v=r.get(v or '_',''),img=[m for c,m in sorted(img[r['_r']])]))
json.dump(C,open('lista.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(C),collections.Counter(c['t'] for c in C));print(collections.Counter(c['s'] for c in C));print(collections.Counter(c['cat'] for c in C));print(collections.Counter(c['v'] for c in C).most_common(12))
print('sin img',[c['n'] for c in C if not c['img']][:20],'multi',[(c['n'],len(c['img'])) for c in C if len(c['img'])>1][:20],'sin texto',[c['n'] for c in C if not c['x']][:30])
print(odd[:12])
U={c['x'] for c in C};print('unicos',len(U),sum(map(len,U)))
for t in T.values():
    for c in [c for c in C if c['t']==t[0]][5:8]: print('---',c)
