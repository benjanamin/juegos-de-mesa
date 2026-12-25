'use strict';
/* Guía completa por capítulos. {az} {ro} {vi} {ve} {ma} {am} son los ADN; {co} {pa} {cm} los tipos de atracción; {ex} {pv} {pe} {op} {ce} los demás iconos. */
const K = (img, pie = '') => `<button class="mc" data-img="${img}"><img loading="lazy" src="img/${img}.webp" alt="">${pie ? `<span>${pie}</span>` : ''}</button>`;
const Ks = (...a) => `<div class="mcs">${a.join('')}</div>`, KA = (...a) => `<div class="mcs an">${a.join('')}</div>`;
const IR = (id, t) => `<a class="lk" href="#guia/${id}" data-g="${id}">${t}</a>`;
const OJO = t => `<p class="ojo">${t}</p>`;
const EJ = (t, h) => `<div class="ej"><h4>${t}</h4>${h}</div>`;
const LEER = (img, m, alto = '') => `<div class="leer ${alto}"><div class="lc"><img src="img/${img}.webp" alt="">${m.map((x, i) => `<i style="left:${x[0]}%;top:${x[1]}%">${i + 1}</i>`).join('')}</div><ol>${m.map(x => `<li>${x[2]}</li>`).join('')}</ol></div>`;

