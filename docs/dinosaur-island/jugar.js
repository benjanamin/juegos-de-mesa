'use strict';
/* Ayudas para usar durante la partida: ronda paso a paso, fuga de dinosaurios y puntuación final. */
const RONDA = [
  { t: 'Investigación', c: 1, g: 'fase1', p: ['Se tiran todos los dados de ADN y se ponen en el tablero.', 'Por turnos, cada uno coloca <b>1 científico</b>. Se repite hasta 3 turnos por persona.', 'Opciones: <b>dado de ADN</b>, <b>receta</b>, <b>capacidad criónica</b> o <b>pasar</b> (ese científico será operario esta ronda).', 'Al terminar: el dado libre con más puntos rojos {pe} pasa a la casilla de amenaza.'] },
  { t: 'Mercado', c: 2, g: 'fase2', p: ['Por turnos, cada uno hace <b>1 acción</b>. Se repite: 2 acciones por persona.', 'Opciones: <b>especialista</b>, <b>atracción</b>, <b>mejora</b>, <b>comprar ADN</b> o <b>pasar</b> y ganar 2$.', 'Atracciones: precio impreso <b>más</b> el de la fila.', 'Si compraste ADN, descarta 1 artículo de esa fila.'] },
  { t: 'Laboratorio', c: 3, g: 'fase3', p: ['Todos a la vez: cada uno asigna sus operarios.', '<b>Depurar ADN</b>, <b>crear dinosaurios</b>, <b>seguridad</b>, <b>cercados</b> o <b>dinero</b>.', 'Por cada dinosaurio creado: sube la expectación {ex} y también la amenaza {pe}.', 'Antes de cerrar la fase, comparen su seguridad con su amenaza <b>más el dado</b>.'] },
  { t: 'Parque', c: 4, g: 'fase4', p: ['Cada uno saca de la bolsa tantos visitantes como su expectación {ex}.', 'Cobra <b>1$ por cliente</b>. Los gamberros (amarillos) no pagan.', 'Ubica a los visitantes: <b>primero los gamberros</b>. Los que no caben hacen fila.', '¿Amenaza mayor que seguridad? Los dinosaurios se escapan: <b>−1 punto por devorado</b>.', '<b>1 punto</b> por cada cliente ubicado que sobrevive. En las de comida {co} puedes cobrar 2$ en su lugar.'] },
  { t: 'Limpieza', c: 5, g: 'fase5', p: ['Nuevo orden de turno: empieza quien tiene <b>menos puntos</b>.', 'Mercado: descarta la fila de 2$, corre todo hacia lo barato y rellena.', 'Destapa las recetas que falten.', 'Vuelven operarios y científicos. Los visitantes, a la bolsa.', '¿Queda <b>un solo objetivo</b> sin reclamar? La partida terminó: a contar puntos.'] }];
