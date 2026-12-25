import zipfile,sys,re,json
import xml.etree.ElementTree as ET
N='{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'
z=zipfile.ZipFile(sys.argv[1])
S=[''.join(t.text or '' for t in s.iter(N+'t')) for s in ET.fromstring(z.read('xl/sharedStrings.xml'))]
out={}
for k in range(1,13):
    R=[]
    for row in ET.fromstring(z.read(f'xl/worksheets/sheet{k}.xml')).iter(N+'row'):
        d={'_r':int(row.get('r'))}
        for c in row:
            v=c.find(N+'v')
            if v is None: continue
            d[re.match('[A-Z]+',c.get('r'))[0]]=S[int(v.text)] if c.get('t')=='s' else v.text
        if len(d)>1: R.append(d)
    A=[]
    rel=f'xl/worksheets/_rels/sheet{k}.xml.rels'
    dr=re.findall(r'drawings/(drawing\d+)\.xml',z.read(rel).decode()) if rel in z.namelist() else []
    if dr and f'xl/drawings/_rels/{dr[0]}.xml.rels' in z.namelist():
        im=dict((re.search(r'Id="([^"]+)"',x)[1],re.search(r'Target="([^"]+)"',x)[1]) for x in re.findall(r'<Relationship [^>]+>',z.read(f'xl/drawings/_rels/{dr[0]}.xml.rels').decode()))
        for a in re.findall(r'<xdr:(?:oneCell|twoCell)Anchor.*?</xdr:(?:oneCell|twoCell)Anchor>',z.read(f'xl/drawings/{dr[0]}.xml').decode(),re.S):
            e=re.search(r'r:embed="([^"]+)"',a)
            if e: A.append((int(re.search(r'<xdr:row>(\d+)',a)[1])+1,int(re.search(r'<xdr:col>(\d+)',a)[1]),im[e[1]]))
    out[k]=dict(R=R,A=A)
json.dump(out,open(sys.argv[2],'w',encoding='utf-8'),ensure_ascii=False,indent=0)
sys.stdout.reconfigure(encoding='utf-8')
for k,v in out.items():
    print('==',k,len(v['R']),'imgs',len(v['A']),v['A'][:3])
    for r in v['R'][:5]: print('  ',str(r)[:600])
