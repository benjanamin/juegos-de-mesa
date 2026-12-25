"""Todas las cartas y losetas: textos en español e inglés. Aquí se corrigen las traducciones.
es / en = imágenes extraídas de cada versión (ver scripts/extraer.py)."""
C = []
def c(t, n, e, es, en, L, x=(), **k):
    C.append(dict(n=n, e=e, t=t, L=[list(l) for l in L], x=list(x), es=['es/%s' % i for i in es], en=['en/%s' % i for i in en], **k))

# ---------- Mejoras de laboratorio ----------
# h = casillas de operarios
def mej(n, e, es, en, L, h, x=(), **k): c('mejora', n, e, es, en, L, x, h=h, **k)
U1, U2 = '1 operario', '2 operarios'
SEG = ('Incrementar en 1 tu nivel de seguridad (sin coste).', 'Increase your security level by 1 (at no cost).')
mej('Cámara de duplicación', 'Duplication Chamber', [0], [81], [('Repetir la acción de otra mejora de tu laboratorio (que no sea verde).', 'Repeat the action of another (non-green) lab upgrade in your lab.')], [U2],
    ['Cuesta 2 operarios, pero permite repetir una acción cuya casilla ya está ocupada; por ejemplo, crear otro dinosaurio.'])
mej('Instrumental mejorado', 'Better Tool Bench', [1, 11], [71, 74], [('Ampliar 1 cercado (capacidad +1) o incrementar en 1 el nivel de seguridad (con descuento).', 'Upgrade paddock capacity or increase security level by 1 (at a discount).')], ['1 operario: pagas 2$ menos', '1 operario: pagas 1$ menos'],
    ['Pagas el coste normal menos el descuento de la casilla. Ejemplo del reglamento: subir la seguridad de 6 a 7 cuesta 4$; con la casilla de −2, solo 2$.'])
mej('Seguridad de dinosaurios', 'Dino Security', [2, 4], [72, 75], [SEG], [U1, U2])
mej('Cobertizo de mantenimiento', 'Groundskeeper Shack', [3, 5], [73, 84], [('Verde, una sola vez: ' + SEG[0][0].lower() + SEG[0][1:], SEG[1]), ('Obtener +1 en tu nivel de seguridad durante esta ronda.', 'Treat your security level as +1 for this round.')], [U1],
    ['La parte verde se aplica una vez, al comprarla. La otra se usa cada ronda con 1 operario y dura solo esa ronda.'])
mej('Investigación intensiva', 'Intensive Research', [6, 13, 113, 116], [69, 80, 17, 18], [('Conseguir 1 muestra de ADN mejorado cualquiera.', 'Gain any 1 advanced DNA.')], [U1, U2])
mej('Sala de descanso', 'Break Room', [7, 16], [68, 79], [('Verde, una sola vez: puedes contratar a 1 especialista adicional.', 'You may hire 1 additional specialist.')], [],
    ['Tu máximo de especialistas sube de 3 a 4. No es un especialista gratis: lo contratas y pagas como siempre.', 'No lleva operarios.'])
mej('Transmutador', 'Transmogrifier', [8, 9, 118, 119], [70, 76, 21, 22], [('Intercambia 1|2 muestras de ADN por 1|2 muestras distintas de ADN de la misma rareza.', 'Exchange 1|2 DNA for 1|2 other DNA of the same rarity.')], [U1],
    ['Básico por básico o mejorado por mejorado. Nunca básico por mejorado: para eso está la depuración.'])
mej('Oficina de seguridad', 'Security Office', [10, 117], [77, 23], [('En esta ronda, devuelve a la bolsa hasta 2 gamberros y extrae la misma cantidad de visitantes nuevos.', 'Return up to 2 hooligans to the bag and draw that many new visitors this round.')], [U1, U1],
    ['Asignas el operario en la fase 3 y lo aprovechas en la fase 4, cuando salen los visitantes.'])
mej('Equipo de laboratorio', 'Lab Equipment', [12, 114], [83, 19], [('Conseguir 2 muestras de ADN básico cualesquiera.', 'Gain any 2 basic DNA.')], [U1, U1])
mej('Atracción mejorada', 'Ride Improvement', [14, 115], [78, 20], [('Puntuar 2 puntos de victoria por los clientes en 1 atracción cualquiera durante esta ronda.', 'Score 2x VPs for patrons at any 1 attraction this round.')], [U2],
    ['El texto en inglés es más claro: cada cliente de esa atracción vale el doble esta ronda, o sea 2 puntos en lugar de 1.', 'Vale para cualquier atracción, no solo para las de paseo.'])
