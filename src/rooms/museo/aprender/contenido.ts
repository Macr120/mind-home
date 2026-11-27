import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de historia en español (la fuente). Cada idioma aporta su
 * `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en español.
 * En `fechas`, los años negativos son antes de nuestra era.
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    antigua: 'El mundo antiguo',
    moderna: 'Edad moderna y contemporánea',
    patrimonio: 'Patrimonio y memoria',
    medieval: 'La Edad Media',
    actual: 'El mundo desde 1945',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'Las primeras civilizaciones',
      teoria: [
        'Hace unos 11 000 años, en el Creciente Fértil (entre los ríos Tigris y Éufrates, el Nilo y Levante), la gente empezó a cultivar y a criar animales: nacieron las aldeas y, con los excedentes, las ciudades.',
        'En Mesopotamia los sumerios inventaron la escritura cuneiforme hacia el 3200 a. C., sobre tablillas de barro. Babilonia dejó uno de los primeros códigos de leyes, el de Hammurabi.',
        'En Egipto, el Nilo y sus crecidas sostuvieron un reino gobernado por faraones, con escritura jeroglífica y pirámides como tumbas reales.',
      ],
      ejemplo: {
        enunciado: '¿Por qué las primeras civilizaciones nacen junto a grandes ríos?',
        pasos: [{ texto: 'Los ríos dan agua para regar y tierra fértil con cada crecida.' }, { texto: 'Más comida permite más gente, ciudades y oficios que no son la agricultura.' }],
      },
      preguntas: [
        { p: '¿Qué pueblo inventó la escritura cuneiforme?', o: ['Los sumerios', 'Los egipcios', 'Los griegos', 'Los fenicios'], c: 0 },
        { p: '¿Entre qué ríos estaba Mesopotamia?', o: ['Tigris y Éufrates', 'Nilo y Jordán', 'Indo y Ganges', 'Danubio y Rin'], c: 0, x: 'Mesopotamia significa «entre ríos».' },
        { p: '¿Qué fue el Código de Hammurabi?', o: ['Una de las primeras recopilaciones de leyes escritas', 'Un calendario egipcio', 'Un poema épico griego', 'Un mapa de Babilonia'], c: 0 },
        { p: '¿Para qué se construyeron las pirámides de Guiza?', o: ['Como tumbas de faraones', 'Como templos de los griegos', 'Como graneros', 'Como observatorios romanos'], c: 0 },
        { p: '¿Qué cambio permitió que surgieran las primeras ciudades?', o: ['La agricultura', 'La imprenta', 'La rueda hidráulica', 'La moneda de papel'], c: 0 },
      ],
      fechas: [
        { t: 'Primeras aldeas agrícolas en el Creciente Fértil', a: -9000 },
        { t: 'Escritura cuneiforme en Sumer', a: -3200 },
        { t: 'Gran Pirámide de Guiza', a: -2560 },
        { t: 'Código de Hammurabi', a: -1754 },
        { t: 'Reinado de Tutankamón', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'La antigua Grecia',
      teoria: [
        'Grecia no era un país sino muchas ciudades-estado (polis) independientes, como Atenas y Esparta, que compartían lengua, dioses y los Juegos Olímpicos.',
        'Atenas creó la democracia: los ciudadanos varones votaban las leyes en asamblea (mujeres, esclavos y extranjeros quedaban fuera). Allí pensaron Sócrates, Platón y Aristóteles, fundadores de la filosofía occidental.',
        'Alejandro Magno, rey de Macedonia, conquistó desde Grecia hasta la India y repartió la cultura griega por Oriente: la época helenística.',
      ],
      ejemplo: {
        enunciado: '¿En qué se parece la democracia ateniense a la actual y en qué no?',
        pasos: [{ texto: 'Se parece: las leyes se votan.' }, { texto: 'No se parece: votaban directamente y solo una minoría de la población.' }],
      },
      preguntas: [
        { p: '¿Qué era una polis?', o: ['Una ciudad-estado independiente', 'Un templo', 'Un tipo de barco', 'Un ejército'], c: 0 },
        { p: '¿Qué ciudad griega es la cuna de la democracia?', o: ['Atenas', 'Esparta', 'Troya', 'Corinto'], c: 0 },
        { p: '¿Quién fue maestro de Alejandro Magno?', o: ['Aristóteles', 'Sócrates', 'Homero', 'Pitágoras'], c: 0 },
        { p: '¿Quiénes NO podían votar en la Atenas clásica?', o: ['Mujeres, esclavos y extranjeros', 'Solo los esclavos', 'Los soldados', 'Los mayores de 40 años'], c: 0 },
        { p: '¿A quién se atribuyen la Ilíada y la Odisea?', o: ['Homero', 'Platón', 'Heródoto', 'Sófocles'], c: 0 },
      ],
      fechas: [
        { t: 'Primeros Juegos Olímpicos', a: -776 },
        { t: 'Reformas democráticas de Clístenes en Atenas', a: -508 },
        { t: 'Batalla de Maratón', a: -490 },
        { t: 'Muerte de Sócrates', a: -399 },
        { t: 'Muerte de Alejandro Magno', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Roma',
      teoria: [
        'Según la leyenda, Rómulo fundó Roma en el 753 a. C. Fue reino, luego república (gobernada por cónsules y el Senado) y, desde Augusto, imperio.',
        'Roma dominó todo el Mediterráneo y dejó el latín (madre del español, el francés, el italiano…), el derecho romano, calzadas, acueductos y ciudades por toda Europa.',
        'En el 395 el imperio se dividió en dos. El de Occidente cayó en el 476; el de Oriente (Bizancio) duró hasta 1453.',
      ],
      ejemplo: {
        enunciado: '¿Por qué decimos que el español es una lengua romance?',
        pasos: [{ texto: 'Viene del latín que hablaban los romanos en Hispania.' }, { texto: '«Romance» quiere decir «a la manera de Roma».' }],
      },
      preguntas: [
        { p: '¿Quién fue el primer emperador romano?', o: ['Augusto', 'Julio César', 'Nerón', 'Constantino'], c: 0, x: 'Julio César fue dictador, pero nunca emperador.' },
        { p: '¿Qué lengua hablaban los romanos?', o: ['Latín', 'Griego', 'Italiano', 'Etrusco'], c: 0 },
        { p: '¿Qué ciudad sepultó el Vesubio en el año 79?', o: ['Pompeya', 'Roma', 'Cartago', 'Atenas'], c: 0 },
        { p: '¿Qué órgano tenía mucho poder en la República romana?', o: ['El Senado', 'El faraón', 'La asamblea de Esparta', 'El parlamento inglés'], c: 0 },
        { p: '¿Qué parte del imperio sobrevivió hasta 1453?', o: ['La de Oriente (Bizancio)', 'La de Occidente', 'Hispania', 'Ninguna'], c: 0 },
      ],
      fechas: [
        { t: 'Fundación legendaria de Roma', a: -753 },
        { t: 'Nace la República romana', a: -509 },
        { t: 'Asesinato de Julio César', a: -44 },
        { t: 'El Vesubio sepulta Pompeya', a: 79 },
        { t: 'Caída del Imperio romano de Occidente', a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'Las civilizaciones de América',
      teoria: [
        'En Mesoamérica los olmecas fueron una de las primeras culturas complejas. Les siguieron Teotihuacan, los mayas —con escritura propia, un calendario muy preciso y el uso del cero— y, ya en el siglo XIV, los mexicas, que fundaron Tenochtitlan en un islote del lago de Texcoco.',
        'En los Andes, los incas construyeron el mayor imperio de América, unido por miles de kilómetros de caminos, con Cuzco como capital y ciudades como Machu Picchu.',
        'La llegada de los europeos desde 1492 trajo la conquista, epidemias que diezmaron a la población y un intercambio de plantas, animales y culturas entre continentes.',
      ],
      ejemplo: {
        enunciado: '¿Qué productos de América cambiaron la comida del mundo?',
        pasos: [{ texto: 'El maíz, la papa, el tomate, el cacao y el chile.' }, { texto: 'Viajaron a Europa, África y Asia en el llamado intercambio colombino.' }],
      },
      preguntas: [
        { p: '¿Qué cultura usaba el cero y un calendario muy preciso?', o: ['La maya', 'La inca', 'La olmeca', 'La guaraní'], c: 0 },
        { p: '¿Dónde fundaron los mexicas Tenochtitlan?', o: ['En un islote del lago de Texcoco', 'En la península de Yucatán', 'En los Andes', 'A orillas del Pacífico'], c: 0 },
        { p: '¿Cuál fue la capital del Imperio inca?', o: ['Cuzco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: '¿Cuál de estos alimentos es originario de América?', o: ['El cacao', 'El trigo', 'El arroz', 'La caña de azúcar'], c: 0 },
        { p: '¿Qué unía al Imperio inca?', o: ['Una red de caminos', 'Un gran río navegable', 'Un muro de piedra', 'Un ferrocarril'], c: 0 },
      ],
      fechas: [
        { t: 'Florecen los olmecas', a: -1200 },
        { t: 'Empieza el periodo clásico maya', a: 250 },
        { t: 'Fundación de Tenochtitlan', a: 1325 },
        { t: 'Construcción de Machu Picchu', a: 1450 },
        { t: 'Caída de Tenochtitlan', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Renacimiento y grandes viajes',
      teoria: [
        'Entre los siglos XV y XVI, en Italia y luego en toda Europa, se volvió a mirar a Grecia y Roma: el humanismo puso al ser humano en el centro. Leonardo da Vinci, Miguel Ángel y Rafael son sus grandes artistas.',
        'La imprenta de Gutenberg (hacia 1450) abarató los libros y aceleró la difusión de las ideas, también las de Lutero, que en 1517 inició la Reforma protestante.',
        'Portugal y Castilla buscaron rutas por mar hacia Asia: Colón llegó a América en 1492 y la expedición de Magallanes y Elcano dio la primera vuelta al mundo.',
      ],
      ejemplo: {
        enunciado: '¿Por qué la imprenta ayudó a la Reforma?',
        pasos: [{ texto: 'Las ideas de Lutero se imprimieron por miles en pocas semanas.' }, { texto: 'Antes, copiar un libro a mano tomaba meses.' }],
      },
      preguntas: [
        { p: '¿Quién pintó la Mona Lisa?', o: ['Leonardo da Vinci', 'Miguel Ángel', 'Rafael', 'Botticelli'], c: 0 },
        { p: '¿Qué invento de Gutenberg cambió la difusión del saber?', o: ['La imprenta de tipos móviles', 'El telescopio', 'La brújula', 'El reloj mecánico'], c: 0 },
        { p: '¿Quién inició la Reforma protestante?', o: ['Martín Lutero', 'Juan Calvino', 'Erasmo', 'Enrique VIII'], c: 0 },
        { p: '¿Qué expedición dio la primera vuelta al mundo?', o: ['La de Magallanes y Elcano', 'La de Colón', 'La de Vasco da Gama', 'La de Marco Polo'], c: 0 },
        { p: '¿Qué ponía en el centro el humanismo?', o: ['Al ser humano', 'A la Iglesia', 'Al rey', 'A la naturaleza salvaje'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg imprime con tipos móviles', a: 1450 },
        { t: 'Caída de Constantinopla', a: 1453 },
        { t: 'Colón llega a América', a: 1492 },
        { t: 'Lutero publica sus 95 tesis', a: 1517 },
        { t: 'Termina la primera vuelta al mundo', a: 1522 },
        { t: 'Copérnico publica que la Tierra gira alrededor del Sol', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: 'La era de las revoluciones',
      teoria: [
        'La Ilustración (siglo XVIII) defendió la razón, la libertad y la división de poderes contra la monarquía absoluta. Sus ideas inspiraron la independencia de Estados Unidos (1776) y la Revolución francesa (1789), con su lema «libertad, igualdad, fraternidad».',
        'Entre 1810 y 1825 casi toda Hispanoamérica se independizó de España.',
        'Al mismo tiempo, la Revolución industrial empezó en Gran Bretaña: la máquina de vapor, las fábricas y el ferrocarril cambiaron el trabajo y las ciudades.',
      ],
      ejemplo: {
        enunciado: '¿Qué tienen en común la independencia de EE. UU. y la Revolución francesa?',
        pasos: [{ texto: 'Ambas se apoyan en las ideas de la Ilustración.' }, { texto: 'Rechazan el poder absoluto de un rey y proclaman derechos de los ciudadanos.' }],
      },
      preguntas: [
        { p: '¿Qué hecho se toma como inicio de la Revolución francesa?', o: ['La toma de la Bastilla', 'La coronación de Napoleón', 'La batalla de Waterloo', 'La muerte de Luis XIV'], c: 0 },
        { p: '¿Dónde empezó la Revolución industrial?', o: ['En Gran Bretaña', 'En Francia', 'En Estados Unidos', 'En Alemania'], c: 0 },
        { p: '¿Quién propuso la división de poderes?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napoleón'], c: 0 },
        { p: '¿Qué movimiento defendía la razón frente a la tradición en el siglo XVIII?', o: ['La Ilustración', 'El Renacimiento', 'El Romanticismo', 'La Contrarreforma'], c: 0 },
        { p: '¿Qué invento movió las primeras fábricas?', o: ['La máquina de vapor', 'El motor eléctrico', 'El motor de gasolina', 'La energía nuclear'], c: 0 },
      ],
      fechas: [
        { t: 'Watt patenta su máquina de vapor', a: 1769 },
        { t: 'Independencia de Estados Unidos', a: 1776 },
        { t: 'Toma de la Bastilla', a: 1789 },
        { t: 'Grito de Dolores: empieza la independencia de México', a: 1810 },
        { t: 'Brasil abole la esclavitud', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'El siglo XX',
      teoria: [
        'Dos guerras mundiales (1914–1918 y 1939–1945) marcaron el siglo. La segunda, con el Holocausto y las bombas atómicas, llevó a crear la ONU en 1945.',
        'Después vino la Guerra Fría entre Estados Unidos y la Unión Soviética: carrera de armas y carrera espacial, que llevó al ser humano a la Luna en 1969. Terminó con la caída del Muro de Berlín (1989) y el fin de la URSS (1991).',
        'Fue también el siglo de la descolonización de África y Asia, el voto de las mujeres, los derechos civiles y el nacimiento de internet.',
      ],
      ejemplo: {
        enunciado: '¿Por qué se llamó «fría» a la Guerra Fría?',
        pasos: [{ texto: 'Las dos superpotencias nunca se enfrentaron directamente.' }, { texto: 'Compitieron con armas, espionaje, propaganda y guerras en otros países.' }],
      },
      preguntas: [
        { p: '¿Qué organización se fundó en 1945 para evitar otra guerra mundial?', o: ['La ONU', 'La OTAN', 'La Unión Europea', 'La Sociedad de Naciones'], c: 0, x: 'La Sociedad de Naciones fue la de 1919, que fracasó.' },
        { p: '¿Quién fue el primer ser humano en pisar la Luna?', o: ['Neil Armstrong', 'Yuri Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin fue el primero en ir al espacio (1961).' },
        { p: '¿Qué simbolizó la caída del Muro de Berlín?', o: ['El fin de la Guerra Fría', 'El inicio de la Segunda Guerra Mundial', 'La fundación de la ONU', 'La llegada a la Luna'], c: 0 },
        { p: '¿Qué hecho desencadenó la Primera Guerra Mundial?', o: ['El asesinato del archiduque Francisco Fernando', 'La invasión de Polonia', 'El ataque a Pearl Harbor', 'La Revolución rusa'], c: 0, x: 'La invasión de Polonia abrió la Segunda.' },
        { p: '¿Entre qué potencias fue la Guerra Fría?', o: ['Estados Unidos y la Unión Soviética', 'Alemania y Francia', 'China y Japón', 'Reino Unido y España'], c: 0 },
      ],
      fechas: [
        { t: 'Empieza la Revolución mexicana', a: 1910 },
        { t: 'Empieza la Primera Guerra Mundial', a: 1914 },
        { t: 'Revolución rusa', a: 1917 },
        { t: 'Empieza la Segunda Guerra Mundial', a: 1939 },
        { t: 'Llegada a la Luna', a: 1969 },
        { t: 'Caída del Muro de Berlín', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'Cómo se hace la historia',
      teoria: [
        'La historia se reconstruye con fuentes. Las primarias son de la época (una carta, una moneda, una foto, un diario); las secundarias son lo que se escribió después a partir de ellas (un libro de texto, un documental).',
        'Toda fuente tiene un autor con intereses: hay que preguntarse quién la hizo, cuándo, para quién y qué calla. Contrastar varias fuentes es la base del oficio.',
        'La arqueología estudia los restos materiales y los data con métodos como el carbono 14; los museos los conservan y los explican al público.',
      ],
      ejemplo: {
        enunciado: 'Un periódico de 1810 que narra el Grito de Dolores, ¿qué fuente es?',
        pasos: [{ texto: 'Es de la misma época que el hecho.' }, { texto: 'Es una fuente primaria, aunque hay que leerla con su sesgo.' }],
      },
      preguntas: [
        { p: '¿Cuál es una fuente primaria sobre la Revolución francesa?', o: ['Una carta escrita en París en 1789', 'Un libro de texto actual', 'Una película de 2010', 'Un artículo de Wikipedia'], c: 0 },
        { p: '¿Para qué sirve el carbono 14?', o: ['Para fechar restos orgánicos', 'Para limpiar pinturas', 'Para traducir inscripciones', 'Para medir la altura de un edificio'], c: 0 },
        { p: 'Contrastar fuentes significa…', o: ['Compararlas para ver en qué coinciden y en qué no', 'Quedarse con la más antigua', 'Copiar la más larga', 'Descartar las que no gustan'], c: 0 },
        { p: '¿Qué disciplina estudia el pasado por sus restos materiales?', o: ['La arqueología', 'La astrología', 'La geología', 'La filología'], c: 0 },
        { p: 'Un documental sobre los mayas hecho en 2020 es una fuente…', o: ['Secundaria', 'Primaria', 'Arqueológica', 'Oral'], c: 0 },
        { p: '¿Qué hay que preguntarle a toda fuente?', o: ['Quién la hizo, cuándo y para quién', 'Solo cuánto mide', 'Solo de qué color es', 'Nada: toda fuente dice la verdad'], c: 0 },
        { p: 'Una moneda romana hallada en una excavación es…', o: ['Una fuente primaria', 'Una fuente secundaria', 'Una leyenda', 'Una copia moderna'], c: 0 },
        { p: '¿Qué hace un museo con los restos del pasado?', o: ['Los conserva y los explica al público', 'Los vende', 'Los destruye tras estudiarlos', 'Los esconde'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Mitos y dioses',
      teoria: [
        'Los mitos son relatos que explican el origen del mundo, de los dioses y de las costumbres de un pueblo. No pretenden ser historia: transmiten valores y una manera de ver el mundo.',
        'Cada cultura tuvo su panteón: Zeus y los olímpicos en Grecia (Júpiter en Roma), Ra y Osiris en Egipto, Odín y Thor entre los nórdicos, Quetzalcóatl y Huitzilopochtli en Mesoamérica.',
        'Muchos mitos comparten patrones: el diluvio, el héroe que baja al inframundo, la creación a partir del caos.',
      ],
      ejemplo: {
        enunciado: '¿Qué explica el mito de Prometeo?',
        pasos: [{ texto: 'Prometeo roba el fuego a los dioses para dárselo a los humanos.' }, { texto: 'Explica el origen de la técnica y el castigo por desafiar a los dioses.' }],
      },
      preguntas: [
        { p: '¿Quién era el rey de los dioses griegos?', o: ['Zeus', 'Apolo', 'Poseidón', 'Hades'], c: 0 },
        { p: '¿Con qué nombre conocían los romanos a Zeus?', o: ['Júpiter', 'Marte', 'Neptuno', 'Saturno'], c: 0 },
        { p: '¿Qué dios mesoamericano era la «serpiente emplumada»?', o: ['Quetzalcóatl', 'Tláloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: 'Los mayas lo llamaban Kukulkán.' },
        { p: '¿Qué dios nórdico lleva un martillo?', o: ['Thor', 'Odín', 'Loki', 'Freyr'], c: 0 },
        { p: '¿Para qué servían los mitos?', o: ['Para explicar el mundo y transmitir valores', 'Para registrar fechas exactas', 'Para cobrar impuestos', 'Para escribir leyes'], c: 0 },
        { p: '¿Qué titán robó el fuego a los dioses para dárselo a los humanos?', o: ['Prometeo', 'Atlas', 'Cronos', 'Hércules'], c: 0 },
        { p: '¿Qué dios egipcio estaba asociado con el Sol?', o: ['Ra', 'Osiris', 'Anubis', 'Set'], c: 0 },
        { p: '¿Qué relato aparece en los mitos de muchas culturas?', o: ['Un gran diluvio', 'La invención de la rueda', 'Un viaje a la Luna', 'El primer billete'], c: 0 },
      ],
    },
    'mus-feudal': {
      titulo: 'Europa feudal',
      teoria: [
        'La Edad Media va de la caída del Imperio romano de Occidente (476) a la toma de Constantinopla por los otomanos (1453). Tras Roma, Europa se dividió en reinos germánicos; Carlomagno unió buena parte del oeste y fue coronado emperador en el año 800.',
        'En el feudalismo, el rey cedía tierras (feudos) a los nobles a cambio de lealtad y soldados, y los campesinos trabajaban la tierra a cambio de protección. La Iglesia era la gran institución cultural: monasterios, catedrales románicas y luego góticas, y las primeras universidades.',
        'Las cruzadas (desde 1096) enfrentaron a cristianos y musulmanes por Tierra Santa. En 1347 llegó la peste negra, que mató a cerca de un tercio de los europeos y aceleró el fin del sistema feudal.',
      ],
      ejemplo: {
        enunciado: '¿Por qué un campesino aceptaba quedar bajo un señor feudal?',
        pasos: [{ texto: 'Con invasiones frecuentes y sin un Estado fuerte, el castillo del señor era la única protección.' }, { texto: 'A cambio entregaba trabajo y parte de la cosecha, y quedaba atado a la tierra.' }],
      },
      preguntas: [
        { p: '¿Qué hecho marca el inicio de la Edad Media?', o: ['La caída del Imperio romano de Occidente', 'La llegada de Colón a América', 'La invención de la imprenta', 'La Revolución francesa'], c: 0 },
        { p: '¿Qué era un feudo?', o: ['Tierra que un noble recibía a cambio de lealtad', 'Un tipo de iglesia', 'Un impuesto sobre la sal', 'Un barco de guerra'], c: 0 },
        { p: '¿Quién fue coronado emperador en el año 800?', o: ['Carlomagno', 'Julio César', 'Napoleón', 'Carlos V'], c: 0 },
        { p: '¿Qué estilo de catedral tiene arcos apuntados y grandes vitrales?', o: ['Gótico', 'Románico', 'Barroco', 'Neoclásico'], c: 0 },
        { p: '¿Qué fue la peste negra?', o: ['Una epidemia que mató a un tercio de Europa', 'Una guerra entre reinos', 'Un eclipse', 'Una plaga de langostas'], c: 0 },
        { p: '¿Qué fueron las cruzadas?', o: ['Guerras por el control de Tierra Santa', 'Viajes de exploración a América', 'Torneos de caballeros', 'Concilios de la Iglesia'], c: 0 },
        { p: '¿Dónde se copiaban los libros en la Alta Edad Media?', o: ['En los monasterios', 'En las fábricas', 'En las imprentas', 'En las bibliotecas públicas'], c: 0 },
        { p: '¿Qué ciudad tomaron los otomanos en 1453?', o: ['Constantinopla', 'Roma', 'Jerusalén', 'Venecia'], c: 0 },
      ],
      fechas: [
        { t: 'Cae el Imperio romano de Occidente', a: 476 },
        { t: 'Carlomagno es coronado emperador', a: 800 },
        { t: 'Comienza la primera cruzada', a: 1096 },
        { t: 'La peste negra llega a Europa', a: 1347 },
        { t: 'Los otomanos toman Constantinopla', a: 1453 },
      ],
    },
    'mus-islam': {
      titulo: 'El mundo islámico',
      teoria: [
        'El islam nació en Arabia con Mahoma. En 622 emigró de La Meca a Medina (la Hégira), el año 1 del calendario musulmán. En un siglo, los califas extendieron su dominio desde la península ibérica hasta la India.',
        'Bagdad, con su Casa de la Sabiduría, tradujo y amplió el saber griego, persa e indio. De ahí vienen el álgebra de al-Juarismi, los números que llamamos arábigos (de origen indio) y grandes avances en medicina con Avicena y en óptica con Alhacén.',
        'En la península ibérica, al-Ándalus (711–1492) tuvo en Córdoba una de las ciudades más grandes de Europa, donde convivieron musulmanes, cristianos y judíos. La Alhambra de Granada es su legado más famoso.',
      ],
      ejemplo: {
        enunciado: '¿Por qué decimos «álgebra» y «algoritmo»?',
        pasos: [{ texto: '«Álgebra» viene del título de un libro de al-Juarismi (al-jabr).' }, { texto: '«Algoritmo» viene de su propio nombre, latinizado como Algoritmi.' }],
      },
      preguntas: [
        { p: '¿Qué fue la Hégira?', o: ['La emigración de Mahoma de La Meca a Medina', 'Una batalla en Persia', 'El nombre del libro sagrado', 'Una dinastía de califas'], c: 0 },
        { p: '¿En qué ciudad estaba la Casa de la Sabiduría?', o: ['Bagdad', 'Roma', 'París', 'Pekín'], c: 0 },
        { p: '¿De quién viene la palabra «algoritmo»?', o: ['Al-Juarismi', 'Avicena', 'Saladino', 'Averroes'], c: 0 },
        { p: '¿Cómo se llamaba el territorio musulmán en la península ibérica?', o: ['Al-Ándalus', 'Bizancio', 'Mesopotamia', 'El Magreb'], c: 0 },
        { p: '¿Qué monumento de Granada es símbolo de al-Ándalus?', o: ['La Alhambra', 'La Mezquita Azul', 'El Taj Mahal', 'Santa Sofía'], c: 0 },
        { p: '¿De dónde vienen en realidad los números que llamamos arábigos?', o: ['De la India', 'De Grecia', 'De Roma', 'De China'], c: 0 },
        { p: '¿Cuál es el libro sagrado del islam?', o: ['El Corán', 'La Biblia', 'La Torá', 'Los Vedas'], c: 0 },
        { p: '¿Qué médico persa escribió el Canon de medicina?', o: ['Avicena', 'Hipócrates', 'Galeno', 'Vesalio'], c: 0 },
      ],
      fechas: [
        { t: 'La Hégira', a: 622 },
        { t: 'Los musulmanes entran en la península ibérica', a: 711 },
        { t: 'Fundación de Bagdad', a: 762 },
        { t: 'Comienza la Gran Mezquita de Córdoba', a: 785 },
        { t: 'Cae el reino nazarí de Granada', a: 1492 },
      ],
    },
    'mus-asia': {
      titulo: 'Asia en la Edad Media',
      teoria: [
        'Bajo las dinastías Tang y Song, China fue la civilización más avanzada del mundo: inventó el papel moneda, la pólvora, la brújula para navegar y la imprenta de tipos móviles, siglos antes que Europa.',
        'La Ruta de la Seda unía China con el Mediterráneo: por ella viajaban seda, especias, ideas y también epidemias. En 1206 Gengis Kan unificó a los mongoles, que crearon el mayor imperio continuo de la historia; Marco Polo lo recorrió y lo contó.',
        'En Japón gobernaban los shogunes con sus samuráis, y en el sureste asiático el Imperio jemer levantó Angkor Wat, el templo religioso más grande del mundo.',
      ],
      ejemplo: {
        enunciado: '¿Por qué la brújula cambió la navegación?',
        pasos: [{ texto: 'Una aguja imantada señala el norte aunque el cielo esté nublado.' }, { texto: 'Así los barcos pudieron alejarse de la costa y abrir rutas por mar abierto.' }],
      },
      preguntas: [
        { p: '¿Cuál de estos inventos es chino?', o: ['La pólvora', 'El telescopio', 'La máquina de vapor', 'El reloj de péndulo'], c: 0 },
        { p: '¿Qué unía la Ruta de la Seda?', o: ['China con el Mediterráneo', 'América con Europa', 'Japón con Australia', 'La India con el sur de África'], c: 0 },
        { p: '¿Quién unificó a los mongoles en 1206?', o: ['Gengis Kan', 'Kublai Kan', 'Tamerlán', 'Atila'], c: 0 },
        { p: '¿Qué viajero veneciano contó su estancia en China?', o: ['Marco Polo', 'Cristóbal Colón', 'Vasco da Gama', 'Ibn Battuta'], c: 0 },
        { p: '¿Qué eran los samuráis?', o: ['Guerreros al servicio de los señores japoneses', 'Monjes chinos', 'Comerciantes de seda', 'Navegantes coreanos'], c: 0 },
        { p: '¿En qué país está Angkor Wat?', o: ['Camboya', 'Japón', 'China', 'India'], c: 0 },
        { p: '¿Qué tipo de imprenta se inventó en China?', o: ['De tipos móviles', 'Digital', 'Láser', 'Offset'], c: 0 },
        { p: '¿Qué jefe militar gobernaba Japón en nombre del emperador?', o: ['El shogún', 'El califa', 'El zar', 'El faraón'], c: 0 },
      ],
      fechas: [
        { t: 'Comienza la dinastía Tang en China', a: 618 },
        { t: 'Comienza la construcción de Angkor Wat', a: 1113 },
        { t: 'Primer shogunato de Japón (Kamakura)', a: 1185 },
        { t: 'Gengis Kan unifica a los mongoles', a: 1206 },
        { t: 'Marco Polo parte hacia China', a: 1271 },
      ],
    },
    'mus-guerrafria': {
      titulo: 'La Guerra Fría',
      teoria: [
        'Tras la Segunda Guerra Mundial, Estados Unidos y la Unión Soviética quedaron como superpotencias rivales: capitalismo y democracia liberal frente a comunismo de partido único. Nunca se enfrentaron directamente, y de ahí el nombre de «guerra fría».',
        'Europa quedó partida por el «telón de acero»: la OTAN (1949) al oeste y el Pacto de Varsovia (1955) al este. Alemania se dividió en dos y el Muro de Berlín (1961) cortó la ciudad. La carrera nuclear y la carrera espacial, que empezó con el Sputnik (1957), fueron sus otros frentes.',
        'Hubo guerras a través de aliados (Corea, Vietnam, Afganistán) y momentos al borde de la guerra nuclear, como la crisis de los misiles en Cuba (1962). Terminó con la caída del Muro (1989) y la disolución de la URSS (1991).',
      ],
      ejemplo: {
        enunciado: '¿Por qué se le llama «fría» si hubo tantas guerras?',
        pasos: [{ texto: 'Las dos superpotencias nunca combatieron entre sí, por miedo a una guerra nuclear.' }, { texto: 'Las guerras se libraron en otros países, con cada una apoyando a un bando.' }],
      },
      preguntas: [
        { p: '¿Qué potencias se enfrentaron en la Guerra Fría?', o: ['Estados Unidos y la Unión Soviética', 'Francia y Alemania', 'China y Japón', 'Reino Unido y España'], c: 0 },
        { p: '¿Qué alianza militar fundaron los países occidentales en 1949?', o: ['La OTAN', 'El Pacto de Varsovia', 'La ONU', 'La Unión Europea'], c: 0 },
        { p: '¿Qué separaba el Muro de Berlín?', o: ['Berlín Oriental de Berlín Occidental', 'Francia de Alemania', 'Rusia de China', 'Europa de Asia'], c: 0 },
        { p: '¿Qué fue el Sputnik?', o: ['El primer satélite artificial', 'Un misil nuclear', 'La nave que llegó a la Luna', 'Un tratado de paz'], c: 0 },
        { p: '¿En qué país estalló la crisis de los misiles de 1962?', o: ['Cuba', 'Corea', 'Vietnam', 'Alemania'], c: 0 },
        { p: '¿Qué expresión describió la división de Europa?', o: ['El «telón de acero»', 'La «cortina de humo»', 'La «línea roja»', 'El «muro de piedra»'], c: 0 },
        { p: '¿Cuál de estas guerras ocurrió durante la Guerra Fría?', o: ['La guerra de Vietnam', 'La Primera Guerra Mundial', 'La guerra de los Cien Años', 'Las guerras napoleónicas'], c: 0 },
        { p: '¿Cuándo se disolvió la Unión Soviética?', o: ['1991', '1945', '1961', '2001'], c: 0 },
      ],
      fechas: [
        { t: 'Se funda la OTAN', a: 1949 },
        { t: 'Lanzamiento del Sputnik', a: 1957 },
        { t: 'Se levanta el Muro de Berlín', a: 1961 },
        { t: 'Crisis de los misiles en Cuba', a: 1962 },
        { t: 'Se disuelve la Unión Soviética', a: 1991 },
      ],
    },
    'mus-descolonizacion': {
      titulo: 'Descolonización y derechos',
      teoria: [
        'Después de 1945, los imperios europeos se desmoronaron. La India se independizó en 1947 tras la resistencia no violenta de Gandhi, y entre los años 50 y 70 casi toda África y el sudeste de Asia se independizaron, unas veces en paz y otras tras guerras largas, como en Argelia o Vietnam.',
        'En 1948 la ONU aprobó la Declaración Universal de los Derechos Humanos: todas las personas nacen libres e iguales en dignidad y derechos. Fue la base de muchas luchas posteriores.',
        'En Estados Unidos, el movimiento por los derechos civiles, con Martin Luther King y Rosa Parks, acabó con la segregación legal en los años 60. En Sudáfrica, Nelson Mandela pasó 27 años preso y, tras el fin del apartheid, fue elegido presidente en 1994.',
      ],
      ejemplo: {
        enunciado: '¿Qué tienen en común Gandhi, Luther King y Mandela?',
        pasos: [{ texto: 'Los tres lucharon contra la discriminación y por la igualdad de derechos.' }, { texto: 'Gandhi y Luther King defendieron la resistencia no violenta, y los tres se volvieron símbolos mundiales.' }],
      },
      preguntas: [
        { p: '¿Quién encabezó con resistencia no violenta la independencia de la India?', o: ['Gandhi', 'Mandela', 'Churchill', 'Mao'], c: 0 },
        { p: '¿En qué año se independizó la India?', o: ['1947', '1918', '1960', '1989'], c: 0 },
        { p: '¿Qué aprobó la ONU en 1948?', o: ['La Declaración Universal de los Derechos Humanos', 'La Carta Magna', 'El Tratado de Versalles', 'La creación de la OTAN'], c: 0 },
        { p: '¿Qué era el apartheid?', o: ['Un sistema de segregación racial en Sudáfrica', 'Un tratado comercial', 'Un partido político indio', 'Una guerra en Asia'], c: 0 },
        { p: '¿Cuántos años pasó Nelson Mandela en prisión?', o: ['27', '5', '10', '40'], c: 0 },
        { p: '¿Qué pronunció Martin Luther King en 1963?', o: ['El discurso «Tengo un sueño»', 'Una declaración de independencia', 'Un tratado de paz', 'El primer mensaje desde la Luna'], c: 0 },
        { p: '¿Qué continente se independizó casi entero entre los años 50 y 70?', o: ['África', 'Europa', 'Oceanía', 'América del Norte'], c: 0 },
        { p: '¿Qué gesto de Rosa Parks se volvió símbolo de los derechos civiles?', o: ['No ceder su asiento en un autobús', 'Escribir una constitución', 'Fundar un país', 'Ganar unas elecciones'], c: 0 },
      ],
      fechas: [
        { t: 'Independencia de la India', a: 1947 },
        { t: 'Declaración Universal de los Derechos Humanos', a: 1948 },
        { t: 'Independencia de Ghana', a: 1957 },
        { t: 'Discurso «Tengo un sueño» de Martin Luther King', a: 1963 },
        { t: 'Mandela, presidente de Sudáfrica', a: 1994 },
      ],
    },
    'mus-global': {
      titulo: 'Un mundo conectado',
      teoria: [
        'Desde los años 50, el comercio, los viajes y las comunicaciones unieron las economías del mundo: es la globalización. Los contenedores abarataron el transporte por mar y las empresas empezaron a producir en varios países a la vez.',
        'Europa pasó de la guerra a la integración: el Tratado de Roma (1957) creó la Comunidad Económica Europea, que se convirtió en la Unión Europea. En 1991 nació la World Wide Web y, con internet y los teléfonos inteligentes, la información empezó a viajar al instante.',
        'Un mundo conectado comparte también los problemas: el terrorismo (los atentados del 11 de septiembre de 2001), las crisis financieras que saltan de país en país (2008), las pandemias y el cambio climático, que llevó al Acuerdo de París (2015).',
      ],
      ejemplo: {
        enunciado: '¿Por qué una crisis bancaria en Estados Unidos afectó en 2008 a todo el mundo?',
        pasos: [{ texto: 'Bancos de muchos países habían comprado los mismos créditos de riesgo.' }, { texto: 'Cuando dejaron de pagarse, las pérdidas se propagaron por todo el sistema financiero conectado.' }],
      },
      preguntas: [
        { p: '¿Qué es la globalización?', o: ['La creciente conexión de las economías y culturas del mundo', 'Una guerra mundial', 'Un tipo de gobierno', 'El estudio de los globos terráqueos'], c: 0 },
        { p: '¿Qué tratado de 1957 está en el origen de la Unión Europea?', o: ['El Tratado de Roma', 'El Tratado de Versalles', 'El Tratado de Tordesillas', 'El Acuerdo de París'], c: 0 },
        { p: '¿En qué año nació la World Wide Web?', o: ['1991', '1969', '2001', '1957'], c: 0 },
        { p: '¿Qué abarató mucho el transporte de mercancías por mar?', o: ['Los contenedores', 'Los barcos de vela', 'El telégrafo', 'Los dirigibles'], c: 0 },
        { p: '¿Qué ocurrió el 11 de septiembre de 2001?', o: ['Atentados terroristas en Estados Unidos', 'La caída del Muro de Berlín', 'La llegada a la Luna', 'La creación del euro'], c: 0 },
        { p: '¿Qué crisis estalló en 2008?', o: ['Una crisis financiera mundial', 'La crisis de los misiles', 'La Gran Depresión', 'La crisis del petróleo de 1973'], c: 0 },
        { p: '¿Sobre qué es el Acuerdo de París de 2015?', o: ['El cambio climático', 'El comercio de armas', 'La exploración espacial', 'Los derechos de autor'], c: 0 },
        { p: '¿Qué tienen en común las pandemias y el cambio climático en un mundo conectado?', o: ['Afectan a muchos países a la vez y piden soluciones conjuntas', 'Solo afectan a un país', 'Se resuelven cerrando fronteras', 'No tienen relación con la globalización'], c: 0 },
      ],
      fechas: [
        { t: 'Tratado de Roma', a: 1957 },
        { t: 'Nace la World Wide Web', a: 1991 },
        { t: 'Atentados del 11 de septiembre', a: 2001 },
        { t: 'Crisis financiera mundial', a: 2008 },
        { t: 'Acuerdo de París sobre el clima', a: 2015 },
      ],
    },
  },
  guias: {
    antigua: {
      intro: 'Las primeras ciudades, la escritura, Grecia, Roma y las grandes culturas de América: de aquí vienen la democracia, el derecho y buena parte de lo que somos.',
      errores: [
        'Contar al revés los años antes de nuestra era: el 500 a. C. es ANTERIOR al 400 a. C.',
        'Creer que todas las civilizaciones antiguas vivieron a la vez: Egipto ya era antiguo para los romanos.',
        'Ver a Grecia como un solo país: eran ciudades-estado independientes.',
      ],
      consejo: 'Dibuja una línea del tiempo y pon cada civilización como una barra: verás cuáles convivieron.',
    },
    medieval: {
      intro: 'Mil años entre la caída de Roma y la de Constantinopla: castillos y catedrales en Europa, ciencia en Bagdad y Córdoba, inventos en China y el gran imperio mongol.',
      errores: [
        'Llamarla «edad oscura»: el saber siguió vivo en los monasterios, en el mundo islámico y en Asia.',
        'Pensar que solo pasó en Europa: fue también la época de oro del islam y de la China Song.',
        'Olvidar que el papel, la pólvora y la brújula llegaron a Europa desde Asia.',
      ],
      consejo: 'Compara qué pasaba al mismo tiempo en Europa, el mundo islámico y Asia en un mismo siglo.',
    },
    moderna: {
      intro: 'Del Renacimiento a las guerras mundiales: los cambios que crearon el mundo de hoy, de la imprenta a internet.',
      errores: [
        'Memorizar fechas sin causas: pregúntate siempre por qué pasó y qué cambió después.',
        'Juzgar el pasado con los valores de hoy sin entender su contexto.',
        'Confundir la Revolución francesa (política) con la Revolución industrial (económica).',
      ],
      consejo: 'Para cada hecho, apunta una causa y una consecuencia: la historia se entiende como una cadena.',
    },
    patrimonio: {
      intro: 'Cómo sabemos lo que sabemos del pasado: fuentes, arqueología, museos y los mitos con que cada pueblo se explicó el mundo.',
      errores: [
        'Creer todo lo que dice una sola fuente: contrasta siempre.',
        'Tomar los mitos por mentiras: son relatos con otra función, no crónicas.',
        'Confundir una fuente primaria (de la época) con una secundaria (escrita después).',
      ],
      consejo: 'Cuando leas sobre historia, pregúntate quién lo escribió y con qué fuentes.',
    },
    actual: {
      intro: 'De 1945 a hoy: la rivalidad entre superpotencias, el fin de los imperios, la lucha por los derechos y un mundo cada vez más conectado. Es la historia que explica las noticias de hoy.',
      errores: [
        'Pensar que la Guerra Fría no tuvo combates: hubo guerras muy duras a través de aliados.',
        'Creer que la descolonización fue igual en todas partes: unas independencias fueron pacíficas y otras, guerras largas.',
        'Ver la globalización solo como economía: también mueve ideas, culturas y problemas comunes.',
      ],
      consejo: 'Elige una noticia de hoy y busca su raíz en esta unidad: casi siempre está aquí.',
    },
  },
}