const CAPS = [
{ id: 'idea', t: 'La idea del juego', s: 'Qué hay que hacer para ganar', h: `
<p class="gr">Diriges un parque de dinosaurios. Los creas con ADN, atraes visitantes y evitas que se los coman. <b>Gana quien tenga más puntos al final.</b></p>
<ol><li><b>Consigues ADN y recetas</b> con tus científicos.</li><li><b>Compras</b> especialistas, atracciones y mejoras.</li><li><b>Creas dinosaurios</b> con tus operarios.</li><li><b>Llegan los visitantes:</b> pagan entrada y dan puntos… si sobreviven.</li></ol>
<p>Eso es una ronda. Se repite hasta que solo queda un objetivo sin cumplir.</p>
<h3>El equilibrio del juego</h3>
<p>Cada dinosaurio sube dos cosas a la vez:</p>
<ul><li>{ex} <b>Expectación:</b> vienen más visitantes, o sea más dinero y más puntos.</li><li>{pe} <b>Amenaza:</b> si supera a tu seguridad, se escapan y devoran visitantes.</li></ul>
<p>Por eso hay que gastar en seguridad al mismo ritmo que se crean dinosaurios.</p>
<h3>De dónde salen los puntos</h3>
<table><tr><th>Cada ronda</th><td>1 por cada cliente ubicado que sobrevive</td></tr><tr><th>Al final</th><td>Lo que valen tus dinosaurios y atracciones, los objetivos y el dinero que sobra</td></tr></table>
<p>Se empieza con 10 puntos. ${IR('final', 'Ver el final de la partida')}</p>` },

{ id: 'iconos', t: 'Los iconos', s: 'Qué significa cada dibujo', h: `
<h3>ADN</h3>
<table><tr><th>Básico</th><td>{az} azul · {ro} rosa · {vi} violeta</td></tr><tr><th>Mejorado</th><td>{ve} verde · {ma} rojo · {am} amarillo</td></tr></table>
<p>El básico tiene borde blanco. El mejorado tiene borde negro y es más difícil de conseguir. En inglés son <i lang="en">basic</i> y <i lang="en">advanced</i>.</p>
<h3>Parque</h3>
<table><tr><td>{ex}</td><td><b>Expectación.</b> Cuántos visitantes sacas de la bolsa cada ronda. Máximo 20.</td></tr>
<tr><td>{pv}</td><td><b>Puntos de victoria.</b></td></tr>
<tr><td>{pe}</td><td><b>Amenaza.</b> Cada punto rojo suma 1. Aparece en los dinosaurios y en los dados.</td></tr>
<tr><td>{op}</td><td><b>Operario.</b> Con un signo + ganas uno. Con ×2, la casilla pide dos.</td></tr>
<tr><td>{ce}</td><td><b>Cercado.</b> En un dado, amplía gratis un cercado.</td></tr></table>
<h3>Atracciones</h3>
<table><tr><td>{co}</td><td><b>Comida</b> <span lang="en">(food)</span></td></tr><tr><td>{cm}</td><td><b>Complementos</b> <span lang="en">(merchandise)</span></td></tr><tr><td>{pa}</td><td><b>Paseo</b> <span lang="en">(ride)</span></td></tr></table>
<h3>Visitantes</h3><p>Los <b>clientes</b> son dorados: pagan y dan puntos. Los <b>gamberros</b> son amarillos: no pagan, no dan puntos y ocupan lugar.</p>
<h3>El 3+ y el 4+</h3><p>Es el mínimo de jugadores para usar esa loseta. Entre dos, saquen todas las que tengan ese icono.</p>` },

{ id: 'preparar', t: 'Preparar la partida', s: 'Paso a paso, con lo que cambia entre dos', h: `
<h3>En el centro de la mesa</h3>
<ol><li>Pongan los tres tableros comunes: investigación, mercado y marcadores.</li>
<li>Metan en la bolsa los <b>70 clientes y 10 gamberros</b>.</li>
<li><b>Dados de ADN:</b> 2 por jugador más 1, al azar. Entre dos son <b>5 dados</b>.</li>
<li><b>Entre dos, saquen las losetas marcadas 3+ y 4+.</b> Entre tres, solo las 4+.</li>
<li>Barajen especialistas, atracciones y mejoras. Pongan 4 de cada uno en el mercado, en las filas de 2$, 3$, 4$ y 5$. Las atracciones se ordenan: la más cara en la fila de 5$ y la más barata en la de 2$.</li>
<li>Pongan en su sitio las dos mejoras especiales: Investigación de dinosaurios II y Depuración de ADN II.</li>
<li>Separen las recetas en 3 pilas (herbívoros, pequeños carnívoros y grandes carnívoros), barajen y destapen la primera de cada una.</li>
<li><b>Objetivos:</b> elijan un mazo (partida corta, normal o larga) y revelen uno más que los jugadores. Entre dos son <b>3 objetivos</b>.</li>
<li><b>Giros argumentales:</b> revelen 2. Si se contradicen, cambien el segundo.</li></ol>
<h3>Cada jugador</h3>
<ol><li>Un tablero de laboratorio, a la izquierda, y uno de parque, a la derecha.</li>
<li>9 operarios: <b>4 disponibles</b>, 4 en reserva y 1 en el orden de turno. Y 3 científicos: 1, 2 y 3.</li>
<li>Cubos de límite en <b>4</b> para cada ADN básico y en <b>2</b> para cada mejorado.</li>
<li>Cubos de cantidad en <b>1</b> para cada básico y en <b>0</b> para cada mejorado.</li>
<li>1 dinosaurio en el cercado que viene impreso en el parque.</li>
<li>Expectación, amenaza y seguridad en <b>1</b>. Puntos en <b>10</b>.</li>
<li>Dinero: <b>15$</b> para quien empieza, 16$ para el siguiente, y así.</li></ol>
<p>Empieza la última persona que extrajo ADN de un mosquito atrapado en ámbar. Si nadie lo ha hecho, la última que visitó un parque temático.</p>
<h3>Para la primera partida</h3><p>El reglamento recomienda estos tres objetivos y este giro:</p>${Ks(K('es94', '12 muestras de ADN'), K('es96', '3 mejoras'), K('es99', 'Expectación 10'), K('es57', 'Giro: gamberros atrasados'))}` },

{ id: 'tableros', t: 'Tus dos tableros', s: 'El laboratorio y el parque, por partes', h: `
<h3>El laboratorio</h3>
${LEER('lab', [[18.500, 55, '<b>Capacidad criónica.</b> Un tubo por cada ADN. Tu cubo marca cuánto tienes; el cubo negro, tu límite. Lo que pase del límite se pierde.'], [47, 41, '<b>Depuración de ADN I.</b> 1 operario convierte dos básicos en un mejorado.'], [67, 41, '<b>Investigación de dinosaurios I.</b> Crea un dinosaurio con 1 operario y otro más con 2 operarios.'], [47, 63, '<b>Instrumental.</b> Amplía un cercado o sube la seguridad, pagando. Es ilimitado: cabe cualquier cantidad de operarios.'], [47, 86, '<b>Capital de riesgo.</b> Un operario por casilla: 3$, 2$ y 1$.'], [67, 75, '<b>En construcción.</b> Aquí van tus primeras mejoras.'], [80, 55, '<b>Nivel de amenaza.</b>'], [87, 55, '<b>Nivel de seguridad.</b> La moneda del lado es lo que cuesta subir <b>hasta</b> ese nivel.']])}
${EJ('Cómo leer el coste de la seguridad', '<p>Estás en 6 y quieres llegar a 7. El 7 está en la zona de 4$: pagas 4$.</p><table class="niv"><tr><th>Subir a</th><td>2</td><td>3–4</td><td>5–6</td><td>7–8</td><td>9 o más</td></tr><tr><th>Cuesta</th><td>1$</td><td>2$</td><td>3$</td><td>4$</td><td>5$</td></tr></table>')}
<p>Si pasas de 10 en amenaza o seguridad, usa la ficha «+10» y vuelve a empezar desde 1.</p>
<h3>El parque</h3>
${LEER('parque', [[14, 9, '<b>Exposición inicial.</b> Tu primera especie ya viene impresa. Cada jugador tiene una distinta.'], [37.500, 10, '<b>Su cercado.</b> Cabe 1 dinosaurio hasta que lo amplíes.'], [15, 33, '<b>Sombreros.</b> Una atracción gratis, con lugar para 1 visitante.'], [7, 45, '<b>Entrada.</b> Aquí hacen fila los que no caben. No dan puntos.'], [66, 38, '<b>Zonas libres.</b> Una atracción ocupa 1 zona; una receta de dinosaurio, 2.']])}
<p>Hay 16 zonas y 3 ya vienen ocupadas.</p>` },

{ id: 'fase1', t: 'Fase 1: Investigación', s: 'Científicos, dados, recetas y límites', c: 1, h: `
<p>Se tiran todos los dados. Después, por turnos, cada uno coloca <b>un científico</b>, hasta completar 3 turnos por persona. En cada casilla cabe uno solo.</p>
<p>El número del científico es su nivel: el 3 vale más que el 1.</p>
${LEER('fase1', [[40, 12.500, '<b>Dados de ADN.</b> El científico va en el hexágono debajo del dado.'], [47.500, 41, '<b>Recetas.</b> El número es el nivel mínimo del científico: 1, 2 o 3.'], [84, 58, '<b>Capacidad criónica.</b> Sube tus límites. Hay 6 lugares.'], [66, 89, '<b>Pasar.</b> El científico se convierte en operario por esta ronda.'], [94.500, 14, '<b>Casilla de amenaza.</b> Aquí termina un dado que nadie tomó.']])}
<h3>Tomar un dado</h3><p>Ganas los símbolos del dado <b>multiplicados</b> por el nivel del científico. Lo que no cabe en tu límite se pierde.</p>
${EJ('Ejemplo', '<p>El dado muestra 2 ADN azules {az}{az} y usas el científico 2: serían 4. Si solo tienes espacio para 3, ganas 3.</p>')}
<p>Dos caras son especiales: {ce} amplía un cercado y {op} te da un operario de tu reserva. Piden el <b>científico 3</b> y no se multiplican.</p>
<h3>Tomar una receta</h3><p>Pon la loseta de inmediato en tu parque: ocupa 2 zonas libres. Todavía no tienes dinosaurios, solo el permiso para crearlos. ${IR('dinosaurios', 'Ver dinosaurios')}</p>
${OJO('Una receta sin ningún dinosaurio al final de la partida <b>resta 10 puntos</b>.')}
<h3>Subir la capacidad</h3><p>Repartes el nivel del científico entre los límites que quieras. Con el 3 puedes subir 1 en tres tubos distintos. No ganas ADN, solo espacio.</p>
<h3>Al terminar</h3><p>De los dados que nadie tomó, el que tenga más puntos rojos {pe} pasa a la casilla de amenaza. Sumará a la amenaza de <b>todos</b> en la fase 4. Si se tomaron todos los dados, no se suma nada.</p>` },

{ id: 'fase2', t: 'Fase 2: Mercado', s: 'Comprar especialistas, atracciones y mejoras', c: 2, h: `
<p>Por turnos, una acción cada uno, hasta completar <b>2 acciones por persona</b>.</p>
${LEER('fase2', [[92, 10, '<b>Filas de 2$ a 5$.</b> El precio depende de la fila en que está el artículo.'], [59, 37, '<b>Investigación de dinosaurios II.</b> Siempre disponible, por 3$.'], [59, 85, '<b>Depuración de ADN II.</b> Siempre disponible, por 5$.'], [20, 56, '<b>Pilas.</b> Mejoras, atracciones y especialistas, boca abajo.']], 'alto')}
<table><tr><th>Contratar</th><td>Un especialista. Pagas el precio de su fila. Máximo 3. ${IR('especialistas', 'Ver')}</td></tr>
<tr><th>Construir</th><td>Una atracción. Pagas el precio impreso <b>más</b> el de su fila. ${IR('atracciones', 'Ver')}</td></tr>
<tr><th>Mejorar</th><td>Una mejora de laboratorio. Pagas el precio de su fila. ${IR('mejoras', 'Ver')}</td></tr>
<tr><th>Comprar ADN</th><td>Pagas, eliges el ADN y descartas 1 artículo de esa misma fila.</td></tr>
<tr><th>Pasar</th><td>Ganas 2$.</td></tr></table>
<h3>Precio del ADN</h3><table><tr><th>2$</th><td>2 básicos</td></tr><tr><th>3$</th><td>3 básicos</td></tr><tr><th>4$</th><td>1 mejorado</td></tr><tr><th>5$</th><td>2 mejorados</td></tr></table>
${EJ('Ejemplo: una atracción', '<p>Limonadasaurio tiene impreso 5$ y está en la fila de 3$. Pagas <b>8$</b>.</p>')}
<p>Comprar ADN también sirve para estorbar: descartas de esa fila algo que quería la otra persona. Las dos mejoras especiales no se pueden descartar.</p>` },

{ id: 'fase3', t: 'Fase 3: Laboratorio', s: 'Operarios: crear, ampliar y asegurar', c: 3, h: `
<p>Todos juegan a la vez, cada uno en su laboratorio. Pones operarios en las casillas y haces lo que dicen, en el orden que quieras.</p>
<ul><li>Cada casilla se usa <b>una vez por ronda</b>, salvo que diga «ilimitado».</li><li>Lleva 1 operario, salvo que diga ×2.</li><li>Un científico que pasó en la fase 1 cuenta como operario.</li></ul>
<h3>Depurar ADN</h3><p>Gastas dos básicos distintos y obtienes un mejorado:</p>
<table><tr><td>{az} + {vi}</td><td>→ {ve}</td></tr><tr><td>{ro} + {az}</td><td>→ {ma}</td></tr><tr><td>{vi} + {ro}</td><td>→ {am}</td></tr></table>
<h3>Crear un dinosaurio</h3><p>Necesitas la receta en tu parque, el ADN que pide y espacio en su cercado. Pon el dinosaurio y sube {ex} expectación y {pe} amenaza lo que indique la loseta. ${IR('dinosaurios', 'Ver dinosaurios')}</p>
<h3>Subir la seguridad</h3><p>Pagas lo que marca la moneda del nivel al que llegas. Algunas mejoras lo hacen gratis o con descuento.</p>
<h3>Ampliar un cercado</h3><p>Pagas la <b>capacidad nueva</b>: 2$ para tener lugar para 2, 3$ para 3 y 4$ para 4, que es el máximo.</p>
<h3>Conseguir dinero</h3><p>Las tres casillas de Capital de riesgo dan 3$, 2$ y 1$.</p>
${OJO('Antes de terminar, mira el dado de la casilla de amenaza. Tu seguridad tiene que alcanzar a tu amenaza <b>más los puntos rojos de ese dado</b>.')}` },

{ id: 'fase4', t: 'Fase 4: Parque', s: 'Visitantes, fugas y puntos', c: 4, h: `
<h3>1. Llegan los visitantes</h3><p>Saca de la bolsa, sin mirar, tantos como tu expectación {ex}. Cobra <b>1$ por cada cliente</b>. Los gamberros no pagan.</p>
<h3>2. Los ubicas</h3><p>Los <b>gamberros van primero</b> y ocupan lugar. Después, los clientes. Hay lugar en:</p>
<ul><li>las atracciones: tantos como casillas de visitante tengan impresas;</li><li>las exposiciones: tantos como <b>dinosaurios haya en ese momento</b>.</li></ul><p>Quien no cabe se queda en la fila de la entrada y no da puntos.</p>
<h3>3. ¿Se escapan?</h3><p>Suma tu amenaza y los puntos rojos del dado reservado. Compáralo con tu seguridad:</p>
<table><tr><th>Seguridad igual o mayor</th><td>No pasa nada.</td></tr><tr><th>Seguridad menor</th><td>Los dinosaurios se comen tantos visitantes como la diferencia. Pierdes 1 punto por cada uno.</td></tr></table>
<p>Tú eliges a quién, pero <b>los clientes caen antes que los gamberros</b>, y los de adentro antes que los de la fila.</p>
${EJ('Ejemplo', '<p>Tienes 3 herbívoros y 2 carnívoros: 3 + 4 = amenaza 7. El dado reservado tiene 3 puntos rojos: total 10. Con seguridad 8, faltan 2: se comen a 2 clientes y pierdes 2 puntos.</p>')}
<p><button data-v="jugar" data-sub="fuga">Calcular si se escapan</button></p>
<h3>4. Puntos</h3><p>Ganas <b>1 punto por cada cliente ubicado que sobrevivió</b>. En las atracciones de comida {co} eliges, cliente por cliente: 1 punto o 2$.</p>` },

{ id: 'fase5', t: 'Fase 5: Limpieza', s: 'Dejar todo listo para otra ronda', c: 5, h: `
<ol><li><b>Orden de turno.</b> Empieza quien tiene menos puntos. En un empate se mantiene el orden que ya tenían.</li>
<li><b>Mercado.</b> Descarten lo que quede en la fila de 2$. Corran todo hacia lo más barato y rellenen. Las atracciones ya no se ordenan por precio.</li>
<li><b>Recetas.</b> Destapen la primera de cada pila, si hace falta.</li>
<li><b>Operarios y científicos.</b> Cada uno recupera los suyos.</li>
<li><b>Visitantes.</b> Todos vuelven a la bolsa.</li>
<li><b>Giros argumentales.</b> Resuelvan los que digan «al final de cada ronda».</li></ol>
${OJO('Como empieza quien va perdiendo, ir un punto atrás puede convenir: eliges dado y receta antes que la otra persona.')}` },

{ id: 'dinosaurios', t: 'Dinosaurios y cercados', s: 'Leer una receta y cuidar el cupo', h: `
${LEER('es102', [[6, 16, '<b>Receta.</b> El ADN que gastas <b>cada vez</b> que creas uno.'], [8.500, 63, '<b>Expectación.</b> Lo que sube por cada uno.'], [16.500, 63, '<b>Puntos al final</b> por cada dinosaurio en el cercado.'], [24, 82, '<b>Amenaza.</b> Un punto rojo es 1.'], [36, 24, '<b>Visitantes.</b> Cabe uno por cada dinosaurio que tengas aquí.'], [58, 45, '<b>Cercado.</b> Empieza con lugar para 1.']])}
<table><tr><th></th><th>Científico</th><th>{ex}</th><th>{pv}</th><th>{pe}</th></tr><tr><th>Inicial</th><td>—</td><td>1</td><td>1</td><td>1</td></tr><tr><th>Herbívoro</th><td>1, 2 o 3</td><td>2</td><td>2</td><td>1</td></tr><tr><th>Pequeño carnívoro</th><td>2 o 3</td><td>2</td><td>4</td><td>2</td></tr><tr><th>Gran carnívoro</th><td>3</td><td>3</td><td>7</td><td>2</td></tr></table>
<p>Tu especie inicial también se puede crear: pide <b>2 ADN básicos cualesquiera</b>, y es la más barata.</p>
<h3>Los cercados</h3><p>Cuando amplías, pones la loseta de cercado que corresponde sobre la mitad derecha. Hay una de dos caras, para 2 y para 3, y otra para 4.</p>${Ks(K('es87', 'Para 2; al reverso, para 3'), K('es88', 'Para 4, el máximo'))}
${OJO('Al final, cada exposición vacía resta 10 puntos. No tomes una receta en las últimas rondas si no vas a alcanzar a crear al menos uno.')}` },

{ id: 'atracciones', t: 'Atracciones', s: 'Comida, complementos y paseo', h: `
${LEER('es22', [[20, 21, '<b>Tipo.</b> Comida {co}, complementos {cm} o paseo {pa}.'], [11, 68, '<b>Precio impreso.</b> Súmale el de la fila del mercado.'], [82, 62, '<b>Visitantes.</b> Cuántos caben cada ronda.'], [30, 68, '<b>Estrella.</b> Los puntos que da al final, si los tiene.']], 'alto')}
<table><tr><th>{co} Comida</th><td>Por cada cliente eliges: 1 punto o 2$.</td></tr><tr><th>{cm} Complementos</th><td>Pocos visitantes o ninguno, pero más puntos al final.</td></tr><tr><th>{pa} Paseo</th><td>Lugar para visitantes y, a veces, puntos al final.</td></tr></table>
<p>Cada una ocupa 1 zona del parque.</p>${Ks(K('es26', 'Limonadasaurio, de comida'), K('es27', 'Fotos, de complementos'), K('es30', 'Noria, de paseo'))}` },

{ id: 'mejoras', t: 'Mejoras de laboratorio', s: 'Dónde se ponen y cuáles son verdes', h: `
<p>Al comprarla, la pones en tu laboratorio, en un espacio «en construcción». Sus casillas se usan en la fase 3, ya en esa misma ronda.</p>
<h3>Si no queda espacio</h3><p>La pones encima de otra. La de abajo se queda ahí, pero deja de funcionar.</p>
<h3>Las verdes</h3><p>El texto con fondo verde es distinto: se aplica <b>una sola vez, al comprarla</b>, y no lleva operarios.</p>${Ks(K('es7', 'Sala de descanso'), K('es3', 'Cobertizo: parte verde y casilla'))}
<h3>Las dos especiales</h3><p>Siempre están a la venta y van encima de su versión I. No se pueden poner en otro sitio.</p>${Ks(K('es63', '3$: hasta 3 dinosaurios por ronda'), K('es64', '5$: hasta 3 depuraciones por ronda'))}` },

{ id: 'especialistas', t: 'Especialistas', s: 'Tu forma de ganar operarios', h: `
<p>Se quedan contigo a la derecha del laboratorio y ayudan toda la partida.</p>
<ul><li><b>El operario con un signo +:</b> al contratarlo, pasa 1 operario de tu reserva a los disponibles. Es la forma principal de tener más.</li><li><b>Máximo 3.</b> Si contratas otro, despides a uno: esa carta sale del juego y pierdes su habilidad <b>y sus operarios</b>.</li></ul>
<h3>«Aunque esté llena»</h3><p>Algunos ponen 1 cliente extra en una atracción sin lugar. Ese cliente también da su punto.</p>${Ks(K('es70', 'Jefe de cocina'), K('es79', 'Gerente de RR. HH.'), K('es69', 'Guardia de seguridad'))}
<p><button class="sec" data-v="buscar">Ver todos en el buscador</button></p>` },

{ id: 'final', t: 'Objetivos, giros y final', s: 'Cuándo termina y cómo se cuentan los puntos', h: `
<h3>Objetivos</h3><p>En cuanto cumples uno, <b>en cualquier momento</b>, pones una ficha tuya encima. Vale 6 puntos (corta), 7 (normal) u 8 (larga), que se suman al final.</p>
<p>Ya nadie más puede reclamarlo, salvo quienes lo cumplan al mismo tiempo: esos también ponen su ficha y ganan los mismos puntos.</p>
<h3>Giros argumentales</h3><p>Son dos reglas extra que valen para todos durante toda la partida. Los que dicen «al final de cada ronda» se resuelven en la ${IR("fase5", "limpieza")}.</p>${Ks(K('es94', 'Un objetivo'), K('es60', 'Un giro'))}
<h3>Cuándo termina</h3><p>Cuando queda <b>un solo objetivo sin reclamar</b>. Se termina la ronda en curso y se cuentan los puntos. Entre dos hay 3 objetivos, así que termina al cumplirse el segundo.</p>
<h3>Los puntos finales</h3>
<table><tr><th>Marcador</th><td>Lo que juntaste durante la partida</td></tr><tr><th>Atracciones</th><td>La estrella impresa en cada una</td></tr><tr><th>Exposiciones</th><td>Puntos de la loseta × dinosaurios. <b>−10 si está vacía</b></td></tr><tr><th>Objetivos</th><td>6, 7 u 8 cada uno</td></tr><tr><th>Dinero</th><td>1 punto por cada 5$</td></tr></table>
<p>Si empatan, gana quien tenga más dinero.</p><p><button data-v="jugar" data-sub="final">Contar los puntos</button></p>` },

{ id: 'olvidos', t: 'Lo que más se olvida', s: 'Repaso rápido y consejos', h: `
<ul><li>El dado reservado suma amenaza a <b>todos</b>, no solo a quien va primero.</li>
<li>Las atracciones cuestan el precio impreso <b>más</b> la fila. Especialistas y mejoras, solo la fila.</li>
<li>Después de comprar ADN hay que descartar un artículo de esa fila.</li>
<li>Pasar en el mercado da 2$. Pasar en investigación convierte al científico en operario.</li>
<li>Los gamberros se ubican primero y no dan puntos, pero son los últimos en ser devorados.</li>
<li>El lugar para visitantes en una exposición es la cantidad de dinosaurios, no el tamaño del cercado.</li>
<li>Los símbolos del dado se multiplican por el nivel del científico. Las caras {ce} y {op}, no.</li>
<li>Una receta sin dinosaurios resta 10 puntos al final.</li></ul>
<h3>Consejos para empezar</h3>
<ul><li>Contraten pronto un especialista con operario: rinde todas las rondas.</li><li>Miren los objetivos desde la primera ronda. Cumplirlos es lo que termina la partida.</li><li>Si van a crear un carnívoro, calculen antes la seguridad: suma 2 de amenaza.</li></ul>` },

{ id: 'solitario', t: 'Solitario y variantes', s: 'Para jugar una persona, o cambiar la dificultad', h: `
<p>Se juegan <b>7 rondas</b> con las reglas normales y estos cambios.</p>
<h3>Preparación</h3><ul><li>5 dados al azar. En la bolsa, 22 clientes y 3 gamberros.</li><li>Baraja las 16 cartas de solitario y saca 10. Elige 7 como objetivos. Las otras 9 forman el mazo de la IA.</li><li>Los giros argumentales son opcionales.</li></ul>
<h3>Cada ronda</h3><ol><li>Después de tirar los dados, revela una carta de la IA. Los iconos de abajo dicen qué dados, receta, atracción, mejora y especialista se retiran.</li><li>Los clientes devorados <b>salen del juego</b>: no vuelven a la bolsa.</li><li>En la limpieza puedes puntuar los objetivos que hayas cumplido. Si no puntúas ninguno, descarta uno.</li></ol>
${Ks(K('ens5_1', 'Toca la carta para verla en español'))}
<table><tr><th>Ronda</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr><tr><th>Puntos</th><td>10</td><td>10</td><td>7</td><td>5</td><td>3</td><td>2</td><td>1</td></tr></table>
<p>Al final se suman atracciones, exposiciones y dinero como siempre, y <b>10 puntos extra</b> si nunca descartaste un objetivo. Para lograrlo, cumple exactamente uno por ronda.</p>
<h3>Variantes del reglamento</h3><ul><li><b>Sistemas predecibles:</b> sin giros argumentales.</li><li><b>Amenaza caótica:</b> en la fase 4 se vuelve a tirar el dado reservado, y vale la amenaza que salga.</li></ul>` },

{ id: 'glosario', t: 'Diccionario del tablero', s: 'Lo que dice en inglés y qué significa', h: `
<p>Los textos de los tableros, por si tu copia está en inglés. Las cartas están en el buscador.</p>
${[['Fase 1', [['Research', 'Investigación'], ['Available DNA', 'ADN disponible'], ['Threat level', 'Nivel de amenaza'], ['Increase cold storage', 'Incrementar capacidad criónica'], ['Pass', 'Pasar'], ['Herbivore', 'Herbívoro'], ['Small carnivore', 'Pequeño carnívoro'], ['Large carnivore', 'Gran carnívoro']]],
['Fase 2', [['Market', 'Mercado'], ['Gain any 2 basic DNA', 'Obtienes 2 ADN básicos a elección'], ['Then discard 1 item from $2 row', 'Después descarta 1 artículo de la fila de 2$'], ['Market stacks', 'Pilas del mercado'], ['Lab upgrade', 'Mejora de laboratorio'], ['Specialist', 'Especialista']]],
['Laboratorio', [['Cold storage', 'Capacidad criónica'], ['Basic / Advanced', 'Básico / Mejorado'], ['DNA Refinement', 'Depuración de ADN'], ['Dino Research', 'Investigación de dinosaurios'], ['Tool Bench', 'Instrumental'], ['Upgrade paddock capacity', 'Ampliar un cercado'], ['Unlimited', 'Ilimitado'], ['Venture Capital', 'Capital de riesgo'], ['Collect money from the bank', 'Obtener dinero de la banca'], ['Under construction', 'En construcción'], ['Security level', 'Nivel de seguridad']]],
['Parque y marcadores', [['Turn order', 'Orden de turno'], ['Excitement level', 'Nivel de expectación'], ['Victory points (VP)', 'Puntos de victoria'], ['Hats', 'Sombreros'], ['Visitors', 'Visitantes'], ['Patrons', 'Clientes'], ['Hooligans', 'Gamberros'], ['Paddock', 'Cercado'], ['Exhibit', 'Exposición'], ['Zone', 'Zona']]],
['Palabras de las cartas', [['Workers', 'Operarios'], ['Scientists', 'Científicos'], ['Objective', 'Objetivo'], ['Short / Medium / Long game', 'Partida corta / normal / larga'], ['Plot twist', 'Giro argumental'], ['Cleanup phase', 'Fase de limpieza'], ['Round', 'Ronda'], ['Hire / Fire', 'Contratar / Despedir'], ['Refine', 'Depurar'], ['Rarity', 'Rareza: básico o mejorado']]]].map(([t, L]) => `<h3>${t}</h3><table>${L.map(([a, b]) => `<tr><th lang="en">${a}</th><td>${b}</td></tr>`).join('')}</table>`).join('')}` }
];