mej('Gabinete de restauración', 'Renovation Committee', [15, 120], [82, 24], [('Ampliar 1 cercado (capacidad +1), sin coste.', 'Upgrade paddock capacity by 1 (at no cost).')], [U1, U2])
mej('Investigación de dinosaurios II', 'Dino Research II', [63], [25], [('Crear 1 dinosaurio.', 'Create 1 dinosaur.')], [U1, U1, U1],
    ['Siempre está a la venta en el tablero de mercado: cuesta 3$.', 'Se pone encima de «Investigación de dinosaurios I» y no puede ir en otro sitio.', 'Cada casilla crea un dinosaurio: pagas el ADN de su receta y necesitas espacio en el cercado.'])
mej('Depuración de ADN II', 'DNA Refinement II', [64], [15], [('Depurar ADN: {az}+{vi} → {ve} · {ro}+{az} → {ma} · {vi}+{ro} → {am}', 'Refine DNA.')], [U1, U1, U1],
    ['Siempre está a la venta en el tablero de mercado: cuesta 5$.', 'Se pone encima de «Depuración de ADN I» y no puede ir en otro sitio.', 'Cada casilla hace una sola conversión: gastas dos básicos y obtienes un mejorado.'])

# ---------- Atracciones: es, en, nombre, inglés, coste, puntos, visitantes, tipo, jugadores ----------
for es, en, n, e, m, pv, v, k, j in [
 (17,48,'Globos','Balloons',9,4,1,'cm',0),(18,60,'Dinosaurio Chips','Dinosaur Fryland',5,0,2,'co',0),(19,56,'Montaña rusa de madera','Wooden Coaster',4,1,2,'pa',0),
 (20,66,'Raptor Nuggets','Raptor Nuggets',9,1,3,'co',0),(21,64,'Saurio Khan','Hyper Coaster',7,1,3,'pa',0),(22,61,'Regalos','Gift Shop',7,3,1,'cm',0),
 (23,53,'Súper montaña rusa','Giga Coaster',9,2,3,'pa',0),(24,57,'Gafas de sol','Sunglasses',3,2,0,'cm',0),(25,55,'Postales','Postcards',3,2,0,'cm',0),
 (26,59,'Limonadasaurio','Lemonadasarus',5,0,2,'co',0),(27,50,'Fotos','Photos',11,6,0,'cm',0),(28,47,'La parrilla alegre','Clever Grill',11,0,4,'co',0),
 (29,52,'Torbellino jurásico','Jurassic Whirled',3,0,2,'pa',0),(30,51,'Noria','Ferris Wheel',9,0,4,'pa',0),(31,54,'Frankfurt Lab','Genesplice Dogs',5,0,2,'co',0),
 (32,58,'Rex Mex','Rex Mex',3,0,1,'co',0),(33,49,'Tazas locas','Teacup Ride',1,0,1,'pa',0),(34,65,'Helados','Ice Cream',3,0,1,'co',0),
 (35,62,'Casa de la risa','Fun House',1,0,1,'pa',0),(36,46,'Indumentarias','Costumes',5,3,0,'cm',0),(37,63,'ADNachos','DNAchos',7,0,3,'co',0),
 (38,67,'Puesto de primeros auxilios','First Aid Station',9,3,2,'cm',0),(121,42,'Chupitos','Shotglasses',5,3,0,'cm',3),(122,43,'Dinos de peluche','Stuffed Dinos',9,5,0,'cm',3),
 (123,44,'Montaña rusa infantil','Junior Coaster',4,1,2,'pa',3),(124,45,'Dino Burgers','Dino Burgers',7,0,3,'co',3),(125,40,'Troncos de agua','Log Flume',7,2,2,'pa',4),
 (126,41,'Paseo safari','Safari Ride',3,0,2,'pa',4),(127,38,'Camisetas','T-Shirts',7,4,0,'cm',4),(128,39,'Cerdo Jurásico','Jurassic Pork',5,0,2,'co',4)]:
    c('atraccion', n, e, [es], [en], [], m=m, pv=pv, v=v, k=k, j=j)

