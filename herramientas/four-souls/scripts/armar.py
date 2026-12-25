import json,re,sys,collections,pathlib
sys.path.insert(0,'scripts')
from bloques import partir
sys.stdout.reconfigure(encoding='utf-8')
EN=dict(l.rstrip('\n').split('|',1) for l in open('unicos_v1.txt',encoding='utf-8') if '|' in l)
TR={}
for f in sorted(pathlib.Path('tr').glob('*.txt')):
    for l in open(f,encoding='utf-8'):
        if ' => ' in l: k,v=l.rstrip('\n').split(' => ',1);TR[k]=v;continue
        if '|' not in l: continue
        k,v=l.rstrip('\n').split('|',1);TR[EN[k]]=v
PRE=[(r'^(\d(?:\s*-\s*\d)?[:.])\s*(.+)$',lambda m:m[1].replace(' ','')),(r'^(•)\s*(.+)$',lambda m:'•'),(r'^(Level \d+\+:)\s*(.+)$',lambda m:m[1].replace('Level','Nivel')),(r'^(↷:)\s*(.+)$',lambda m:'↷:')]
def cuerpo(s):
    for r,_ in PRE:
        m=re.match(r,s)
        if m: return m[2]
    m=re.match(r'^\$: [^:]+: (.+)$',s)
    return m[1] if m else s
B={}
for a,b in TR.items():
    ca,cb=cuerpo(a),cuerpo(b)
    if ca!=a and cb!=b or ca==a: B.setdefault(ca.rstrip('.'),cb)
OBJ={'a monster':'un monstruo','a player':'un jugador','a monster or player':'un monstruo o jugador','a player or monster':'un jugador o monstruo','each player':'cada jugador','each monster':'cada monstruo','another player':'otro jugador','each other monster':'cada uno de los demás monstruos','each other player':'cada uno de los demás jugadores','another monster or player':'otro monstruo o jugador'}
OBJ['a player chosen at random']='un jugador elegido al azar';OBJ['a monster chosen at random']='un monstruo elegido al azar'
S=[(r'(?:You )?[Gg]ain (\d+)¢',lambda m:f'Gana {m[1]}¢.'),(r'Loot (\d+)',lambda m:f'Saquea {m[1]}.'),(r'(?:You )?[Tt]ake (\d+) damage',lambda m:f'Recibe {m[1]} de daño.'),(r'Lose (\d+)¢',lambda m:f'Pierde {m[1]}¢.'),
(r'Gain \+(\d) treasure',lambda m:f'Gana +{m[1]} tesoro{"s" if m[1]!="1" else ""}.'),(r'Discard (\d) loot cards?',lambda m:f'Descarta {m[1]} carta{"s" if m[1]!="1" else ""} de botín.'),
(r'Deal (\d) damage to (.+)',lambda m:f'Haz {m[1]} de daño a {OBJ[m[2]]}.'),(r'(You )?[Gg]ain \+(\d) (HP|AT) till end of turn',lambda m:f'{"Ganas" if m[1] else "Gana"} +{m[2]} de {dict(HP="vida",AT="ataque")[m[3]]} hasta el final del turno.')]
COST=[(r'Pay (\d+)¢',lambda m:f'Paga {m[1]}¢'),(r'Discard a loot card',lambda m:'Descarta una carta de botín'),(r'Remove (\d|a) counters? from this',lambda m:f'Quita {"un contador" if m[1]=="a" else m[1]+(" contador" if m[1]=="1" else " contadores")} de esta carta'),(r'Destroy this',lambda m:'Destruye esta carta')]
def simple(b):
    b=b.rstrip('.')
    if b in B: return B[b]
    for r,f in S:
        m=re.fullmatch(r,b)
        if m:
            try: return f(m)
            except KeyError: return None
def trad(p):
    if p in TR: return TR[p]
    m=re.match(r'^Starting item: (.+)$',p)
    if m: return 'Objeto inicial: '+m[1]
    m=re.match(r'^Rewards?:? (.+?)\.?$',p)
    if m:
        r=m[1];
        if r in('?','<3','"Oh, yeah!"'): return 'Recompensa: '+r
        r=re.sub(r'^\+(\d) treasure$',lambda m:f'+{m[1]} tesoro{"s" if m[1]!="1" else ""}',r);r=re.sub(r'^Loot (\d+)$',r'saquea \1',r)
        if re.fullmatch(r'(\d+¢|\+\d tesoros?|saquea \d+)',r): return 'Recompensa: '+r
        return None
    for r,f in PRE:
        m=re.match(r,p)
        if m:
            t=simple(m[2]);return t and f(m)+('' if f(m)=='•' else ' ')+t
    m=re.match(r'^\$: ([^:]+): (.+)$',p)
    if m:
        c=next((f(k) for r,f in COST if (k:=re.fullmatch(r,m[1]))),None);t=simple(m[2])
        return c and t and f'$: {c}: {t}'
    return simple(p)
nums=lambda s:sorted(re.findall(r'\d+',s.replace('up to x','')))
if __name__=='__main__':
    C=json.load(open('lista.json',encoding='utf-8'));falta=collections.Counter();mal=set();out=[]
    for c in C:
        r=dict(n=c['n'],t=c['t'],s=c['s'],v=c['v'],img=c['img'],L=[])
        for x,cara in((c['x'],0),(c['x2'] if len(c['x2'])>5 else '',1)):
            if cara and x: r['L'].append(['— Otra cara —','— Back —'])
            for k,p in partir(x):
                if k=='cita': continue
                m=re.match(r'^HP: ?(\S+) \| (?:DC: ?(\S+) \| )?AT: ?(\S+)$',p)
                if m:
                    if 'hp' not in r: r.update(hp=m[1],dc=m[2],at=m[3])
                    else: r['L'].append([f'Vida {m[1]} | Evasión {m[2]} | Ataque {m[3]}',p])
                    continue
                m=re.match(r'^\(?\+(\d) souls?\)?$',p)
                if m: r['so']=int(m[1]);continue
                t=trad(p)
                if t is None: falta[p]+=1;t='¿?'
                elif t and nums(t)!=nums(p): mal.add((p,t))
                if t: r['L'].append([t,p])
        out.append(r)
    json.dump(out,open('cartas.json','w',encoding='utf-8'),ensure_ascii=False)
    print('faltan',len(falta));[print('  F',k) for k in falta]
    print('numeros distintos',len(mal));[print('  N',a,'\n     ',b) for a,b in sorted(mal)]
