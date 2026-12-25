// Prueba la página en un teléfono simulado. Uso: node e2e.js RUTA_A_PLAYWRIGHT CARPETA  (CARPETA/dN.mjpeg = cámara falsa, opcional)
const { chromium } = require(process.argv[2]), fs = require('fs'), http = require('http'), path = require('path'), S = process.argv[3], R = path.join(__dirname, '../../../docs');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let f = path.join(R, q.url.split(/[?#]/)[0]); if (f.endsWith(path.sep)) f += 'index.html'; fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
let mal = 0; const ok = (n, c, x = '') => { if (!c) mal++; console.log(c ? 'ok  ' : 'MAL ', n, x); };
const nueva = async (b, o = {}) => { const x = await b.newContext({ viewport: { width: 390, height: 844 }, ...o }), p = await x.newPage(); p.on('pageerror', e => ok('error JS', 0, e.message)); p.on('console', m => m.type() === 'error' && !o.callar && ok('consola', 0, m.text())); return [x, p]; };
const CAM = [['Regalos', 0], ['Jefe de cocina', 0], ['Instrumental mejorado', 0], ['8 puntos de clientes', 1], ['3 mejoras', 1], ['Un operario más', 1], ['Tyrannosaurus Rex', 2], ['8$ de clientes', 0]];
(async () => {
  await new Promise(r => srv.listen(0, r)); const O = `http://localhost:${srv.address().port}/`, U = O + 'dinosaur-island/';
  const camara = async i => {
    const [esp, fo] = CAM[i], b = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-video-capture=${S}/d${i}.mjpeg`] }), [, p] = await nueva(b, { permissions: ['camera'] });
    await p.goto(U + '#escanear'); await p.waitForSelector('#lista .res', { state: 'attached' }); await p.click(`[data-fo="${fo}"]`); const t = Date.now(); await p.click('#camara'); let n = '';
    try { await p.waitForSelector('#ficha[open]', { timeout: 15000 }); n = await p.textContent('#ficha h2'); } catch {}
    ok('escáner ' + esp, n === esp, `${n} ${Date.now() - t} ms · ${await p.textContent('#aviso')}`);
    if (n) { await p.click('[data-x=cerrar]'); await p.waitForTimeout(2000); ok('no se reabre', !(await p.$('#ficha[open]'))); } await p.screenshot({ path: `${S}/cam${i}.png` }); await b.close();
  };
  const general = async b => {
    const [x, p] = await nueva(b, { callar: true }); await p.goto(U); await p.waitForSelector('#lista .res');
    const q = async t => { await p.fill('#q', t); return p.$$eval('#lista .res b', a => a.slice(0, 3).map(x => x.textContent)); };
    for (const [t, e] of [['wooden', 'Montaña rusa de madera'], ['transmogrifer', 'Transmutador'], ['union boss', 'Líder sindical'], ['jefe', 'Jefe de cocina'], ['hooligans', 'Guardia de seguridad'], ['triceratop', 'Triceratops'], ['12 dna', '12 muestras de ADN']]) { const r = await q(t); ok('buscar ' + t, (t === '12 dna' ? r[0] === e : r.includes(e)), r.join(' | ')); }
    ok('sin resultados', (await q('zzzzqq')).length === 0);
    await p.fill('#q', ''); await p.click('[data-f=dino]'); ok('filtro', (await p.$$('#lista .res')).length === 17); await p.click('[data-f=""]');
    await q('union boss'); await p.click('#lista .res'); await p.click('[data-x=en]'); ok('texto inglés', (await p.textContent('#ficha')).includes('Hire your next specialist')); await p.click('#ficha [data-g]'); ok('ficha a la guía', p.url().endsWith('#guia/especialistas')); await p.goBack(); ok('atrás', p.url().endsWith('#buscar'));
    // todas las fichas y capítulos: sin huecos, desbordes ni imágenes rotas
    const f = await p.evaluate(() => { const m = []; for (const c of D.cartas) { abrir(c.id); const t = $('#ficha').textContent; if (/undefined|null|NaN|\{\w\w\}/.test(t) || $('#ficha').scrollWidth > innerWidth) m.push(c.n); } $('#ficha').close(); return m; }); ok('150 fichas', !f.length, f.join());
    const im = await p.evaluate(async () => { const L = new Set(D.idx.map(x => 'img/' + x[1] + '.webp')), m = []; for (const c of ['', ...CAPS.map(c => c.id)]) { ver('guia', c); if (document.documentElement.scrollWidth > innerWidth || /undefined|\{\w\w\}/.test($('#guia').textContent)) m.push('capítulo ' + c); for (const i of document.querySelectorAll('#guia img')) L.add(i.getAttribute('src')); for (const a of document.querySelectorAll('#guia [data-g]')) if (a.dataset.g && !CAPS.some(c => c.id === a.dataset.g)) m.push('enlace ' + a.dataset.g); for (const a of document.querySelectorAll('#guia [data-img]')) if (!D.cartas.some(c => c.i.includes(a.dataset.img))) m.push('carta ' + a.dataset.img); } for (const u of L) if (!(await fetch(u)).ok) m.push(u); return m; }); ok('guía e imágenes', !im.length, im.join());
    // ronda
    await p.click('nav [data-v=jugar]'); await p.selectOption('[data-gi="0"]', 'Mercado veloz'); await p.click('[data-h="1"]'); for (let i = 0; i < 4; i++) await p.click('[data-j=sig]'); ok('giro recordado en limpieza', (await p.textContent('.fase')).includes('filas de 2$ y de 3$')); await p.click('[data-j=sig]'); ok('ronda 2', (await p.textContent('.ft')).includes('Ronda 2'));
    // fuga: ejemplo N del reglamento
    await p.click('[data-sub=fuga]'); for (const [k, v] of [['base', 7], ['dado', 3], ['seg', 8]]) await p.fill(`[data-am=${k}]`, '' + v); ok('ejemplo N: 2 devorados', (await p.textContent('#fr')).includes('Se comen a 2 visitantes')); await p.check('[data-am=caz]'); ok('con Cazador, 1', (await p.textContent('#fr')).includes('Se comen a 1 visitante:'));
    // puntuación: 30+5+1+2*3+4*2+7*1-10+14+floor(13/5)=63
    await p.click('[data-sub=final]'); for (const [k, v] of Object.entries({ pts: 30, atr: 5, d1: 1, d2: 3, d4: 2, d7: 1, vac: 1, obj: 14, din: 13 })) await p.fill(`[data-n="0"][data-k=${k}]`, '' + v); ok('puntuación', (await p.textContent('#pt0')) === '63' && (await p.textContent('#gana')) === 'Gana Jugador 1', await p.textContent('#pt0'));
    await p.click('[data-j=mas]'); await p.click('[data-j=mas]'); ok('4 jugadores', (await p.$$('.pf thead input')).length === 4 && await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.reload(); await p.waitForSelector('#pt0'); ok('se guarda', (await p.textContent('#pt0')) === '63');
    for (const w of [360, 1100]) { await p.setViewportSize({ width: w, height: 800 }); for (const v of ['buscar', 'escanear', 'jugar', 'guia']) { await p.click(`nav [data-v=${v}]`); if (!await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)) ok('desborde ' + v + w, 0); } } await p.setViewportSize({ width: 390, height: 844 });
    // sin internet
    await p.click('nav [data-v=guia]'); await p.click('#descargar'); await p.waitForFunction(() => /Listo|Faltaron/.test($('#descargar').textContent), null, { timeout: 40000 }); ok('descarga', /Listo/.test(await p.textContent('#descargar')), await p.textContent('#descargar'));
    await p.waitForTimeout(500); await x.setOffline(true); await p.goto(U); await p.waitForSelector('#lista .res'); await q('spinosaurus'); await p.waitForTimeout(400); ok('sin internet', await p.$eval('#lista img', i => i.naturalWidth > 0)); await x.close();
  };
  const portada = async b => {
    const [x, p] = await nueva(b); await p.goto(O); await p.waitForTimeout(600); ok('portada: 2 juegos', (await p.$$('.juego')).length === 2 && await p.$$eval('img', a => a.every(i => i.naturalWidth))); await p.screenshot({ path: S + '/portada.png', fullPage: true });
    await p.click('.dino'); await p.waitForSelector('#lista .res'); ok('entra a Dinosaur Island', p.url() === U + '#buscar'); await p.goto(O + 'four-souls/'); await p.waitForSelector('#lista .res'); ok('Four Souls sigue igual', (await p.title()).includes('Four Souls')); await x.close();
  };
  const b = await chromium.launch(); await Promise.all([general(b), portada(b)]); await b.close();
  if (fs.existsSync(S + '/d0.mjpeg')) for (let i = 0; i < CAM.length; i += 4) await Promise.all([0, 1, 2, 3].map(k => camara(i + k)));
  srv.close(); srv.closeAllConnections(); console.log(mal ? mal + ' fallos' : 'todo bien'); process.exit(mal ? 1 : 0);
})().catch(e => { console.log('FALLO', e.message); process.exit(1); });
