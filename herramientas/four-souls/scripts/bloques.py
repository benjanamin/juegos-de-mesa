import json,re,sys,collections
sys.stdout.reconfigure(encoding='utf-8')
def partir(x):
    """texto de carta -> lista de bloques (una linea por parrafo); quita citas"""
    x=x.replace('\r','').replace('“','"').replace('”','"').replace('’',"'")
    out=[]
    for b in re.split(r'\n\s*\n|\n?\s*-{6,}\s*\n?',x):
        b=b.strip()
        if not b: continue
        if re.match(r'^"',b) and (re.search(r'"\s*[-–]?\s*[\w .\'’:,;()-]*\d*:?\d*[-–,\d ]*$',b)): out.append(('cita',re.sub(r'\s+',' ',b)));continue
        L=[]
        for l in b.split('\n'):
            l=l.strip()
            if not l: continue
            # nueva linea logica: tirada "1-3:", ↷:, $:, o vineta
            if L and (re.search(r'\b(or|the)$',L[-1]) or not re.match(r'^(\d(\s*[-–,]\s*\d)*\+?:|↷:|\$:|•|HP:|Rewards?:|-[A-Z][\w ]+-$|\([+]\d+ souls?\))',l)) and not re.match(r'^-[A-Z][\w ]+-$',L[-1]): L[-1]+=' '+l
            else: L.append(l)
        for l in L:
            # varias tiradas en una linea
            for p in re.split(r'\s+(?=\d(?:\s*[-–]\s*\d)?: [A-Z])',l):
                out.append(('t',re.sub(r'\s+',' ',p)))
    return out
if __name__=='__main__':
    C=json.load(open('lista.json',encoding='utf-8'));U=collections.Counter();q=collections.Counter()
    for c in C:
        for k,p in partir(c['x'])+partir(c['x2'] if len(c['x2'])>5 else ''):
            if k=='cita': q[p]+=1;continue
            if re.match(r'^HP: ?\S+ \| (DC: ?\S+ \| )?AT: ?\S+$',p) or re.match(r'^\(?\+\d souls?\)?$',p): continue
            U[p]+=1
    json.dump(list(U),open('unicos.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
    print(len(U),sum(map(len,U)),'citas',len(q))
    open('unicos.txt','w',encoding='utf-8').write('\n'.join(f'{i}|{u}' for i,u in enumerate(U)))
    open('citas.txt','w',encoding='utf-8').write('\n'.join(q))
