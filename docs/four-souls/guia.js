const PIE = `<h2>Sin internet</h2><p>Descarga todas las imágenes (unos 20 MB) para usar la app sin conexión.</p><button id="descargar">Descargar todo</button>
<p class="tenue">Ayuda no oficial, hecha por fans para uso personal. The Binding of Isaac: Four Souls pertenece a sus autores. Traducción propia: si hay dudas, manda la carta en inglés. Textos e imágenes: planilla comunitaria de egghorse (fssheet.com). Reglas: reglamento extendido y preguntas frecuentes de rulespal.com.</p>`;
const GUIA = `
<h2 class="tira">Guía rápida</h2>
<p><b>Gana quien controle primero 4 almas.</b> Cada turno tomas botín, compras tesoros y atacas monstruos. Se puede negociar: los ¢ se regalan o se cambian por favores, pero no se intercambian objetos ni cartas de botín.</p>

<details open><summary>Preparación</summary><ol>
<li>Baraja por separado botín, tesoros y monstruos. Deja un descarte junto a cada mazo y los ¢ a mano.</li>
<li>Tienda: 2 tesoros boca arriba. Monstruos: 2 boca arriba. Si sale un evento, va al fondo del mazo y sacas otra.</li>
<li>Cada jugador recibe un personaje al azar y su objeto inicial. El personaje empieza <b>girado</b> (desactivado); el objeto, <b>vertical</b> (cargado).</li>
<li>Cada uno toma 3 cartas de botín y 3¢.</li>
<li>Opcional: 3 almas extra al azar y 1 sala (del mazo de salas).</li>
<li>Empieza la persona más triste, o quien saque menos en el dado.</li></ol>
<p class="tenue">Para 2 personas, el reglamento propone un mini draft: miren 3 tesoros, elijan por turnos y repitan hasta que cada uno tenga 2 objetos.</p></details>

<details open><summary>Tu turno</summary>
<h3>1. Inicio</h3><ol><li>Recarga: pon verticales tu personaje y tus objetos. Aquí nadie puede responder.</li><li>Se disparan los efectos de «al comienzo de tu turno». Se puede responder.</li><li>Saquea 1. Se puede responder.</li></ol>
<h3>2. Acción, en el orden que quieras</h3><ul><li>Jugar <b>1 carta de botín</b>. Girar tu personaje suele darte otra.</li><li><b>Comprar 1 vez</b> por 10¢: un objeto de la tienda o la primera carta del mazo de tesoros.</li><li><b>Atacar 1 vez</b>: un monstruo visible o la primera carta del mazo de monstruos.</li><li>Usar habilidades ↷ y $ cuantas veces puedas.</li></ul>
<p>Comprar, atacar y terminar el turno exigen que la pila esté vacía.</p>
<h3>3. Final</h3><ol><li>Se disparan los efectos de «al final de tu turno». Se puede responder.</li><li>Descarta hasta quedar con 10 cartas de botín. Desde aquí nadie puede responder.</li><li>Si juegan con salas y murió un monstruo, puedes cambiar la sala.</li><li>Todos se curan por completo, también los muertos, y pasa el turno.</li></ol></details>

<details><summary>Atacar</summary><ol>
<li>Declara el ataque con la pila vacía. Los demás pueden responder <b>antes</b> de que elijas el objetivo.</li>
<li>Elige el objetivo. Si atacas el mazo, revela la carta y ponla sobre un espacio de monstruo. Si es un evento, se resuelve y se descarta.</li>
<li>Tira un D6. Si sacas la evasión del monstruo o más, <b>aciertas</b>: le haces tu ataque en daño. Si sacas menos, <b>fallas</b>: te hace el suyo.</li>
<li>Repite hasta que muera uno de los dos. No puedes retirarte por voluntad propia.</li></ol>
<p>El jugador activo gana las recompensas aunque otro mate al monstruo. Si tiene un icono de alma, se queda con la carta como alma.</p>
<p>Si los dos llegan a 0 a la vez, primero muere el monstruo.</p></details>

<details><summary>Morir</summary>
<p>Al llegar a 0 de vida, tu muerte va a la pila y todavía se puede prevenir. Si se resuelve, pagas la penalización:</p>
<ul><li>Destruye un objeto que no sea eterno.</li><li>Descarta 1 carta de botín.</li><li>Pierde 1¢.</li><li>Gira tu personaje y tus objetos con ↷.</li></ul>
<p>Lo que no puedas pagar, se ignora. Tus maldiciones van al descarte. Si era tu turno, termina. Solo puedes morir una vez por turno.</p></details>

<h2 class="tira">La pila</h2>
<div class="nota"><p>Imagina un montón de cartas: lo último que se pone es lo primero que ocurre. Por eso, <b>responder es actuar antes</b>.</p></div>
<ol><li>Alguien juega un botín, usa una habilidad o tira un dado. Eso va a la pila y <b>todavía no ocurre</b>.</li>
<li>Quien lo puso puede agregar más cosas. Cuando pasa, los demás pueden responder en orden de turno.</li>
<li>Si todos pasan seguidos, se resuelve <b>solo lo de arriba</b>.</li>
<li>Antes de resolver lo siguiente, todos pueden volver a responder.</li></ol>
<p><button data-v="pila">Probarlo en el simulador</button></p>

<h3>¿Se puede responder a…?</h3>
<table class="papel"><tr><th>Situación</th><th>Respuesta</th></tr>
<tr><td>Carta de botín jugada</td><td><b>Sí.</b> Va a la pila.</td></tr>
<tr><td>Habilidad ↷ o $</td><td><b>Sí.</b> El coste ya está pagado aunque la cancelen.</td></tr>
<tr><td>«Cuando…», «Cada vez que…», «Al comienzo…»</td><td><b>Sí.</b> Es una habilidad disparada.</td></tr>
<tr><td>Una tirada de dado</td><td><b>Sí.</b> Después de ver el número y antes de que se resuelva.</td></tr>
<tr><td>Daño</td><td><b>Sí.</b> Se marca recién al resolverse.</td></tr>
<tr><td>Muerte</td><td><b>Sí.</b> Se puede prevenir, pero ya no curar.</td></tr>
<tr><td>Declarar ataque o compra</td><td><b>Sí,</b> antes de que se elija el objetivo.</td></tr>
<tr><td>Efectos permanentes («Tienes +1 de ataque»)</td><td><b>No.</b> No usan la pila.</td></tr>
<tr><td>Reemplazos («en su lugar»)</td><td><b>No.</b></td></tr>
<tr><td>Pagar costes, recargar al inicio, ganar recompensas</td><td><b>No.</b></td></tr>
<tr><td>Algo que ya se está resolviendo</td><td><b>No.</b> Espera a que termine.</td></tr></table>

<h3>Dudas comunes</h3>
<details><summary>¿Con qué puedo responder en el turno de mi pareja?</summary><p>Con objetos ↷ cargados, habilidades $ que puedas pagar y tu personaje. Las cartas de botín necesitan una jugada de botín, y fuera de tu turno normalmente la consigues girando tu personaje.</p></details>
<details><summary>Fallé la tirada y voy a morir. ¿Puedo tirar una bomba?</summary><p>Sí. La bomba queda encima de la tirada o del daño y se resuelve antes. Si mata al monstruo, el ataque termina y ese daño desaparece.</p></details>
<details><summary>¿Puedo cambiar un dado para evitar un efecto de «cuando saques un 6»?</summary><p>Sí, mientras la tirada siga en la pila. Si la bajas a 5 antes de que se resuelva, el efecto del 6 no se dispara. Una vez resuelta, ya no se puede cambiar.</p></details>
<details><summary>Destruyeron el objeto que activé. ¿Pierdo la habilidad?</summary><p>No. Ya está en la pila y se resuelve igual. Para detenerla hay que cancelarla, por ejemplo con Butter Bean.</p></details>
<details><summary>¿Y si el objetivo ya no existe?</summary><p>El efecto se pierde. Los objetivos se eligen al poner la carta en la pila, no al resolverla.</p></details>
<details><summary>¿Un Butter Bean cancela a otro?</summary><p>Todo indica que sí: el segundo queda encima, cancela al primero y la carta original vuelve a tener efecto. Es la interpretación de la comunidad, no una aclaración oficial.</p></details>
<details><summary>Si muero, ¿ocurre lo que quedó en la pila?</summary><p>Sí. La pila se resuelve antes de que termine el turno, salvo las tiradas y el daño de tu ataque, que desaparecen.</p></details>
<details><summary>Se disparan varias cosas a la vez. ¿En qué orden van?</summary><p>Primero van a la pila las del juego (monstruos, salas), en el orden que elija el jugador activo. Luego las de cada jugador, en orden de turno. Recuerda que lo último en entrar se resuelve primero.</p></details>

<h2 class="tira">Glosario</h2>
<table class="papel">
<tr><td><b>Loot</b></td><td>Saquear: tomar cartas del mazo de botín</td></tr>
<tr><td><b>Steal</b></td><td>Robar: quitarle algo a otro jugador o a la tienda</td></tr>
<tr><td><b>Treasure</b></td><td>Tesoro: la primera carta del mazo de tesoros pasa a ser tu objeto</td></tr>
<tr><td><b>HP · AT · DC</b></td><td>Vida · Ataque · Evasión (número para acertar)</td></tr>
<tr><td><b>↷ / Recharge</b></td><td>Girar la carta para usarla / ponerla vertical de nuevo</td></tr>
<tr><td><b>Eternal</b></td><td>Eterno: no se puede destruir ni descartar</td></tr>
<tr><td><b>Trinket</b></td><td>Baratija: botín que se queda en juego como objeto</td></tr>
<tr><td><b>Ambush</b></td><td>Emboscada: botín que se convierte en monstruo</td></tr>
<tr><td><b>Curse</b></td><td>Maldición: la recibe un jugador hasta que muere</td></tr>
<tr><td><b>Indomitable</b></td><td>Indomable: no se puede cubrir con otro monstruo</td></tr>
<tr><td><b>Reroll (objeto)</b></td><td>Renovar: destruirlo y cambiarlo por el primer tesoro del mazo</td></tr>
<tr><td><b>Prevent / Cancel</b></td><td>Prevenir daño o muerte / Cancelar algo de la pila</td></tr>
<tr><td><b>Expand slots</b></td><td>Ampliar: hay un espacio más para tienda, monstruos o salas</td></tr></table>
${PIE}`;