# ---------- Dinosaurios (los nombres son iguales en ambas versiones) ----------
for g, filas in {
 'h': [(132,'Triceratops','ro vi ma'),(131,'Brachiosaurus','az ro am'),(130,'Ankylosaurus','az vi ve'),(129,'Pachycephalosaurus','ro vi ve'),(133,'Stegosaurus','az ro ve'),(134,'Brontosaurus','az vi ma'),(135,'Plateosaurus','ro vi am')],
 'p': [(102,'Velociraptor','az ro vi vi am'),(103,'Compsognathus','az ro ve am'),(104,'Ceratosaurus','ro vi ve ma'),(105,'Utahraptor','az vi ma am'),(106,'Pteranodon','az az ro vi ma')],
 'g': [(107,'Giganotosaurus','az vi ma ma am'),(108,'Tyrannosaurus Rex','az ro ve ve ma'),(109,'Spinosaurus','ro vi ve am am'),(110,'Saurophaganax','vi vi ve ma am'),(111,'Allosaurus','az ro ve ma am')]}.items():
    for es, n, r in filas:
        ex, pv, pe, cl = {'h': (2,2,1,'Herbívoro'), 'p': (2,4,2,'Pequeño carnívoro'), 'g': (3,7,2,'Gran carnívoro')}[g]
        c('dino', n, n, [es], [], [], g=g, cl=cl, r=r.split(), ex=ex, pv=pv, pe=pe)

# ---------- Cercados ----------
c('cercado', 'Cercado para 2 o 3', 'Paddock x2 / x3', [87], [12], [], ['Una cara es para 2 dinosaurios y la otra para 3.', 'Ampliar de 1 a 2 cuesta 2$; de 2 a 3, otros 3$: siempre pagas la capacidad nueva.'])
c('cercado', 'Cercado para 4', 'Paddock x4', [88], [13], [], ['Es la capacidad máxima. Ampliar de 3 a 4 cuesta 4$.'])

