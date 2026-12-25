'use strict';
/* Guía completa por capítulos. K(imagen, pie) dibuja una carta real que se puede tocar. */
const K = (img, pie = '', hz = 0) => `<button class="mc${hz ? ' h' : ''}" data-img="${img}"><img loading="lazy" src="img/${img}.webp" alt="">${pie ? `<span>${pie}</span>` : ''}</button>`;
const Ks = (...a) => `<div class="mcs">${a.join('')}</div>`;
const IR = (id, t) => `<a class="lk" href="#guia/${id}" data-g="${id}">${t}</a>`;
const OJO = t => `<p class="ojo">${t}</p>`;
const CASA = (n, casa, of) => `<div class="fase"><h4>${n}</h4><p>${casa}</p><p class="of"><b>Regla oficial:</b> ${of}</p></div>`;
const PASOS = L => L.map(([e, a, t, d]) => `<li><div class="ord"><span><b>${e}</b>Entró</span><span class="${a ? 'ap' : 'no'}"><b>${a || '✕'}</b>${a ? 'Se aplicó' : 'No se aplicó'}</span></div><div><b>${t}</b><small>${d}</small></div></li>`).join('');
const LEER = (img, marcas) => `<div class="leer"><div class="lc"><img src="img/${img}.webp" alt="">${marcas.map((m, i) => `<i style="left:${m[0]}%;top:${m[1]}%">${i + 1}</i>`).join('')}</div><ol>${marcas.map(m => `<li>${m[2]}</li>`).join('')}</ol></div>`;

