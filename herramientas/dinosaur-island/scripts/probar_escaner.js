// Uso: node probar_escaner.js CARPETA_DE_SIMULAR   (reparte el trabajo en 4 procesos)
const fs = require('fs'), path = require('path'), cp = require('child_process'), A = path.join(__dirname, '../../../docs/dinosaur-island/'), E = require(A + 'escaner.js'), [O, k] = process.argv.slice(2), K = 4;
const D = JSON.parse(fs.readFileSync(A + 'datos.json')), L = JSON.parse(fs.readFileSync(O + '/lista.json'));
if (k !== undefined) {
  const b = fs.readFileSync(A + 'idx.bin'); E.preparar(D.idx, b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); const r = [], t = Date.now();
  L.forEach(([w, h, fo, c], q) => q % K == k && r.push([q, c, E.reconocer(new Uint8ClampedArray(fs.readFileSync(`${O}/${q}.raw`)), w, h, fo)]));
  process.stdout.write(JSON.stringify([(Date.now() - t) / r.length, r]));
} else Promise.all([...Array(K).keys()].map(k => new Promise(s => cp.execFile(process.execPath, [__filename, O, k], { maxBuffer: 1e9 }, (e, o) => { if (e) throw e; s(JSON.parse(o)); })))).then(P => {
  const R = P.flatMap(p => p[1]), si = R.filter(r => r[1] >= 0), no = R.filter(r => r[1] < 0), seg = (r, p, z) => r[2][0].p >= p && r[2][0].z >= z, ac = r => r[2][0].carta === r[1];
  console.log('ms', P.map(p => Math.round(p[0])).join(), '| primera', si.filter(ac).length + '/' + si.length, '| entre 4', si.filter(r => r[2].some(x => x.carta === r[1])).length);
  for (const [p, z] of [[.4, .1], [.5, .1], [.5, .15], [.5, .2], [.5, .3]]) console.log('p', p, 'z', z, 'abre', si.filter(r => seg(r, p, z)).length, 'mal', si.filter(r => seg(r, p, z) && !ac(r)).length, 'fondos', no.filter(r => seg(r, p, z)).length);
  for (const r of si.filter(r => !ac(r))) console.log(r[0], D.idx[r[0]][1], D.cartas[r[1]].n, '=>', r[2].map(x => D.cartas[x.carta].n + ' ' + x.p.toFixed(2) + ' ' + x.z.toFixed(2) + (x.c ? ` [${x.c.toFixed(3)}]` : '')).join(' | '));
  console.log('fondo p máx', Math.max(...no.map(r => r[2][0].p)).toFixed(2), '| p acierto', si.filter(ac).map(r => r[2][0].p).sort((a, b) => a - b).filter((_, i) => i % 30 === 0).map(x => x.toFixed(2)).join(' '), '| z', si.filter(ac).map(r => r[2][0].z).sort((a, b) => a - b).filter((_, i) => i % 30 === 0).map(x => x.toFixed(2)).join(' '));
});