# ---------- Especialistas. o = operarios que aporta ----------
def esp(es, en, n, e, L, o=0, x=()): c('especialista', n, e, [es], ['s4_%d' % en], [L] if L else [], x, o=o)
ATR = lambda k, i: (f'Cada ronda, puedes ubicar a 1 cliente en una atracción de {k} (aunque esté llena) para anotarte 1 punto de victoria.', f'You may place 1 patron at a {i} attraction (even if full) each round to score 1 VP.')
esp(65,13,'Científico veterano','Senior Scientist',('Al iniciar cada ronda, obtienes 1 muestra de ADN mejorado de cualquier tipo.','Gain any 1 advanced DNA at the start of each round.'))
esp(66,20,'Diseñador de atracciones','Ride Designer',ATR('paseo','ride'),1,['Es un lugar extra: sirve para un cliente que se quedaría en la fila.'])
esp(67,11,'Arquitecto','Builder',('Utilizando el instrumental, al ampliar un cercado puedes mejorar su capacidad en +2, pagando solo la segunda ampliación.','You may upgrade paddock capacity by 2 (paying the second cost) instead of by 1 at the Tool Bench.'),1,['Por ejemplo, de 1 a 3 pagas solo 3$, en lugar de 2$ + 3$.'])
esp(68,2,'Científico novel','Junior Scientist',('Al iniciar cada ronda, obtienes 2 muestras de ADN básico.','Gain any 2 basic DNA at the start of each round.'),1)
esp(69,4,'Guardia de seguridad','Security Guard',('Cada ronda, devuelve a la bolsa hasta 3 gamberros; seguidamente, extrae la misma cantidad de nuevos visitantes.','Return up to 3 hooligans to the bag each round, then draw that many new visitors.'))
esp(70,5,'Jefe de cocina','Chef',ATR('comida','food'),1,['Es un lugar extra: sirve para un cliente que se quedaría en la fila.'])
esp(71,8,'Líder sindical','Union Boss',('Contrata a tu siguiente especialista sin coste. Solo puedes utilizar esta habilidad una vez.','Hire your next specialist at no cost. You may only use this ability once.'),1)
esp(72,3,'Jefe de laboratorio','Lab Manager',('Una vez por ronda, incrementa en 1 el límite de tu capacidad criónica de un solo tipo de ADN.','Once per round, increase your cold storage limits by 1 for a single DNA type.'),1,['Sube el límite, no la cantidad de ADN que tienes.'])
esp(73,10,'Diseñadora de laboratorio','Lab Designer',('Puedes colocar en esta carta 1 mejora de laboratorio.','You may place 1 lab upgrade on this card.'),1,['Es un espacio extra para una mejora, además de los 6 de tu laboratorio.'])
esp(74,14,'Científica loca','Mad Scientist',('Una vez por ronda, si consigues ADN durante la fase de investigación, obtienes 1 muestra adicional de ADN básico.','Once per round, if you gain DNA during the Research Phase, gain any 1 additional basic DNA.'))
esp(75,15,'Operario polifacético','Jack of All Trades',('Una vez por ronda, puedes asignar un operario como un científico n.º 2.','Once per round, you may assign a worker as a #2 scientist.'),0,['Ese operario ya no estará disponible en la fase 3 de esta ronda.'])
esp(76,1,'Relaciones públicas','PR Guy',('Cada ronda, extrae de la bolsa 3 visitantes adicionales; seguidamente, devuelve a la bolsa 2 de ellos cualesquiera.','Draw 3 extra visitors each round, then return any 2 to the bag.'),0,['Te quedas con un visitante más y, de paso, puedes deshacerte de gamberros.'])
esp(77,0,'Guardia de seguridad 2','Security Guard 2',('Cada ronda, recauda 1$ hasta de 2 gamberros de tu parque.','Collect $1 each for up to 2 hooligans in your park each round.'),1,['Es 1$ por cada gamberro, máximo 2$.'])
esp(78,18,'Guardia de seguridad 3','Security Guard 3',('Puedes asignar un operario a esta carta para obtener +1 en tu nivel de seguridad durante la ronda.','You may assign a worker to this card to treat your security level as +1 for the round.'),1)
esp(79,19,'Gerente de RR. HH.','HR Manager',None,2,['No tiene otra habilidad: solo aporta 2 operarios.'])
esp(80,16,'Dependiente','Merchandiser',ATR('complementos','merchandise'),1,['Es un lugar extra. Muchas atracciones de complementos no reciben visitantes, y con esta carta sí pueden.'])
esp(81,21,'Jefe de ventas','Sales Manager',('Al iniciar cada ronda, o bien puedes comprar 2 muestras de ADN básico por 2$, o bien 1 muestra de ADN mejorado por 2$.','At the start of each round, you may buy either 2 basic DNA for $2 or 1 advanced DNA for $2.'),0,['En el mercado, 1 mejorado cuesta 4$ y gasta una acción. Aquí cuesta la mitad y no gasta acción.'])
esp(82,7,'Programadora','Computer Programmer',('Una vez por ronda, cuando otro jugador asigna un científico a investigar ADN, obtienes el mismo tipo y la misma cantidad de ADN.','Once per round, when another player assigns a scientist to research DNA, gain the same type and number of DNA.'))
esp(83,9,'Informante','Insider',('Una vez por partida, puedes escoger cualquier artículo del mercado de los que están boca abajo y ponerlo en juego por 4$ (más el coste adicional de las atracciones).','Once per game, you may search for any one face-down marketplace item and put it into play for $4 (plus additional cost for attractions).'),1,['Miras una pila del mercado y eliges: especialista, mejora o atracción.'])
esp(84,6,'Becaria','Intern',('Cada ronda, puedes colocar 1 cliente en esta carta para anotarte 1 punto de victoria.','You may place 1 patron on this card each round to score 1 VP.'),0,['Es un lugar extra: sirve para un cliente que se quedaría en la fila.'])
esp(85,12,'Cazador de dinosaurios','Dino Hunter',('Cada ronda, en tu parque es devorado un visitante menos.','One less visitor is eaten in your park each round.'),1,['La ayuda «¿Se escapan?» de esta web lo tiene en cuenta.'])
esp(86,17,'Teórica del caos','Chaos Theorist',('Retira del juego a tu científico n.º 1. Al finalizar cada ronda, vuelves a lanzar 1 dado cualquiera de ADN que no haya sido reclamado y recibes el correspondiente beneficio.','Remove your #1 scientist from the game. At the end of each round, reroll any 1 unclaimed DNA die and gain the benefit.'))

