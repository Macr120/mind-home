import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de artes plásticas en español (la fuente). Cada idioma
 * aporta su `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en
 * español. `dibujo.pasos` lleva un texto por cada paso de `guias.ts` (mismo
 * número y orden).
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    dibujo: 'Dibujo',
    color: 'Color y pintura',
    fotografia: 'Fotografía',
    historia: 'Historia del arte',
  },
  lecciones: {
    'dib-linea': {
      titulo: 'Línea y trazo',
      teoria: [
        'Todo dibujo empieza con líneas. Un buen trazo sale del hombro y del codo, no solo de la muñeca: así las rectas salen firmes y las curvas, fluidas.',
        'Dibuja primero suave, con líneas de tanteo que casi no se vean, y repasa después las que valen. La presión cambia el grosor y el valor: una línea más gruesa y oscura se siente más cerca o en sombra.',
        'Las líneas también sirven para sombrear: el tramado son líneas paralelas, y el tramado cruzado añade otra capa en otra dirección para oscurecer.',
      ],
      ejemplo: {
        enunciado: 'Cómo trazar una recta larga sin regla.',
        pasos: [{ texto: 'Marca el punto de inicio y el de llegada.' }, { texto: 'Haz el movimiento en el aire un par de veces, sin tocar el papel.' }, { texto: 'Traza de un solo gesto, mirando el punto de llegada, no la punta del lápiz.' }],
      },
      dibujo: {
        titulo: 'Calentamiento de trazos',
        pasos: [
          'Rectas paralelas: seis líneas horizontales, lo más parejas que puedas.',
          'Curvas en S: tres trazos largos y fluidos, de arriba abajo.',
          'Círculos y elipses: gíralos con todo el brazo, varias veces sobre la misma forma.',
          'Tramado: llena el cuadro con diagonales paralelas y cruza la mitad derecha para oscurecerla.',
        ],
      },
      preguntas: [
        { p: '¿Desde dónde conviene mover el brazo para un trazo largo y firme?', o: ['Desde el hombro y el codo', 'Solo desde los dedos', 'Solo desde la muñeca', 'Da igual'], c: 0, x: 'Los dedos y la muñeca sirven para el detalle; el brazo entero, para las líneas largas.' },
        { p: '¿Qué son las líneas de tanteo?', o: ['Trazos suaves para buscar la forma', 'El contorno final', 'Las líneas de sombra', 'Las líneas de la regla'], c: 0, x: 'Se hacen ligeras y luego se repasan las que valen.' },
        { p: '¿Qué es el tramado?', o: ['Sombrear con líneas paralelas', 'Borrar con goma', 'Difuminar con el dedo', 'Pintar con acuarela'], c: 0 },
        { p: '¿Cómo se oscurece un tramado?', o: ['Cruzándolo con otra capa de líneas', 'Separando más las líneas', 'Usando un lápiz más duro', 'Borrando la mitad'], c: 0, x: 'El tramado cruzado añade líneas en otra dirección; también ayuda juntarlas más.' },
        { p: 'Al trazar una recta de un punto a otro, ¿a dónde se mira?', o: ['Al punto de llegada', 'A la punta del lápiz', 'Al punto de partida', 'A la goma'], c: 0 },
        { p: 'Una línea más gruesa y oscura suele sentirse…', o: ['Más cerca o en sombra', 'Más lejos', 'Más iluminada', 'Igual que las demás'], c: 0 },
        { p: '¿Qué lápiz deja una línea más suave y clara?', o: ['Uno duro, como el 2H', 'Uno blando, como el 6B', 'Uno HB y uno 6B por igual', 'Ninguno: depende del papel'], c: 0, x: 'Los H son duros y claros; los B, blandos y oscuros.' },
        { p: '¿Para qué sirve hacer el gesto en el aire antes de trazar?', o: ['Para ensayar el movimiento', 'Para secar la tinta', 'Para afilar el lápiz', 'No sirve de nada'], c: 0 },
      ],
    },
    'dib-formas': {
      titulo: 'Formas básicas y proporción',
      teoria: [
        'Casi todo se puede construir con formas simples: círculos, óvalos, rectángulos y triángulos. Primero se encaja el objeto con esas formas y luego se dibujan los detalles encima.',
        'La proporción es la relación de tamaños entre las partes. Para medirla se usa una unidad del propio dibujo, como la cabeza: «el cuerpo mide dos cabezas».',
        'Mira las formas grandes antes que los detalles: si el encaje está mal, ningún detalle lo arregla.',
      ],
      ejemplo: {
        enunciado: 'Cómo medir proporciones con el lápiz.',
        pasos: [{ texto: 'Estira el brazo y sostén el lápiz en vertical frente al objeto.' }, { texto: 'Alinea la punta con un extremo y marca con el pulgar el otro: esa es tu unidad.' }, { texto: 'Cuenta cuántas unidades caben en las otras partes.' }],
      },
      dibujo: {
        titulo: 'Un gato con formas básicas',
        pasos: [
          'La cabeza: un círculo.',
          'El cuerpo: un óvalo grande, un poco más abajo, que toque la cabeza.',
          'Las orejas: dos triángulos sobre la cabeza.',
          'La cola: una curva larga que nace del cuerpo.',
          'La cara: ojos ovalados, una nariz en triángulo, la boca y los bigotes.',
        ],
      },
      preguntas: [
        { p: '¿Qué se hace primero al dibujar un objeto?', o: ['Encajarlo con formas simples', 'Dibujar los detalles', 'Sombrearlo', 'Repasar el contorno final'], c: 0 },
        { p: '¿Qué es la proporción?', o: ['La relación de tamaños entre las partes', 'El color de cada parte', 'El grosor de la línea', 'La cantidad de detalles'], c: 0 },
        { p: 'Para medir proporciones a ojo se usa…', o: ['Una unidad del propio dibujo, como la cabeza', 'Una regla en centímetros', 'El tamaño del papel', 'El número de líneas'], c: 0 },
        { p: 'Si el encaje general está mal…', o: ['Ningún detalle lo arregla', 'Se corrige con sombras', 'No importa si los detalles están bien', 'Se arregla con más contraste'], c: 0 },
        { p: '¿Con qué forma simple encajarías una pelota?', o: ['Un círculo', 'Un triángulo', 'Un rectángulo', 'Un rombo'], c: 0 },
        { p: '¿Y una lata vista de lado?', o: ['Un rectángulo con elipses arriba y abajo', 'Un círculo', 'Un triángulo', 'Dos líneas paralelas'], c: 0, x: 'Es un cilindro: rectángulo de lado y elipses en sus bases.' },
        { p: 'Para medir con el lápiz, el brazo debe estar…', o: ['Siempre estirado igual', 'Doblado', 'Apoyado en la mesa', 'Moviéndose'], c: 0, x: 'Si cambia la distancia del lápiz al ojo, cambia la medida.' },
        { p: 'Un adulto suele medir unas… cabezas de alto', o: ['7 u 8', '3', '12', '20'], c: 0, x: 'Es la regla clásica del canon: entre 7 y 8 cabezas.' },
      ],
    },
    'dib-perspectiva': {
      titulo: 'Perspectiva',
      teoria: [
        'La perspectiva hace que un dibujo plano parezca tener profundidad: lo lejano se ve más pequeño y las líneas paralelas parecen juntarse a lo lejos, en un punto de fuga.',
        'La línea del horizonte está a la altura de tus ojos. En la perspectiva de un punto, las líneas que se alejan van todas a un solo punto de fuga; en la de dos puntos, el objeto se ve de esquina y sus lados van a dos puntos sobre el horizonte.',
        'Las líneas verticales siguen siendo verticales en la perspectiva de uno y de dos puntos.',
      ],
      ejemplo: {
        enunciado: 'Una calle en perspectiva de un punto.',
        pasos: [{ texto: 'Traza el horizonte y marca un punto de fuga en medio.' }, { texto: 'Lleva los bordes de la calle y de las aceras hasta ese punto.' }, { texto: 'Las casas son rectángulos cuyos lados de fondo también van al punto.' }],
      },
      dibujo: {
        titulo: 'Un cubo con dos puntos de fuga',
        pasos: [
          'Traza la línea del horizonte y marca un punto de fuga en cada extremo.',
          'Dibuja la arista delantera: una vertical bajo el horizonte.',
          'Une los dos extremos de la arista con los dos puntos de fuga (líneas de construcción).',
          'Corta con dos verticales donde terminan los lados y repasa las caras.',
          'Lleva las esquinas de arriba al punto de fuga contrario: donde se cruzan está la tapa.',
        ],
      },
      preguntas: [
        { p: '¿Dónde está la línea del horizonte?', o: ['A la altura de los ojos de quien mira', 'Siempre en el borde de abajo', 'Siempre en el centro del papel', 'Donde empieza el cielo pintado'], c: 0 },
        { p: '¿Qué es un punto de fuga?', o: ['Donde parecen juntarse las paralelas que se alejan', 'El punto más oscuro del dibujo', 'El centro del objeto', 'Donde está la luz'], c: 0 },
        { p: 'En una perspectiva de un punto, un cubo se ve…', o: ['De frente', 'De esquina', 'Desde muy abajo', 'Plano, sin profundidad'], c: 0 },
        { p: '¿Cuántos puntos de fuga se usan para ver un edificio de esquina?', o: ['Dos', 'Uno', 'Ninguno', 'Cinco'], c: 0 },
        { p: 'En la perspectiva de dos puntos, las aristas verticales…', o: ['Siguen siendo verticales', 'Van al punto de fuga izquierdo', 'Van al punto de fuga derecho', 'Se vuelven horizontales'], c: 0 },
        { p: 'Si el objeto está por encima del horizonte, lo vemos…', o: ['Desde abajo', 'Desde arriba', 'De frente exacto', 'Al revés'], c: 0, x: 'Vemos su cara de abajo, no la de arriba.' },
        { p: 'Lo que está más lejos se dibuja…', o: ['Más pequeño', 'Más grande', 'Del mismo tamaño', 'Más arriba siempre'], c: 0 },
        { p: '¿Qué perspectiva se usa para mirar hacia arriba un rascacielos?', o: ['La de tres puntos', 'La de un punto', 'Ninguna', 'La isométrica'], c: 0, x: 'El tercer punto de fuga recoge las verticales que se juntan arriba.' },
      ],
    },
    'dib-sombra': {
      titulo: 'Luz y sombra',
      teoria: [
        'La luz da volumen: sin sombras, una esfera es un círculo. Primero decide de dónde viene la luz y mantenla igual en todo el dibujo.',
        'En un objeto iluminado hay un brillo (donde la luz pega directo), la zona iluminada, el terminador (la frontera con la sombra), la sombra propia y, a veces, una luz reflejada que aclara el borde oscuro.',
        'La sombra proyectada es la que el objeto deja en el suelo: va al lado contrario de la luz y es más oscura y nítida cerca del objeto.',
      ],
      ejemplo: {
        enunciado: 'Escala de valores en cinco pasos.',
        pasos: [{ texto: 'Dibuja cinco cuadros en fila.' }, { texto: 'Deja el primero blanco y pon el último lo más oscuro que puedas.' }, { texto: 'Rellena los de en medio para que el paso de uno a otro sea parejo.' }],
      },
      dibujo: {
        titulo: 'Una esfera con luz y sombra',
        pasos: [
          'Dibuja un círculo limpio.',
          'Decide de dónde viene la luz: aquí, de arriba a la izquierda.',
          'Marca el terminador: una curva que separa la parte iluminada de la sombra.',
          'Sombrea la parte contraria a la luz, más oscuro junto al terminador.',
          'Añade la sombra proyectada en el suelo y deja un brillo blanco del lado de la luz.',
        ],
      },
      preguntas: [
        { p: '¿Qué hay que decidir antes de sombrear?', o: ['De dónde viene la luz', 'El color del papel', 'El tamaño del lápiz', 'El marco'], c: 0 },
        { p: '¿Cómo se llama la frontera entre la zona iluminada y la sombra?', o: ['Terminador', 'Horizonte', 'Contorno', 'Brillo'], c: 0 },
        { p: 'La sombra proyectada cae…', o: ['Al lado contrario de la luz', 'Del mismo lado que la luz', 'Siempre debajo, sin importar la luz', 'Dentro del objeto'], c: 0 },
        { p: '¿Dónde está el brillo en una esfera?', o: ['Donde la luz pega directo', 'En la sombra propia', 'En el suelo', 'En el centro siempre'], c: 0 },
        { p: '¿Qué es la luz reflejada?', o: ['La que rebota del entorno y aclara el borde de la sombra', 'La luz principal', 'El brillo más blanco', 'Un error del dibujo'], c: 0 },
        { p: 'La sombra proyectada es más nítida y oscura…', o: ['Cerca del objeto', 'Lejos del objeto', 'Igual en toda su extensión', 'Solo de noche'], c: 0 },
        { p: 'En el dibujo, el «valor» es…', o: ['Lo claro u oscuro de un tono', 'El precio de la obra', 'El color', 'El tamaño'], c: 0 },
        { p: 'Si la luz viene de la derecha, la sombra propia de una esfera está…', o: ['A la izquierda', 'A la derecha', 'Arriba', 'En todo el contorno'], c: 0 },
      ],
    },
    'dib-rostro': {
      titulo: 'El rostro',
      teoria: [
        'Un rostro de frente cabe en un óvalo. Una línea vertical por el centro marca la simetría, y una horizontal a media altura de la cabeza marca los ojos: van más abajo de lo que casi todos creen.',
        'Entre los dos ojos cabe un ojo más. La base de la nariz queda a mitad de camino entre los ojos y la barbilla, y la boca, a un tercio entre la nariz y la barbilla.',
        'Las orejas van entre la línea de los ojos y la de la nariz. Las cejas, un poco encima de los ojos; el nacimiento del pelo, más arriba.',
      ],
      ejemplo: {
        enunciado: 'Dónde poner los ojos.',
        pasos: [{ texto: 'Mide el alto de la cabeza, de la barbilla a la coronilla.' }, { texto: 'Los ojos van justo a la mitad.' }, { texto: 'Divide el ancho en cinco ojos: dos son los ojos y entre ellos cabe uno.' }],
      },
      dibujo: {
        titulo: 'Proporciones del rostro',
        pasos: [
          'Dibuja un óvalo, más alto que ancho.',
          'Traza la vertical del centro, la línea de los ojos a media altura y la de la nariz a mitad de camino hacia la barbilla.',
          'Los ojos: dos almendras sobre la línea, con el ancho de un ojo entre ellas.',
          'La nariz: baja desde entre los ojos hasta su línea.',
          'La boca: a un tercio entre la nariz y la barbilla.',
          'Las orejas entre los ojos y la nariz, las cejas y el nacimiento del pelo.',
        ],
      },
      preguntas: [
        { p: '¿A qué altura de la cabeza van los ojos?', o: ['A la mitad', 'En el tercio de arriba', 'Justo debajo de la frente, muy arriba', 'En el tercio de abajo'], c: 0, x: 'Es el error más común: ponerlos demasiado arriba.' },
        { p: '¿Cuánto espacio hay entre los dos ojos?', o: ['El ancho de un ojo', 'Dos ojos', 'Medio ojo', 'Nada: se tocan'], c: 0 },
        { p: '¿Dónde queda la base de la nariz?', o: ['A mitad entre los ojos y la barbilla', 'Pegada a los ojos', 'Pegada a la boca', 'A la altura de las orejas de arriba'], c: 0 },
        { p: '¿Entre qué líneas van las orejas?', o: ['Entre la de los ojos y la de la nariz', 'Entre la nariz y la barbilla', 'Por encima de las cejas', 'Por debajo de la boca'], c: 0 },
        { p: 'La boca va…', o: ['A un tercio entre la nariz y la barbilla', 'Justo en la barbilla', 'A la mitad de la cabeza', 'Pegada a la nariz'], c: 0 },
        { p: '¿Para qué sirve la línea vertical del centro?', o: ['Para mantener la simetría', 'Para marcar la sombra', 'Para el pelo', 'Para separar dos dibujos'], c: 0 },
        { p: 'Un rostro de frente cabe en…', o: ['Un óvalo', 'Un triángulo', 'Un cuadrado perfecto', 'Una línea'], c: 0 },
        { p: 'Si la cabeza se inclina hacia abajo, la línea de los ojos…', o: ['Se curva hacia abajo', 'Sigue recta siempre', 'Sube a la frente', 'Desaparece'], c: 0, x: 'Las líneas guía siguen la curvatura de la cabeza al girar.' },
      ],
    },
    'col-circulo': {
      titulo: 'El círculo cromático',
      teoria: [
        'En pintura, los colores primarios tradicionales son rojo, amarillo y azul: no se obtienen mezclando otros. Mezclando dos primarios salen los secundarios: naranja, verde y violeta.',
        'Entre cada primario y su secundario vecino está un terciario (rojo anaranjado, amarillo verdoso…). Los colores opuestos en el círculo son complementarios: juntos se avivan, y mezclados se apagan hacia el gris.',
        'Con la luz (pantallas) los primarios son rojo, verde y azul y la mezcla suma hacia el blanco; con pigmentos, la mezcla resta y se oscurece.',
      ],
      ejemplo: {
        enunciado: '¿Cuál es el complementario del azul?',
        pasos: [{ texto: 'Busca lo que está enfrente en el círculo.' }, { texto: 'Enfrente del azul está el naranja, la mezcla de los otros dos primarios (rojo y amarillo).' }],
      },
      dibujo: {
        titulo: 'Tu propio círculo cromático',
        pasos: [
          'Dibuja dos círculos con el mismo centro: el aro de en medio será la rueda.',
          'Divide el aro en 12 partes iguales, como un reloj.',
          'Marca los tres primarios, repartidos a un tercio de vuelta: rojo, amarillo y azul.',
          'Marca los secundarios a mitad de camino entre cada par de primarios.',
          'Marca los seis terciarios en los huecos que quedan y pinta cada casilla con su color.',
        ],
      },
      preguntas: [
        { p: '¿Cuáles son los primarios tradicionales de la pintura?', o: ['Rojo, amarillo y azul', 'Rojo, verde y azul', 'Naranja, verde y violeta', 'Blanco, negro y gris'], c: 0 },
        { p: '¿Qué sale de mezclar amarillo y azul?', o: ['Verde', 'Naranja', 'Violeta', 'Marrón'], c: 0 },
        { p: '¿Qué sale de mezclar rojo y amarillo?', o: ['Naranja', 'Verde', 'Violeta', 'Rosa'], c: 0 },
        { p: '¿Cuál es el complementario del rojo?', o: ['Verde', 'Naranja', 'Azul', 'Violeta'], c: 0, x: 'Está enfrente en el círculo: es la mezcla de los otros dos primarios.' },
        { p: '¿Qué pasa al mezclar dos complementarios?', o: ['Se apagan hacia el gris o el marrón', 'Sale un primario', 'Sale el blanco', 'Se vuelven más brillantes'], c: 0 },
        { p: 'Un terciario como el «amarillo verdoso» está…', o: ['Entre un primario y un secundario', 'Enfrente de un primario', 'Fuera del círculo', 'En el centro del círculo'], c: 0 },
        { p: 'En una pantalla, los primarios de la luz son…', o: ['Rojo, verde y azul', 'Rojo, amarillo y azul', 'Cian, magenta y amarillo', 'Blanco y negro'], c: 0, x: 'La luz suma: rojo, verde y azul juntos dan blanco.' },
        { p: 'Dos complementarios puestos uno junto al otro…', o: ['Se avivan entre sí', 'Desaparecen', 'Se ven grises', 'Se ven iguales'], c: 0 },
      ],
    },
    'col-armonias': {
      titulo: 'Armonías de color',
      teoria: [
        'Una armonía es una forma de elegir colores que funcionan juntos. Los análogos son vecinos en el círculo (amarillo, naranja y rojo): dan calma y unidad.',
        'Los complementarios dan contraste y energía; conviene que uno domine y el otro sea el acento. La tríada usa tres colores equidistantes, y la monocromática, un solo tono en varios valores y saturaciones.',
        'Un truco útil es la proporción 60-30-10: un color domina, otro acompaña y un tercero, poco, hace de acento.',
      ],
      ejemplo: {
        enunciado: 'Una paleta análoga para un atardecer.',
        pasos: [{ texto: 'Elige tres vecinos: amarillo, naranja y rojo.' }, { texto: 'Usa el naranja como dominante y el amarillo en las luces.' }, { texto: 'Un toque de violeta en las sombras da el contraste.' }],
      },
      dibujo: {
        titulo: 'Un paisaje para pintar con una armonía',
        pasos: [
          'Traza el horizonte un poco por debajo de la mitad.',
          'Dibuja la silueta de las montañas sobre el horizonte.',
          'Coloca el sol arriba a la derecha.',
          'Marca los reflejos del lago con líneas onduladas bajo el horizonte.',
          'Añade dos árboles en primer plano y elige una armonía (análoga, complementaria o tríada) para pintarlo todo.',
        ],
      },
      preguntas: [
        { p: '¿Qué son los colores análogos?', o: ['Los vecinos en el círculo cromático', 'Los opuestos en el círculo', 'Los que forman un triángulo', 'Los grises'], c: 0 },
        { p: 'Una armonía complementaria aporta sobre todo…', o: ['Contraste y energía', 'Calma total', 'Ausencia de color', 'Un solo tono'], c: 0 },
        { p: '¿Qué es una tríada?', o: ['Tres colores equidistantes en el círculo', 'Tres tonos del mismo color', 'Tres colores vecinos', 'Blanco, gris y negro'], c: 0 },
        { p: 'Una paleta monocromática usa…', o: ['Un solo tono en distintos valores y saturaciones', 'Solo blanco y negro', 'Todos los colores', 'Dos complementarios'], c: 0 },
        { p: 'En la regla 60-30-10, el 10 % es para…', o: ['El color de acento', 'El color dominante', 'El fondo', 'El blanco'], c: 0 },
        { p: '¿Qué par es complementario?', o: ['Amarillo y violeta', 'Amarillo y naranja', 'Azul y verde', 'Rojo y naranja'], c: 0 },
        { p: 'Si usas dos complementarios, conviene que…', o: ['Uno domine y el otro sea el acento', 'Ocupen exactamente lo mismo', 'Se mezclen siempre', 'No aparezcan juntos'], c: 0 },
        { p: '¿Qué armonía da más sensación de calma y unidad?', o: ['La análoga', 'La complementaria', 'La de contraste máximo', 'Ninguna'], c: 0 },
      ],
    },
    'col-valor': {
      titulo: 'Valor, saturación y temperatura',
      teoria: [
        'Un color tiene tres propiedades: el tono (rojo, azul…), el valor (qué tan claro u oscuro es) y la saturación (qué tan intenso o apagado). El valor es el que más pesa: da la forma y la profundidad.',
        'Los colores cálidos (rojos, naranjas, amarillos) parecen avanzar; los fríos (azules, verdes, violetas) parecen alejarse. Por eso el fondo de un paisaje se ve más azulado y apagado.',
        'Para aclarar se añade blanco (o se diluye), para oscurecer conviene usar el complementario o un tono más frío en vez de negro puro.',
      ],
      ejemplo: {
        enunciado: 'Comprobar el valor de una pintura.',
        pasos: [{ texto: 'Haz una foto del cuadro y pásala a blanco y negro.' }, { texto: 'Si todo queda del mismo gris, faltan claros y oscuros.' }, { texto: 'Refuerza las luces y las sombras hasta que se lea la forma.' }],
      },
      dibujo: {
        titulo: 'Escalas de valor y de temperatura',
        pasos: [
          'Dibuja una fila de cinco cuadros.',
          'Rellénalos del más claro al más oscuro, como una escala de grises.',
          'Dibuja otra fila de cinco cuadros debajo.',
          'Marca los extremos: el sol cálido a la izquierda y el copo frío a la derecha, y pinta la escala de cálido a frío.',
        ],
      },
      preguntas: [
        { p: '¿Qué es el valor de un color?', o: ['Qué tan claro u oscuro es', 'Su nombre', 'Qué tan intenso es', 'Su precio'], c: 0 },
        { p: '¿Qué es la saturación?', o: ['Qué tan intenso o apagado es', 'Qué tan claro es', 'Su temperatura', 'La cantidad de pintura'], c: 0 },
        { p: '¿Qué propiedad da sobre todo la forma y la profundidad?', o: ['El valor', 'El tono', 'La marca de la pintura', 'El tamaño del pincel'], c: 0 },
        { p: '¿Cuál de estos colores es frío?', o: ['Azul', 'Naranja', 'Rojo', 'Amarillo'], c: 0 },
        { p: 'Los colores cálidos parecen…', o: ['Acercarse', 'Alejarse', 'Desaparecer', 'Volverse grises'], c: 0 },
        { p: 'Las montañas lejanas se ven…', o: ['Más azuladas y apagadas', 'Más rojas y saturadas', 'Más oscuras y nítidas', 'Iguales que las cercanas'], c: 0, x: 'Es la perspectiva atmosférica: el aire enfría y apaga lo lejano.' },
        { p: 'Para oscurecer un color sin ensuciarlo conviene…', o: ['Añadir su complementario o un tono más frío', 'Añadir mucho negro', 'Añadir blanco', 'Añadir agua'], c: 0 },
        { p: 'Para comprobar el valor de un cuadro puedes…', o: ['Verlo en blanco y negro', 'Verlo de muy cerca', 'Ponerlo al revés y nada más', 'Pintarlo otra vez'], c: 0 },
      ],
    },
    'col-tecnicas': {
      titulo: 'Técnicas de pintura',
      teoria: [
        'La acuarela es transparente: se pinta de claro a oscuro y el blanco es el del papel, porque no se puede tapar. Húmedo sobre húmedo da manchas suaves; húmedo sobre seco, bordes nítidos.',
        'El acrílico seca rápido y es opaco: permite corregir pintando encima. El óleo seca lento, se puede mezclar en el lienzo durante horas y se trabaja «graso sobre magro» (las capas de arriba, con más aceite).',
        'En casi todas se empieza por las manchas grandes y los valores, y se termina con los detalles y los brillos.',
      ],
      ejemplo: {
        enunciado: 'Pintar un cielo degradado en acuarela.',
        pasos: [{ texto: 'Moja el papel con agua limpia.' }, { texto: 'Pon el azul arriba, cargado.' }, { texto: 'Bájalo con pasadas horizontales, añadiendo agua para que se aclare.' }],
      },
      dibujo: {
        titulo: 'Una manzana pintada por capas',
        pasos: [
          'Dibuja el contorno de la manzana, ancha arriba y con un hundido donde sale el tallo.',
          'Añade el tallo y una hoja.',
          'Marca dónde empieza la sombra, del lado contrario a la luz.',
          'Reserva el brillo: en acuarela no se pinta, se deja el blanco del papel.',
          'Dibuja la mesa y la sombra proyectada; pinta primero las manchas grandes y deja los detalles para el final.',
        ],
      },
      preguntas: [
        { p: 'En acuarela, ¿de dónde sale el blanco?', o: ['Del papel sin pintar', 'De pintura blanca opaca', 'Del agua', 'Del lápiz'], c: 0 },
        { p: 'En acuarela se pinta…', o: ['De claro a oscuro', 'De oscuro a claro', 'Solo con negro', 'Sin agua'], c: 0, x: 'Lo claro no se puede recuperar encima de lo oscuro porque es transparente.' },
        { p: '«Húmedo sobre húmedo» da…', o: ['Manchas suaves que se funden', 'Bordes muy nítidos', 'Capas opacas', 'Líneas finas'], c: 0 },
        { p: '¿Qué técnica seca más rápido?', o: ['El acrílico', 'El óleo', 'Ninguna seca', 'Las dos igual'], c: 0 },
        { p: '¿Qué técnica permite mezclar en el lienzo durante horas?', o: ['El óleo', 'El acrílico', 'La acuarela', 'El rotulador'], c: 0 },
        { p: 'La regla del óleo «graso sobre magro» significa…', o: ['Las capas de arriba llevan más aceite', 'Las capas de arriba llevan menos aceite', 'Se pinta sin aceite', 'Se pinta sobre papel'], c: 0, x: 'Así las capas superiores, más flexibles, no se agrietan al secar.' },
        { p: '¿Por dónde se empieza casi siempre?', o: ['Por las manchas grandes y los valores', 'Por los brillos', 'Por los detalles pequeños', 'Por la firma'], c: 0 },
        { p: 'El acrílico, al ser opaco, permite…', o: ['Corregir pintando encima', 'Reservar blancos del papel', 'Pintar solo húmedo sobre húmedo', 'No usar pinceles'], c: 0 },
      ],
    },
    'col-composicion': {
      titulo: 'Composición',
      teoria: [
        'Componer es decidir dónde va cada cosa para guiar la mirada. La regla de los tercios divide el cuadro en tres partes iguales en cada sentido: los puntos donde se cruzan las líneas son lugares fuertes para el centro de interés.',
        'Las líneas guía (un camino, un río, una valla) llevan la mirada hacia ese punto. El equilibrio puede ser simétrico o asimétrico: algo grande a un lado se compensa con algo pequeño pero llamativo al otro.',
        'El centro de interés destaca por contraste: es donde está el valor más claro junto al más oscuro, el color más saturado o el mayor detalle.',
      ],
      ejemplo: {
        enunciado: 'Dónde poner el horizonte en un paisaje.',
        pasos: [{ texto: 'Si importa más el cielo, ponlo en el tercio de abajo.' }, { texto: 'Si importa más la tierra, en el tercio de arriba.' }, { texto: 'Evita partir el cuadro justo por la mitad.' }],
      },
      dibujo: {
        titulo: 'La regla de los tercios',
        pasos: [
          'Dibuja el marco del cuadro.',
          'Divídelo en tercios con dos líneas verticales y dos horizontales.',
          'Pon el horizonte sobre la línea de abajo.',
          'Coloca el árbol, tu centro de interés, en uno de los cruces.',
          'Traza un camino que nazca abajo y lleve la mirada hasta el árbol.',
        ],
      },
      preguntas: [
        { p: 'La regla de los tercios divide el cuadro en…', o: ['Tres partes en cada sentido', 'Dos mitades', 'Cuatro cuartos', 'Diez franjas'], c: 0 },
        { p: '¿Dónde conviene poner el centro de interés?', o: ['Cerca de un cruce de las líneas de tercios', 'Siempre en el centro exacto', 'Pegado al borde', 'Fuera del cuadro'], c: 0 },
        { p: '¿Para qué sirven las líneas guía?', o: ['Para llevar la mirada hacia un punto', 'Para medir', 'Para firmar', 'Para enmarcar'], c: 0 },
        { p: 'Si el cielo es lo importante, el horizonte va…', o: ['En el tercio de abajo', 'En el tercio de arriba', 'Justo en el medio', 'Fuera del cuadro'], c: 0 },
        { p: 'El equilibrio asimétrico consiste en…', o: ['Compensar algo grande con algo pequeño pero llamativo', 'Poner lo mismo a cada lado', 'Dejar un lado vacío siempre', 'Centrar todo'], c: 0 },
        { p: 'El centro de interés suele estar donde hay…', o: ['Más contraste', 'Menos detalle', 'Menos color', 'Más espacio vacío'], c: 0 },
        { p: '¿Cuál de estos sirve de línea guía en un paisaje?', o: ['Un camino', 'Una nube suelta', 'La firma', 'El marco'], c: 0 },
        { p: '¿Qué conviene evitar con el horizonte?', o: ['Partir el cuadro justo por la mitad', 'Ponerlo en un tercio', 'Dibujarlo recto', 'Que se vea'], c: 0 },
      ],
    },
    'fot-luz': {
      titulo: 'La luz en la fotografía',
      teoria: [
        'Fotografiar es registrar luz. La luz dura (sol directo, flash desnudo) da sombras marcadas y contraste; la luz suave (día nublado, ventana con cortina) da sombras difusas y favorece los retratos.',
        'La dirección cambia todo: la frontal aplana, la lateral da volumen y textura, y el contraluz recorta siluetas y crea bordes brillantes. La hora dorada, poco después del amanecer y antes del atardecer, da luz cálida y lateral.',
        'En estudio se usa el esquema de tres puntos: una luz principal, una de relleno que suaviza sus sombras y una de contra que separa al sujeto del fondo.',
      ],
      ejemplo: {
        enunciado: 'Un retrato junto a una ventana.',
        pasos: [{ texto: 'Pon a la persona de lado a la ventana: luz lateral y suave.' }, { texto: 'Si la sombra queda muy oscura, rebota luz con una cartulina blanca del otro lado.' }],
      },
      dibujo: {
        titulo: 'Esquema de luz de tres puntos, visto desde arriba',
        pasos: [
          'Dibuja la cabeza del sujeto vista desde arriba, con la nariz hacia la cámara.',
          'Dibuja la cámara delante.',
          'La luz principal: a un lado, a unos 45° del sujeto.',
          'La luz de relleno: del otro lado, más débil y más lejos.',
          'La luz de contra: detrás del sujeto, para separarlo del fondo.',
        ],
      },
      preguntas: [
        { p: '¿Qué luz da sombras marcadas y mucho contraste?', o: ['La luz dura', 'La luz suave', 'La luz de un día nublado', 'La de una ventana con cortina'], c: 0 },
        { p: '¿Qué luz favorece más un retrato?', o: ['La suave', 'La dura de mediodía', 'La que viene de abajo', 'La de un flash directo'], c: 0 },
        { p: 'La luz lateral sirve sobre todo para…', o: ['Dar volumen y textura', 'Aplanar', 'Borrar las sombras', 'Hacer siluetas'], c: 0 },
        { p: '¿Qué crea siluetas y bordes brillantes?', o: ['El contraluz', 'La luz frontal', 'La luz de relleno', 'La luz cenital suave'], c: 0 },
        { p: '¿Cuándo es la hora dorada?', o: ['Poco después del amanecer y antes del atardecer', 'A mediodía', 'A medianoche', 'Cuando llueve'], c: 0 },
        { p: 'En el esquema de tres puntos, la luz de relleno…', o: ['Suaviza las sombras de la principal', 'Es la más fuerte', 'Va detrás del sujeto', 'Ilumina solo el fondo'], c: 0 },
        { p: 'La luz de contra sirve para…', o: ['Separar al sujeto del fondo', 'Iluminar la cara de frente', 'Apagar el fondo', 'Medir la exposición'], c: 0 },
        { p: 'Para aclarar una sombra sin otra lámpara puedes usar…', o: ['Un rebotador blanco', 'Un trapo negro', 'Un filtro rojo', 'Nada: no se puede'], c: 0 },
      ],
    },
    'fot-encuadre': {
      titulo: 'Encuadre y planos',
      teoria: [
        'El encuadre decide qué entra en la foto y qué se queda fuera. Los planos van de lo más abierto a lo más cerrado: plano general (la persona entera y su entorno), plano medio (de la cintura arriba), primer plano (cabeza y hombros) y plano detalle (una parte pequeña, como los ojos).',
        'El ángulo también cuenta: desde abajo (contrapicado) el sujeto se ve grande y poderoso; desde arriba (picado), pequeño. A la altura de los ojos es lo más natural.',
        'Deja aire en la dirección de la mirada o del movimiento, y evita cortar a las personas justo por las articulaciones.',
      ],
      ejemplo: {
        enunciado: 'Encuadrar a alguien que mira a la derecha.',
        pasos: [{ texto: 'Ponlo en el tercio izquierdo.' }, { texto: 'Deja el espacio libre del lado al que mira.' }],
      },
      dibujo: {
        titulo: 'Los planos del encuadre',
        pasos: [
          'Dibuja una figura de pie, con el suelo debajo.',
          'Plano general: un recuadro que la incluye entera con aire alrededor.',
          'Plano medio: de la cintura hacia arriba.',
          'Primer plano: la cabeza y los hombros.',
          'Plano detalle: solo los ojos.',
        ],
      },
      preguntas: [
        { p: '¿Qué plano muestra a la persona entera y su entorno?', o: ['El plano general', 'El primer plano', 'El plano detalle', 'El plano medio'], c: 0 },
        { p: 'Un plano medio corta más o menos…', o: ['Por la cintura', 'Por los tobillos', 'Por los ojos', 'Por la frente'], c: 0 },
        { p: '¿Qué plano muestra cabeza y hombros?', o: ['El primer plano', 'El plano general', 'El plano detalle', 'El gran plano general'], c: 0 },
        { p: 'Fotografiar desde abajo (contrapicado) hace que el sujeto se vea…', o: ['Grande y poderoso', 'Pequeño y débil', 'Exactamente igual', 'Borroso'], c: 0 },
        { p: '¿Qué ángulo se siente más natural?', o: ['A la altura de los ojos', 'Desde el suelo', 'Desde muy arriba', 'Inclinado 45°'], c: 0 },
        { p: 'Si alguien mira a la derecha, el espacio libre va…', o: ['A la derecha, hacia donde mira', 'A la izquierda', 'Arriba', 'Da igual'], c: 0 },
        { p: '¿Dónde no conviene cortar a una persona?', o: ['Justo por las articulaciones', 'Por el pecho', 'Por la cintura', 'Por los muslos'], c: 0 },
        { p: 'Un plano detalle muestra…', o: ['Una parte pequeña, como los ojos o las manos', 'Todo el paisaje', 'La persona de pie', 'Un grupo entero'], c: 0 },
      ],
    },
    'fot-exposicion': {
      titulo: 'La exposición',
      teoria: [
        'La exposición es cuánta luz llega al sensor. Se controla con tres cosas: la apertura del diafragma (f/), la velocidad de obturación y el ISO. Juntas forman el triángulo de la exposición.',
        'Cada «paso» duplica o reduce a la mitad la luz. Una apertura grande (f/2) deja entrar mucha luz y desenfoca el fondo; una pequeña (f/16) deja poca y lo enfoca todo. Una velocidad rápida (1/1000 s) congela el movimiento; una lenta (1/15 s) lo deja borroso.',
        'Subir el ISO hace el sensor más sensible, pero añade grano. Si cambias uno de los tres, para mantener la misma exposición tienes que compensar con otro.',
      ],
      ejemplo: {
        enunciado: 'Congelar a un niño corriendo sin que la foto salga oscura.',
        pasos: [{ texto: 'Sube la velocidad de 1/125 a 1/500 s: pierdes dos pasos de luz.' }, { texto: 'Recupéralos abriendo el diafragma dos pasos (de f/8 a f/4) o subiendo el ISO de 100 a 400.' }],
      },
      dibujo: {
        titulo: 'El triángulo de la exposición',
        pasos: [
          'Dibuja un triángulo grande.',
          'Arriba, la apertura: un diafragma.',
          'A la derecha, la velocidad: un cronómetro.',
          'A la izquierda, el ISO: el grano del sensor.',
          'En el centro, la luz: la exposición que sale de equilibrar las tres.',
        ],
      },
      preguntas: [
        { p: '¿Cuáles son los tres lados del triángulo de la exposición?', o: ['Apertura, velocidad e ISO', 'Zoom, flash y trípode', 'Color, brillo y contraste', 'Foco, encuadre y luz'], c: 0 },
        { p: '¿Qué apertura deja entrar más luz?', o: ['f/2', 'f/8', 'f/16', 'f/22'], c: 0, x: 'Cuanto más pequeño el número f, más abierto el diafragma.' },
        { p: 'Una apertura grande (f/2) hace que el fondo…', o: ['Se desenfoque', 'Salga totalmente nítido', 'Cambie de color', 'Desaparezca'], c: 0 },
        { p: '¿Qué velocidad congela mejor el movimiento?', o: ['1/1000 s', '1/15 s', '1 s', '1/4 s'], c: 0 },
        { p: 'Subir mucho el ISO añade…', o: ['Grano', 'Más color', 'Más nitidez', 'Desenfoque de fondo'], c: 0 },
        { p: 'Un «paso» de luz significa…', o: ['El doble o la mitad de luz', 'Un 10 % más de luz', 'Un cambio de lente', 'Un segundo más'], c: 0 },
        { p: 'Si subes la velocidad un paso, para mantener la exposición puedes…', o: ['Abrir el diafragma un paso', 'Cerrar el diafragma un paso', 'Bajar el ISO un paso', 'No hacer nada'], c: 0 },
        { p: 'Para un paisaje nítido de cerca a lejos conviene…', o: ['Una apertura pequeña como f/11', 'La apertura más grande', 'Un ISO altísimo', 'Una velocidad de 1/4000 s'], c: 0 },
      ],
    },
    'fot-edicion': {
      titulo: 'Editar una foto',
      teoria: [
        'Editar es terminar la foto, no rehacerla. Primero se endereza el horizonte y se recorta para mejorar la composición; luego se ajustan la exposición y el contraste; al final el color.',
        'El balance de blancos corrige el tono de la luz: si la foto sale anaranjada (bombillas) o azulada (sombra), se mueve hacia el lado contrario hasta que el blanco se vea blanco.',
        'Sube la saturación con mesura y revisa la foto en pequeño: si funciona como miniatura, la composición es buena. Guarda siempre el original.',
      ],
      ejemplo: {
        enunciado: 'Una foto de interior que salió amarilla.',
        pasos: [{ texto: 'Mueve el balance de blancos hacia el azul.' }, { texto: 'Para cuando una pared o una hoja blanca se vea neutra.' }],
      },
      dibujo: {
        titulo: 'Enderezar y recortar una foto',
        pasos: [
          'Dibuja la foto con su horizonte torcido y una montaña.',
          'Marca la línea recta de referencia y el giro necesario para enderezarlo.',
          'Dibuja el recorte, más ajustado que la foto original.',
          'Divide el recorte en tercios.',
          'Coloca el sujeto (un árbol) en un cruce de los tercios. Luego pruébalo con una foto tuya en el editor de Arte.',
        ],
      },
      preguntas: [
        { p: '¿Qué conviene hacer primero al editar?', o: ['Enderezar y recortar', 'Subir la saturación', 'Añadir filtros', 'Poner un marco'], c: 0 },
        { p: '¿Para qué sirve el balance de blancos?', o: ['Para corregir el tono de la luz', 'Para recortar', 'Para enfocar', 'Para quitar el grano'], c: 0 },
        { p: 'Si una foto salió anaranjada por las bombillas, el balance se mueve hacia…', o: ['El azul', 'El naranja', 'El verde', 'El negro'], c: 0 },
        { p: 'Un recorte sirve sobre todo para…', o: ['Mejorar la composición', 'Cambiar el ISO', 'Añadir luz', 'Enfocar el fondo'], c: 0 },
        { p: '¿Qué pasa si subes demasiado la saturación?', o: ['Los colores se ven falsos y chillones', 'La foto se ve en blanco y negro', 'Se endereza', 'Aumenta la nitidez'], c: 0 },
        { p: 'Antes de editar, conviene…', o: ['Guardar una copia del original', 'Borrar el original', 'Reducir la foto al mínimo', 'Imprimirla'], c: 0 },
        { p: 'Un horizonte torcido se arregla…', o: ['Girando la foto hasta que quede recto', 'Subiendo el contraste', 'Cambiando el balance de blancos', 'Añadiendo grano'], c: 0 },
        { p: 'Ver la foto en pequeño sirve para…', o: ['Comprobar si la composición funciona', 'Mejorar el color', 'Quitar el ruido', 'Cambiar el formato'], c: 0 },
      ],
    },
    'his-antiguo': {
      titulo: 'Prehistoria y Egipto',
      teoria: [
        'Las primeras obras de arte tienen más de 30 000 años: bisontes y caballos pintados en cuevas como Altamira o Lascaux, manos estampadas soplando pigmento y figurillas como la Venus de Willendorf. Se pintaba con tierras, carbón y grasa, aprovechando los bultos de la roca para dar volumen.',
        'En Egipto el arte servía a los faraones y a la vida después de la muerte, y casi no cambió en 3000 años. Seguía reglas fijas: la ley de frontalidad muestra cada parte del cuerpo desde su ángulo más claro (cabeza y piernas de perfil, ojo y torso de frente), y el tamaño de una figura dice su importancia, no su distancia.',
        'Para que todo saliera igual, los artistas dibujaban sobre una cuadrícula: el canon fijaba cuántos cuadros medía cada parte del cuerpo.',
      ],
      ejemplo: {
        enunciado: 'En un relieve egipcio, el faraón es el triple de alto que sus sirvientes. ¿Está más cerca?',
        pasos: [{ texto: 'No: en Egipto el tamaño no indica distancia.' }, { texto: 'Se le dibuja más grande porque es el más importante: es una escala jerárquica.' }],
      },
      dibujo: {
        titulo: 'Una figura egipcia',
        pasos: [
          'Traza una rejilla de líneas horizontales: los egipcios medían el cuerpo con cuadrículas.',
          'Dibuja la cabeza de perfil, mirando a la derecha, pero con el ojo de frente.',
          'Dibuja el torso de frente: hombros anchos que se estrechan hacia la cintura.',
          'Añade el faldellín y las piernas de perfil, una adelantada, con los dos pies en el suelo.',
          'Termina con los brazos, uno caído y otro hacia delante, y el tocado sobre la cabeza.',
        ],
      },
      preguntas: [
        { p: '¿Dónde están algunas de las pinturas rupestres más famosas?', o: ['En las cuevas de Altamira y Lascaux', 'En las pirámides de Guiza', 'En el Partenón', 'En la Capilla Sixtina'], c: 0 },
        { p: '¿Con qué pintaban en la prehistoria?', o: ['Con tierras, carbón y grasa animal', 'Con óleo en tubos', 'Con acrílico', 'Con tinta china'], c: 0 },
        { p: '¿Qué es la Venus de Willendorf?', o: ['Una figurilla prehistórica de mujer', 'Una pintura del Renacimiento', 'Un templo griego', 'Una escultura romana de mármol'], c: 0 },
        { p: '¿Qué dice la ley de frontalidad egipcia?', o: ['Cada parte del cuerpo se muestra desde su ángulo más claro', 'Todo se pinta de frente', 'Las figuras lejanas son más pequeñas', 'Solo se pintan perfiles'], c: 0 },
        { p: 'En una figura egipcia, ¿cómo se dibuja el ojo?', o: ['De frente, aunque la cabeza esté de perfil', 'De perfil', 'Cerrado', 'No se dibuja'], c: 0 },
        { p: 'En el arte egipcio, una figura más grande significa…', o: ['Que es más importante', 'Que está más cerca', 'Que es más joven', 'Que es un dios animal'], c: 0, x: 'Es la escala jerárquica: el tamaño marca el rango.' },
        { p: '¿Para qué usaban los egipcios una cuadrícula al dibujar?', o: ['Para seguir el canon de proporciones', 'Para hacer perspectiva', 'Para mezclar colores', 'Para firmar la obra'], c: 0 },
        { p: '¿A qué servía sobre todo el arte egipcio?', o: ['Al faraón y a la vida después de la muerte', 'A decorar casas de campesinos', 'Al comercio con Roma', 'A ilustrar novelas'], c: 0 },
      ],
      fechas: [
        { t: 'Venus de Willendorf', a: -25000 },
        { t: 'Bisontes de la cueva de Altamira', a: -14000 },
        { t: 'Comienza Stonehenge', a: -3000 },
        { t: 'Gran Esfinge de Guiza', a: -2500 },
        { t: 'Busto de Nefertiti', a: -1345 },
      ],
    },
    'his-clasico': {
      titulo: 'Grecia y Roma',
      teoria: [
        'Los griegos buscaron la belleza ideal a través de la proporción. Sus esculturas pasaron de figuras rígidas (kuroi) al contrapposto: el peso en una pierna, la cadera y los hombros inclinados, el cuerpo vivo. Policleto escribió un canon de medidas del cuerpo perfecto.',
        'En arquitectura crearon tres órdenes, que se reconocen por el capitel de la columna: dórico (sencillo), jónico (con volutas en espiral) y corintio (con hojas de acanto). El Partenón de Atenas es el templo dórico más famoso.',
        'Roma heredó el arte griego y lo puso al servicio del imperio: retratos realistas, mosaicos y una ingeniería nueva con el arco, la bóveda, la cúpula y el hormigón, como en el Coliseo y el Panteón.',
      ],
      ejemplo: {
        enunciado: 'Ves una columna con el capitel en forma de espiral. ¿De qué orden es?',
        pasos: [{ texto: 'Fíjate en lo alto de la columna: el capitel.' }, { texto: 'Las volutas en espiral son del orden jónico; si tuviera hojas sería corintio, y si fuera liso, dórico.' }],
      },
      dibujo: {
        titulo: 'Un templo griego',
        pasos: [
          'Dibuja la base del templo con tres escalones.',
          'Levanta seis columnas iguales y a la misma distancia, cada una con su capitel.',
          'Pon encima el entablamento: una franja horizontal que apoya sobre las columnas.',
          'Corona el templo con el frontón, un triángulo bajo y ancho.',
          'Añade las estrías de las columnas y una persona a escala para ver lo grande que es.',
        ],
      },
      preguntas: [
        { p: '¿Qué es el contrapposto?', o: ['Apoyar el peso en una pierna para dar vida a la figura', 'Un tipo de columna', 'Una técnica de mosaico', 'Un templo romano'], c: 0 },
        { p: '¿Cuál es el orden griego más sencillo?', o: ['Dórico', 'Jónico', 'Corintio', 'Gótico'], c: 0 },
        { p: '¿Qué capitel lleva hojas de acanto?', o: ['El corintio', 'El dórico', 'El jónico', 'El toscano'], c: 0 },
        { p: '¿Qué templo dórico está en la Acrópolis de Atenas?', o: ['El Partenón', 'El Panteón', 'El Coliseo', 'La Alhambra'], c: 0 },
        { p: '¿Quién escribió un canon de proporciones del cuerpo en Grecia?', o: ['Policleto', 'Homero', 'Vitruvio', 'Julio César'], c: 0 },
        { p: '¿Qué aportó sobre todo Roma a la arquitectura?', o: ['El arco, la bóveda, la cúpula y el hormigón', 'Las pirámides', 'Los rascacielos', 'El arco ojival'], c: 0 },
        { p: '¿Cómo eran los retratos romanos?', o: ['Muy realistas, con arrugas y defectos', 'Siempre idealizados', 'Abstractos', 'Solo de perfil'], c: 0 },
        { p: '¿Qué edificio romano tiene una gran cúpula con un óculo en lo alto?', o: ['El Panteón', 'El Coliseo', 'El Partenón', 'El Circo Máximo'], c: 0 },
      ],
      fechas: [
        { t: 'Kuros de Anavysos', a: -530 },
        { t: 'Empieza la construcción del Partenón', a: -447 },
        { t: 'Venus de Milo', a: -130 },
        { t: 'Se inaugura el Coliseo', a: 80 },
        { t: 'Se termina el Panteón de Roma', a: 125 },
      ],
    },
    'his-renacimiento': {
      titulo: 'Renacimiento y Barroco',
      teoria: [
        'En la Italia del siglo XV los artistas miraron otra vez a Grecia y Roma y pusieron al ser humano en el centro. Brunelleschi descubrió la perspectiva lineal con un punto de fuga, y la pintura empezó a parecer una ventana.',
        'Leonardo da Vinci difuminó los contornos con el sfumato (La Gioconda), Miguel Ángel esculpió el David y pintó la bóveda de la Capilla Sixtina, y Rafael ordenó sus escenas con composiciones en pirámide, equilibradas y serenas.',
        'El Barroco (siglo XVII) buscó emocionar: movimiento, diagonales y fuertes contrastes de luz. Caravaggio usó el tenebrismo, figuras que salen de un fondo negro, y Velázquez y Rembrandt llevaron la luz y el retrato a otro nivel.',
      ],
      ejemplo: {
        enunciado: '¿Cómo distinguir un cuadro renacentista de uno barroco?',
        pasos: [{ texto: 'Renacimiento: calma, simetría y composición estable, a menudo en pirámide.' }, { texto: 'Barroco: diagonales, movimiento y contrastes fuertes de luz y sombra.' }],
      },
      dibujo: {
        titulo: 'Un retrato en pirámide',
        pasos: [
          'Dibuja el marco del cuadro, más alto que ancho.',
          'Traza un triángulo suave: la figura va a caber dentro.',
          'Pon la cabeza en lo alto del triángulo, con el cuello.',
          'Baja los hombros y los brazos siguiendo los lados, y cruza las manos en la base.',
          'Detrás, un paisaje lejano con colinas suaves: la perspectiva atmosférica.',
        ],
      },
      preguntas: [
        { p: '¿Quién descubrió la perspectiva lineal en el Renacimiento?', o: ['Brunelleschi', 'Caravaggio', 'Rembrandt', 'Goya'], c: 0 },
        { p: '¿Qué es el sfumato?', o: ['Difuminar los contornos con suavidad', 'Pintar con mucho contraste', 'Pintar al fresco', 'Dorar el fondo'], c: 0 },
        { p: '¿Quién pintó la bóveda de la Capilla Sixtina?', o: ['Miguel Ángel', 'Leonardo da Vinci', 'Rafael', 'Botticelli'], c: 0 },
        { p: '¿Qué composición usaba a menudo Rafael?', o: ['En pirámide', 'En diagonal', 'En espiral', 'Sin centro'], c: 0 },
        { p: '¿Qué es el tenebrismo?', o: ['Figuras muy iluminadas sobre un fondo casi negro', 'Pintar solo paisajes', 'Pintar sin sombras', 'Un tipo de escultura'], c: 0 },
        { p: '¿Qué pintor barroco es famoso por el tenebrismo?', o: ['Caravaggio', 'Rafael', 'Monet', 'Picasso'], c: 0 },
        { p: '¿Qué busca sobre todo el Barroco?', o: ['Emocionar con movimiento y contraste', 'La calma total', 'La abstracción', 'Copiar el arte egipcio'], c: 0 },
        { p: '¿Quién pintó Las Meninas?', o: ['Velázquez', 'El Greco', 'Rubens', 'Goya'], c: 0 },
      ],
      fechas: [
        { t: 'El nacimiento de Venus, de Botticelli', a: 1485 },
        { t: 'Leonardo empieza La Gioconda', a: 1503 },
        { t: 'Miguel Ángel empieza la bóveda de la Capilla Sixtina', a: 1508 },
        { t: 'La vocación de San Mateo, de Caravaggio', a: 1600 },
        { t: 'Las Meninas, de Velázquez', a: 1656 },
      ],
    },
    'his-sigloxix': {
      titulo: 'Del Neoclasicismo al Impresionismo',
      teoria: [
        'El Neoclasicismo (fines del XVIII) volvió al orden de Grecia y Roma, con dibujo nítido y temas heroicos, como en David. El Romanticismo respondió con emoción, naturaleza salvaje y libertad: Goya, Delacroix, Turner. El Realismo, con Courbet, pintó la vida corriente tal cual era.',
        'Los impresionistas, como Monet, Renoir y Degas, salieron a pintar al aire libre para atrapar la luz de un instante: pinceladas cortas y sueltas, colores puros uno junto a otro y sombras de color en vez de negras. El nombre viene de Impresión, sol naciente, de Monet.',
        'Después, los postimpresionistas fueron cada uno por su lado: Van Gogh con color y trazo expresivos, Cézanne reduciendo la naturaleza a formas geométricas, Seurat con puntos de color.',
      ],
      ejemplo: {
        enunciado: '¿Por qué las sombras de un cuadro impresionista son azules o violetas?',
        pasos: [{ texto: 'Al aire libre, la sombra recibe la luz azul del cielo.' }, { texto: 'Los impresionistas pintaban lo que veían, no lo que «sabían»: por eso evitaban el negro.' }],
      },
      dibujo: {
        titulo: 'Un paisaje impresionista',
        pasos: [
          'Traza la línea del horizonte, un poco por encima de la mitad.',
          'Dibuja el sol bajo, a la derecha.',
          'Añade una barca con una figura sobre el agua.',
          'Pinta el reflejo del sol con trazos cortos y horizontales que se estrechan hacia abajo.',
          'Llena el agua de pinceladas cortas y sueltas: así se pinta la luz que se mueve.',
        ],
      },
      preguntas: [
        { p: '¿Qué movimiento volvió al orden de Grecia y Roma?', o: ['El Neoclasicismo', 'El Romanticismo', 'El Impresionismo', 'El Cubismo'], c: 0 },
        { p: '¿Qué valoraba sobre todo el Romanticismo?', o: ['La emoción, la naturaleza y la libertad', 'La geometría pura', 'Las reglas fijas', 'La vida diaria sin adornos'], c: 0 },
        { p: '¿Qué pintaba el Realismo de Courbet?', o: ['La vida corriente tal cual era', 'Escenas mitológicas idealizadas', 'Sueños', 'Formas abstractas'], c: 0 },
        { p: '¿De qué cuadro sale el nombre «Impresionismo»?', o: ['Impresión, sol naciente, de Monet', 'La noche estrellada', 'Las Meninas', 'El grito'], c: 0 },
        { p: '¿Cómo son las pinceladas impresionistas?', o: ['Cortas, sueltas y de colores puros', 'Largas y muy lisas', 'Invisibles', 'Solo en blanco y negro'], c: 0 },
        { p: '¿De qué color pintaban las sombras los impresionistas?', o: ['De colores, como azul o violeta', 'Siempre negras', 'Grises', 'No pintaban sombras'], c: 0, x: 'Al aire libre, la sombra se tiñe con el azul del cielo.' },
        { p: '¿Qué postimpresionista redujo la naturaleza a formas geométricas?', o: ['Cézanne', 'Monet', 'Degas', 'David'], c: 0 },
        { p: '¿Quién pintó La noche estrellada?', o: ['Van Gogh', 'Renoir', 'Turner', 'Seurat'], c: 0 },
      ],
      fechas: [
        { t: 'El juramento de los Horacios, de David', a: 1784 },
        { t: 'El 3 de mayo de 1808, de Goya', a: 1814 },
        { t: 'La Libertad guiando al pueblo, de Delacroix', a: 1830 },
        { t: 'Impresión, sol naciente, de Monet', a: 1872 },
        { t: 'La noche estrellada, de Van Gogh', a: 1889 },
      ],
    },
    'his-vanguardias': {
      titulo: 'Las vanguardias del siglo XX',
      teoria: [
        'Con la fotografía ya capaz de copiar la realidad, la pintura se preguntó para qué servía. Las vanguardias rompieron las reglas: el Fauvismo liberó el color, y el Cubismo de Picasso y Braque mostró un objeto desde varios puntos de vista a la vez, con planos geométricos.',
        'Kandinsky y Mondrian llegaron a la abstracción, sin figuras; el Surrealismo de Dalí y Magritte pintó los sueños; y Duchamp declaró que un objeto cualquiera puede ser arte si el artista lo elige.',
        'En México, el muralismo de Rivera, Orozco y Siqueiros llevó la historia del país a los muros públicos, y Frida Kahlo pintó su propia vida. Tras 1950, el arte pop de Warhol tomó la publicidad y los objetos de consumo.',
      ],
      ejemplo: {
        enunciado: 'En un retrato ves un ojo de frente sobre una cara de perfil. ¿Qué movimiento es?',
        pasos: [{ texto: 'Mostrar a la vez varios puntos de vista es la idea central del Cubismo.' }, { texto: 'Curiosamente, recuerda a la ley de frontalidad egipcia, con 4000 años de diferencia.' }],
      },
      dibujo: {
        titulo: 'Un rostro cubista',
        pasos: [
          'Dibuja el óvalo de la cara.',
          'Pártelo con una línea quebrada de arriba abajo.',
          'En la mitad izquierda, la cara de frente: un ojo y media boca.',
          'En la mitad derecha, la cara de perfil: la nariz saliente y otro ojo, también de frente.',
          'Añade planos geométricos en el pelo, la mejilla y el cuello: cada uno puede ir de un color.',
        ],
      },
      preguntas: [
        { p: '¿Qué muestra el Cubismo?', o: ['Un objeto desde varios puntos de vista a la vez', 'Paisajes al aire libre', 'Sueños realistas', 'Solo colores sin formas'], c: 0 },
        { p: '¿Quiénes crearon el Cubismo?', o: ['Picasso y Braque', 'Monet y Renoir', 'Dalí y Magritte', 'Rivera y Orozco'], c: 0 },
        { p: '¿Qué liberó sobre todo el Fauvismo?', o: ['El color', 'La perspectiva', 'El claroscuro', 'La proporción'], c: 0 },
        { p: '¿Qué es el arte abstracto?', o: ['Arte sin figuras reconocibles', 'Arte que copia fotos', 'Arte solo en mármol', 'Arte religioso'], c: 0 },
        { p: '¿Qué pintaba el Surrealismo?', o: ['El mundo de los sueños', 'Batallas históricas', 'Bodegones realistas', 'Retratos de reyes'], c: 0 },
        { p: '¿Quiénes son los tres grandes del muralismo mexicano?', o: ['Rivera, Orozco y Siqueiros', 'Kahlo, Tamayo y Toledo', 'Picasso, Dalí y Miró', 'Goya, Velázquez y El Greco'], c: 0 },
        { p: '¿Qué tomó el arte pop como tema?', o: ['La publicidad y los objetos de consumo', 'La mitología griega', 'Los santos', 'La naturaleza salvaje'], c: 0 },
        { p: '¿Qué cuadro de Picasso denuncia el bombardeo de una ciudad?', o: ['Guernica', 'Las señoritas de Avignon', 'La persistencia de la memoria', 'Los girasoles'], c: 0 },
      ],
      fechas: [
        { t: 'Las señoritas de Avignon, de Picasso', a: 1907 },
        { t: 'Diego Rivera empieza los murales de la SEP', a: 1923 },
        { t: 'La persistencia de la memoria, de Dalí', a: 1931 },
        { t: 'Guernica, de Picasso', a: 1937 },
        { t: 'Las latas de sopa Campbell, de Warhol', a: 1962 },
      ],
    },
  },
  guias: {
    dibujo: {
      intro: 'Dibujar es aprender a ver: medir, comparar y simplificar lo que tienes delante. Cada lección trae una guía paso a paso que se abre en el lienzo para que la sigas.',
      errores: [
        'Empezar por los detalles sin encajar antes las formas grandes.',
        'Apretar el lápiz desde el principio: las líneas de tanteo deben ser suaves.',
        'Poner los ojos demasiado arriba en un rostro: van a la mitad de la cabeza.',
      ],
      consejo: 'Dibuja un poco cada día, aunque sean diez minutos. Repite la misma guía varias veces y oculta la capa de la guía para comprobar cuánto aguantas sin ella.',
    },
    color: {
      intro: 'El color es lo primero que se siente de un cuadro. Entender cómo se mezcla, cómo se combina y cuánto pesa el valor frente al tono te deja elegir paletas con intención en vez de al azar.',
      errores: [
        'Fijarse solo en el tono y olvidar el valor: un cuadro sin claros ni oscuros se ve plano aunque tenga muchos colores.',
        'Oscurecer siempre con negro: ensucia el color. Prueba con su complementario o con un tono más frío.',
        'Poner el punto de interés justo en el centro: en un tercio suele tener más fuerza.',
      ],
      consejo: 'Antes de pintar, haz una miniatura en tres valores (claro, medio y oscuro). Si funciona en gris, funcionará en color.',
    },
    fotografia: {
      intro: 'Fotografiar es escribir con luz: elegir de dónde viene, qué entra en el encuadre y cuánta llega al sensor. Lo que aprendiste de composición en el dibujo vale igual con la cámara.',
      errores: [
        'Disparar con la luz de frente siempre: aplana. La luz lateral da volumen.',
        'Cortar a las personas justo por las articulaciones (rodillas, codos, cuello).',
        'Subir el ISO de más cuando bastaba con abrir el diafragma o bajar la velocidad.',
      ],
      consejo: 'Haz la misma foto de tres maneras (otra luz, otro encuadre, otra exposición) y compáralas. En el editor de Arte puedes recortarla y enderezarla después.',
    },
    historia: {
      intro: 'La historia del arte no es una lista de nombres: es ver cómo cada época resolvió los mismos problemas —cómo mostrar el cuerpo, el espacio, la luz— y por qué. Al dibujar «a la manera de» cada época entiendes sus reglas desde dentro.',
      errores: [
        'Memorizar fechas sueltas: mejor ordénalas por épocas y relaciónalas con lo que pasaba.',
        'Juzgar el arte antiguo como «mal hecho»: los egipcios sabían dibujar en perspectiva, pero seguían otras reglas.',
        'Confundir estilos vecinos: fíjate en la composición, la luz y la pincelada antes que en el tema.',
      ],
      consejo: 'Para cada época, quédate con una obra y una idea («Barroco: Caravaggio, luz contra oscuridad»). Luego dibuja su guía en el editor de Arte.',
    },
  },
}
