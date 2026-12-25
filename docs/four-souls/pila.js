'use strict';
/* Simulador de la pila: quién tiene prioridad, qué está esperando y qué se resuelve. */
const Pila = (() => {
  const NOM = { botin: 'Botín', act: 'Habilidad ↷/$', disp: 'Habilidad disparada', dado: 'Tirada de dado', ataque: 'Tirada de ataque', dano: 'Daño', muerte: 'Muerte', otro: 'Efecto' };
  let E = null, atras = [], D6 = () => 1 + Math.floor(Math.random() * 6);
  const nuevo = (j, activo = 0) => ({ j, activo, prio: activo, pasan: 0, p: [], log: [], n: 1, nota: '', h: [], c: 0, a: 0 }); // h: lo que ya salió; c y a: cuántas entraron y se aplicaron
  const guardar = () => { try { localStorage.fsPila = JSON.stringify(E); } catch {} };
  const hacer = f => { atras.push(JSON.stringify(E)); if (atras.length > 40) atras.shift(); f(); guardar(); pintar(); };
  const log = t => E.log.unshift(t);
  const entrar = x => { const id = E.n++; E.p.push({ id, jug: ++E.c, ...x }); return id; };
  const anotar = (x, a, que) => E.h.push({ t: x.t, k: x.k, q: x.q, jug: x.jug, a, que });
  const poner = (x, q = E.prio) => { if (!E.p.length) { E.h = []; E.c = E.a = 0; } const id = entrar({ q, ...x }); E.prio = q; E.pasan = 0; E.nota = ''; log(`${E.j[q]} pone en la pila: ${x.t}`); return id; };
  function quitarAtaque(motivo) { const f = E.p.filter(x => x.comb); E.p = E.p.filter(x => !x.comb); f.reverse().forEach(x => anotar(x, 0, 'Desapareció al terminar el ataque')); if (f.length) log(motivo); }
  function resolver() {
    const x = E.p.pop(); if (!x) return; E.pasan = 0; E.prio = E.activo; anotar(x, ++E.a, ''); log(`Se resuelve: ${x.t}`); let nota = `Se resolvió «${x.t}». `;
    if (x.k === 'ataque') {
      const ok = x.v >= x.ev, d = ok ? x.at : x.mat; nota += `Salió ${x.v} contra evasión ${x.ev}+: ${ok ? 'acierto' : 'fallo'}. `;
      if (d > 0) { entrar({ q: x.q, k: 'dano', comb: true, luego: ok ? x.mata : undefined, t: ok ? `${d} de daño al monstruo` : `${d} de daño a ${E.j[x.q]}`, d: 'Todavía no se marca. Se puede prevenir o responder.' }); nota += 'El daño entró a la pila y se puede responder.'; } else nota += 'No hay daño.';
    } else if (x.k === 'dado') nota += `El resultado final es ${x.v} y ya no se puede cambiar. Aplica el efecto; si dispara algo, ponlo en la pila.`;
    else if (x.k === 'dano') nota += 'Marca el daño ahora. Si alguien quedó en 0 de vida, pon su muerte en la pila. Si nadie murió y siguen atacando, hagan otra tirada.';
    else if (x.k === 'muerte') { if (x.corta) quitarAtaque('El ataque terminó: sus tiradas y su daño salen de la pila.'); nota += 'Si es un jugador, paga la penalización. Si es un monstruo, el jugador activo gana las recompensas.'; }
    else nota += 'Haz lo que dice la carta. Si su objetivo ya no existe, no pasa nada.';
    nota += E.p.length ? ' Antes de resolver lo siguiente, todos pueden volver a responder.' : ' La pila quedó vacía.'; E.nota = nota;
  }
  function pasar() {
    log(`${E.j[E.prio]} pasa`); E.pasan++; E.nota = '';
    if (E.pasan >= E.j.length) { if (E.p.length) resolver(); else { E.pasan = 0; E.prio = E.activo; E.nota = 'Todos pasaron con la pila vacía: el juego sigue. En la fase de acción, el jugador activo puede atacar, comprar o terminar su turno.'; } }
    else E.prio = (E.prio + 1) % E.j.length;
  }
  const EJ = [ // [nombre, armar, explicación]; cancela, a: id de la carta afectada; luego: lo que entra al aplicarse; fin: nota al aplicarse
    ['Duelo de Butter Beans', (A, B) => {
      const b = poner({ k: 'botin', t: 'Bomb!', d: `Haz 1 de daño a ${B}, que tiene 1 de vida.`, luego: { k: 'dano', t: `1 de daño a ${B}`, d: 'Viene de Bomb!', luego: { k: 'muerte', t: `Muerte de ${B}`, d: 'Quedó en 0 de vida.', fin: `${B} muere y paga la penalización.` } } }, 0);
      const c = poner({ k: 'botin', t: 'Butter Bean! contra Bomb!', d: `${B} giró su personaje para poder jugarla.`, cancela: b }, 1);
      poner({ k: 'botin', t: 'Butter Bean! contra Butter Bean!', d: `${A} giró su personaje para tener otra jugada.`, cancela: c }, 0);
    }, 'Tres cartas en la pila. La última se aplica primero y anula a la segunda, así que Bomb! vuelve a tener efecto. (Que un Butter Bean cancele a otro es la interpretación de la comunidad.)'],
    ['Bomba antes de morir', (A, B) => {
      poner({ k: 'dano', comb: true, t: `1 de daño a ${A}`, d: `${A} falló la tirada de ataque y tiene 1 de vida. Este daño lo mataría.` }, 0);
      poner({ k: 'botin', t: 'Bomb! contra el monstruo', d: 'Al monstruo le queda 1 de vida.', luego: { k: 'dano', t: '1 de daño al monstruo', d: 'Viene de Bomb!', luego: { k: 'muerte', corta: true, t: 'Muerte del monstruo', d: 'Al aplicarse, termina el ataque.', fin: `El monstruo muere, ${A} gana la recompensa y el ataque termina. El daño que iba a recibir desaparece.` } } }, 0);
      const j = poner({ k: 'act', t: 'The Jar sobre el monstruo', d: `${B} paga 4¢ para prevenir el próximo 1 de daño al monstruo.` }, 1);
      poner({ k: 'botin', t: 'Butter Bean! contra The Jar', d: `${A} giró su personaje para jugarla. Los 4¢ ya pagados no se devuelven.`, cancela: j }, 0);
    }, 'El daño que mataría al atacante entró primero, así que queda para el final. Todo lo que está encima ocurre antes.'],
    ['Pelea por un dado', (A, B) => {
      const r = poner({ k: 'ataque', comb: true, t: 'Tirada de ataque', v: 3, ev: 4, at: 1, mat: 1, d: 'Con un 3 falla. El monstruo tiene 1 de vida.', mata: { k: 'muerte', corta: true, t: 'Muerte del monstruo', d: 'Al aplicarse, termina el ataque.', fin: `El monstruo muere y ${A} gana la recompensa.` } }, 0);
      poner({ k: 'act', t: '20/20: +2 al dado', d: 'Objeto: «↷: Suma hasta 2 a una tirada de ataque».', a: r, suma: 2 }, 0);
      const m = poner({ k: 'botin', t: 'I. The Magician: cambia el dado a 1', d: `${B} giró su personaje para jugarla. Se aplicaría antes que 20/20: el dado iría a 1 y después a 3.`, a: r, fija: 1 }, 1);
      poner({ k: 'botin', t: 'Butter Bean! contra The Magician', d: `Con esto, solo queda el +2 de ${A}.`, cancela: m }, 0);
    }, 'El dado se tiró primero, pero se aplica después de todo lo que se jugó para cambiarlo.'],
    ['Salvarse de la muerte', (A, B) => {
      poner({ k: 'dano', comb: true, t: `1 de daño a ${A}`, d: `${A} falló la tirada de ataque y tiene 1 de vida.`, fin: `${A} iba a morir, pero Holy Card previene la muerte. Como es su turno, se cancela lo que falte y el turno termina.` }, 0);
      const h = poner({ k: 'botin', t: `Holy Card sobre ${A}`, d: 'La próxima vez que fuera a morir este turno, previene la muerte.', fin: `Desde ahora ${A} tiene protección. Todavía no recibe el daño.` }, 0);
      const c = poner({ k: 'botin', t: 'Butter Bean! contra Holy Card', d: `${B} giró su personaje para jugarla.`, cancela: h }, 1);
      poner({ k: 'botin', t: 'Butter Bean! contra Butter Bean!', d: `${A} giró su personaje para tener otra jugada.`, cancela: c }, 0);
    }, 'Holy Card tiene que aplicarse antes que el daño. Como se jugó después, llega a tiempo si nadie la cancela.'],
  ];
  /* Orden en que se aplicará cada cosa si nadie agrega nada más; 0 = no llegará a aplicarse. */
  function prever() {
    const o = {}, no = new Set(); let n = E.a, corta = false;
    const cadena = x => { if (x.corta) corta = true; if (x.luego) { n++; cadena(x.luego); } };
    for (const x of [...E.p].reverse()) { if (no.has(x.id) || (corta && x.comb)) { o[x.id] = 0; continue; } o[x.id] = ++n; if (x.cancela) no.add(x.cancela); cadena(x); }
    return o;
  }
  const orden = (x, a, hecho) => `<div class="ord"><span><b>${x.jug}</b>${x.k === 'botin' || x.k === 'act' ? 'Se jugó' : 'Entró'}</span><span class="${a ? 'ap' : 'no'}"><b>${a || '✕'}</b>${a ? (hecho ? 'Se aplicó' : 'Se aplica') : (hecho ? 'No se aplicó' : 'Se anula')}</span></div>`;
  function efectos(x) { // efectos automáticos de los ejemplos
    if (!x) return;
    if (x.cancela) { const b = E.p.find(y => y.id === x.cancela); if (b) { E.p = E.p.filter(y => y !== b); anotar(b, 0, 'Cancelada'); log(`Sale de la pila sin efecto: ${b.t}`); E.nota = `Se canceló «${b.t}»: ya no ocurre.`; } }
    const r = x.a && E.p.find(y => y.id === x.a);
    if (r) { r.v = x.fija || Math.max(1, Math.min(6, r.v + x.suma)); E.nota = `La tirada ahora vale ${r.v}. Sigue en la pila y todavía se puede cambiar.`; }
    if (x.luego) { entrar({ q: x.q, ...x.luego }); E.nota = `«${x.t}» puso en la pila: ${x.luego.t}. También se puede responder.`; }
    if (x.fin) E.nota = x.fin;
  }
  function pasarTodo() { const arriba = E.p[E.p.length - 1], n = E.p.length; pasar(); if (arriba && E.p.every(x => x.id !== arriba.id) && n) efectos(arriba); }
  function pintar() {
    const s = document.querySelector('#pila'); if (!E) return; const N = E.p.length, prev = prever(), falta = E.j.length - E.pasan;
    const it = E.p.map((x, i) => ({ x, i })).reverse().map(({ x, i }) => `<div class="item ${i === N - 1 ? 'top' : ''}">${orden(x, prev[x.id])}<b>${esc(x.t)}${x.v ? ' = ' + x.v : ''}</b>${x.v ? dadito(x.v) : ''}
      <p class="tenue">${NOM[x.k]} · ${esc(E.j[x.q])}${x.k === 'ataque' ? ` · evasión ${x.ev}+, haces ${x.at}, recibes ${x.mat}` : ''}</p>${x.d ? `<p>${esc(x.d)}</p>` : ''}
      <div class="fila">${x.v ? `<button class="sec" data-p="menos" data-i="${x.id}" aria-label="Restar 1">−1</button><button class="sec" data-p="masuno" data-i="${x.id}" aria-label="Sumar 1">+1</button><button class="sec" data-p="retirar" data-i="${x.id}">Volver a tirar</button>` : ''}<button class="sec" data-p="cancelar" data-i="${x.id}">${x.k === 'dano' || x.k === 'muerte' ? 'Prevenir' : 'Cancelar'}</button></div></div>`).join('');
    s.innerHTML = `<h2 class="tira">Simulador de la pila</h2><p class="tenue">Lo de arriba se resuelve primero. <a class="lk" href="#guia/pila" data-g="pila">¿Cómo funciona?</a></p>
    <div class="fila">${E.j.map((n, i) => `<input data-j="${i}" value="${esc(n)}" maxlength="14" size="9" aria-label="Nombre del jugador ${i + 1}">`).join('')}${E.j.length < 4 ? '<button class="sec" data-p="jmas">+ Jugador</button>' : ''}${E.j.length > 2 ? '<button class="sec" data-p="jmenos">− Jugador</button>' : ''}</div>
    <div class="fila"><label>Turno de <select id="activo">${E.j.map((n, i) => `<option value="${i}" ${i === E.activo ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label></div>
    <div class="prio">Puede actuar: <b>${esc(E.j[E.prio])}</b><br>${N ? `Si ${falta === 1 ? 'pasa' : `pasan ${falta} seguidos`}, se resuelve «${esc(E.p[N - 1].t)}».` : 'La pila está vacía.'}</div>
    ${E.nota ? `<div class="nota" role="status">${esc(E.nota)}</div>` : ''}
    <div class="fila"><button data-p="pasar">${esc(E.j[E.prio])} pasa</button><button class="sec" data-p="todos" ${N ? '' : 'disabled'}>Todos pasan</button><button class="sec" data-p="deshacer" ${atras.length ? '' : 'disabled'}>Deshacer</button></div>
    ${it ? `<div class="torreta">${it}</div>` : '<p class="tenue">Agrega algo abajo, prueba un ejemplo o abre una carta y toca «Poner en la pila».</p>'}
    ${E.h.length ? `<h3>${N ? 'Lo que ya pasó' : 'Cómo se aplicó todo'}</h3><ol class="hecho">${E.h.map(x => `<li>${orden(x, x.a, 1)}<div><b>${esc(x.t)}</b><small>${esc(E.j[x.q] ?? '')}${x.que ? ' · ' + esc(x.que) : ''}</small></div></li>`).join('')}</ol>` : ''}
    <h3>${esc(E.j[E.prio])} agrega</h3>
    <div class="fila"><input id="pb" type="search" placeholder="Nombre de la carta en inglés" autocomplete="off" style="flex:1" aria-label="Carta para la pila"></div><div id="pr"></div>
    <div class="fila"><button class="sec" data-p="dado">Tirar dado</button><button class="sec" data-p="disp">Habilidad disparada</button><button class="sec" data-p="dano">Daño</button><button class="sec" data-p="mcomb">Muerte en combate</button><button class="sec" data-p="muerte">Otra muerte</button></div>
    <details id="fa"><summary>Tirada de ataque</summary><div class="fila"><label>Evasión <input id="ev" class="num" type="number" min="1" max="6" value="4"></label><label>Tu ataque <input id="at" class="num" type="number" min="0" value="1"></label><label>Ataque del monstruo <input id="mat" class="num" type="number" min="0" value="1"></label><button data-p="ataque">Tirar</button></div></details>
    <h3>Ejemplos</h3><p class="tenue">Cárgalos y toca «Todos pasan» para ver cómo se aplica cada carta.</p><div class="fila">${EJ.map((e, i) => `<button class="sec" data-p="ej" data-i="${i}">${e[0]}</button>`).join('')}</div>
    <div class="fila"><button class="sec" data-p="vaciar">Vaciar la pila</button></div>
    ${E.log.length ? `<details><summary>Historial</summary><ol id="log" reversed>${E.log.slice(0, 40).map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>` : ''}`;
  }
  function armar(i) { E.p = []; E.prio = E.activo = 0; EJ[i][1](E.j[0], E.j[1]); E.nota = EJ[i][2]; }
  const ejemplo = i => hacer(() => armar(i));
  function agregarCarta(c) {
    const k = c.t === 'botin' ? 'botin' : c.L.some(l => l[2] === 'a' || l[2] === 'p') ? 'act' : c.L.some(l => l[2] === 'd') ? 'disp' : 'otro';
    const fija = k === 'otro' && c.L.some(l => l[2] === 'e' || l[2] === 'r') && !c.L.some(l => !l[2] && /^\(?[A-Z]/.test(l[1]) && c.t === 'monstruo' && !c.hp);
    if (fija) { E.nota = `${c.n} no va a la pila: su efecto está siempre activo mientras la carta está en juego.`; guardar(); pintar(); return; }
    hacer(() => poner({ k, t: c.n, d: c.L.map(l => l[0]).join(' ') }));
  }
  function iniciar() {
    try { E = JSON.parse(localStorage.fsPila); if (!Array.isArray(E.p) || !Array.isArray(E.j)) throw 0; if (!Array.isArray(E.h)) { E.p = []; E.h = []; E.c = E.a = 0; } } catch { E = nuevo(['Jugador 1', 'Jugador 2']); }
    const s = document.querySelector('#pila');
    s.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.pc) return agregarCarta(D.cartas[+b.dataset.pc]);
      const a = b.dataset.p, x = E.p.find(y => y.id === +b.dataset.i); if (!a) return;
      if (a === 'deshacer') { E = JSON.parse(atras.pop()); guardar(); return pintar(); }
      const num = (q, d, lo, hi) => { const v = parseInt(document.querySelector(q).value); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
      const ev = num('#ev', 4, 1, 6), at = num('#at', 1, 0, 99), mat = num('#mat', 1, 0, 99);
      hacer(() => {
        if (a === 'pasar') pasarTodo();
        else if (a === 'todos') { const n = E.p[E.p.length - 1].id; for (let i = 0; i < 9 && E.p.some(y => y.id === n); i++) pasarTodo(); }
        else if (a === 'cancelar') { E.p = E.p.filter(y => y !== x); anotar(x, 0, x.k === 'dano' || x.k === 'muerte' ? 'Prevenido' : 'Cancelada'); log(`Sale de la pila sin efecto: ${x.t}`); E.nota = x.k === 'muerte' ? 'Muerte prevenida: queda con al menos 1 de vida.' : x.k === 'dano' ? 'Daño prevenido.' : `«${x.t}» fue cancelado. Los costes pagados no se devuelven.`; }
        else if (a === 'menos' || a === 'masuno') { x.v = Math.max(1, Math.min(6, x.v + (a === 'menos' ? -1 : 1))); log(`${x.t} ahora vale ${x.v}`); }
        else if (a === 'retirar') { x.v = D6(); log(`Se vuelve a tirar: ${x.v}`); }
        else if (a === 'dado') poner({ k: 'dado', t: 'Tirada de dado', v: D6(), d: 'Se puede modificar o volver a tirar mientras esté aquí.' });
        else if (a === 'ataque') { const v = D6(); poner({ k: 'ataque', comb: true, t: 'Tirada de ataque', v, ev, at, mat, d: 'Se puede modificar o volver a tirar mientras esté aquí.' }, E.activo); }
        else if (a === 'disp') poner({ k: 'disp', t: 'Habilidad disparada', d: 'Un «cuando», «cada vez que» o «al comienzo de».' });
        else if (a === 'dano') poner({ k: 'dano', t: 'Daño', d: 'Se marca al resolverse. Se puede prevenir.' });
        else if (a === 'muerte') poner({ k: 'muerte', t: 'Muerte', d: 'Alguien llegó a 0 de vida. Se puede prevenir, pero no curar.' });
        else if (a === 'mcomb') poner({ k: 'muerte', corta: true, t: 'Muerte en combate', d: 'Murió el atacante o su objetivo. Al resolverse, termina el ataque.' });
        else if (a === 'ej') armar(+b.dataset.i);
        else if (a === 'vaciar') { E = nuevo(E.j, E.activo); }
        else if (a === 'jmas') E.j.push('Jugador ' + (E.j.length + 1));
        else if (a === 'jmenos') { const n = E.j.length - 1; E.j.pop(); E.p = E.p.filter(y => y.q < n); if (E.activo >= n) E.activo = 0; E.prio = E.activo; E.pasan = 0; }
      });
      if (['pasar', 'todos', 'ej'].includes(a)) scrollTo({ top: 0 });
    });
    s.addEventListener('change', e => {
      if (e.target.dataset.j) hacer(() => { E.j[+e.target.dataset.j] = e.target.value.trim() || 'Jugador ' + (+e.target.dataset.j + 1); });
      if (e.target.id === 'activo') hacer(() => { E.activo = E.prio = +e.target.value; E.pasan = 0; });
    });
    s.addEventListener('input', e => { if (e.target.id === 'pb') document.querySelector('#pr').innerHTML = e.target.value.trim() ? buscarTodas(e.target.value).slice(0, 5).map(c => fila(c).replace('data-c=', 'data-pc=')).join('') : ''; });
  }
  const buscarTodas = q => { const f = filtro; filtro = ''; const r = buscar(q); filtro = f; return r; };
  return { iniciar, pintar, agregarCarta, ejemplo };
})();