# ---------- Giros argumentales. f = fase en la que hay que recordarlo ----------
def giro(es, en, n, a, b, f, x=()): c('giro', n, 'Plot Twist', [es], ['s1_%d' % en], [(a, b)], x, f=f)
giro(52,6,'Regalo de ADN mejorado','Al final de cada ronda, cada jugador obtiene 1 muestra cualquiera de ADN mejorado.','Each player gains any 1 advanced DNA at the end of each round.',5)
giro(53,4,'Mercado veloz','Al reponer el mercado, descarta los artículos de las filas de 2$ y de 3$.','Discard items in the $2 and $3 rows when refreshing the market.',5,['Lo normal es descartar solo la fila de 2$.'])
giro(54,9,'Más dados','Añade 2 dados de ADN a la reserva de dados. En una partida de 4 jugadores, añade solo 1 dado.','Add 2 DNA dice to the dice pool. (In a 4-player game, add 1.)',1,['Entre 2 personas se juega con 7 dados en lugar de 5.'])
giro(55,8,'El frío emociona','Una vez por ronda, cada jugador puede incrementar en 1 su nivel de expectación si asigna un científico a incrementar la capacidad criónica.','Once per round, each player may increase their excitement level by 1 if they assign a scientist to increase cold storage limits.',1)
giro(56,0,'Más capacidad criónica','Al final de cada ronda, cada jugador puede incrementar en 1 la capacidad criónica de un único tipo de ADN.','Each player may increase cold storage limits by 1 for a single DNA type at the end of each round.',5)
giro(57,7,'Gamberros atrasados','Al iniciar la partida, la bolsa no contiene gamberros. Introduce 5 gamberros en la bolsa al final de la ronda 1, y 5 más al final de la ronda 2.','There are no hooligans in the bag to begin the game. Add 5 hooligans at the end of round 1, and 5 more at the end of round 2.',5,['El reglamento lo recomienda para la primera partida.'])
giro(58,5,'Un operario más','Cada jugador empieza la partida con 5 operarios, en lugar de 4.','Each player starts the game with 5 workers, instead of 4.',0)
giro(59,10,'Bonificación a elegir','Al final de cada ronda, cada jugador elige una de las siguientes bonificaciones, sin coste: incrementar en 1 el nivel de seguridad; ampliar un cercado (capacidad +1) u obtener 2 muestras de cualquier ADN básico.','At the end of each round, each player chooses one of the following bonuses at no cost: increase security level by 1, upgrade paddock capacity by 1, or gain any 2 basic DNA.',5)
giro(60,3,'Un especialista más','Cada jugador puede contratar 1 especialista adicional durante la partida.','Each player may hire 1 additional specialist during the game.',2,['El máximo pasa de 3 a 4.'])
giro(61,1,'Un solo especialista','Cada jugador solo puede contratar 1 especialista durante la partida. Los especialistas no pueden ser despedidos.','Each player may only hire 1 specialist during the game. Specialists cannot be fired.',2)
giro(62,2,'Dados con premio','Cada vez que se reclama un dado de ADN, ese jugador recauda también 2$.','Each time a DNA die is claimed, that player also collects $2.',1)

# ---------- Objetivos ----------
ESPN = 'Tu especie inicial es la que viene impresa en tu parque: esa no cuenta.'
SINM = '«Sin modificadores»: no cuentan los puntos extra de efectos como «Atracción mejorada».'
ZON = 'Tu parque tiene 16 zonas; 3 vienen ocupadas. Cada exposición de dinosaurio ocupa 2 y cada atracción, 1.'
def obj(d, es, en, n, a, b, x=()):
    pv, cl, h = {'c': (6,'corta','s2_%d'), 'm': (7,'normal','s0_%d'), 'l': (8,'larga','s3_%d')}[d]
    c('objetivo', n, 'Objective', [es], [h % en], [(a, b)], x, d=cl, pv=0 if es == 98 else pv)
