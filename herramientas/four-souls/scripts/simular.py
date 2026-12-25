"""Fotos simuladas de cartas para probar el escaner. Uso: simular.py CARPETA_IMG SALIDA"""
import sys,json,pathlib,cv2,numpy as np
r=np.random.default_rng(int(sys.argv[3]) if len(sys.argv)>3 else 7);I=pathlib.Path(sys.argv[1]);O=pathlib.Path(sys.argv[2]);O.mkdir(exist_ok=True)
D=json.load(open('../../docs/four-souls/datos.json',encoding='utf-8'));X=D['idx'];M=.12;out=[]
fondos=[cv2.imread(str(I/f'image{x[1]}.png')) for x in [X[i] for i in r.choice(len(X),12)]]
sel=[X[i] for i in r.choice(len(X),200,replace=False)]+[None]*40
for q,s in enumerate(sel):
    hz=s[2] if s else 0
    cw,ch=(330,235) if hz else (235,330);W,H=round(cw*(1+2*M)),round(ch*(1+2*M))
    if q%2: bg=np.full((H,W,3),r.integers(20,200,3),np.float32)+r.normal(0,12,(H,W,3))
    else: bg=cv2.GaussianBlur(cv2.resize(fondos[q%12],(W,H)),(0,0),4).astype(np.float32)
    im=bg
    if s:
        c=cv2.imread(str(I/f'image{s[1]}.png'));h,w=c.shape[:2];m=round(.045*min(h,w));c=c[m:h-m,m:w-m];h,w=c.shape[:2]
        e=r.uniform(.88,1.05);cx,cy=W/2+r.uniform(-.045,.045)*cw,H/2+r.uniform(-.045,.045)*ch;t=r.uniform(-.07,.07)
        P=np.float32([[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])*[cw*e,ch*e];P=P@np.float32([[np.cos(t),np.sin(t)],[-np.sin(t),np.cos(t)]])+[cx,cy]
        P=np.float32(P+r.uniform(-.025,.025,(4,2))*cw)
        T=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),P)
        a=cv2.warpPerspective(np.ones((h,w),np.float32),T,(W,H));k=cv2.warpPerspective(c,T,(W,H),flags=cv2.INTER_AREA).astype(np.float32);im=bg*(1-a[...,None])+k*a[...,None]
    y,x=np.mgrid[0:H,0:W];a=r.uniform(0,6.3);g=1+r.uniform(0,.35)*((x/W-.5)*np.cos(a)+(y/H-.5)*np.sin(a))*2
    im=im*g[...,None]*r.uniform(.55,1.1)*r.uniform(.85,1.15,3)
    if r.random()<.5: im+=r.uniform(40,120)*np.exp(-(((x-r.uniform(.2,.8)*W)/(.13*W))**2+((y-r.uniform(.1,.9)*H)/(.1*H))**2))[...,None]
    im=cv2.GaussianBlur(im,(0,0),r.uniform(.5,2))+r.normal(0,6,im.shape);im=np.clip(im,0,255).astype(np.uint8)
    if q<12: cv2.imwrite(str(O/f'{q}.png'),im)
    cv2.cvtColor(im,cv2.COLOR_BGR2RGBA).tofile(O/f'{q}.raw');out.append([W,H,hz,s[0] if s else -1])
json.dump(out,open(O/'lista.json','w'))