const CAPS = [
{ id: 'idea', t: 'La idea del juego', s: 'Qué hay que hacer para ganar', img: 412, h: `
<p class="gr">Eres un personaje atrapado en el sótano. Matas monstruos, juntas objetos y buscas almas. <b>Gana quien controle primero 4 almas.</b></p>
<div class="pasos"><div><b>Botín</b>Cartas de un uso: monedas, bombas, píldoras…</div><div><b>Monedas</b>Con 10¢ compras un tesoro.</div><div><b>Tesoros</b>Objetos que se quedan contigo y te hacen más fuerte.</div><div><b>Monstruos</b>Los matas con tiradas de dado y te dan recompensas.</div><div><b>Almas</b>Las sueltan los jefes. Con 4, ganas.</div></div>
<h3>Cómo se siente una partida</h3>
<p>Al principio eres débil: 2 de vida y 1 de ataque. Conviene matar monstruos chicos y juntar monedas. Con dos o tres tesoros ya puedes ir por los jefes.</p>
<p>Mientras tanto, la otra persona no se queda mirando. Puede usar cartas y objetos <b>durante tu turno</b> para ayudarte, estorbarte o cambiar tu dado. Eso es la ${IR('pila', 'pila')}, y es lo que más cuesta al principio.</p>
<p>Es un juego de todos contra todos, pero se puede ${IR('tratos', 'negociar')}. También hay un ${IR('primera', 'modo cooperativo')} y ${IR('comunidad', 'reglas caseras para 5 o más')}.</p>` },

{ id: 'mesa', t: 'La mesa', s: 'Qué es cada mazo y dónde va', img: 710, h: `
<p>Así queda la mesa al empezar. Toca cualquier carta para leerla en español.</p>
<div class="mesa">
<div class="zona"><b>Tienda</b><div><s class="dorso te">Mazo</s>${K(238)}${K(32)}</div></div>
<div class="zona"><b>Monstruos</b><div><s class="dorso mo">Mazo</s>${K(449)}${K(755)}</div></div>
<div class="zona"><b>Botín</b><div><s class="dorso bo">Mazo</s><s class="dorso va">Descarte</s></div></div>
<div class="zona"><b>Sala <em>(opcional)</em></b><div>${K(489, '', 1)}</div></div>
<div class="zona tuya"><b>Tu zona</b><div>${K(67)}${K(20)}<p>Personaje, objetos, monedas y almas, a la vista. Tu mano de botín es secreta.</p></div></div></div>
<ul><li><b>Mazo de botín:</b> de aquí tomas cartas a la mano. Es lo único que va en la mano.</li>
<li><b>Tienda:</b> 2 tesoros boca arriba, a 10¢ cada uno. También puedes comprar a ciegas la primera carta del mazo.</li>
<li><b>Monstruos:</b> 2 boca arriba. Puedes atacar a uno de ellos o a la primera carta del mazo.</li>
<li><b>Sala:</b> una carta horizontal que cambia las reglas para todos o te ofrece algo. ${IR('salas', 'Ver salas')}</li>
<li><b>Descartes:</b> cada mazo tiene el suyo, boca arriba. Cualquiera puede mirarlos.</li></ul>
${OJO('Las cartas de la tienda, los monstruos y la sala cambian en cada partida: estas son solo un ejemplo.')}` },

{ id: 'preparar', t: 'Preparar la partida', s: 'Paso a paso, para 2 personas', img: 238, h: `
<ol class="grande"><li>Baraja por separado el botín, los tesoros y los monstruos. Deja al menos 100¢ a mano.</li>
<li>Pon <b>2 tesoros</b> boca arriba: es la tienda.</li>
<li>Pon <b>2 monstruos</b> boca arriba. Si sale una carta sin vida ni ataque (un evento), va al fondo del mazo y sacas otra.</li>
<li>Reparte a cada uno <b>un personaje al azar</b> y el objeto inicial que nombra su carta.</li>
<li>El personaje empieza <b>girado</b> y el objeto inicial, <b>vertical</b>.</li>
<li>Cada uno toma <b>3 cartas de botín</b> y <b>3¢</b>.</li>
<li>Empieza la persona más triste. Si no se ponen de acuerdo, quien saque menos en el dado.</li></ol>
<h3>Para 2: saquen las cartas «3+»</h3><p>Algunas cartas tienen un icono de <b>3+ jugadores</b>. El reglamento pide retirarlas si juegan solo dos personas.</p>
<h3>Para 2: elijan objetos antes de empezar</h3>
<p>El reglamento lo propone para partidas de dos, y hace que los personajes arranquen más fuertes:</p>
<ol><li>Pongan los 3 primeros tesoros del mazo sobre la mesa.</li><li>Una persona elige uno. La otra elige entre los dos que quedan. El último va al fondo del mazo.</li><li>Repitan, y ahora elige primero la otra persona. Terminan cuando cada uno tenga <b>2 objetos</b> además del inicial.</li></ol>
<h3>Extras opcionales</h3>
<ul><li><b>Almas extra:</b> 3 al azar, boca arriba. Son metas que cualquiera puede cumplir. ${IR('almas', 'Ver almas')}</li><li><b>Salas:</b> 1 boca arriba. El reglamento sugiere agregarlas cuando ya conozcan las reglas. ${IR('salas', 'Ver salas')}</li></ul>
${OJO('Para la primera partida, jueguen sin salas ni almas extra. Son menos cosas que vigilar.')}` },

{ id: 'personaje', t: 'Tu personaje', s: 'Vida, ataque y qué es girar una carta', img: 67, h: `
${LEER(67, [[18, 63, '<b>Vida.</b> Cuánto daño aguantas. Se recupera entera al final de cada turno.'], [80, 63, '<b>Ataque.</b> El daño que haces cuando aciertas.'], [6, 73, '<b>Habilidad ↷.</b> Casi todos pueden jugar una carta de botín extra.'], [85, 91, '<b>Objeto inicial.</b> El que recibes al empezar.']])}
<h3>Cargada o girada</h3>
<div class="giro"><div><img src="img/20.webp" alt=""><b>Cargada</b><span>Vertical: se puede usar.</span></div><div><img class="g" src="img/20.webp" alt=""><b>Desactivada</b><span>Girada: ya se usó.</span></div></div>
<p>El símbolo <b>↷</b> significa «gira esta carta para hacer esto». Queda girada hasta que empieza tu próximo turno, o hasta que algo la recargue.</p>
<p>El símbolo <b>$</b> es distinto: pagas lo que dice y ocurre. Puedes repetirlo mientras te alcance, <b>aunque la carta esté girada</b>.</p>
${OJO('No gires tu personaje solo porque es tu turno. Si lo guardas, puedes jugar una carta de botín en el turno de la otra persona, por ejemplo para cancelar algo.')}
<h3>El objeto inicial</h3><p>Es <b>eterno</b>: no se puede destruir ni descartar. Por eso no lo pierdes al morir.</p>${Ks(K(20, 'El objeto de Isaac'), K(271, 'El objeto de Guppy'))}` },

{ id: 'turno', t: 'Tu turno', s: 'Inicio, acción y final', img: 20, h: `
<div class="fase"><h3>Inicio</h3><ol><li><b>Recarga.</b> Pon verticales tu personaje y tus objetos.</li><li>Ocurre lo que diga «al comienzo de tu turno».</li><li><b>Saquea 1:</b> toma una carta de botín.</li></ol></div>
<div class="fase"><h3>Acción</h3><p>En el orden que quieras, y solo si quieres:</p><ul><li>Juega <b>1 carta de botín</b>. ${IR('botin', 'Ver botín')}</li><li><b>Compra 1 vez</b> por 10¢. ${IR('tesoros', 'Ver tesoros')}</li><li><b>Ataca 1 vez.</b> ${IR('atacar', 'Ver ataque')}</li><li>Usa tus habilidades <b>↷</b> y <b>$</b> todas las veces que puedas.</li></ul></div>
<div class="fase"><h3>Final</h3><ol><li>Ocurre lo que diga «al final de tu turno».</li><li>Si tienes más de <b>10 cartas</b> de botín, descarta hasta quedar con 10.</li><li>Si juegan con salas y murió un monstruo, puedes cambiar la sala.</li><li><b>Todos se curan</b>: jugadores y monstruos.</li></ol></div>
<h3>¿Qué conviene hacer primero?</h3><p>Lo habitual es jugar botín y comprar antes de atacar. Así llegas a la pelea con el objeto nuevo, y si mueres atacando ya aprovechaste el turno: <b>morir termina tu turno</b>.</p>` },

{ id: 'botin', t: 'Cartas de botín', s: 'Monedas, bombas, píldoras, tarot…', img: 352, h: `
<p>Son las cartas de tu mano. Se juegan, hacen lo que dicen y van al descarte.</p>
<h3>¿Cuántas puedo jugar?</h3><p><b>Una por turno, en tu turno.</b> Con la ↷ de tu personaje consigues una jugada extra, y esa sirve también en el turno de otro.</p>
<h3>Qué te puede tocar</h3>
${Ks(K(197, '<b>Monedas.</b> Te dan ¢.'), K(352, '<b>Bombas.</b> Hacen daño sin tirar dados.'), K(425, '<b>Butter Bean.</b> Cancela un botín o la habilidad de un objeto.'), K(354, '<b>Baterías.</b> Recargan un objeto girado.'), K(617, '<b>Píldoras.</b> Tiras un dado: puede salir bien o mal.'), K(413, '<b>Tarot.</b> Efectos variados y potentes.'), K(411, '<b>Runas.</b> Efectos grandes, a veces para todos.'), K(382, '<b>Baratijas.</b> Se quedan en juego como objeto.'), K(490, '<b>Lost Soul.</b> Al jugarla se convierte en un alma.'))}
<h3>Casos especiales</h3><ul><li><b>Baratija</b> (Trinket): al resolverse no se descarta. Pasa a ser un objeto tuyo.</li><li><b>Emboscada</b> (Ambush): se convierte en un monstruo en un espacio que no esté siendo atacado, y el jugador activo debe hacer un ataque adicional contra él.</li><li>Matar con una bomba <b>no cuenta como ataque</b>, así que no gastas el tuyo.</li></ul>
${OJO('Las cartas de botín no se pueden regalar ni cambiar, salvo que una carta lo diga. Tampoco tienes que mostrarlas.')}` },

{ id: 'tesoros', t: 'Tienda y tesoros', s: 'Comprar y usar objetos', img: 271, h: `
<p>Los tesoros son objetos que se quedan frente a ti hasta que algo los destruya o te los roben.</p>
<h3>Comprar</h3><ol><li>En tu acción y con la pila vacía, dices que vas a comprar. Los demás pueden responder.</li><li>Eliges un objeto de la tienda <b>o la primera carta del mazo</b>, sin verla.</li><li>Pagas <b>10¢</b> y es tuyo. Puedes usarlo en ese mismo turno.</li></ol><p>El hueco de la tienda se rellena enseguida con otra carta. Normalmente compras una vez por turno.</p>
<h3>Tipos de tesoro</h3>
${Ks(K(238, '<b>Activo ↷.</b> Borde dorado. Lo giras para usarlo.'), K(32, '<b>Pasivo.</b> Borde plateado. No lo giras: funciona solo.'), K(271, '<b>Guppy.</b> Es solo una marca, pero hay cartas que premian juntar varios.'))}
<ul><li><b>De pago $:</b> también con borde dorado. Lo usas pagando, las veces que quieras.</li><li><b>De un solo uso:</b> dice «destruye esta carta» como parte de su efecto.</li></ul>
<h3>Palabras que verás</h3><ul><li><b>Destruir:</b> el objeto va al descarte.</li><li><b>Robar:</b> pasa de otro jugador, o de la tienda, a ti.</li><li><b>Renovar:</b> se destruye y se cambia por el primer tesoro del mazo.</li><li><b>Gana +1 tesoro:</b> recibes gratis el primero del mazo.</li></ul>
${OJO('Mientras está en la tienda, un objeto no hace nada. Su habilidad empieza cuando es de alguien.')}` },

{ id: 'monstruos', t: 'Monstruos', s: 'Leer la carta, tipos, eventos y maldiciones', img: 755, h: `
${LEER(755, [[9, 62, '<b>Vida.</b> El daño que hay que hacerle.'], [50, 57, '<b>Evasión.</b> Lo que debes sacar en el dado para acertarle. «4+» es 4, 5 o 6.'], [91, 62, '<b>Ataque.</b> El daño que te hace cuando fallas.'], [40, 92, '<b>Recompensa.</b> Lo que gana el jugador activo cuando muere.'], [92, 84, '<b>Alma.</b> Si tiene este icono, te quedas la carta como alma.']])}
<h3>Tipos de monstruo</h3>
${Ks(K(449, '<b>Básico.</b> Fácil, con premio chico.'), K(755, '<b>Jefe.</b> Más difícil. Da un alma.'), K(898, '<b>Jefe épico.</b> Muy difícil. Suele dar 2 almas y grandes premios.'), K(635, '<b>Maldito</b> (Cursed). Molesta a todos mientras está en juego.'), K(601, '<b>Sagrado</b> (Holy). Ayuda a todos mientras está en juego.'), K(1022, '<b>Encantado</b> (Charmed). Al morir también premia a otro jugador.'))}
<p>Los monstruos no atacan por su cuenta: solo pelean cuando alguien los ataca. Pero su texto <b>sí funciona todo el tiempo</b> mientras están boca arriba, así que léanlo en voz alta cuando salgan.</p>
<h3>Los espacios de monstruo</h3>
<ul><li>Hay 2 al empezar. Cuando uno queda vacío, se rellena con el mazo.</li><li>Si atacas el mazo, la carta nueva <b>tapa</b> a uno de los monstruos visibles. El tapado deja de estar en juego y vuelve cuando se va el de encima.</li><li>«Amplía los espacios de monstruo» significa que habrá uno más.</li><li>Un monstruo <b>indomable</b> no se puede tapar. Si va a entrar, se agrega un espacio.</li><li>El daño se mantiene durante el turno y <b>se borra al final</b>. Un jefe a medio matar vuelve a estar entero.</li></ul>
<h3>Eventos: cartas sin vida</h3>
<p>En el mazo de monstruos también hay cofres, trampas y habitaciones. No se atacan. Al salir ocurre lo que dicen y se descartan. Si salieron al rellenar un espacio, sacas otra hasta que haya un monstruo.</p>
${Ks(K(668, '<b>Bueno.</b> Un cofre con premio.'), K(684, '<b>Malo.</b> Recibes 2 de daño.'), K(778, '<b>Obligación.</b> Debes atacar más veces.'))}
<h3>Maldiciones</h3>
<p>Son eventos que se quedan. El jugador activo <b>elige a quién dársela</b>, y la sufre hasta que muera. Morir la quita.</p>${Ks(K(824, 'Pierdes vida al empezar cada turno tuyo.'), K(739, 'Descartas botín al terminar cada turno tuyo.'))}` },

{ id: 'atacar', t: 'Atacar', s: 'La pelea, con ejemplo y calculadora', img: 1022, h: `
<ol class="grande"><li><b>Avisa que atacas.</b> La pila debe estar vacía. Los demás pueden responder.</li><li><b>Elige:</b> un monstruo visible o la primera carta del mazo.</li><li><b>Tira el dado.</b> Si igualas o superas su evasión, aciertas y le haces tu ataque. Si no, te hace el suyo.</li><li><b>Repite</b> hasta que uno de los dos muera. No puedes arrepentirte.</li></ol>
<h3>Ejemplo: Isaac contra Fly</h3>
${Ks(K(67, '2 de vida, 1 de ataque'), K(449, '1 de vida, evasión 2+, 1 de ataque'))}
<div class="duelo"><p>${dadito(1)}<span>Sacas <b>1</b>. Fallas: recibes 1 de daño y te queda 1 de vida.</span></p><p>${dadito(4)}<span>Sacas <b>4</b>. Aciertas: 1 de daño, y Fly muere.</span></p><p><strong>+1¢</strong><span>Ganas la recompensa. Al final del turno te curas.</span></p></div>
<h3>¿Me conviene atacar?</h3>
<div class="calc" id="calc"><div>${[['Tu vida', 2], ['Tu ataque', 1], ['Vida del monstruo', 4], ['Evasión', 4], ['Ataque del monstruo', 1]].map(([n, v], i) => `<label>${n}<input id="k${i}" type="number" inputmode="numeric" min="${i === 3 ? 1 : i % 2 || i === 4 ? 0 : 1}" max="${i === 3 ? 6 : 20}" value="${v}"></label>`).join('')}</div><p id="kr" role="status"></p></div>
<p class="tenue">Calcula solo con los dados, sin cartas ni objetos. Viene puesto con Isaac contra Monstro.</p>
<h3>Lo que hay que saber</h3><ul><li>El <b>jugador activo</b> gana la recompensa y el alma aunque otra persona dé el golpe final.</li><li>Si los dos llegan a 0 a la vez, primero muere el monstruo: cobras y después mueres.</li><li>Si al atacar el mazo sale un evento, ocurre y se descarta.</li><li>Entre tirada y tirada todos pueden usar cartas: cambiar el dado, prevenir daño o tirar una bomba.</li><li>Atacar a otro jugador solo se puede si una carta lo permite.</li></ul>` },

{ id: 'morir', t: 'Morir', s: 'No quedas fuera, pero pagas', img: 397, h: `
<p class="gr">Morir no te elimina. Pagas una penalización y vuelves a la vida al final del turno.</p>
<h3>La penalización</h3><ol class="grande"><li>Destruye <b>1 objeto</b> que no sea eterno. Lo eliges tú.</li><li>Descarta <b>1 carta de botín</b>.</li><li>Pierde <b>1¢</b>.</li><li>Gira tu personaje y tus objetos con ↷.</li></ol>
<p>Si algo no lo tienes, no lo pagas. Las almas <b>no se pierden</b>.</p>
<ul><li>Si era tu turno, termina.</li><li>Tus maldiciones se van al descarte.</li><li>Solo puedes morir una vez por turno.</li></ul>
${OJO('Llegar a 0 de vida no es morir todavía: la muerte va a la pila. Curarte ya no sirve, pero una carta que diga «previene la muerte» sí te salva.')}` },

{ id: 'salas', t: 'Salas', s: 'Qué hacen, quién las usa y cuándo cambian', img: 489, h: `
<p class="gr">La sala es <b>el lugar donde están todos</b>. Es una carta horizontal junto a los mazos, y su texto vale mientras esté ahí.</p>
<p>Son opcionales. Se juega con <b>1 sala</b> boca arriba y no pertenece a nadie. Tampoco es un objeto.</p>
<h3>Hay dos clases de texto</h3>
${Ks(K(489, '<b>Te ofrece algo ($ o ↷).</b> Solo puede usarla <b>quien está en su turno</b>.', 1), K(717, '<b>Ocurre o funciona sola.</b> Nadie la activa: pasa cuando lo dice la carta.', 1))}
<p>Si el texto no dice a quién afecta, se refiere al jugador activo. Lo que se activa o se dispara va a la ${IR('pila', 'pila')} y se puede responder, igual que un objeto.</p>
<h3>Ejemplos</h3>
${Ks(K(474, 'Pagas 3¢ y tiras un dado. Con un 6 ganas un tesoro.', 1), K(469, 'Cambias 2 de vida por un objeto de la tienda.', 1), K(627, 'Puedes ganar un tesoro al comenzar tu turno.', 1))}
<h3>¿Cuándo cambia la sala?</h3><ol><li>Al final de un turno en el que <b>murió un monstruo</b>.</li><li>El jugador activo <b>decide</b> si la descarta o la deja.</li><li>Si la descarta, sale otra del mazo.</li></ol>
<p>Algunas se van solas, como cuando sacas 6 en Shell Game. Entonces también sale otra.</p>
<h3>Salas que se atacan</h3><p>Unas pocas tienen vida, evasión y ataque. Se atacan como un monstruo, aunque no lo son: las cartas que hablan de «monstruos» no las afectan.</p>${Ks(K(640, 'Gus: una sala que se puede atacar.', 1))}
${OJO('Si la sala te conviene, mantenla aunque mates un monstruo. Si le conviene más a la otra persona, mata algo en tu turno y cámbiala.')}` },

{ id: 'almas', t: 'Almas y victoria', s: 'Cómo se consiguen y cómo se pierden', img: 490, h: `
<p class="gr">Ganas cuando controlas almas que <b>sumen 4</b>.</p>
<h3>De dónde salen</h3>
${Ks(K(755, '<b>Jefes.</b> Matas uno en tu turno y te quedas la carta.'), K(898, '<b>Jefes épicos.</b> Muchos valen por 2.'), K(490, '<b>Lost Soul.</b> Un botín que se vuelve alma.'), K(412, '<b>Almas extra.</b> Se ganan al cumplir una meta.'))}
<h3>Almas extra</h3><p>Son 3 cartas al azar que se ponen al preparar la partida. Cada una explica su meta. Estas son algunas:</p>
${Ks(K(405, 'Tener 25¢ o más.'), K(397, 'Controlar 2 objetos Guppy.'), K(533, 'Matar el 6.º monstruo de la partida.'))}
<p>Se ganan una sola vez. Si después se destruyen, no vuelven.</p>
<h3>Cuidado</h3><ul><li>Algunas cartas <b>roban o destruyen</b> almas. Una carta de 2 almas se pierde entera.</li><li>La victoria se revisa cada vez que termina de resolverse algo de la pila.</li><li>Si dos personas llegan a la vez, hay empate.</li></ul>` },

{ id: 'pila', t: 'La pila', s: 'Responder, cancelar y en qué orden', img: 425, h: `
<p class="gr">Nada ocurre de inmediato. Lo que juegas queda <b>esperando en la pila</b>, y los demás pueden responder antes.</p>
<p>Piensa en una pila de platos: el último que pones es el primero que sacas. <b>Lo último en entrar ocurre primero.</b></p>
<h3>Ejemplo: una bomba antes de morir</h3>
<p>Atacas a un monstruo al que le queda 1 de vida. Fallas la tirada, y a ti también te queda 1. Cada carta tiene dos números: <b>cuándo entró</b> a la pila y <b>cuándo se aplicó</b>. Está ordenado por lo que ocurrió primero.</p>
<ol class="hecho">${PASOS([[4, 1, 'Butter Bean! contra The Jar', 'Tú. Giras tu personaje para jugarla y cancelas el objeto.'], [3, 0, 'The Jar', 'Tu pareja pagó 4¢ para prevenir el daño al monstruo. Se canceló.'], [2, 2, 'Bomb! contra el monstruo', 'Tú. Ahora sí funciona, y pone su daño en la pila.'], [5, 3, '1 de daño al monstruo', 'Lo hizo Bomb!. Se queda en 0 de vida.'], [6, 4, 'Muerte del monstruo', 'Ganas la recompensa y termina el ataque.'], [1, 0, '1 de daño a ti', 'Entró primero y esperaba al final. Desaparece porque el ataque terminó.']])}</ol>
<p>El daño que te mataba fue lo primero en entrar, y por eso te dio tiempo de responder.</p>
<p class="fila"><button data-ej="1">Verlo paso a paso</button><button class="sec" data-ej="2">Otro: pelea por un dado</button></p>
<h3>Cómo se juega en la práctica</h3><ol><li>Di lo que haces: «juego Bomb! contra ti».</li><li>Pregunta: <b>«¿respondes?»</b></li><li>Si dice que no, ocurre. Si responde, háganse la misma pregunta sobre esa carta.</li><li>Después de resolver cada cosa, los dos pueden volver a responder.</li></ol>
<p>Van a la pila: el botín, las habilidades ↷ y $, los efectos de «cuando…», los dados, el daño y las muertes. No van: los efectos que siempre están activos ni los costes que pagas.</p>
<p class="fila"><button data-v="pila">Abrir el simulador</button><button class="sec" data-g="rapida">¿Se puede responder a…?</button></p>` },

{ id: 'tratos', t: 'Tratos y casos raros', s: 'Negociar, mazos vacíos y otras dudas', img: 197, h: `
<h3>Negociar</h3><p>Puedes ofrecer <b>monedas</b> a cambio de casi cualquier favor: «te doy 3¢ si no cambias mi dado». Los dos tienen que estar de acuerdo.</p><p><b>No</b> se pueden intercambiar objetos ni cartas de botín.</p>
<h3>Se acabó un mazo</h3><p>Baraja su descarte y úsalo como mazo nuevo.</p>
<h3>No me alcanza</h3><p>Si una carta te hace <b>perder</b> más de lo que tienes, pierdes lo que haya. Si te pide <b>pagar</b> y no te alcanza, no puedes hacerlo.</p>
<h3>El dado</h3><p>Aunque lo suban o lo bajen, el resultado nunca es menor que 1 ni mayor que 6.</p>
<h3>Una carta tapada</h3><p>No está en juego: ni molesta ni se puede atacar. Al destaparse vuelve como si fuera nueva.</p>
<h3>Varias cosas a la vez</h3><p>Las del juego van primero a la pila, en el orden que elija el jugador activo. Después, las de cada jugador en orden de turno.</p>
<p>${IR('rapida', 'Hay más dudas resueltas en la guía rápida')}</p>` },

{ id: 'primera', t: 'Tu primera partida', s: 'Un turno completo, consejos y cooperativo', img: 403, h: `
<h3>Un turno de ejemplo</h3><p>Juegas con Isaac y tienes 3¢.</p>
<ol class="grande"><li><b>Recargas</b> todo y <b>saqueas 1</b>. Te sale A Dime!!, que da 10¢.</li><li>La juegas y preguntas «¿respondes?». Tu pareja dice que no. Ahora tienes <b>13¢</b>.</li><li>Dices que compras. Eliges Sack of Pennies de la tienda, pagas 10¢ y te quedan <b>3¢</b>.</li><li>Giras Sack of Pennies: «gana 1¢». Tienes <b>4¢</b>.</li><li>Atacas a Fly. Sacas un 1: recibes 1 de daño, pero también <b>recargas Sack of Pennies</b>, porque lo dice su texto.</li><li>Vuelves a tirar y sacas un 4. Fly muere y ganas su 1¢: <b>5¢</b>. Entra otro monstruo en su lugar.</li><li>Giras Sack of Pennies otra vez: <b>6¢</b>. Terminas el turno y todos se curan.</li></ol>
${Ks(K(329), K(238), K(449))}
<h3>Consejos para empezar</h3><ul><li>Mira la tienda antes de gastar. Un objeto que se usa cada turno vale más cuanto antes lo tengas.</li><li>Ataca al mazo solo si aguantas una sorpresa.</li><li>Guarda una respuesta para cuando la otra persona vaya por su 4.ª alma.</li><li>Lean en voz alta cada carta nueva que entra a la mesa.</li></ul>
<h3>Modo cooperativo</h3><p>Si prefieren jugar en el mismo equipo:</p><ul><li>Cada persona maneja <b>2 personajes</b>, cada uno con su mano y sus monedas.</li><li>Un dado de 8 caras es el reloj y empieza en 8. Baja 1 al final de cada ronda y cada vez que un personaje muere en el turno de un personaje.</li><li>Ganan si reúnen <b>4 almas</b> antes de que llegue a 0. En difícil son 6, y en ultra difícil, 8.</li><li>No se usan las almas extra, y los personajes no pueden pasarse monedas.</li></ul>` },
{ id: 'comunidad', t: 'Reglas de la comunidad', s: 'Reglas caseras para 5 o más jugadores', img: 529, h: `
<p class="gr">Con 5 o más personas, una partida puede durar <b>2 o 3 horas</b> y se espera mucho entre turnos. Estas reglas caseras buscan acortarla.</p>
${OJO('No son oficiales. Vienen de un resumen de lo que juega la comunidad y no pudimos confirmar cada una en su fuente. Acuerden cuáles usar antes de empezar.')}
<h3>Terminar antes</h3>
${CASA('Ganar con 3 almas', 'Gana quien llegue primero a 3.', 'Se gana con 4.')}
${CASA('Todas las almas extra en juego', 'Se ponen todas, no solo 3. Algunos grupos dejan que más de una persona gane la misma.', 'Se usan 3 al azar y cada una se gana una vez.')}
${CASA('Muerte súbita', 'Cuando alguien llega a 2 almas, pongan un dado de 8 caras en 8. Baja 1 cada vez que empieza un turno de esa persona. Al llegar a 0, gana quien tenga más almas. Si hay empate, siguen solo los empatados y gana el primero que consiga otra alma.', 'No existe. El dado de 8 se usa como reloj solo en el modo cooperativo.')}
<h3>Más ritmo</h3>
${CASA('Más espacios en la mesa', 'Empiecen con 3 a 5 espacios de tienda y 3 a 5 de monstruos.', '2 y 2.')}
${CASA('Los monstruos no se curan', 'Conservan el daño de un turno a otro, así que otra persona puede rematarlos. Los jugadores sí se curan.', 'Todos se curan al final de cada turno.')}
${CASA('Más monedas', 'Sumen 25¢ por cada jugador sobre 4: 125¢ para 5 y 150¢ para 6. Sirven fichas o dados.', 'Al menos 100¢, así que esto no rompe ninguna regla.')}
${CASA('Sin cartas de 1¢', 'Saquen las cartas de 1¢ del mazo de botín.', 'Se juega con ellas, aunque el reglamento anima a probar otras mezclas de mazo.')}
<h3>Por equipos</h3><p>Va bien con 6 personas, en tres parejas:</p>
<ul><li><b>Asientos:</b> cada pareja se sienta frente a frente, para que los turnos se alternen: A1, B1, C1, A2, B2, C2.</li><li><b>Recarga compartida:</b> cuando empieza el turno de tu pareja, tú también recargas tu personaje y tus objetos.</li><li><b>Combate conjunto:</b> si tu pareja muere peleando y tú sigues con vida, debes continuar la pelea. Si ganas, la recompensa es del jugador activo.</li></ul>
<p>La variante no aclara cuántas almas necesita cada equipo ni si se suman. Decídanlo antes de empezar.</p>
<h3>Con 7 o más</h3><p>Lo más recomendado es <b>armar dos mesas</b>, por ejemplo de 3 y 4. Con tanta gente respondiendo, la ${IR('pila', 'pila')} se vuelve un caos.</p>
<h3>Por dónde empezar</h3><p>Nuestra sugerencia para 5 o 6: <b>3 espacios</b> de tienda, <b>3</b> de monstruos y las monedas extra. Si tienen poco tiempo, jueguen a <b>3 almas</b>. Mejor no sumar todo a la vez: 3 almas con todas las almas extra puede terminar demasiado rápido.</p>` },
];

