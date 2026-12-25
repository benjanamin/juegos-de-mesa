const fs=require('fs'),path=require('path'),E=require('../../../docs/four-souls/escaner.js'),O=process.argv[2],[k,n]=(process.argv[3]||'0/1').split('/').map(Number);
const D=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../docs/four-souls/datos.json'))),b=fs.readFileSync(path.join(__dirname,'../../../docs/four-souls/idx.bin'));
E.preparar(D.idx,b.buffer.slice(b.byteOffset,b.byteOffset+b.length));
const L=JSON.parse(fs.readFileSync(O+'/lista.json')),r=[];let t=Date.now();
L.forEach(([w,h,hz,c],q)=>{if(q%n!=k)return;const x=E.reconocer(new Uint8ClampedArray(fs.readFileSync(`${O}/${q}.raw`)),w,h,hz);r.push({q,c,x})});
fs.writeFileSync(`${O}/res${k}.json`,JSON.stringify({ms:(Date.now()-t)/r.length,r}));
