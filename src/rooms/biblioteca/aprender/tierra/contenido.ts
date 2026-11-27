import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de ciencias de la Tierra en español (la fuente). Cada idioma
 * aporta su `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en
 * español. Lo que va entre `$…$` es notación en texto llano (no LaTeX).
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    planeta: 'El planeta por dentro',
    atmosfera: 'Tiempo y clima',
    mapas: 'Océanos, relieve y mapas',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'Las capas de la Tierra y las rocas',
      teoria: [
        'La Tierra tiene capas como una cebolla. La corteza es la más delgada (de unos 5 km bajo los océanos a unos 70 km bajo las montañas); debajo está el manto, de roca caliente que fluye muy despacio; y en el centro, el núcleo de hierro y níquel: externo líquido e interno sólido, a más de 5000 °C.',
        'Las rocas se clasifican por cómo se forman. Las ígneas nacen del magma al enfriarse (granito, basalto); las sedimentarias, de capas de sedimentos que se compactan (arenisca, caliza), y son las que guardan fósiles; las metamórficas, de otras rocas transformadas por calor y presión (mármol, pizarra).',
        'El ciclo de las rocas une a las tres: la erosión convierte cualquier roca en sedimento, el calor la funde en magma y la presión la transforma. Las rocas están hechas de minerales, sólidos naturales con una composición y una estructura cristalina definidas, como el cuarzo o el feldespato.',
      ],
      ejemplo: {
        enunciado: 'Encuentras una roca formada por capas con una concha fósil dentro. ¿De qué tipo es?',
        pasos: [
          { texto: 'Las capas indican que se formó por acumulación de sedimentos.' },
          { texto: 'Es sedimentaria: el único tipo que suele conservar fósiles, porque el calor de las otras los destruye.' },
        ],
      },
      preguntas: [
        { p: '¿Cuál es la capa más delgada de la Tierra?', o: ['La corteza', 'El manto', 'El núcleo externo', 'El núcleo interno'], c: 0 },
        { p: '¿De qué está hecho principalmente el núcleo?', o: ['Hierro y níquel', 'Granito', 'Agua', 'Arena y arcilla'], c: 0 },
        { p: '¿Cómo es el núcleo externo?', o: ['Líquido', 'Sólido', 'Gaseoso', 'Hueco'], c: 0 },
        { p: 'Las rocas que se forman al enfriarse el magma son…', o: ['Ígneas', 'Sedimentarias', 'Metamórficas', 'Fósiles'], c: 0 },
        { p: '¿Qué tipo de roca suele contener fósiles?', o: ['Sedimentaria', 'Ígnea', 'Metamórfica', 'Volcánica'], c: 0 },
        { p: 'El mármol es una roca…', o: ['Metamórfica', 'Ígnea', 'Sedimentaria', 'Lunar'], c: 0, x: 'Se forma cuando la caliza se transforma por calor y presión.' },
        { p: '¿Qué es un mineral?', o: ['Un sólido natural con composición y estructura cristalina definidas', 'Cualquier piedra bonita', 'Un fósil', 'Un tipo de suelo'], c: 0 },
        { p: '¿Qué hace la erosión en el ciclo de las rocas?', o: ['Convierte las rocas en sedimentos', 'Funde las rocas', 'Crea minerales nuevos en el núcleo', 'Detiene el ciclo'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Placas, sismos y volcanes',
      teoria: [
        'La corteza está rota en grandes placas tectónicas que se mueven unos centímetros al año, más o menos lo que crecen tus uñas, arrastradas por el calor del manto. Alfred Wegener propuso en 1912 que los continentes se desplazan; hace unos 250 millones de años estaban unidos en Pangea.',
        'Donde las placas se separan nace corteza nueva (dorsales oceánicas); donde chocan, una se hunde bajo la otra (subducción) o se levantan cordilleras como el Himalaya; donde se deslizan de lado se forman fallas como la de San Andrés. Casi todos los sismos y volcanes están en esos bordes, como el Cinturón de Fuego del Pacífico.',
        'Un sismo libera energía en ondas: las P, más rápidas, llegan primero, y las S después. Cuanto más tardan las S tras las P, más lejos está el sismo (unos 8 km por segundo de diferencia). En la escala de magnitud, cada grado libera unas 32 veces más energía. Durante un sismo: agáchate, cúbrete y sujétate, lejos de ventanas.',
      ],
      formula: 'distancia ≈ 8 km · (segundos entre P y S)',
      ejemplo: {
        enunciado: 'Las ondas S llegan 12 s después de las P. ¿A qué distancia está el sismo?',
        pasos: [{ texto: 'Cada segundo de diferencia son unos 8 km: $12 · 8 = 96$ km.' }, { texto: 'El sismo está a unos 96 km.' }],
      },
      preguntas: [
        { p: '¿Qué mueve las placas tectónicas?', o: ['El calor del manto', 'El viento', 'Las mareas', 'La Luna'], c: 0 },
        { p: '¿Quién propuso la deriva continental?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileo Galilei'], c: 0 },
        { p: '¿Cómo se llamaba el supercontinente de hace unos 250 millones de años?', o: ['Pangea', 'Atlántida', 'Gondwana Sur', 'Eurasia'], c: 0 },
        { p: '¿Qué ocurre en una zona de subducción?', o: ['Una placa se hunde bajo otra', 'Las placas se separan', 'Se forma un desierto', 'No hay sismos'], c: 0 },
        { p: '¿Cómo se formó el Himalaya?', o: ['Por el choque de dos placas', 'Por la erosión de un río', 'Por un meteorito', 'Por un volcán'], c: 0 },
        { p: '¿Qué ondas sísmicas llegan primero?', o: ['Las P', 'Las S', 'Las superficiales', 'Todas a la vez'], c: 0 },
        { p: '¿Dónde se concentran los sismos y volcanes?', o: ['En los bordes de las placas', 'En el centro de los continentes', 'En los polos', 'Al azar'], c: 0 },
        { p: '¿Qué hacer durante un sismo dentro de casa?', o: ['Agacharse, cubrirse y sujetarse, lejos de ventanas', 'Usar el ascensor', 'Correr hacia las ventanas', 'Bajar las escaleras corriendo'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fósiles y tiempo profundo',
      teoria: [
        'La Tierra tiene unos 4540 millones de años. Para manejar tanto tiempo se divide en eones, eras y periodos. La vida apareció hace más de 3500 millones de años, pero los animales grandes y variados no surgieron hasta hace unos 540 millones (la «explosión cámbrica»).',
        'Un fósil es un resto o huella de un ser vivo conservado en la roca, casi siempre sedimentaria. Por la ley de superposición, en capas sin alterar las de abajo son más antiguas. Los dinosaurios dominaron hasta hace 66 millones de años, cuando un asteroide provocó una extinción masiva.',
        'Para datar se usan elementos radiactivos, que se desintegran a un ritmo fijo: la vida media es el tiempo en que se desintegra la mitad. El carbono 14, con 5730 años de vida media, sirve para restos de hasta unos 50 000 años; para rocas antiguas se usan otros, como el uranio.',
      ],
      formula: 'edad = vidas medias · 5730 años (carbono 14)',
      ejemplo: {
        enunciado: 'A un trozo de madera le queda el 25 % de su carbono 14. ¿Qué edad tiene?',
        pasos: [{ texto: '$100 → 50 → 25$: han pasado 2 vidas medias.' }, { texto: '$2 · 5730 = 11 460$ años.' }],
      },
      preguntas: [
        { p: '¿Qué edad tiene aproximadamente la Tierra?', o: ['Unos 4540 millones de años', 'Unos 6000 años', 'Unos 10 millones de años', 'Unos 100 000 millones de años'], c: 0 },
        { p: '¿Qué es un fósil?', o: ['Un resto o huella de un ser vivo conservado en la roca', 'Un mineral brillante', 'Un tipo de volcán', 'Una roca ígnea'], c: 0 },
        { p: 'Según la ley de superposición, en capas sin alterar…', o: ['Las de abajo son más antiguas', 'Las de arriba son más antiguas', 'Todas tienen la misma edad', 'No se puede saber nada'], c: 0 },
        { p: '¿Cuándo se extinguieron los dinosaurios no avianos?', o: ['Hace unos 66 millones de años', 'Hace 10 000 años', 'Hace 1000 millones de años', 'Hace 2000 años'], c: 0 },
        { p: '¿Qué es la vida media de un elemento radiactivo?', o: ['El tiempo en que se desintegra la mitad', 'Lo que tarda en desintegrarse todo', 'La edad del elemento', 'Su peso'], c: 0 },
        { p: '¿Para qué restos sirve el carbono 14?', o: ['Restos de hasta unos 50 000 años', 'Rocas de millones de años', 'Meteoritos', 'Cualquier roca volcánica'], c: 0 },
        { p: '¿Qué fue la explosión cámbrica?', o: ['La rápida aparición de animales variados hace unos 540 millones de años', 'Una erupción gigante', 'El impacto de un asteroide', 'El origen de la Luna'], c: 0 },
        { p: 'Tras 3 vidas medias, ¿qué fracción queda?', o: ['Un octavo', 'Un tercio', 'La mitad', 'Un sexto'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'La atmósfera',
      teoria: [
        'La atmósfera es la capa de gases que envuelve la Tierra: 78 % nitrógeno, 21 % oxígeno y un poco de argón, dióxido de carbono y vapor de agua. Nos da aire para respirar, mantiene el calor y nos protege de la radiación del Sol.',
        'Se divide en capas. En la troposfera, la más baja (unos 12 km), ocurre el tiempo meteorológico, y la temperatura baja unos 6,5 °C por cada km de altura: por eso hace frío en las montañas. Encima está la estratosfera, con la capa de ozono que filtra los rayos ultravioleta; luego la mesosfera y la termosfera.',
        'El aire pesa: la presión atmosférica al nivel del mar es de unos 1013 hectopascales y disminuye con la altura. El viento es aire que se mueve de las zonas de alta presión a las de baja presión, impulsado por las diferencias de temperatura.',
      ],
      formula: 'T(altura) ≈ T(suelo) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Al nivel del mar hay 20 °C. ¿Qué temperatura habrá en una cima a 3 km?',
        pasos: [{ texto: 'Baja $6,5 · 3 = 19,5$ °C.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: '¿Cuál es el gas más abundante en el aire?', o: ['Nitrógeno', 'Oxígeno', 'Dióxido de carbono', 'Hidrógeno'], c: 0 },
        { p: '¿Qué porcentaje del aire es oxígeno?', o: ['Alrededor del 21 %', 'Alrededor del 78 %', 'Alrededor del 50 %', 'Menos del 1 %'], c: 0 },
        { p: '¿En qué capa ocurre el tiempo meteorológico?', o: ['Troposfera', 'Estratosfera', 'Mesosfera', 'Termosfera'], c: 0 },
        { p: '¿Dónde está la capa de ozono?', o: ['En la estratosfera', 'En la troposfera', 'En el núcleo', 'En los océanos'], c: 0 },
        { p: '¿Qué filtra la capa de ozono?', o: ['Rayos ultravioleta', 'La lluvia', 'El viento', 'El sonido'], c: 0 },
        { p: '¿Cuánto baja la temperatura por km en la troposfera?', o: ['Unos 6,5 °C', 'Unos 50 °C', 'Nada', 'Sube 10 °C'], c: 0 },
        { p: '¿Hacia dónde se mueve el viento?', o: ['De alta presión a baja presión', 'De baja presión a alta presión', 'Siempre hacia el norte', 'Hacia arriba solamente'], c: 0 },
        { p: '¿Qué le pasa a la presión del aire al subir una montaña?', o: ['Disminuye', 'Aumenta', 'No cambia', 'Se duplica'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'El tiempo: nubes y lluvia',
      teoria: [
        'El tiempo meteorológico es el estado de la atmósfera en un momento y lugar: temperatura, humedad, viento, nubes y precipitación. El clima, en cambio, es el promedio de ese tiempo durante al menos 30 años.',
        'El ciclo del agua lo mueve todo: el Sol evapora agua de mares y ríos; al subir, el vapor se enfría y se condensa en gotitas que forman las nubes; cuando las gotas crecen, caen como lluvia, nieve o granizo (precipitación), y el agua vuelve a ríos, suelos y mares.',
        'Las nubes se nombran por su forma: los cúmulos son de algodón y buen tiempo; los estratos, capas grises que cubren el cielo; los cirros, finos y altos, de hielo; y los cumulonimbos, enormes torres que traen tormentas. Un frente es el choque de dos masas de aire distintas, y suele traer cambios de tiempo.',
      ],
      ejemplo: {
        enunciado: 'Por la tarde ves crecer una nube enorme en forma de torre, oscura por debajo. ¿Qué esperas?',
        pasos: [{ texto: 'Es un cumulonimbo, la nube de las tormentas.' }, { texto: 'Pronto puede haber lluvia fuerte, rayos e incluso granizo: conviene ponerse a cubierto.' }],
      },
      preguntas: [
        { p: '¿Qué diferencia hay entre tiempo y clima?', o: ['El clima es el promedio del tiempo durante muchos años', 'Son lo mismo', 'El tiempo dura 30 años', 'El clima solo mide la lluvia'], c: 0 },
        { p: '¿Cómo se forman las nubes?', o: ['El vapor de agua se enfría y se condensa', 'El viento arrastra polvo', 'El humo sube al cielo', 'El océano salta'], c: 0 },
        { p: '¿Qué impulsa el ciclo del agua?', o: ['El Sol', 'La Luna', 'Los volcanes', 'El núcleo terrestre'], c: 0 },
        { p: '¿Qué nube trae tormentas?', o: ['El cumulonimbo', 'El cirro', 'El cúmulo de buen tiempo', 'Ninguna'], c: 0 },
        { p: 'Las nubes finas y altas, hechas de hielo, son…', o: ['Cirros', 'Estratos', 'Cumulonimbos', 'Nieblas'], c: 0 },
        { p: '¿Qué es un frente?', o: ['El choque de dos masas de aire distintas', 'Una montaña', 'Un tipo de nube', 'La parte delantera de una tormenta de arena'], c: 0 },
        { p: '¿Qué es la precipitación?', o: ['El agua que cae: lluvia, nieve o granizo', 'El vapor que sube', 'La niebla', 'El viento fuerte'], c: 0 },
        { p: '¿Cuántos años se usan como mínimo para definir el clima?', o: ['Unos 30', 'Uno', 'Cinco', 'Mil'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Clima y cambio climático',
      teoria: [
        'El clima depende sobre todo de la latitud: cerca del ecuador el Sol llega más directo y hace calor todo el año; hacia los polos llega inclinado y hace frío. También influyen la altitud, la cercanía al mar y las corrientes oceánicas. Así surgen climas tropicales, desérticos, templados y polares.',
        'El efecto invernadero es natural y necesario: gases como el dióxido de carbono y el metano retienen parte del calor que la Tierra emite. Sin él, la temperatura media sería de unos −18 °C en lugar de unos 15 °C.',
        'Al quemar carbón, petróleo y gas, y al talar bosques, hemos aumentado mucho el dióxido de carbono del aire, y el planeta se ha calentado más de 1 °C desde la época preindustrial. Consecuencias: deshielo de glaciares, subida del nivel del mar y fenómenos extremos más frecuentes. Se combate reduciendo emisiones, con energías limpias y eficiencia.',
      ],
      ejemplo: {
        enunciado: 'Dos ciudades están a la misma latitud, una en la costa y otra en el interior. ¿Cuál tendrá inviernos más suaves?',
        pasos: [{ texto: 'El mar se calienta y se enfría despacio, y suaviza las temperaturas de la costa.' }, { texto: 'La ciudad costera tendrá inviernos más suaves y veranos más frescos.' }],
      },
      preguntas: [
        { p: '¿Qué factor influye más en el clima de un lugar?', o: ['La latitud', 'El número de habitantes', 'La hora del día', 'El idioma'], c: 0 },
        { p: '¿Por qué hace más frío en los polos?', o: ['El Sol llega muy inclinado', 'Están más lejos del Sol', 'No hay aire', 'Hay más volcanes'], c: 0 },
        { p: '¿Es el efecto invernadero malo en sí mismo?', o: ['No: sin él la Tierra sería mucho más fría', 'Sí, siempre', 'No existe', 'Solo existe en los invernaderos'], c: 0 },
        { p: '¿Qué gas aumenta sobre todo al quemar combustibles fósiles?', o: ['Dióxido de carbono', 'Oxígeno', 'Nitrógeno', 'Helio'], c: 0 },
        { p: '¿Cuánto se ha calentado el planeta desde la época preindustrial?', o: ['Más de 1 °C', 'Nada', 'Unos 20 °C', 'Se ha enfriado'], c: 0 },
        { p: '¿Cuál es una consecuencia del calentamiento global?', o: ['Subida del nivel del mar', 'Más hielo en los polos', 'Días más largos', 'Menos lluvias en todo el mundo por igual'], c: 0 },
        { p: '¿Cómo influye el mar en el clima de la costa?', o: ['Suaviza las temperaturas', 'Las hace más extremas', 'No influye', 'Solo trae niebla'], c: 0 },
        { p: '¿Qué ayuda a frenar el cambio climático?', o: ['Reducir emisiones y usar energías limpias', 'Talar más bosques', 'Quemar más carbón', 'Nada se puede hacer'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'Los océanos',
      teoria: [
        'Los océanos cubren alrededor del 71 % de la superficie terrestre y guardan el 97 % del agua del planeta, que es salada. El más grande y profundo es el Pacífico: en la fosa de las Marianas supera los 10 900 m de profundidad.',
        'Las corrientes oceánicas son ríos dentro del mar que reparten el calor por el planeta. La del Golfo lleva agua cálida del Caribe hacia Europa y suaviza su clima. Las corrientes profundas, movidas por diferencias de temperatura y salinidad, forman una «cinta transportadora» global.',
        'Las mareas son subidas y bajadas del nivel del mar causadas sobre todo por la atracción de la Luna, y en menor medida del Sol: suele haber dos pleamares y dos bajamares al día. Los océanos absorben mucho dióxido de carbono y calor, por eso son clave para el clima.',
      ],
      ejemplo: {
        enunciado: '¿Por qué Londres tiene inviernos más suaves que ciudades de Canadá a la misma latitud?',
        pasos: [{ texto: 'La corriente del Golfo lleva agua cálida desde el Caribe hasta las costas de Europa.' }, { texto: 'Ese calor del mar templa el aire y suaviza los inviernos europeos.' }],
      },
      preguntas: [
        { p: '¿Qué parte de la superficie terrestre cubren los océanos?', o: ['Alrededor del 71 %', 'Alrededor del 30 %', 'La mitad exacta', 'El 95 %'], c: 0 },
        { p: '¿Cuál es el océano más grande?', o: ['El Pacífico', 'El Atlántico', 'El Índico', 'El Ártico'], c: 0 },
        { p: '¿Dónde está el punto más profundo del océano?', o: ['En la fosa de las Marianas', 'En el mar Mediterráneo', 'En el polo sur', 'En el mar Muerto'], c: 0 },
        { p: '¿Qué hacen las corrientes oceánicas?', o: ['Reparten el calor por el planeta', 'Causan los sismos', 'Forman las nubes', 'Detienen las mareas'], c: 0 },
        { p: '¿Qué causa principalmente las mareas?', o: ['La atracción de la Luna', 'El viento', 'Los terremotos', 'Los barcos'], c: 0 },
        { p: '¿Cuántas pleamares suele haber al día?', o: ['Dos', 'Una cada semana', 'Ninguna', 'Diez'], c: 0 },
        { p: '¿Qué corriente suaviza el clima de Europa occidental?', o: ['La corriente del Golfo', 'La corriente de Humboldt', 'La corriente de California', 'Ninguna'], c: 0 },
        { p: '¿Qué porcentaje del agua del planeta es salada?', o: ['Alrededor del 97 %', 'Alrededor del 50 %', 'Alrededor del 10 %', 'El 100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Mapas, coordenadas y husos',
      teoria: [
        'Un mapa representa la Tierra a escala. En una escala 1:100 000, 1 cm del mapa equivale a 100 000 cm reales, es decir, 1 km. Cuanto mayor es el número tras los dos puntos, más terreno cabe y menos detalle se ve.',
        'Cualquier lugar se ubica con dos coordenadas. La latitud mide los grados al norte o al sur del ecuador (de 0° a 90°); la longitud, los grados al este o al oeste del meridiano de Greenwich (de 0° a 180°). Los mapas planos siempre deforman algo: en la proyección de Mercator, Groenlandia parece tan grande como África, aunque es unas 14 veces menor.',
        'La Tierra gira 360° en 24 horas, es decir, 15° por hora. Por eso el mundo se divide en husos horarios: hacia el este es más tarde y hacia el oeste más temprano. Hoy los mapas digitales y el GPS calculan nuestra posición con satélites.',
      ],
      formula: 'real = mapa · E (escala 1:E) · horas = grados / 15',
      ejemplo: {
        enunciado: 'En un mapa a escala 1:50 000, dos pueblos están a 6 cm. ¿A cuántos km están?',
        pasos: [{ texto: '$6 · 50 000 = 300 000$ cm reales.' }, { texto: '$300 000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'En una escala 1:100 000, ¿cuánto es 1 cm del mapa?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: '¿Qué mide la latitud?', o: ['Los grados al norte o al sur del ecuador', 'Los grados al este u oeste de Greenwich', 'La altura sobre el mar', 'La distancia al Sol'], c: 0 },
        { p: '¿Desde qué meridiano se mide la longitud?', o: ['Greenwich', 'El ecuador', 'El trópico de Cáncer', 'El polo norte'], c: 0 },
        { p: '¿Cuántos grados gira la Tierra por hora?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Si viajas hacia el este, la hora local es…', o: ['Más tarde', 'Más temprano', 'La misma', 'Siempre medianoche'], c: 0 },
        { p: '¿Qué deforma la proyección de Mercator?', o: ['Agranda las zonas cercanas a los polos', 'Encoge el ecuador a la mitad', 'Cambia los nombres', 'No deforma nada'], c: 0 },
        { p: '¿Qué mapa muestra más detalle de una ciudad?', o: ['Uno a escala 1:10 000', 'Uno a escala 1:1 000 000', 'Uno a escala 1:50 000 000', 'Todos igual'], c: 0, x: 'Cuanto menor es el número tras los dos puntos, más grande se dibuja el terreno.' },
        { p: '¿Cuál es la latitud del ecuador?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'El relieve y la erosión',
      teoria: [
        'El relieve son las formas de la superficie: montañas, llanuras, mesetas, valles. Las fuerzas internas, como el choque de placas y los volcanes, lo levantan; las externas, como el agua, el viento y el hielo, lo desgastan. La geomorfología estudia esa lucha.',
        'La erosión arranca materiales; el transporte los lleva y la sedimentación los deposita. Los ríos excavan valles en forma de V y forman deltas en su desembocadura; los glaciares tallan valles en forma de U; el viento modela dunas en los desiertos, y el oleaje, acantilados y playas.',
        'Son procesos lentos pero imparables: el río Colorado tardó millones de años en excavar el Gran Cañón. Las personas también cambian el relieve: la tala de bosques acelera la erosión del suelo, que tarda siglos en formarse, y las presas retienen los sedimentos que alimentaban las playas.',
      ],
      ejemplo: {
        enunciado: 'Un valle de montaña tiene el fondo ancho y plano y las laderas muy empinadas, en forma de U. ¿Qué lo excavó?',
        pasos: [{ texto: 'Los ríos dejan valles en forma de V, estrechos al fondo.' }, { texto: 'La forma de U es la huella de un glaciar que llenó el valle entero.' }],
      },
      preguntas: [
        { p: '¿Qué fuerzas levantan el relieve?', o: ['Internas, como el choque de placas', 'Solo la lluvia', 'El viento', 'La Luna'], c: 0 },
        { p: '¿Qué forma tienen los valles excavados por ríos?', o: ['De V', 'De U', 'Circular', 'Cuadrada'], c: 0 },
        { p: '¿Qué forma tienen los valles glaciares?', o: ['De U', 'De V', 'De zigzag', 'De estrella'], c: 0 },
        { p: '¿Qué es la sedimentación?', o: ['El depósito de los materiales transportados', 'El arranque de rocas', 'Una erupción', 'La formación de nubes'], c: 0 },
        { p: '¿Qué forma un río en su desembocadura, al dejar sedimentos?', o: ['Un delta', 'Un glaciar', 'Un volcán', 'Una duna'], c: 0 },
        { p: '¿Qué modela las dunas?', o: ['El viento', 'Los glaciares', 'Los terremotos', 'Las mareas'], c: 0 },
        { p: '¿Qué excavó el Gran Cañón?', o: ['El río Colorado, durante millones de años', 'Un terremoto en un día', 'Un meteorito', 'Las personas'], c: 0 },
        { p: '¿Qué efecto tiene la tala de bosques en el suelo?', o: ['Acelera su erosión', 'Lo protege', 'No tiene efecto', 'Lo vuelve volcánico'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'De qué está hecha la Tierra, por qué se mueven los continentes y cómo leemos su larga historia en las rocas y los fósiles.',
      errores: [
        'Pensar que el manto es lava líquida: es roca sólida que fluye muy despacio.',
        'Creer que los continentes están quietos: se mueven unos centímetros al año.',
        'Confundir la vida media con la vida total: es el tiempo en que se desintegra la MITAD.',
      ],
      consejo: 'Para la distancia a un sismo, recuerda: segundos entre P y S por 8 km.',
    },
    atmosfera: {
      intro: 'El aire que nos rodea, cómo se forman las nubes y la lluvia, y qué decide el clima de cada lugar y por qué está cambiando.',
      errores: [
        'Confundir tiempo (lo de hoy) con clima (el promedio de décadas).',
        'Creer que el efecto invernadero es malo en sí: el problema es reforzarlo.',
        'Pensar que en lo alto de una montaña hace más calor por estar más cerca del Sol: hace frío.',
      ],
      consejo: 'Mira el cielo hoy y nombra las nubes que ves: cúmulos, estratos, cirros o cumulonimbos.',
    },
    mapas: {
      intro: 'Los océanos y sus corrientes, cómo se lee un mapa y su escala, y cómo el agua, el viento y el hielo esculpen el paisaje.',
      errores: [
        'Confundir latitud (norte-sur) con longitud (este-oeste).',
        'Creer que una escala con un número mayor muestra más detalle: es al revés.',
        'Tomar el tamaño de Groenlandia en un mapa de Mercator como real.',
      ],
      consejo: 'Busca las coordenadas de tu casa en un mapa digital y comprueba en qué hemisferios estás.',
    },
  },
}
