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
      ],
    },
  },
}