const CAMPOS = [['pts', 'Puntos en el marcador', 10], ['atr', 'Puntos impresos en atracciones', 0], ['d1', 'Dinosaurios iniciales (×1)', 1], ['d2', 'Herbívoros (×2)', 0], ['d4', 'Pequeños carnívoros (×4)', 0], ['d7', 'Grandes carnívoros (×7)', 0], ['vac', 'Exposiciones vacías (−10)', 0], ['obj', 'Puntos de objetivos', 0], ['din', 'Dinero que sobró ($)', 0]];
const Jugar = {
  e: null,
  iniciar() {
    const v = { fase: 0, ronda: 1, hechos: [], giros: ['', ''], jug: [], am: {} }; this.e = { ...v, ...LS.leer('Partida', {}) };
    while (this.e.jug.length < 2) this.e.jug.push(this.nuevo(this.e.jug.length));
    const s = $('#jugar');
    s.addEventListener('click', e => {
      const b = e.target.closest('[data-j]'); if (!b) return; const E = this.e, i = +b.dataset.i;
      ({ fase: () => { E.fase = i; E.hechos = []; }, sig: () => { E.hechos = []; if (++E.fase > 4) { E.fase = 0; E.ronda++; } }, cero: () => { E.fase = 0; E.ronda = 1; E.hechos = []; },
        mas: () => { if (E.jug.length < 4) E.jug.push(this.nuevo(E.jug.length)); }, menos: () => { if (E.jug.length > 2) E.jug.pop(); }, limpiar: () => { E.jug = E.jug.map((j, k) => ({ ...this.nuevo(k), n: j.n })); } })[b.dataset.j]?.();
      this.guardar(); const f = b.dataset.j; this.pintar(this.sub); if (['fase', 'sig'].includes(f)) $('#jugar .fase')?.scrollIntoView({ block: 'nearest' });
    });
    s.addEventListener('change', e => { const t = e.target; if (t.dataset.h) { this.e.hechos = [...s.querySelectorAll('[data-h]:checked')].map(x => +x.dataset.h); this.guardar(); } if (t.dataset.gi) { this.e.giros[t.dataset.gi] = t.value; this.guardar(); this.pintar(this.sub); } });
    s.addEventListener('input', e => { const t = e.target; if (t.dataset.am) { this.e.am[t.dataset.am] = t.type === 'checkbox' ? t.checked : t.value; this.amenaza(); } if (t.dataset.k) { this.e.jug[t.dataset.n][t.dataset.k] = t.value; this.total(); } this.guardar(); });
  },
  nuevo: k => ({ n: 'Jugador ' + (k + 1), ...Object.fromEntries(CAMPOS.map(c => [c[0], c[2]])) }),
  guardar() { LS.poner('Partida', this.e); },
  pintar(sub = '') {
    this.sub = sub = ['ronda', 'fuga', 'final'].includes(sub) ? sub : 'ronda';
    $('#jugar').innerHTML = iconos(`<h2>Durante la partida</h2><div class="seg">${[['ronda', 'La ronda'], ['fuga', '¿Se escapan?'], ['final', 'Puntos finales']].map(([k, t]) => `<button data-v="jugar" data-sub="${k}" aria-pressed="${k === sub}">${t}</button>`).join('')}</div>` + this[sub]());
    if (sub === 'fuga') this.amenaza(); if (sub === 'final') this.total();
  },
  giro(n) { return D?.cartas.find(c => c.t === 'giro' && c.n === n); },
  ronda() {
    const E = this.e, R = RONDA[E.fase], av = E.giros.map(n => this.giro(n)).filter(c => c && c.f === E.fase + 1), G = D ? D.cartas.filter(c => c.t === 'giro') : [];
    return `<div class="fases">${RONDA.map((r, i) => `<button class="f${r.c}" data-j="fase" data-i="${i}" ${i === E.fase ? 'aria-current="step"' : ''} aria-label="Fase ${i + 1}: ${r.t}">${i + 1}</button>`).join('')}</div>
    <div class="fase f${R.c}"><div class="ft"><span>Ronda ${E.ronda} · Fase ${E.fase + 1}</span><h3>${R.t}</h3></div>
    <div class="fp">${R.p.map((p, i) => `<label class="paso"><input type="checkbox" data-h="${i}" ${E.hechos.includes(i) ? 'checked' : ''}><span>${p}</span></label>`).join('')}
    ${av.map(c => `<p class="ojo"><b>Giro en juego:</b> ${esc(c.L[0][0])}</p>`).join('')}
    <div class="fila"><button data-j="sig">${E.fase < 4 ? 'Fase siguiente' : 'Empezar la ronda ' + (E.ronda + 1)}</button><button class="sec" data-g="${R.g}">Ver esta fase en detalle</button></div></div></div>
    <h3>Giros argumentales en juego</h3><p class="tenue">Elige los dos que salieron y te los recuerdo en su fase.</p>
    <div class="dos">${[0, 1].map(k => `<select data-gi="${k}" aria-label="Giro ${k + 1}"><option value="">Ninguno</option>${G.map(c => `<option ${c.n === E.giros[k] ? 'selected' : ''} ${c.n === E.giros[1 - k] ? 'disabled' : ''}>${esc(c.n)}</option>`).join('')}</select>`).join('')}</div>
    ${E.giros.map(n => this.giro(n)).filter(Boolean).map(c => `<p class="mini"><b>${esc(c.n)}.</b> ${esc(c.L[0][0])}</p>`).join('')}
    <button class="sec" data-j="cero">Volver a la ronda 1</button>`;
  },
  num: (at, v, t, min = 0) => `<label>${t}<input type="number" inputmode="numeric" min="${min}" ${at} value="${esc(v ?? '')}"></label>`,
  fuga() {
    const a = this.e.am;
    return `<p>Al final de la fase 4, cada jugador compara su seguridad con su amenaza.</p><div class="loseta calc"><div class="dos">${this.num('data-am="base"', a.base ?? 1, 'Amenaza de tu laboratorio')}${this.num('data-am="dado"', a.dado ?? 0, 'Puntos rojos del dado reservado')}${this.num('data-am="seg"', a.seg ?? 1, 'Tu nivel de seguridad')}${this.num('data-am="ext"', a.ext ?? 0, 'Seguridad extra de esta ronda')}</div>
    <label class="paso"><input type="checkbox" data-am="caz" ${a.caz ? 'checked' : ''}><span>Tengo al Cazador de dinosaurios</span></label><div id="fr" aria-live="polite"></div></div>
    <p class="tenue">La seguridad extra viene del Cobertizo de mantenimiento o del Guardia de seguridad 3, si les asignaste un operario.</p>
    <h3>A quién se comen</h3><ol><li>Primero, clientes ubicados en atracciones y exposiciones. Tú eliges cuáles.</li><li>Si no alcanzan, gamberros ubicados en el parque.</li><li>Si todavía faltan, visitantes de la fila.</li></ol><p>Todos vuelven a la bolsa y pierdes 1 punto por cada uno. El marcador puede bajar de 0.</p>`;
  },
  amenaza() {
    const a = this.e.am, n = k => Math.max(0, parseInt(a[k] ?? (k === 'base' || k === 'seg' ? 1 : 0)) || 0), t = n('base') + n('dado'), s = n('seg') + n('ext'), d = Math.max(0, t - s), c = a.caz ? Math.max(0, d - 1) : d;
    $('#fr').innerHTML = `<p>Amenaza <b>${t}</b> contra seguridad <b>${s}</b></p><p class="${c ? 'mal' : 'bien'}">${c ? `Se comen a ${c} ${c > 1 ? 'visitantes' : 'visitante'}: −${c} ${c > 1 ? 'puntos' : 'punto'}` : 'Nadie es devorado'}</p>${d && !c ? '<p>El Cazador evitó el único ataque.</p>' : ''}${d ? `<p class="tenue">Te faltaron ${d} de seguridad para evitar la fuga.</p>` : ''}`;
  },
  final() {
    const J = this.e.jug;
    return `<p>Anota lo de cada uno. Los objetivos valen 6, 7 u 8 según la carta, y cada 5$ que sobran dan 1 punto.</p>
    <div class="tabla"><table class="pf"><thead><tr><th><span class="ovh">Concepto</span></th>${J.map((j, n) => `<th><input data-n="${n}" data-k="n" value="${esc(j.n)}" aria-label="Nombre del jugador ${n + 1}" maxlength="14"></th>`).join('')}</tr></thead>
    <tbody>${CAMPOS.map(([k, t]) => `<tr><th>${t}</th>${J.map((j, n) => `<td><input type="number" inputmode="numeric" data-n="${n}" data-k="${k}" value="${esc(j[k])}" aria-label="${t}, jugador ${n + 1}"></td>`).join('')}</tr>`).join('')}</tbody>
    <tfoot><tr><th>Total</th>${J.map((_, n) => `<td id="pt${n}"></td>`).join('')}</tr></tfoot></table></div><p id="gana" class="gana" aria-live="polite"></p>
    <div class="fila">${J.length < 4 ? '<button class="sec" data-j="mas">Agregar jugador</button>' : ''}${J.length > 2 ? '<button class="sec" data-j="menos">Quitar jugador</button>' : ''}<button class="sec" data-j="limpiar">Borrar números</button></div>
    <p class="tenue">El dinosaurio que viene impreso en tu tablero vale 1 punto por cada ejemplar. Una exposición vacía es una receta en tu parque sin ningún dinosaurio.</p>`;
  },
  total() {
    const J = this.e.jug, v = (j, k) => parseInt(j[k]) || 0, T = J.map(j => v(j, 'pts') + v(j, 'atr') + v(j, 'd1') + 2 * v(j, 'd2') + 4 * v(j, 'd4') + 7 * v(j, 'd7') - 10 * v(j, 'vac') + v(j, 'obj') + Math.floor(v(j, 'din') / 5));
    T.forEach((t, n) => $('#pt' + n).textContent = t);
    const M = Math.max(...T), G = J.filter((_, n) => T[n] === M), d = Math.max(...G.map(j => v(j, 'din'))), W = G.filter(j => v(j, 'din') === d);
    $('#gana').textContent = W.length > 1 ? 'Empate total, también en dinero' : `Gana ${W[0].n}${G.length > 1 ? ' por tener más dinero' : ''}`;
  }
};