const Guia = {
  imagenes: ['lab', 'parque', 'fase1', 'fase2'].map(x => x + '.webp'),
  html(s) {
    const i = CAPS.findIndex(c => c.id === s), c = CAPS[i];
    if (!c) return `<h2>Cómo se juega</h2><p>Lean los primeros cuatro capítulos antes de empezar y tengan abierto «Jugar» durante la partida.</p>
      <div class="caps">${CAPS.map((c, i) => `<button class="cap${c.c ? ' f' + c.c : ''}" data-num="${i + 1}" data-g="${c.id}"><span><b>${c.t}</b><small>${c.s}</small></span></button>`).join('')}</div>
      <h3>Usarla sin internet</h3><p>Guarda todas las cartas en este teléfono (unos 10 MB).</p><button id="descargar">Descargar todo</button>
      <p class="tenue">Ayuda no oficial, hecha por fans. Dinosaur Island es de Pandasaurus Games; diseño de Jonathan Gilmour y Brian Lewis, ilustraciones de Kwanchai Moriya.</p>`;
    const a = CAPS[i - 1], b = CAPS[i + 1];
    return `<p class="volver"><button class="sec" data-g="">‹ Todos los capítulos</button></p><article class="cuerpo${c.c ? ' f' + c.c : ''}"><h2>${c.t}</h2>${c.h}</article>
      <div class="sig">${a ? `<button class="sec" data-g="${a.id}">‹ ${a.t}</button>` : '<span></span>'}${b ? `<button data-g="${b.id}">${b.t} ›</button>` : ''}</div>`;
  }
};