CR = lambda n: (f'{n} dinosaurios en una ronda', f'Crear {n} dinosaurios en una sola ronda. Las especies iniciales no cuentan.', f'Create {n} dinosaurs in a single round. Do not count starting dinosaur species.', [ESPN])
ES_ = lambda n: (f'{n} especies distintas', f'Crear dinosaurios de {n} especies diferentes. Las especies iniciales no cuentan.', f'Create dinosaurs of {n} different species. Do not count starting dinosaur species.', [ESPN, 'Hay que crear al menos un dinosaurio de cada especie: tener solo la receta no basta.'])
DI = lambda n: (f'{n} dinosaurios', f'Tener {n} dinosaurios en tu parque.', f'Have {n} dinosaurs in your park.')
EX = lambda n: (f'Expectación {n}', f'Alcanzar un nivel de expectación de {n}.', f'Reach an excitement level of {n}.')
SE = lambda n: (f'Seguridad {n}', f'Alcanzar un nivel de seguridad de {n}.', f'Reach a security level of {n}.')
ME = lambda n: (f'{n} mejoras', f'Comprar {n} mejoras de laboratorio.', f'Buy {n} lab upgrades.')
AD = lambda n: (f'{n} muestras de ADN', f'Tener {n} muestras de ADN criogenizadas.', f'Have {n} DNA in cold storage.', ['Suma todos los tipos de ADN que tienes guardados.'])
RE = lambda n: (f'{n}$ de clientes', f'Recaudar {n}$ de clientes en una sola ronda.', f'Earn ${n} from patrons in a single round.')
PE = lambda n: (f'{n} puntos en exposiciones', f'Conseguir {n} puntos de victoria de exposiciones de dinosaurios en una sola ronda.', f'Earn {n} VPs from dinosaur exhibits in a single round.', ['Cuentan los clientes que sobreviven junto a los dinosaurios, a 1 punto cada uno.'])
PC = lambda n: (f'{n} puntos de clientes', f'Conseguir {n} puntos de victoria (sin modificadores) de clientes en una sola ronda.', f'Earn {n} VPs (without modifiers) from patrons in a single round.', [SINM])
A3 = lambda k, i: (f'3 atracciones de {k}', f'Construir 3 atracciones de {k} en tu parque.', f'Build 3 {i} attractions in your park.')
for d, es, en, f in [
 ('m',39,11,ES_(3)),('m',40,9,EX(15)),('m',41,12,PE(7)),('m',42,10,PC(8)),
 ('m',43,7,('Subasta secreta','Preparación: coloquen 6 dinos en esta carta. En cada fase de limpieza, todos los jugadores revelan simultáneamente una cantidad de dinero y la depositan aquí (identifiquen cada pila con su ficha de corporación); luego, retiren 1 dino. Cuando no queden dinos, el jugador que haya depositado más dinero se queda con esta carta.','SETUP: Place 6 dinosaurs on this card. During each Cleanup Phase, all players simultaneously reveal an amount of money to add to this card. (Mark players’ piles with corporation tokens.) Then remove 1 dinosaur. When there are no dinosaurs left, the player with the most money on this card claims it.',['Dura 6 rondas. El dinero que pones se acumula en tu pila.'])),
 ('m',44,4,SE(10)),('m',45,0,CR(3)),('m',46,5,('Casi todo el parque','Ocupar todas las zonas de tu parque, excepto 4.','Fill all but 4 zones in your park.',[ZON])),('m',47,3,DI(9)),('m',48,6,ME(4)),
 ('m',49,1,('Una atracción de cada tipo','Construir 1 atracción de cada tipo (comida, complementos, paseo) en tu parque.','Build 1 attraction of each type (food, merchandise, rides) in your park.')),('m',50,2,AD(15)),('m',51,8,RE(12)),
 ('c',89,6,PE(5)),('c',90,5,ES_(2)),('c',91,9,('7 operarios','Tener 7 operarios.','Have 7 workers.',['Empiezas con 4. Casi todos los demás llegan con los especialistas; también hay una cara de dado que da 1.'])),
 ('c',92,10,('4 atracciones','Construir 4 atracciones en tu parque.','Build 4 attractions in your park.')),
 ('c',93,3,('6 puntos en atracciones','Conseguir 6 puntos de victoria (sin modificadores) de atracciones en una sola ronda.','Earn 6 VPs (without modifiers) from attractions in a single round.',[SINM])),
 ('c',94,11,AD(12)),('c',95,12,CR(2)),('c',96,0,ME(3)),('c',97,1,DI(6)),
 ('c',98,8,('Cuenta atrás de gamberros','Preparación: coloca 5 gamberros en esta carta. Durante cada fase de limpieza, introduce un gamberro de esta carta en la bolsa. Retira del juego esta carta cuando no le queden gamberros.','Setup: Place 5 hooligans on this card. During each Cleanup Phase, move 1 hooligan from this card to the bag. Remove this card from play when there are no more hooligans on it.',['No la gana nadie y no da puntos: es un reloj que acerca el final.'])),
 ('c',99,2,EX(10)),('c',100,7,SE(7)),('c',101,4,RE(9)),
 ('l','s1_0',0,SE(13)),('l','s1_1',9,ME(5)),('l','s1_2',8,A3('comida','food')),('l','s1_3',5,ES_(4)),('l','s1_4',6,PE(10)),('l','s1_5',1,A3('complementos','merchandise')),
 ('l','s1_6',2,PC(10)),('l','s1_7',4,('Todo el parque','Ocupar todas las zonas de tu parque.','Fill all zones in your park.',[ZON])),('l','s1_8',7,A3('paseo','ride')),('l','s1_9',3,RE(15)),
 ('l','s1_10',12,DI(12)),('l','s1_11',10,AD(18)),('l','s1_12',11,EX(20))]: obj(d, es, en, *f)