function dadito(v) { const P = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[v] || []; return `<svg class="dado" viewBox="0 0 40 40" role="img" aria-label="Dado: ${v}"><rect x="2" y="2" width="36" height="36" rx="8"/>${P.map(i => `<circle cx="${10 + i % 3 * 10}" cy="${10 + Math.floor(i / 3) * 10}" r="3.6"/>`).join('')}</svg>`; }

/* Probabilidad de lograr los aciertos necesarios antes de los fallos que te matan. */
function chance(vida, at, mv, ev, mat) {
  if (at <= 0) return 0; if (mat <= 0) return ev > 6 ? 0 : 1;
  const h = Math.ceil(mv / at), m = Math.ceil(vida / mat), p = (7 - Math.max(1, ev)) / 6; let s = 0, c = 1;
  for (let k = 0; k < m; k++) { s += c * p ** h * (1 - p) ** k; c = c * (h + k) / (k + 1); } return s;
}
const Guia = {
  html(sub) {
    const i = CAPS.findIndex(c => c.id === sub), seg = `<div class="seg"><button data-g="" aria-pressed="${sub !== 'rapida'}">Cómo se juega</button><button data-g="rapida" aria-pressed="${sub === 'rapida'}">Guía rápida</button></div>`;
    if (sub === 'rapida') return seg + GUIA;
    if (i < 0) return `${seg}<h2 class="tira">Cómo se juega</h2><p class="intro">¿Nunca han jugado? Lean en orden hasta «Morir». Lo demás pueden consultarlo durante la partida.</p>
      <div class="caps">${CAPS.map((c, n) => `<button class="cap" data-g="${c.id}"><span class="foto" style="background-image:url(img/${c.img}.webp)"></span><b>${c.t}</b><small>${c.s}</small></button>`).join('')}</div>${PIE}`;
    const c = CAPS[i], a = CAPS[i - 1], s = CAPS[i + 1];
    return `<button class="sec volver" data-g="">‹ Todos los capítulos</button><article class="papel cuerpo"><h2 class="tira">${c.t}</h2>${c.h}</article>
      <div class="sig">${a ? `<button class="sec" data-g="${a.id}">‹&nbsp;${a.t}</button>` : '<span></span>'}${s ? `<button data-g="${s.id}">${s.t}&nbsp;›</button>` : ''}</div>`;
  },
  calc() {
    const v = [0, 1, 2, 3, 4].map(i => document.querySelector('#k' + i)); if (!v[0]) return; const n = v.map(x => parseInt(x.value)), r = document.querySelector('#kr');
    if (n.some((x, i) => !(x >= +v[i].min && x <= +v[i].max))) { r.textContent = 'Completa los cinco números. La evasión va de 1 a 6.'; return; }
    const p = Math.round(chance(...n) * 100); r.innerHTML = `<b>${p}%</b><span class="bar"><i style="width:${p}%"></i></span><span>${p >= 70 ? 'Buena pelea.' : p >= 45 ? 'Es casi una moneda al aire.' : 'Arriesgado: busca ayuda antes de atacar.'}</span>`;
  }
};
