import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de ciencias sociales en español (la fuente). Cada idioma
 * aporta su `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en
 * español. Describe conceptos e instituciones sin tomar partido político.
 * Lo que va entre `$…$` es notación en texto llano (no LaTeX).
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    sociedad: 'Sociedad y cultura',
    economia: 'Economía',
    politica: 'Política y ciudadanía',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Vivir en sociedad',
      teoria: [
        'La sociología estudia cómo se organizan las personas en grupos y sociedades. Desde que nacemos aprendemos las normas, valores y costumbres de nuestro entorno: es la socialización, y sus primeros agentes son la familia, la escuela, los amigos y los medios.',
        'Cada persona ocupa posiciones o estatus (hija, estudiante, trabajadora) y en cada una se espera de ella un rol, un comportamiento. Las instituciones —la familia, la escuela, el Estado, el mercado o las religiones— son formas estables de organizar la vida en común.',
        'Las sociedades se estratifican: los recursos, el poder y el prestigio no se reparten por igual, y eso forma clases o capas sociales. La movilidad social es la posibilidad de cambiar de posición; los sociólogos estudian qué la facilita o la frena, como la educación o el origen familiar.',
      ],
      ejemplo: {
        enunciado: 'Un niño aprende a saludar dando la mano porque lo ve en casa y en la escuela. ¿Qué proceso es?',
        pasos: [{ texto: 'Está aprendiendo una norma de su entorno a través de la familia y la escuela.' }, { texto: 'Es socialización: así se transmiten las costumbres de generación en generación.' }],
      },
      preguntas: [
        { p: '¿Qué estudia la sociología?', o: ['Cómo se organizan las personas en grupos y sociedades', 'Los astros', 'Las rocas', 'El cuerpo humano'], c: 0 },
        { p: '¿Qué es la socialización?', o: ['Aprender las normas y valores del entorno', 'Usar redes sociales', 'Ir a fiestas', 'Cambiar de país'], c: 0 },
        { p: '¿Cuál suele ser el primer agente de socialización?', o: ['La familia', 'El gobierno', 'La empresa', 'El ejército'], c: 0 },
        { p: '¿Qué es un rol social?', o: ['El comportamiento que se espera de una posición', 'Un papel en una obra de teatro únicamente', 'Un tipo de impuesto', 'Una red social'], c: 0 },
        { p: '¿Cuál de estas es una institución social?', o: ['La escuela', 'Una nube', 'Un río', 'Un volcán'], c: 0 },
        { p: '¿Qué es la estratificación social?', o: ['El reparto desigual de recursos, poder y prestigio en capas', 'La división del suelo en estratos', 'La organización de un edificio', 'Un tipo de elección'], c: 0 },
        { p: '¿Qué es la movilidad social?', o: ['La posibilidad de cambiar de posición social', 'Mudarse de casa', 'El tráfico de una ciudad', 'Viajar al extranjero'], c: 0 },
        { p: '¿Qué factor suele facilitar la movilidad social?', o: ['La educación', 'El clima', 'La estatura', 'El signo del zodiaco'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Cultura y diversidad',
      teoria: [
        'En ciencias sociales, cultura es todo lo que un grupo aprende y comparte: lengua, creencias, costumbres, comida, arte, técnicas y valores. No se hereda en los genes, se transmite, y cambia con el tiempo y con el contacto entre pueblos.',
        'La antropología estudia la diversidad de las culturas humanas. Su método clásico es el trabajo de campo: convivir durante meses con una comunidad y observar participando. Bronisław Malinowski lo popularizó a comienzos del siglo XX en las islas Trobriand.',
        'El etnocentrismo es juzgar otras culturas con los criterios de la propia, como si esta fuera la «normal». El relativismo cultural propone entender cada práctica dentro de su contexto. Las identidades se expresan con símbolos y rituales: banderas, fiestas, ritos de paso como una boda o una graduación.',
      ],
      ejemplo: {
        enunciado: 'Un viajero dice que la comida de otro país es «rara» porque no se parece a la suya. ¿Qué actitud muestra?',
        pasos: [{ texto: 'Juzga otra cultura tomando la suya como medida de lo normal.' }, { texto: 'Es etnocentrismo; el relativismo cultural le invitaría a entender esa comida en su contexto.' }],
      },
      preguntas: [
        { p: '¿Qué es la cultura en ciencias sociales?', o: ['Todo lo que un grupo aprende y comparte', 'Solo el arte de los museos', 'Lo que se hereda en los genes', 'Solo la música clásica'], c: 0 },
        { p: '¿Cómo se transmite la cultura?', o: ['Se aprende y se transmite', 'Se hereda en los genes', 'Se compra', 'No se transmite'], c: 0 },
        { p: '¿Qué estudia la antropología?', o: ['La diversidad de las culturas humanas', 'Los minerales', 'El clima', 'Los planetas'], c: 0 },
        { p: '¿En qué consiste el trabajo de campo?', o: ['Convivir con una comunidad y observar participando', 'Cultivar un campo', 'Hacer encuestas por teléfono solamente', 'Leer libros en una biblioteca'], c: 0 },
        { p: '¿Qué es el etnocentrismo?', o: ['Juzgar otras culturas con los criterios de la propia', 'Estudiar a fondo otras culturas', 'Hablar varios idiomas', 'Vivir en el centro de una ciudad'], c: 0 },
        { p: '¿Qué propone el relativismo cultural?', o: ['Entender cada práctica dentro de su contexto', 'Que una cultura es superior', 'Que todas las culturas son iguales en todo', 'Prohibir las costumbres'], c: 0 },
        { p: 'Una boda o una graduación son ejemplos de…', o: ['Ritos de paso', 'Instituciones económicas', 'Leyes', 'Censos'], c: 0 },
        { p: '¿Quién popularizó el trabajo de campo en las islas Trobriand?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Platón'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Población, migración y ciudades',
      teoria: [
        'La demografía estudia la población con números. La tasa de natalidad cuenta los nacimientos por cada 1000 habitantes en un año (‰), y la de mortalidad, las defunciones. Su diferencia es el crecimiento natural; sumando las migraciones se obtiene el crecimiento real.',
        'La humanidad superó los 8000 millones de personas en 2022. Muchos países pasaron por la «transición demográfica»: primero baja la mortalidad gracias a la medicina y la higiene, la población crece rápido, y después baja también la natalidad. Hoy varios países envejecen y tienen pocos nacimientos.',
        'Las migraciones mueven a personas por trabajo, estudios, familia o para huir de conflictos y desastres. Desde 2007 más de la mitad de la humanidad vive en ciudades. La densidad de población (habitantes por km²) ayuda a comparar territorios muy distintos.',
      ],
      formula: 'natalidad (‰) = nacimientos / población · 1000 · densidad = habitantes / km²',
      ejemplo: {
        enunciado: 'Una ciudad de 200 000 habitantes tiene 3000 nacimientos y 1600 defunciones en un año. ¿Cuál es su crecimiento natural?',
        pasos: [{ texto: 'Natalidad: $3000 / 200 000 · 1000 = 15$ ‰. Mortalidad: $1600 / 200 000 · 1000 = 8$ ‰.' }, { texto: 'Crecimiento natural: $15 − 8 = 7$ ‰, es decir, $0,7$ %.' }],
      },
      preguntas: [
        { p: '¿Qué estudia la demografía?', o: ['La población', 'Los volcanes', 'Las leyes', 'Los precios'], c: 0 },
        { p: '¿Cómo se expresa la tasa de natalidad?', o: ['Nacimientos por cada 1000 habitantes', 'Nacimientos por país', 'Habitantes por km²', 'Porcentaje de ancianos'], c: 0 },
        { p: '¿Qué es el crecimiento natural?', o: ['Natalidad menos mortalidad', 'Natalidad más migración', 'El número total de habitantes', 'La superficie de un país'], c: 0 },
        { p: '¿Cuándo superó la humanidad los 8000 millones de personas?', o: ['En 2022', 'En 1900', 'En 1950', 'Aún no los supera'], c: 0 },
        { p: '¿Qué baja primero en la transición demográfica?', o: ['La mortalidad', 'La natalidad', 'La migración', 'La superficie'], c: 0 },
        { p: '¿Cómo se calcula la densidad de población?', o: ['Habitantes divididos entre km²', 'Km² divididos entre habitantes', 'Nacimientos entre defunciones', 'Habitantes por familia'], c: 0 },
        { p: '¿Desde cuándo vive en ciudades más de la mitad de la humanidad?', o: ['Desde alrededor de 2007', 'Desde la Edad Media', 'Desde 1800', 'Nunca ha pasado'], c: 0 },
        { p: '¿Cuál es un motivo frecuente de migración?', o: ['Buscar trabajo', 'Cambiar de signo zodiacal', 'Aprender a nadar', 'Ver un eclipse'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Oferta, demanda y decisiones',
      teoria: [
        'La economía estudia cómo usamos recursos escasos para satisfacer necesidades. Como no se puede tener todo, elegir implica renunciar: el coste de oportunidad es el valor de la mejor alternativa a la que renuncias. Una hora de estudio cuesta la hora de juego que no tuviste.',
        'En un mercado, la demanda es cuánto quieren comprar los consumidores a cada precio: cuanto más caro, menos se compra. La oferta es cuánto quieren vender los productores: cuanto más caro, más se ofrece. Donde se cruzan está el precio de equilibrio.',
        'Si el precio está por encima del equilibrio sobra producto (exceso de oferta); si está por debajo, falta (escasez). Un precio máximo fijado por ley por debajo del equilibrio provoca escasez. Cuando sube la demanda de algo, por ejemplo por una moda, su precio tiende a subir.',
      ],
      formula: 'equilibrio: Qd = Qs',
      ejemplo: {
        enunciado: 'La demanda es Qd = 100 − 2·P y la oferta Qs = 20 + 2·P. ¿Cuál es el precio de equilibrio?',
        pasos: [{ texto: 'Iguala: $100 − 2·P = 20 + 2·P$, así que $80 = 4·P$.' }, { texto: '$P = 20$, y se intercambian $Q = 20 + 2 · 20 = 60$ unidades.' }],
      },
      preguntas: [
        { p: '¿Qué es el coste de oportunidad?', o: ['El valor de la mejor alternativa a la que renuncias', 'El precio de un producto en oferta', 'Un impuesto', 'El sueldo mínimo'], c: 0 },
        { p: 'Si sube el precio de un producto, normalmente la cantidad demandada…', o: ['Baja', 'Sube', 'No cambia', 'Desaparece por completo'], c: 0 },
        { p: 'Si sube el precio, normalmente la cantidad ofrecida…', o: ['Sube', 'Baja', 'No cambia', 'Se vuelve cero'], c: 0 },
        { p: '¿Qué es el precio de equilibrio?', o: ['Donde la cantidad demandada iguala a la ofrecida', 'El precio más alto posible', 'El precio que fija siempre el gobierno', 'El precio de coste'], c: 0 },
        { p: 'Si el precio está por debajo del equilibrio, hay…', o: ['Escasez', 'Exceso de oferta', 'Equilibrio', 'Inflación seguro'], c: 0 },
        { p: '¿Qué provoca un precio máximo fijado por debajo del equilibrio?', o: ['Escasez', 'Sobra de producto', 'Más oferta', 'Nada'], c: 0 },
        { p: 'Si un producto se pone de moda y sube su demanda, su precio tiende a…', o: ['Subir', 'Bajar', 'Quedar igual siempre', 'Volverse cero'], c: 0 },
        { p: '¿Qué estudia la economía?', o: ['Cómo usar recursos escasos para satisfacer necesidades', 'Solo el dinero de los bancos', 'Solo la bolsa', 'Las rocas y minerales'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'PIB, inflación y empleo',
      teoria: [
        'La macroeconomía mira la economía de un país entero. El producto interior bruto (PIB) es el valor de todos los bienes y servicios finales producidos en un año; dividido entre la población da el PIB per cápita, útil para comparar países, aunque no mide cómo se reparte la riqueza ni el bienestar.',
        'La inflación es la subida general de los precios: con el mismo dinero se compran menos cosas. Se mide con el índice de precios de una canasta de productos. Una inflación baja y estable se considera sana; una muy alta empobrece, sobre todo a quien vive de un sueldo fijo.',
        'El desempleo cuenta a las personas que buscan trabajo y no lo encuentran. Los gobiernos usan la política fiscal (impuestos y gasto público) y los bancos centrales la política monetaria (tipos de interés): subir los tipos encarece el crédito y suele frenar la inflación.',
      ],
      formula: 'inflación (%) = (precio nuevo − precio viejo) / precio viejo · 100',
      ejemplo: {
        enunciado: 'Una canasta costaba 500 y un año después cuesta 530. ¿Cuál fue la inflación?',
        pasos: [{ texto: 'Subió $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: '¿Qué mide el PIB?', o: ['El valor de los bienes y servicios finales producidos en un año', 'El número de habitantes', 'La deuda de las familias', 'El precio del petróleo'], c: 0 },
        { p: '¿Qué es el PIB per cápita?', o: ['El PIB dividido entre la población', 'El PIB de una ciudad', 'El sueldo mínimo', 'Los impuestos por persona'], c: 0 },
        { p: '¿Qué no mide bien el PIB per cápita?', o: ['Cómo se reparte la riqueza', 'La producción total', 'El tamaño de la economía', 'El valor de lo producido'], c: 0 },
        { p: '¿Qué es la inflación?', o: ['La subida general de los precios', 'La bajada de los sueldos', 'El aumento de la población', 'Un tipo de impuesto'], c: 0 },
        { p: '¿A quién perjudica más una inflación alta?', o: ['A quien vive de un sueldo fijo', 'A nadie', 'Solo a los bancos', 'Solo a los turistas'], c: 0 },
        { p: '¿Qué es la política fiscal?', o: ['Los impuestos y el gasto público', 'Las decisiones de la policía', 'Las leyes de tránsito', 'El control de las fronteras'], c: 0 },
        { p: '¿Qué suele hacer un banco central para frenar la inflación?', o: ['Subir los tipos de interés', 'Imprimir más dinero', 'Bajar todos los impuestos', 'Cerrar los comercios'], c: 0 },
        { p: '¿Quién cuenta como desempleado?', o: ['Quien busca trabajo y no lo encuentra', 'Cualquier persona sin sueldo', 'Los estudiantes', 'Los jubilados'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Comercio y globalización',
      teoria: [
        'Los países comercian porque nadie produce bien todo. Adam Smith defendió la especialización y David Ricardo explicó la ventaja comparativa: conviene producir aquello en lo que tu coste de oportunidad es menor e intercambiar el resto, aunque otro sea mejor en todo.',
        'Las exportaciones son lo que un país vende fuera y las importaciones lo que compra. Los aranceles son impuestos a las importaciones: encarecen lo extranjero y protegen a productores locales, pero suben precios a los consumidores. La balanza comercial compara exportaciones e importaciones.',
        'La globalización es la creciente conexión de las economías del mundo. Un teléfono se diseña en un país, sus piezas se fabrican en otros y se ensambla en otro más: es una cadena global de valor. Trae productos más baratos y crecimiento, pero también dependencia entre países y desafíos para algunos sectores.',
      ],
      ejemplo: {
        enunciado: 'Un país pone un arancel del 20 % a los coches importados. ¿Qué efectos esperas?',
        pasos: [{ texto: 'Los coches extranjeros se encarecen, lo que favorece a los fabricantes locales.' }, { texto: 'Los consumidores pagan más y pueden elegir entre menos opciones baratas.' }],
      },
      preguntas: [
        { p: '¿Por qué comercian los países?', o: ['Porque nadie produce bien todo', 'Por obligación de la ONU', 'Solo por turismo', 'No comercian'], c: 0 },
        { p: '¿Quién explicó la ventaja comparativa?', o: ['David Ricardo', 'Karl Marx', 'Aristóteles', 'Newton'], c: 0 },
        { p: '¿Qué son las exportaciones?', o: ['Lo que un país vende al exterior', 'Lo que un país compra fuera', 'Los impuestos internos', 'Los turistas que llegan'], c: 0 },
        { p: '¿Qué es un arancel?', o: ['Un impuesto a las importaciones', 'Un subsidio a las exportaciones', 'Un tipo de moneda', 'Un tratado de paz'], c: 0 },
        { p: '¿A quién perjudica normalmente un arancel?', o: ['A los consumidores, que pagan más', 'A los productores locales', 'A nadie', 'Solo al gobierno'], c: 0 },
        { p: '¿Qué es la balanza comercial?', o: ['La comparación entre exportaciones e importaciones', 'Una báscula de mercado', 'El presupuesto familiar', 'El número de empresas'], c: 0 },
        { p: '¿Qué es una cadena global de valor?', o: ['La producción de un bien repartida entre varios países', 'Una cadena de tiendas', 'Una joya', 'Un banco internacional'], c: 0 },
        { p: '¿Qué defendió Adam Smith?', o: ['La especialización y el intercambio', 'Que cada país produzca todo solo', 'Prohibir el comercio', 'Eliminar el dinero'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'El Estado y el gobierno',
      teoria: [
        'Un Estado tiene territorio, población y un gobierno con poder soberano: puede hacer leyes, cobrar impuestos y aplicar la justicia. Max Weber lo definió por el monopolio del uso legítimo de la fuerza en su territorio.',
        'Hay distintas formas de gobierno. En una democracia, el poder viene de la ciudadanía, que elige a sus representantes en elecciones libres y periódicas; en una autocracia, el poder se concentra en una persona o grupo sin controles reales. Una monarquía puede ser absoluta o parlamentaria, y una república tiene un jefe de Estado elegido.',
        'Montesquieu propuso separar los poderes para que se controlen entre sí: el legislativo hace las leyes, el ejecutivo las aplica y gobierna, y el judicial juzga si se cumplen. La constitución es la ley suprema que organiza el Estado y reconoce los derechos.',
      ],
      ejemplo: {
        enunciado: 'Un tribunal anula una ley porque contradice la constitución. ¿Qué principio está funcionando?',
        pasos: [{ texto: 'El poder judicial controla lo que hizo el legislativo.' }, { texto: 'Es la separación de poderes, con la constitución como ley suprema.' }],
      },
      preguntas: [
        { p: '¿Qué elementos tiene un Estado?', o: ['Territorio, población y un gobierno soberano', 'Solo una bandera', 'Solo un ejército', 'Solo una capital'], c: 0 },
        { p: '¿Cómo definió Weber el Estado?', o: ['Por el monopolio del uso legítimo de la fuerza', 'Por su riqueza', 'Por su idioma', 'Por su religión'], c: 0 },
        { p: 'En una democracia, ¿de dónde viene el poder?', o: ['De la ciudadanía', 'De una sola familia', 'Del ejército', 'De los bancos'], c: 0 },
        { p: '¿Quién propuso la separación de poderes?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: '¿Qué hace el poder legislativo?', o: ['Hace las leyes', 'Juzga los delitos', 'Dirige el ejército en exclusiva', 'Cobra las multas de tránsito'], c: 0 },
        { p: '¿Qué hace el poder judicial?', o: ['Juzga si se cumplen las leyes', 'Hace las leyes', 'Gobierna el día a día', 'Organiza las elecciones siempre'], c: 0 },
        { p: '¿Qué es la constitución?', o: ['La ley suprema que organiza el Estado', 'Un reglamento escolar', 'Un contrato de trabajo', 'El himno nacional'], c: 0 },
        { p: '¿Qué distingue a una república?', o: ['Su jefe de Estado es elegido', 'Siempre tiene un rey', 'No tiene leyes', 'No tiene gobierno'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Derechos humanos y ciudadanía',
      teoria: [
        'Los derechos humanos son los que tiene toda persona por el hecho de serlo, sin distinción de origen, sexo, religión u opinión. Son universales, inalienables (no se pueden quitar ni vender) e indivisibles. La Declaración Universal de Derechos Humanos fue aprobada por la ONU en 1948.',
        'Suelen agruparse en civiles y políticos (vida, libertad de expresión, voto, juicio justo) y económicos, sociales y culturales (educación, salud, trabajo, vivienda). Más recientemente se habla también de derechos colectivos, como a un medio ambiente sano.',
        'La ciudadanía es la pertenencia a una comunidad política con derechos y deberes: votar, pagar impuestos, cumplir las leyes, participar. Los derechos se protegen mediante tribunales, defensorías del pueblo y organismos internacionales, y se amplían con la participación de la sociedad.',
      ],
      ejemplo: {
        enunciado: 'Una persona es detenida y condenada sin juicio ni abogado. ¿Qué derecho se vulnera?',
        pasos: [{ texto: 'Toda persona acusada tiene derecho a defenderse ante un tribunal independiente.' }, { texto: 'Se vulnera el derecho a un juicio justo, un derecho civil reconocido en la Declaración Universal.' }],
      },
      preguntas: [
        { p: '¿Quién tiene derechos humanos?', o: ['Toda persona, por el hecho de serlo', 'Solo los ciudadanos de un país', 'Solo los adultos', 'Solo quien paga impuestos'], c: 0 },
        { p: '¿Cuándo se aprobó la Declaración Universal de Derechos Humanos?', o: ['En 1948', 'En 1789', 'En 1918', 'En 2000'], c: 0 },
        { p: '¿Qué significa que los derechos son inalienables?', o: ['Que no se pueden quitar ni vender', 'Que son solo para extranjeros', 'Que cambian cada año', 'Que se compran'], c: 0 },
        { p: '¿Cuál es un derecho civil y político?', o: ['La libertad de expresión', 'La vivienda', 'La salud', 'Las vacaciones pagadas'], c: 0 },
        { p: '¿Cuál es un derecho económico, social o cultural?', o: ['La educación', 'El voto', 'El juicio justo', 'La libertad de reunión'], c: 0 },
        { p: '¿Qué es la ciudadanía?', o: ['Pertenecer a una comunidad política con derechos y deberes', 'Vivir en una ciudad', 'Tener pasaporte para viajar', 'Pagar el transporte público'], c: 0 },
        { p: '¿Cuál es un deber de la ciudadanía?', o: ['Cumplir las leyes', 'Tener coche', 'Viajar al extranjero', 'Usar redes sociales'], c: 0 },
        { p: '¿Quién protege los derechos cuando se vulneran?', o: ['Tribunales, defensorías y organismos internacionales', 'Nadie', 'Solo los medios', 'Las empresas'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Relaciones internacionales',
      teoria: [
        'Las relaciones internacionales estudian cómo se tratan los Estados y otros actores: organismos internacionales, empresas y organizaciones civiles. La Paz de Westfalia de 1648 se suele tomar como origen del sistema de Estados soberanos que se reconocen como iguales.',
        'La diplomacia resuelve diferencias negociando, mediante embajadas y tratados. Tras la Segunda Guerra Mundial se fundó en 1945 la Organización de las Naciones Unidas (ONU) para mantener la paz y fomentar la cooperación; su Consejo de Seguridad tiene cinco miembros permanentes con derecho de veto.',
        'Hay también organismos regionales y temáticos: la Unión Europea, la Unión Africana, la Organización Mundial del Comercio o la Organización Mundial de la Salud. Los grandes desafíos —el clima, las pandemias, las migraciones— no caben en una frontera y exigen cooperación, como el Acuerdo de París sobre el clima.',
      ],
      ejemplo: {
        enunciado: 'Dos países discuten por una frontera y aceptan que un tribunal internacional decida. ¿Qué vía eligen?',
        pasos: [{ texto: 'Renuncian a la fuerza y buscan una solución según el derecho internacional.' }, { texto: 'Es una vía pacífica, como la que ofrece la Corte Internacional de Justicia de la ONU.' }],
      },
      preguntas: [
        { p: '¿Qué tratado se toma como origen del sistema de Estados soberanos?', o: ['La Paz de Westfalia', 'El Acuerdo de París', 'La Carta Magna', 'El Tratado de Maastricht'], c: 0 },
        { p: '¿Cuándo se fundó la ONU?', o: ['En 1945', 'En 1918', 'En 1648', 'En 1989'], c: 0 },
        { p: '¿Para qué se fundó la ONU?', o: ['Para mantener la paz y fomentar la cooperación', 'Para gobernar todos los países', 'Para organizar los Juegos Olímpicos', 'Para emitir una moneda mundial'], c: 0 },
        { p: '¿Cuántos miembros permanentes tiene el Consejo de Seguridad?', o: ['Cinco', 'Diez', 'Uno', 'Todos los países'], c: 0 },
        { p: '¿Qué es la diplomacia?', o: ['Resolver diferencias negociando', 'Declarar la guerra', 'Cerrar fronteras', 'Subir aranceles'], c: 0 },
        { p: '¿Qué organismo se ocupa del comercio mundial?', o: ['La Organización Mundial del Comercio', 'La Organización Mundial de la Salud', 'La UNESCO', 'La FIFA'], c: 0 },
        { p: '¿Por qué los desafíos globales exigen cooperación?', o: ['Porque no caben en una sola frontera', 'Porque lo pide la moda', 'Porque son pequeños', 'No la exigen'], c: 0 },
        { p: '¿De qué trata el Acuerdo de París?', o: ['Del cambio climático', 'Del comercio de vino', 'De la Revolución francesa', 'Del fútbol'], c: 0 },
      ],
      fechas: [
        { t: 'Paz de Westfalia', a: 1648 },
        { t: 'Constitución de los Estados Unidos', a: 1787 },
        { t: 'Declaración de los Derechos del Hombre y del Ciudadano', a: 1789 },
        { t: 'Fundación de la ONU', a: 1945 },
        { t: 'Declaración Universal de Derechos Humanos', a: 1948 },
        { t: 'Tratado de Maastricht (Unión Europea)', a: 1992 },
        { t: 'Creación de la Organización Mundial del Comercio', a: 1995 },
        { t: 'Acuerdo de París sobre el clima', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Cómo nos organizamos en sociedad, qué es la cultura y cómo cambian la población, las migraciones y las ciudades.',
      errores: [
        'Creer que la cultura se hereda en los genes: se aprende.',
        'Juzgar otras costumbres como «raras» sin entender su contexto.',
        'Confundir crecimiento natural (nacimientos menos muertes) con crecimiento total, que suma las migraciones.',
      ],
      consejo: 'Piensa en tres roles que tienes hoy y en qué se espera de ti en cada uno.',
    },
    economia: {
      intro: 'Cómo decidimos con recursos escasos, cómo se forman los precios y qué miden el PIB, la inflación y el comercio entre países.',
      errores: [
        'Olvidar el coste de oportunidad: elegir algo siempre es renunciar a otra cosa.',
        'Confundir la subida de UN precio con la inflación, que es la subida general.',
        'Tomar el PIB per cápita como medida del bienestar de todos: no dice cómo se reparte.',
      ],
      consejo: 'Para hallar el equilibrio, iguala la demanda y la oferta y despeja P.',
    },
    politica: {
      intro: 'Qué es el Estado, cómo se reparte el poder, qué derechos tenemos y cómo se relacionan los países.',
      errores: [
        'Confundir Estado con gobierno: el gobierno cambia, el Estado permanece.',
        'Pensar que los derechos humanos son solo para ciudadanos de un país: son de toda persona.',
        'Creer que la ONU es un gobierno mundial: coordina a Estados soberanos.',
      ],
      consejo: 'Busca la constitución de tu país y localiza cómo reparte los tres poderes.',
    },
  },
}