# ---------- Solitario (solo existen en inglés; traducción propia). q = dados, receta, atracción, mejora, especialista ----------
for i, (n, a, b, q) in enumerate([
 ('Seguridad 12','Alcanzar un nivel de seguridad de 12, sin contar el Cobertizo de mantenimiento.','Reach a security level of 12. Do not include Groundskeeper Shack.','1 2/3 5 3 -'),
 ('Nadie devorado','Que ningún cliente sea devorado en esta ronda.','Make sure no patrons are eaten this round.','1/3 1 2 5 -'),
 ('Un solo científico','Asignar solo 1 científico en la fase de investigación.','Assign only 1 scientist in the Research Phase.','1/4 3 - 4 4'),
 ('Una atracción de cada tipo','Construir 1 atracción de cada tipo (comida, complementos, paseo) en tu parque.','Build 1 attraction of each type (food, merchandise, rides) in your park.','2/4/5 2 - 4 2'),
 ('8$ de clientes','Recaudar 8$ de clientes en una sola ronda.','Earn $8 from patrons in a single round.','4/5 2 - 5 -'),
 ('3 atracciones de comida','Construir 3 atracciones de comida en tu parque.','Build 3 food attractions in your park.','1/3/5 1 5 - 3'),
 ('3 mejoras','Comprar 3 mejoras de laboratorio.','Buy 3 lab upgrades.','3/4 1 - 3 3'),
 ('3 atracciones de complementos','Construir 3 atracciones de complementos en tu parque.','Build 3 merchandise attractions in your park.','4/5 3 4 - 2'),
 ('3 dinosaurios en una ronda','Crear 3 dinosaurios en una sola ronda.','Create 3 dinosaurs in a single round.','1/2 3 - 2 5'),
 ('3 atracciones de paseo','Construir 3 atracciones de paseo en tu parque.','Build 3 ride attractions in your park.','2/3 2 3 - 4'),
 ('Todo el parque','Ocupar todas las zonas de tu parque.','Fill all zones in your park.','1/4 1 2 - 5'),
 ('3 especialistas','Contratar a 3 especialistas.','Hire 3 specialists.','3/4 1 5 2 -'),
 ('8 puntos en una ronda','Conseguir 8 puntos de victoria en una sola ronda.','Score 8 VPs in a single round.','3 2/3 3 - 2'),
 ('2 cercados completos','Ampliar al máximo y llenar por completo 2 cercados.','Upgrade and fill 2 paddocks completely.','1/5 3 4 3 -'),
 ('Amenaza 15','Alcanzar un nivel de amenaza de 15.','Reach a threat level of 15.','2 1/3 4 - 4'),
 ('3 especies distintas','Crear dinosaurios de 3 especies diferentes. Las especies iniciales no cuentan.','Create dinosaurs of 3 different species. Do not including starting dinosaur species.','2/4 2 3 4 -')]):
    c('solitario', n, 'Solo', [], ['s5_%d' % i], [(a, b)], q=q.split())
