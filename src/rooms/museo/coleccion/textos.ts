import type { FormatoAnio, TextosColeccion } from './tipos'

const ROMANOS: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]

/** 15 → «XV». Los siglos de la colección no pasan de XXI. */
export function romano(n: number): string {
  let r = ''
  for (const [v, s] of ROMANOS) {
    while (n >= v) {
      r += s
      n -= v
    }
  }
  return r
}

/** Rango con números arábigos ('15–16') pasado a romanos ('XV–XVI'). */
export const rangoRomano = (n: string) => n.split('–').map((x) => romano(Number(x))).join('–')

const ANIO_ES: FormatoAnio = {
  circa: (t) => `c. ${t}`,
  siglo: (n) => `s. ${rangoRomano(n)}`,
  aC: (t) => `${t} a. C.`,
}

/** Textos de la colección en español (la base: lo que falte en otro idioma sale de aquí). */
export const TEXTOS_ES: TextosColeccion = {
  anio: ANIO_ES,
  autores: {},
  salas: {
    renacimiento: ['Renacimiento', 'Italia y Flandes redescubren al ser humano, la perspectiva y la naturaleza (siglos XV y XVI).'],
    barroco: ['Barroco', 'Luz y sombra, drama y vida cotidiana en la Europa del siglo XVII.'],
    romanticismo: ['De la Ilustración al Romanticismo', 'Revoluciones, guerras y paisajes sublimes entre 1760 y 1850.'],
    impresionismo: ['Impresionismo y después', 'La luz al aire libre, el color puro y el camino al arte moderno.'],
    asia: ['Asia', 'Rollos, biombos y grabados de China, Japón y la India.'],
    americas: ['México y las Américas', 'Códices, retratos virreinales y paisajes del continente.'],
    escultura: ['Escultura y objetos', 'Piedra, bronce y barro: de Egipto y Mesoamérica a Rodin.'],
    letras: ['Biblioteca de clásicos', 'Libros de dominio público que puedes leer gratis en Wikisource y Project Gutenberg.'],
    musica: ['Sala de música', 'Grabaciones libres de grandes obras de la música clásica.'],
  },
  obras: {
    'mona-lisa': ['La Gioconda (Mona Lisa)', 'La sonrisa más famosa del mundo: Leonardo difumina los contornos (sfumato) para que el rostro parezca respirar.'],
    'nacimiento-venus': ['El nacimiento de Venus', 'La diosa llega a la orilla sobre una concha: la belleza clásica vuelve a la pintura florentina.'],
    'ultima-cena': ['La última cena', 'El instante en que Jesús anuncia la traición: cada apóstol reacciona y todas las líneas llevan a su rostro.'],
    'escuela-atenas': ['La escuela de Atenas', 'Platón, Aristóteles y los sabios de Grecia reunidos bajo una arquitectura perfecta en el Vaticano.'],
    'creacion-adan': ['La creación de Adán', 'Dos dedos a punto de tocarse en la bóveda de la Capilla Sixtina.'],
    arnolfini: ['El matrimonio Arnolfini', 'Un espejo convexo al fondo refleja la escena entera: un prodigio del óleo flamenco.'],
    'jardin-delicias': ['El jardín de las delicias', 'Tríptico del paraíso, los placeres del mundo y el infierno, lleno de criaturas fantásticas.'],
    'cazadores-nieve': ['Los cazadores en la nieve', 'Un pueblo flamenco en invierno: cazadores cansados, patinadores y un paisaje helado.'],
    meninas: ['Las meninas', 'Velázquez se pinta pintando a la corte de Felipe IV; el espejo del fondo esconde a los reyes.'],
    'ronda-noche': ['La ronda de noche', 'Una milicia de Ámsterdam en movimiento, con luces y sombras dramáticas.'],
    'joven-perla': ['La joven de la perla', 'Una mirada sobre el hombro y una perla que brilla con dos pinceladas.'],
    'vocacion-mateo': ['La vocación de san Mateo', 'Un rayo de luz entra en la taberna y señala al recaudador que será apóstol.'],
    'judit-holofernes': ['Judit decapitando a Holofernes', 'Escena bíblica de fuerza brutal, pintada por una de las grandes artistas del Barroco.'],
    lechera: ['La lechera', 'Una sirvienta vierte leche en silencio; la luz de la ventana lo vuelve todo sagrado.'],
    'hijo-prodigo': ['El regreso del hijo pródigo', 'El padre abraza al hijo arrepentido: una de las últimas y más tiernas obras de Rembrandt.'],
    'rendicion-breda': ['La rendición de Breda', 'El general vencedor recibe la llave de la ciudad con un gesto de respeto al vencido.'],
    'tres-mayo': ['El tres de mayo de 1808', 'Fusilamientos en Madrid: la camisa blanca del condenado inauguró la pintura moderna de denuncia.'],
    'libertad-pueblo': ['La libertad guiando al pueblo', 'La Libertad avanza sobre las barricadas de París con la bandera en alto.'],
    'caminante-niebla': ['El caminante sobre el mar de nubes', 'Un hombre de espaldas contempla la niebla: el símbolo del Romanticismo.'],
    'balsa-medusa': ['La balsa de la Medusa', 'Náufragos al borde de la muerte divisan un barco a lo lejos; basada en una tragedia real.'],
    temeraire: ['El Temerario remolcado a su último atraque', 'Un viejo velero de guerra arrastrado por un remolcador de vapor al atardecer.'],
    'carreta-heno': ['La carreta de heno', 'Una carreta cruza un arroyo en el campo inglés, bajo un cielo cambiante.'],
    'muerte-marat': ['La muerte de Marat', 'El revolucionario asesinado en su bañera, pintado como un mártir.'],
    columpio: ['El columpio', 'Una joven vuela entre árboles y sedas: el juego elegante del Rococó.'],
    'impresion-sol': ['Impresión, sol naciente', 'El puerto de Le Havre entre brumas: el cuadro que dio nombre al Impresionismo.'],
    'noche-estrellada': ['La noche estrellada', 'Un cielo en remolinos sobre un pueblo dormido, pintado desde el asilo de Saint-Rémy.'],
    'grande-jatte': ['Tarde de domingo en la isla de la Grande Jatte', 'Miles de puntos de color puro que el ojo mezcla: el puntillismo.'],
    'moulin-galette': ['Baile en el Moulin de la Galette', 'Un domingo de baile en Montmartre, con la luz que se filtra entre los árboles.'],
    grito: ['El grito', 'Una figura angustiada bajo un cielo rojo: el icono de la ansiedad moderna.'],
    'beso-klimt': ['El beso', 'Una pareja envuelta en oro y mosaicos: la cumbre del periodo dorado de Klimt.'],
    'jugadores-cartas': ['Los jugadores de cartas', 'Campesinos concentrados en el juego, construidos con formas casi geométricas.'],
    'de-donde-venimos': ['¿De dónde venimos? ¿Qué somos? ¿Adónde vamos?', 'El testamento pictórico de Gauguin en Tahití: la vida de principio a fin.'],
    'gran-ola': ['La gran ola de Kanagawa', 'Una ola gigante amenaza a unos pescadores con el monte Fuji al fondo.'],
    'fuji-rojo': ['Viento del sur, cielo despejado (Fuji rojo)', 'El monte Fuji enrojecido por el sol de la mañana, de las Treinta y seis vistas.'],
    'lluvia-atake': ['Lluvia repentina sobre el puente Ōhashi', 'Paseantes bajo un aguacero en Edo; Van Gogh copió este grabado.'],
    qingming: ['A lo largo del río durante el festival de Qingming', 'Un rollo de más de cinco metros con la vida diaria de una ciudad china.'],
    'viajeros-montanas': ['Viajeros entre montañas y arroyos', 'Una montaña inmensa empequeñece a los viajeros: obra maestra del paisaje chino.'],
    fuchun: ['Morando en las montañas Fuchun', 'Un largo rollo de colinas y ríos en tinta, partido en dos tras un incendio.'],
    'fujin-raijin': ['Biombos del dios del viento y del dios del trueno', 'Dos dioses danzan sobre un fondo de oro en un par de biombos japoneses.'],
    hamzanama: ['Hamzanama', 'Aventuras del héroe Hamza ilustradas para el emperador mogol Akbar.'],
    'valle-mexico': ['El valle de México desde el cerro de Santa Isabel', 'El gran paisaje del valle con sus lagos y volcanes, antes de la ciudad moderna.'],
    'sor-juana-cabrera': ['Retrato de sor Juana Inés de la Cruz', 'La poeta y pensadora novohispana en su biblioteca, pintada después de su muerte.'],
    'codice-borgia': ['Códice Borgia', 'Manuscrito pintado sobre piel de venado con el calendario y los dioses del México antiguo.'],
    'codice-mendoza': ['Códice Mendoza', 'La fundación de Tenochtitlan, los tributos y la vida mexica, explicados para el rey de España.'],
    'la-ofrenda': ['La ofrenda', 'Una trajinera cargada de cempasúchil cruza el agua: vida y muerte en México.'],
    'corazon-andes': ['El corazón de los Andes', 'Un paisaje andino enorme y minucioso, de la cascada a las cumbres nevadas.'],
    'washington-delaware': ['Washington cruzando el Delaware', 'La travesía nocturna del río helado durante la independencia de Estados Unidos.'],
    'independencia-muerte': ['¡Independencia o muerte!', 'El grito de Ipiranga de 1822, que proclamó la independencia de Brasil.'],
    'venus-milo': ['Venus de Milo', 'Una diosa griega de mármol sin brazos, hallada en la isla de Milos en 1820.'],
    'victoria-samotracia': ['Victoria alada de Samotracia', 'La diosa de la victoria se posa en la proa de un barco con el viento en la ropa.'],
    david: ['David', 'Más de cinco metros de mármol: el joven héroe justo antes de enfrentar a Goliat.'],
    piedad: ['La Piedad', 'María sostiene a su hijo muerto; la única obra que Miguel Ángel firmó.'],
    pensador: ['El pensador', 'Un hombre absorto en sus ideas, nacido para la Puerta del Infierno.'],
    nefertiti: ['Busto de Nefertiti', 'La reina egipcia con su corona azul, con los colores casi intactos.'],
    tutankamon: ['Máscara de Tutankamón', 'Oro y piedras preciosas cubrían el rostro de la momia del joven faraón.'],
    rosetta: ['Piedra de Rosetta', 'Un mismo decreto en tres escrituras: la llave para leer los jeroglíficos.'],
    terracota: ['Guerreros de terracota', 'Miles de soldados de barro de tamaño real custodian la tumba del primer emperador de China.'],
    moai: ['Moáis de Rapa Nui', 'Gigantes de piedra que representan a los ancestros, de espaldas al mar.'],
    'piedra-sol': ['Piedra del Sol', 'El gran disco mexica con el rostro del sol y los signos de los días.'],
    'cabeza-olmeca': ['Cabezas colosales olmecas', 'Retratos de gobernantes en basalto de hasta tres metros, de la cultura madre de Mesoamérica.'],
    coatlicue: ['Coatlicue', 'La diosa madre mexica con falda de serpientes y collar de manos y corazones.'],
    'buda-kamakura': ['Gran Buda de Kamakura', 'Un Buda de bronce de trece metros que medita al aire libre desde el siglo XV.'],
    'puerta-ishtar': ['Puerta de Ishtar', 'Ladrillos azules con leones y dragones: la entrada de Babilonia.'],
    laocoonte: ['Laocoonte y sus hijos', 'Un sacerdote troyano y sus hijos luchan contra serpientes marinas.'],
    gilgamesh: ['Epopeya de Gilgamesh', 'El rey de Uruk busca la inmortalidad: el relato escrito más antiguo que conservamos.'],
    odisea: ['La Odisea', 'El largo regreso de Ulises a Ítaca tras la guerra de Troya.'],
    'popol-vuh': ['Popol Vuh', 'El libro sagrado maya kʼicheʼ: la creación del mundo y los gemelos héroes.'],
    genji: ['La historia de Genji', 'La vida y los amores de un príncipe en la corte de Heian: para muchos, la primera novela.'],
    'divina-comedia': ['La Divina Comedia', 'Dante recorre el Infierno, el Purgatorio y el Paraíso guiado por Virgilio y Beatriz.'],
    'mil-noches': ['Las mil y una noches', 'Sherezade cuenta una historia cada noche para salvar su vida.'],
    quijote: ['Don Quijote de la Mancha', 'Un hidalgo que leyó demasiados libros de caballerías sale a deshacer entuertos con Sancho.'],
    hamlet: ['Hamlet', 'El príncipe de Dinamarca duda entre la venganza y la conciencia: «Ser o no ser».'],
    'viaje-oeste': ['Viaje al Oeste', 'El Rey Mono acompaña a un monje a la India en busca de los textos sagrados.'],
    fausto: ['Fausto', 'Un sabio insatisfecho vende su alma a Mefistófeles a cambio del conocimiento y la vida.'],
    'orgullo-prejuicio': ['Orgullo y prejuicio', 'Elizabeth Bennet y el señor Darcy aprenden a mirarse sin prejuicios.'],
    frankenstein: ['Frankenstein', 'Un científico da vida a una criatura y luego la abandona: la primera gran novela de ciencia ficción.'],
    miserables: ['Los miserables', 'Jean Valjean, un expresidiario, busca redimirse en la Francia del siglo XIX.'],
    'crimen-castigo': ['Crimen y castigo', 'Un estudiante comete un asesinato y su conciencia no lo deja en paz.'],
    alicia: ['Alicia en el país de las maravillas', 'Alicia cae por una madriguera a un mundo de lógica absurda.'],
    gitanjali: ['Gitanjali (Ofrenda lírica)', 'Poemas de devoción y naturaleza que dieron a Tagore el Premio Nobel en 1913.'],
    'c-bach': ['Tocata y fuga en re menor', 'La obra para órgano más célebre, aquí en la versión orquestal de Stokowski (1927).'],
    'c-vivaldi': ['La primavera (Las cuatro estaciones)', 'Pájaros, arroyos y tormenta pintados con el violín.'],
    'c-mozart': ['Pequeña serenata nocturna', 'Una serenata para cuerdas alegre y perfecta: su primer movimiento.'],
    'c-beethoven': ['Sinfonía n.º 5', 'Las cuatro notas del destino llamando a la puerta: el primer movimiento.'],
    'c-chopin': ['Nocturno op. 9 n.º 2', 'Una melodía de piano que canta como una voz en la noche.'],
    'c-debussy': ['Claro de luna', 'Piano suave y brumoso, de la Suite bergamasque.'],
    'c-satie': ['Gimnopedia n.º 1', 'Lenta y serena: una música sencilla que se adelantó a su tiempo.'],
    'c-grieg': ['En la gruta del rey de la montaña', 'De Peer Gynt: empieza en susurro y acaba en una carrera frenética.'],
    'c-dvorak': ['Sinfonía del Nuevo Mundo: Largo', 'La melodía del corno inglés que Dvořák escribió en Estados Unidos.'],
    'c-rosas': ['Sobre las olas', 'El vals mexicano que dio la vuelta al mundo, de un compositor otomí de 20 años.'],
    'c-joplin': ['Maple Leaf Rag', 'El ragtime más famoso, tocado por el propio Joplin en un rollo de pianola de 1916.'],
    'c-handel': ['Aleluya (El Mesías)', 'El coro más famoso del oratorio, en una grabación histórica de 1916.'],
    'c-schubert': ['Ave María', 'La canción de Ellen (D 839), conocida en todo el mundo como el Ave María de Schubert.'],
    'c-tchaikovsky': ['El cascanueces: danza del hada de azúcar', 'La celesta brilla en el ballet de Navidad por excelencia.'],
    'c-liszt': ['Sueño de amor n.º 3', 'Una melodía romántica para piano, aquí por Wilhelm Backhaus.'],
    'c-brahms': ['Danza húngara n.º 1', 'Ritmo y melancolía de la música gitana húngara, por una banda militar.'],
  },
}
