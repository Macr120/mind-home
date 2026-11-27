import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de lengua y literatura en español (la fuente). Cada idioma
 * aporta su `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en
 * español. Los ejemplos de gramática valen para muchas lenguas: al traducir,
 * se adaptan a oraciones naturales del idioma de llegada.
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    palabras: 'Las palabras y la oración',
    literatura: 'Literatura',
    comunicacion: 'Comunicación y argumentación',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'Las clases de palabras',
      teoria: [
        'Las palabras se agrupan en clases según lo que hacen en la oración. El sustantivo nombra seres, cosas o ideas (perro, ciudad, alegría); el verbo expresa acciones, estados o procesos (correr, ser, crecer); el adjetivo dice cómo es un sustantivo (alto, rojo, amable).',
        'El adverbio modifica a un verbo, a un adjetivo o a otro adverbio y suele indicar modo, tiempo, lugar o cantidad (rápido, ayer, aquí, muy). El pronombre sustituye a un sustantivo para no repetirlo (ella, nosotros, esto).',
        'Las preposiciones (en, con, de) y las conjunciones (y, pero, porque) enlazan palabras y oraciones. Una misma palabra puede cambiar de clase según el uso: en «el cantar» un verbo funciona como sustantivo.',
      ],
      ejemplo: {
        enunciado: 'En «La niña curiosa leyó rápidamente un libro», ¿qué clase de palabra es cada una?',
        pasos: [
          { texto: '«niña» y «libro» son sustantivos; «curiosa» es un adjetivo que dice cómo es la niña.' },
          { texto: '«leyó» es el verbo y «rápidamente» un adverbio de modo; «la» y «un» son artículos (determinantes).' },
        ],
      },
      preguntas: [
        { p: '¿Qué clase de palabra nombra seres, cosas o ideas?', o: ['El sustantivo', 'El verbo', 'El adverbio', 'La preposición'], c: 0 },
        { p: '¿Qué expresa el verbo?', o: ['Acciones, estados o procesos', 'Cómo es un objeto', 'Un lugar exacto', 'La unión de dos oraciones'], c: 0 },
        { p: 'En «una casa enorme», ¿qué es «enorme»?', o: ['Un adjetivo', 'Un verbo', 'Un pronombre', 'Una conjunción'], c: 0 },
        { p: '¿Qué hace un pronombre?', o: ['Sustituye a un sustantivo', 'Describe una acción', 'Une dos oraciones', 'Indica cantidad exacta'], c: 0 },
        { p: 'En «corre muy deprisa», ¿qué es «muy»?', o: ['Un adverbio', 'Un sustantivo', 'Un adjetivo', 'Un verbo'], c: 0, x: '«muy» modifica a otro adverbio («deprisa»): eso solo lo hace un adverbio.' },
        { p: '¿Para qué sirven las conjunciones como «y», «pero» o «porque»?', o: ['Para enlazar palabras u oraciones', 'Para nombrar objetos', 'Para expresar acciones', 'Para indicar un lugar'], c: 0 },
        { p: '¿Cuál de estas palabras es un sustantivo abstracto?', o: ['Alegría', 'Mesa', 'Correr', 'Azul'], c: 0, x: 'Nombra una idea o sentimiento, algo que no se toca.' },
        { p: '¿Puede una palabra cambiar de clase según el uso?', o: ['Sí, por ejemplo un verbo que funciona como sustantivo', 'No, nunca', 'Solo en poesía', 'Solo los números'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'La oración: sujeto y predicado',
      teoria: [
        'La oración es la unidad mínima con sentido completo. En la mayoría tiene dos partes: el sujeto, de quién se dice algo, y el predicado, lo que se dice de él. El núcleo del predicado es el verbo, y el sujeto concuerda con él en número y persona.',
        'El predicado se completa con complementos: el directo recibe la acción («compré pan»), el indirecto indica a quién va dirigida o para quién («le di un libro a Ana») y los circunstanciales dicen cuándo, dónde, cómo o por qué («ayer», «en casa»).',
        'Las oraciones simples tienen un solo verbo conjugado; las compuestas, dos o más, unidas por conjunciones o signos de puntuación. Muchas lenguas permiten omitir el sujeto cuando se sobrentiende por el verbo: «Llegamos tarde».',
      ],
      ejemplo: {
        enunciado: 'Analiza: «Mi hermano envió una carta a su abuela el lunes».',
        pasos: [
          { texto: 'Sujeto: «Mi hermano». Predicado: todo lo demás, con el verbo «envió» como núcleo.' },
          { texto: 'Complemento directo: «una carta»; indirecto: «a su abuela»; circunstancial de tiempo: «el lunes».' },
        ],
      },
      preguntas: [
        { p: '¿Qué es el sujeto de una oración?', o: ['De quién o de qué se dice algo', 'Lo que se dice del sujeto', 'El lugar de la acción', 'El tiempo verbal'], c: 0 },
        { p: '¿Cuál es el núcleo del predicado?', o: ['El verbo', 'El sustantivo', 'El adjetivo', 'El artículo'], c: 0 },
        { p: 'En «Compré pan», ¿qué función tiene «pan»?', o: ['Complemento directo', 'Sujeto', 'Complemento indirecto', 'Circunstancial de lugar'], c: 0 },
        { p: '¿Qué indican los complementos circunstanciales?', o: ['Cuándo, dónde, cómo o por qué', 'Quién realiza la acción', 'Qué objeto recibe la acción', 'El género de la palabra'], c: 0 },
        { p: 'En «Le di un regalo a Luis», ¿qué es «a Luis»?', o: ['Complemento indirecto', 'Complemento directo', 'Sujeto', 'Predicado nominal'], c: 0 },
        { p: '¿Cuántos verbos conjugados tiene una oración simple?', o: ['Uno', 'Ninguno', 'Dos', 'Tres o más'], c: 0 },
        { p: 'En «Llegamos tarde», ¿dónde está el sujeto?', o: ['Se sobrentiende por el verbo: «nosotros»', 'Es «tarde»', 'No hay oración', 'Es «llegamos»'], c: 0 },
        { p: 'El sujeto y el verbo concuerdan en…', o: ['Número y persona', 'Color y tamaño', 'Tiempo y lugar', 'Longitud'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'El significado de las palabras',
      teoria: [
        'La semántica estudia el significado. Los sinónimos significan lo mismo o casi (empezar, comenzar); los antónimos, lo contrario (frío, caliente). Una palabra polisémica tiene varios significados relacionados («banco» para sentarse y para guardar dinero), y dos homónimas suenan igual sin tener relación.',
        'La denotación es el significado objetivo de una palabra; la connotación, lo que sugiere o evoca. «Casa» y «hogar» denotan casi lo mismo, pero «hogar» connota calidez y familia.',
        'La pragmática estudia el significado en contexto. «¿Tienes hora?» no pregunta si posees un reloj: pide la hora. La ironía dice lo contrario de lo que se piensa, y solo se entiende por el contexto y el tono.',
      ],
      ejemplo: {
        enunciado: 'Alguien llega empapado y dice: «¡Qué día tan bonito!». ¿Qué significa?',
        pasos: [
          { texto: 'Literalmente elogia el día, pero el contexto (está empapado) lo contradice.' },
          { texto: 'Es ironía: quiere decir que el día es malo. Lo explica la pragmática, no el diccionario.' },
        ],
      },
      preguntas: [
        { p: '¿Qué son los sinónimos?', o: ['Palabras de significado igual o parecido', 'Palabras de significado opuesto', 'Palabras que suenan igual', 'Palabras de otro idioma'], c: 0 },
        { p: '¿Cuál es un antónimo de «abrir»?', o: ['Cerrar', 'Destapar', 'Iniciar', 'Romper'], c: 0 },
        { p: 'Una palabra con varios significados relacionados es…', o: ['Polisémica', 'Sinónima', 'Antónima', 'Extranjera'], c: 0 },
        { p: '¿Qué es la connotación?', o: ['Lo que una palabra sugiere o evoca', 'Su significado de diccionario', 'Su número de letras', 'Su origen histórico'], c: 0 },
        { p: '¿Qué estudia la pragmática?', o: ['El significado en contexto', 'Los sonidos de la lengua', 'El orden de las palabras', 'La ortografía'], c: 0 },
        { p: 'Ante «¿Me pasas la sal?», ¿qué se espera?', o: ['Que pases la sal, no que respondas «sí puedo»', 'Que expliques qué es la sal', 'Que digas si te gusta la sal', 'Nada'], c: 0, x: 'Es una petición con forma de pregunta: el sentido lo da el contexto.' },
        { p: 'Decir lo contrario de lo que se piensa, para que se entienda, es…', o: ['Ironía', 'Sinonimia', 'Definición', 'Traducción'], c: 0 },
        { p: '«Casa» y «hogar» se diferencian sobre todo en…', o: ['La connotación', 'La denotación', 'La categoría gramatical', 'El número'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'Los géneros literarios',
      teoria: [
        'Tradicionalmente la literatura se divide en tres grandes géneros. La narrativa cuenta una historia mediante un narrador (novela, cuento, epopeya); la lírica expresa sentimientos y emociones, casi siempre en verso (poema, oda, soneto); el drama o teatro presenta la historia mediante el diálogo de personajes para ser representada.',
        'Hoy se suele añadir el ensayo: un texto en prosa en el que el autor reflexiona sobre un tema con estilo personal. El verso se organiza en líneas con ritmo y a veces rima; la prosa ocupa la línea completa.',
        'Toda narración tiene un narrador, que no es el autor. Puede contar en primera persona como protagonista o testigo, o en tercera persona; el narrador omnisciente lo sabe todo, incluso lo que piensan los personajes. El orden de los hechos puede alterarse con saltos atrás (analepsis) o adelante.',
      ],
      ejemplo: {
        enunciado: 'Un texto empieza: «Aquella mañana yo no sabía que mi vida iba a cambiar». ¿Qué género y qué narrador?',
        pasos: [
          { texto: 'Cuenta una historia: es narrativa.' },
          { texto: 'Usa «yo» y el que cuenta vive los hechos: narrador en primera persona, protagonista.' },
        ],
      },
      preguntas: [
        { p: '¿Qué género expresa sobre todo sentimientos, a menudo en verso?', o: ['La lírica', 'La narrativa', 'El drama', 'El periodismo'], c: 0 },
        { p: '¿Qué género está pensado para ser representado?', o: ['El drama o teatro', 'La lírica', 'El ensayo', 'La novela'], c: 0 },
        { p: 'La novela y el cuento pertenecen a…', o: ['La narrativa', 'La lírica', 'El drama', 'La oratoria'], c: 0 },
        { p: '¿Qué es un ensayo?', o: ['Un texto en prosa que reflexiona sobre un tema', 'Un poema de catorce versos', 'Una obra de teatro corta', 'Una noticia'], c: 0 },
        { p: '¿Es el narrador lo mismo que el autor?', o: ['No, es una voz creada por el autor', 'Sí, siempre', 'Solo en las novelas', 'Solo en primera persona'], c: 0 },
        { p: '¿Qué sabe el narrador omnisciente?', o: ['Todo, incluso lo que piensan los personajes', 'Solo lo que ve', 'Nada del final', 'Solo su propia vida'], c: 0 },
        { p: '¿Qué es una analepsis?', o: ['Un salto atrás en el tiempo de la historia', 'Una rima', 'Un tipo de teatro', 'El final de un cuento'], c: 0 },
        { p: '¿Qué distingue al verso de la prosa?', o: ['Se organiza en líneas con ritmo', 'Siempre es más largo', 'No tiene palabras', 'Solo se usa en noticias'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Figuras literarias',
      teoria: [
        'Las figuras literarias (o retóricas) usan el lenguaje de forma especial para embellecerlo o hacerlo más expresivo. La comparación o símil relaciona dos cosas con un nexo («tus ojos son como el mar»); la metáfora las identifica sin nexo («tus ojos son el mar»).',
        'La personificación atribuye cualidades humanas a cosas o animales («el viento susurraba»); la hipérbole exagera («te lo he dicho mil veces»); la anáfora repite palabras al principio de varios versos o frases para dar ritmo y énfasis.',
        'La aliteración repite sonidos; la antítesis contrapone ideas opuestas («es tan corto el amor y tan largo el olvido»). No son solo de la poesía: aparecen en la publicidad, los discursos y la conversación de todos los días.',
      ],
      ejemplo: {
        enunciado: '¿Qué figura hay en «La ciudad dormía bajo la lluvia»?',
        pasos: [
          { texto: 'Dormir es algo que hacen los seres vivos, no las ciudades.' },
          { texto: 'Se le atribuye una acción humana a una cosa: es una personificación.' },
        ],
      },
      preguntas: [
        { p: '«Tus dientes son perlas» es…', o: ['Una metáfora', 'Una comparación', 'Una hipérbole', 'Una anáfora'], c: 0 },
        { p: '«Rápido como un rayo» es…', o: ['Una comparación o símil', 'Una metáfora', 'Una personificación', 'Una antítesis'], c: 0, x: 'Lleva el nexo «como»: compara sin identificar.' },
        { p: '«El sol nos sonreía» es…', o: ['Una personificación', 'Una hipérbole', 'Una aliteración', 'Una comparación'], c: 0 },
        { p: '«Me muero de hambre» es…', o: ['Una hipérbole', 'Una metáfora', 'Una anáfora', 'Una antítesis'], c: 0 },
        { p: 'Repetir palabras al comienzo de varios versos es…', o: ['Anáfora', 'Hipérbole', 'Símil', 'Ironía'], c: 0 },
        { p: '¿Qué es la antítesis?', o: ['Contraponer ideas opuestas', 'Exagerar', 'Repetir sonidos', 'Comparar con «como»'], c: 0 },
        { p: 'La repetición de sonidos para crear efecto se llama…', o: ['Aliteración', 'Metáfora', 'Personificación', 'Analepsis'], c: 0 },
        { p: '¿Dónde aparecen las figuras literarias?', o: ['En la poesía, la publicidad y el habla diaria', 'Solo en la poesía antigua', 'Solo en los diccionarios', 'Solo en el teatro'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Grandes obras de la literatura',
      teoria: [
        'La literatura escrita más antigua que conservamos es la Epopeya de Gilgamesh, de Mesopotamia. En la Grecia antigua, la Ilíada y la Odisea, atribuidas a Homero, fijaron modelos de la épica. En Japón, Murasaki Shikibu escribió hacia el año 1000 la Historia de Genji, considerada a menudo la primera novela.',
        'En la Edad Media, Dante compuso la Divina comedia, un viaje por el infierno, el purgatorio y el paraíso. A comienzos del siglo XVII, Cervantes publicó Don Quijote, base de la novela moderna, y Shakespeare escribió tragedias como Hamlet.',
        'El siglo XIX trajo la gran novela realista (Jane Austen, Tolstói, Dostoievski) y el XX la renovó con nuevas técnicas: el monólogo interior o el realismo mágico de Cien años de soledad, de Gabriel García Márquez. Leer traducciones abre las literaturas de todo el mundo.',
      ],
      ejemplo: {
        enunciado: '¿Por qué se dice que Don Quijote inaugura la novela moderna?',
        pasos: [
          { texto: 'Mezcla la parodia de los libros de caballerías con personajes complejos que cambian a lo largo de la obra.' },
          { texto: 'Juega con el propio acto de narrar y con distintos puntos de vista, algo que retomarían las novelas posteriores.' },
        ],
      },
      preguntas: [
        { p: '¿Cuál es la obra literaria más antigua que conservamos?', o: ['La Epopeya de Gilgamesh', 'La Ilíada', 'Don Quijote', 'Hamlet'], c: 0 },
        { p: '¿A quién se atribuyen la Ilíada y la Odisea?', o: ['A Homero', 'A Dante', 'A Cervantes', 'A Tolstói'], c: 0 },
        { p: '¿Quién escribió la Historia de Genji?', o: ['Murasaki Shikibu', 'Confucio', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: '¿De qué trata la Divina comedia?', o: ['Un viaje por el infierno, el purgatorio y el paraíso', 'Las aventuras de un caballero loco', 'La guerra de Troya', 'Un príncipe que venga a su padre'], c: 0 },
        { p: '¿Quién escribió Don Quijote?', o: ['Miguel de Cervantes', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Hamlet es una tragedia de…', o: ['William Shakespeare', 'Homero', 'Murasaki Shikibu', 'Fiódor Dostoievski'], c: 0 },
        { p: '¿Qué corriente se asocia a Cien años de soledad?', o: ['El realismo mágico', 'El romanticismo', 'La épica griega', 'El teatro del absurdo'], c: 0 },
        { p: '¿Qué tipo de novela dominó el siglo XIX?', o: ['La novela realista', 'La novela de caballerías', 'La epopeya', 'La novela gráfica'], c: 0 },
      ],
      fechas: [
        { t: 'Versión babilónica de la Epopeya de Gilgamesh', a: -1800 },
        { t: 'La Ilíada', a: -750 },
        { t: 'Historia de Genji', a: 1008 },
        { t: 'Divina comedia', a: 1320 },
        { t: 'Hamlet', a: 1601 },
        { t: 'Don Quijote (primera parte)', a: 1605 },
        { t: 'Orgullo y prejuicio', a: 1813 },
        { t: 'Guerra y paz', a: 1869 },
        { t: 'Cien años de soledad', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Tipos de texto y registro',
      teoria: [
        'Según su intención, los textos pueden ser narrativos (cuentan hechos), descriptivos (dicen cómo es algo), expositivos (informan o explican, como un libro de texto), argumentativos (defienden una opinión) e instructivos (indican pasos, como una receta).',
        'Un buen texto tiene coherencia, porque todas sus partes giran en torno a un tema con sentido, y cohesión, porque sus frases están bien enlazadas con conectores («además», «sin embargo», «por lo tanto») y con pronombres que evitan repeticiones.',
        'El registro es el grado de formalidad: no escribimos igual a un amigo que en una solicitud de empleo. Adecuarse al destinatario, al propósito y a la situación es tan importante como la ortografía.',
      ],
      ejemplo: {
        enunciado: 'Un texto dice: «Primero, precalienta el horno; después, mezcla la harina con los huevos». ¿Qué tipo es?',
        pasos: [
          { texto: 'Da pasos ordenados para hacer algo.' },
          { texto: 'Es un texto instructivo; «primero» y «después» son conectores de orden que le dan cohesión.' },
        ],
      },
      preguntas: [
        { p: 'Un manual de instrucciones es un texto…', o: ['Instructivo', 'Narrativo', 'Lírico', 'Argumentativo'], c: 0 },
        { p: '¿Qué hace un texto argumentativo?', o: ['Defiende una opinión con razones', 'Cuenta un cuento', 'Describe un paisaje', 'Da los pasos de una receta'], c: 0 },
        { p: 'Un artículo de enciclopedia que explica la fotosíntesis es…', o: ['Expositivo', 'Narrativo', 'Instructivo', 'Dramático'], c: 0 },
        { p: '¿Qué es la cohesión de un texto?', o: ['Que sus frases estén bien enlazadas', 'Que sea muy largo', 'Que tenga título', 'Que use palabras difíciles'], c: 0 },
        { p: '¿Qué es la coherencia?', o: ['Que todo gire en torno a un tema con sentido', 'Que rime', 'Que no tenga conectores', 'Que use solo frases cortas'], c: 0 },
        { p: '¿Cuál de estos es un conector de contraste?', o: ['Sin embargo', 'Además', 'Primero', 'Por ejemplo'], c: 0 },
        { p: '¿Qué es el registro?', o: ['El grado de formalidad del lenguaje', 'Una lista de palabras', 'El tamaño de la letra', 'El idioma del texto'], c: 0 },
        { p: '¿Qué registro conviene en una solicitud de empleo?', o: ['Formal', 'Coloquial con bromas', 'Con abreviaturas de chat', 'Cualquiera da igual'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Argumentar y detectar falacias',
      teoria: [
        'Argumentar es defender una idea, la tesis, con razones o argumentos: datos, ejemplos, la opinión de expertos o relaciones de causa y efecto. Un buen texto argumentativo presenta la tesis, la sostiene, responde a las objeciones y termina con una conclusión.',
        'Una falacia es un razonamiento que parece válido pero no lo es. El ataque personal (ad hominem) critica a la persona en vez de su argumento; el hombre de paja deforma la postura del otro para rebatirla con facilidad; la falsa disyuntiva presenta solo dos opciones cuando hay más.',
        'Otras falacias frecuentes: apelar a la mayoría («todos lo hacen»), a una autoridad que no es experta en el tema, o la pendiente resbaladiza, que da por hecho una cadena de consecuencias catastróficas sin pruebas. Reconocerlas ayuda a debatir y a no dejarse manipular.',
      ],
      ejemplo: {
        enunciado: '«No hagas caso a su propuesta de transporte: ni siquiera sabe vestirse.» ¿Qué falacia es?',
        pasos: [
          { texto: 'No discute la propuesta, sino una característica de quien la hace.' },
          { texto: 'Es un ataque personal (ad hominem): la forma de vestir no dice nada sobre si la propuesta es buena.' },
        ],
      },
      preguntas: [
        { p: '¿Qué es la tesis de un texto argumentativo?', o: ['La idea que se defiende', 'El título', 'La primera frase siempre', 'Un dato numérico'], c: 0 },
        { p: '¿Qué es una falacia?', o: ['Un razonamiento que parece válido pero no lo es', 'Un dato falso', 'Una figura literaria', 'Una pregunta retórica'], c: 0 },
        { p: 'Criticar a la persona en lugar de su argumento es…', o: ['Ad hominem', 'Hombre de paja', 'Falsa disyuntiva', 'Pendiente resbaladiza'], c: 0 },
        { p: '«O estás conmigo o estás contra mí» es…', o: ['Una falsa disyuntiva', 'Un ad hominem', 'Una apelación a la autoridad', 'Un argumento válido'], c: 0 },
        { p: 'Deformar la postura del otro para rebatirla fácilmente es…', o: ['El hombre de paja', 'La pendiente resbaladiza', 'La ironía', 'La anáfora'], c: 0 },
        { p: '«Si permitimos esto, pronto todo será un caos» sin pruebas es…', o: ['Pendiente resbaladiza', 'Ad hominem', 'Hombre de paja', 'Comparación'], c: 0 },
        { p: '«Debe ser verdad porque lo cree mucha gente» apela a…', o: ['La mayoría', 'La lógica', 'Los datos', 'La experiencia propia'], c: 0 },
        { p: '¿Qué hace un buen argumentador con las objeciones?', o: ['Las responde', 'Las ignora', 'Ataca a quien las hace', 'Cambia de tema'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'La noticia y el periodismo',
      teoria: [
        'Una noticia informa de un hecho actual y relevante. Responde a seis preguntas básicas: qué, quién, cuándo, dónde, cómo y por qué. Tiene un titular, una entradilla (el primer párrafo, con lo esencial) y un cuerpo con los detalles.',
        'Sigue la estructura de pirámide invertida: lo más importante va primero y los detalles después, para que el lector sepa lo esencial aunque deje de leer. Hay que distinguir la información (hechos comprobables) de la opinión (editoriales, columnas).',
        'El buen periodismo contrasta fuentes y verifica los datos. Ante una noticia dudosa, conviene mirar quién la publica, su fecha, si otros medios la confirman y si el titular coincide con el contenido: los titulares sensacionalistas buscan clics más que informar.',
      ],
      ejemplo: {
        enunciado: 'Recibes un mensaje alarmante sin fuente que pide «¡compártelo ya!». ¿Qué haces?',
        pasos: [
          { texto: 'Desconfía de la urgencia y de la falta de fuente: son señales típicas de desinformación.' },
          { texto: 'Búscalo en medios fiables o en verificadores antes de compartirlo.' },
        ],
      },
      preguntas: [
        { p: '¿Qué preguntas responde una noticia?', o: ['Qué, quién, cuándo, dónde, cómo y por qué', 'Solo qué y cuándo', 'Solo la opinión del autor', 'Ninguna en concreto'], c: 0 },
        { p: '¿Qué es la pirámide invertida?', o: ['Poner lo más importante al principio', 'Poner la conclusión al principio y el título al final', 'Escribir en verso', 'Ordenar por orden alfabético'], c: 0 },
        { p: '¿Qué es la entradilla?', o: ['El primer párrafo, con lo esencial', 'La foto de portada', 'El nombre del periódico', 'La última línea'], c: 0 },
        { p: 'Una columna firmada con la visión del autor es…', o: ['Un texto de opinión', 'Una noticia', 'Un anuncio', 'Una entrevista'], c: 0 },
        { p: '¿Qué hace un buen periodista con los datos?', o: ['Los verifica y contrasta fuentes', 'Los inventa si faltan', 'Copia el primero que ve', 'Los exagera'], c: 0 },
        { p: '¿Qué es una señal de posible desinformación?', o: ['Urgencia por compartir y ninguna fuente', 'Varias fuentes que coinciden', 'Fecha y autor claros', 'Un tono sereno'], c: 0 },
        { p: '¿Qué buscan los titulares sensacionalistas?', o: ['Clics más que informar', 'Informar con precisión', 'Resumir bien el texto', 'Citar las fuentes'], c: 0 },
        { p: '¿Por qué la pirámide invertida ayuda al lector?', o: ['Sabe lo esencial aunque deje de leer', 'Le obliga a leer hasta el final', 'Le esconde el tema', 'Le cuenta el final al último'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'Las piezas con las que se construye cualquier mensaje: clases de palabras, cómo se arma una oración y cómo cambia el significado según el contexto.',
      errores: [
        'Confundir el adjetivo (dice cómo es algo) con el adverbio (modifica un verbo o un adjetivo).',
        'Buscar siempre el sujeto al principio: puede ir después del verbo o estar omitido.',
        'Leer solo el sentido literal: el contexto y el tono pueden cambiar lo que se quiere decir.',
      ],
      consejo: 'Para hallar el sujeto, cambia el número del verbo: la palabra que cambia con él es el sujeto.',
    },
    literatura: {
      intro: 'Los géneros, las figuras con las que se escribe la literatura y algunas obras que conviene conocer, de Gilgamesh al siglo XX.',
      errores: [
        'Pensar que el narrador es el autor: es una voz que el autor inventa.',
        'Confundir la metáfora con la comparación: la comparación lleva un nexo como «como».',
        'Creer que las figuras literarias solo están en los poemas: también en anuncios y discursos.',
      ],
      consejo: 'Cuando leas, subraya una figura literaria por página y piensa qué efecto busca.',
    },
    comunicacion: {
      intro: 'Cómo escribir con un propósito claro, defender una idea sin trampas y leer las noticias con ojo crítico.',
      errores: [
        'Escribir igual en cualquier situación: el registro debe adaptarse al destinatario.',
        'Atacar a la persona en lugar de responder a su argumento.',
        'Compartir una noticia por el titular sin leerla ni comprobar la fuente.',
      ],
      consejo: 'Antes de compartir algo, pregúntate: ¿quién lo dice, cuándo, y lo confirma otra fuente?',
    },
  },
}
