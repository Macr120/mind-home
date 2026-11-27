import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de filosofía en español (la fuente). Cada idioma aporta su
 * `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en español.
 * Presenta las posturas sin tomar partido: en los debates abiertos, las
 * preguntas piden reconocer la postura, no elegir la «verdadera».
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    preguntas: 'Las grandes preguntas',
    conocer: 'Conocer y razonar',
    etica: 'Ética y sociedad',
  },
  lecciones: {
    'fil-que-es': {
      titulo: '¿Qué es la filosofía?',
      teoria: [
        'Filosofía significa «amor a la sabiduría». Nació cuando, en lugar de explicar el mundo con mitos, algunos pensadores empezaron a buscar razones: en Grecia, hacia el siglo VI a. C., Tales de Mileto propuso que todo procedía del agua. Por la misma época, Confucio en China y el Buda en la India reflexionaban sobre cómo vivir.',
        'Sócrates no escribió nada, pero cambió la forma de pensar: preguntaba y repreguntaba hasta mostrar que lo que creíamos saber no estaba claro (método socrático). «Solo sé que no sé nada» resume su punto de partida. Su discípulo Platón fundó la Academia, y Aristóteles, alumno de Platón, el Liceo.',
        'La filosofía se divide en ramas: la metafísica pregunta qué existe; la epistemología, qué podemos conocer; la lógica, cómo razonar bien; la ética, cómo debemos actuar; la estética, qué es la belleza; y la filosofía política, cómo organizar la sociedad.',
      ],
      ejemplo: {
        enunciado: 'Alguien dice: «Ser valiente es no tener miedo». ¿Cómo respondería Sócrates?',
        pasos: [
          { texto: 'Con una pregunta: «¿Y quien no siente miedo porque no ve el peligro es valiente, o imprudente?».' },
          { texto: 'La definición se muestra incompleta y hay que afinarla: tal vez valiente es quien actúa bien A PESAR del miedo.' },
        ],
      },
      preguntas: [
        { p: '¿Qué significa «filosofía»?', o: ['Amor a la sabiduría', 'Ciencia de los números', 'Estudio de los dioses', 'Arte de hablar'], c: 0 },
        { p: '¿Qué caracteriza al método socrático?', o: ['Preguntar para examinar lo que creemos saber', 'Escribir tratados largos', 'Hacer experimentos de laboratorio', 'Repetir lo que dicen los sabios'], c: 0 },
        { p: '¿Quién fundó la Academia?', o: ['Platón', 'Sócrates', 'Tales', 'Confucio'], c: 0 },
        { p: '¿Quién fue alumno de Platón y fundó el Liceo?', o: ['Aristóteles', 'Sócrates', 'Descartes', 'Kant'], c: 0 },
        { p: '¿Qué rama de la filosofía estudia cómo debemos actuar?', o: ['La ética', 'La lógica', 'La estética', 'La metafísica'], c: 0 },
        { p: '¿Qué pregunta la epistemología?', o: ['Qué podemos conocer y cómo', 'Qué es lo bello', 'Cómo se gobierna un país', 'Cuánto mide el universo'], c: 0 },
        { p: '¿Qué cambió cuando nació la filosofía en Grecia?', o: ['Se buscaron razones en lugar de mitos', 'Se dejó de pensar en la naturaleza', 'Se prohibieron las preguntas', 'Se inventó la escritura'], c: 0 },
        { p: '¿Qué pensador chino reflexionó sobre la virtud y la sociedad en el siglo VI a. C.?', o: ['Confucio', 'Platón', 'Kant', 'Descartes'], c: 0 },
      ],
      fechas: [
        { t: 'Tales de Mileto predice un eclipse', a: -585 },
        { t: 'Muere Sócrates', a: -399 },
        { t: 'Platón funda la Academia', a: -387 },
        { t: 'Aristóteles funda el Liceo', a: -335 },
        { t: 'Agustín de Hipona escribe sus Confesiones', a: 397 },
        { t: 'Descartes publica el Discurso del método', a: 1637 },
        { t: 'Kant publica la Crítica de la razón pura', a: 1781 },
        { t: 'Simone de Beauvoir publica El segundo sexo', a: 1949 },
        { t: 'Rawls publica Teoría de la justicia', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'La mente y la conciencia',
      teoria: [
        'El problema mente-cuerpo pregunta cómo se relacionan los pensamientos y sentimientos con el cuerpo y el cerebro. René Descartes defendió el dualismo: la mente y el cuerpo serían dos sustancias distintas, una que piensa y otra que ocupa espacio.',
        'El materialismo (o fisicalismo) sostiene que la mente es lo que hace el cerebro: no hay nada más que materia. El funcionalismo define los estados mentales por lo que hacen, no por de qué están hechos, y por eso deja abierta la posibilidad de que una máquina piense.',
        'El «problema difícil» de la conciencia pregunta por qué existe la experiencia subjetiva, el «cómo se siente» ver un color rojo. Alan Turing propuso juzgar si una máquina piensa por si su conversación es indistinguible de la de una persona: el test de Turing, que hoy vuelve a debatirse con la inteligencia artificial.',
      ],
      ejemplo: {
        enunciado: 'Un chatbot conversa como una persona. Según el test de Turing, ¿piensa? ¿Qué objetaría un crítico?',
        pasos: [
          { texto: 'Para Turing, si no podemos distinguirlo de una persona, tenemos el mismo motivo para decir que piensa.' },
          { texto: 'Un crítico respondería que imitar una conversación no prueba que haya comprensión ni experiencia subjetiva.' },
        ],
      },
      preguntas: [
        { p: '¿Qué pregunta el problema mente-cuerpo?', o: ['Cómo se relacionan la mente y el cuerpo', 'Cuánto pesa el cerebro', 'Por qué soñamos', 'Cómo se aprende un idioma'], c: 0 },
        { p: '¿Qué defendió Descartes?', o: ['El dualismo: mente y cuerpo son sustancias distintas', 'Que la mente no existe', 'Que todo es agua', 'Que las máquinas piensan'], c: 0 },
        { p: '¿Qué sostiene el materialismo sobre la mente?', o: ['Que es lo que hace el cerebro', 'Que es un alma inmortal', 'Que está fuera del cuerpo', 'Que no se puede estudiar'], c: 0 },
        { p: '¿Cómo define el funcionalismo un estado mental?', o: ['Por lo que hace, no por de qué está hecho', 'Por su peso', 'Por su color', 'Por la edad de la persona'], c: 0 },
        { p: '¿Qué es el «problema difícil» de la conciencia?', o: ['Por qué existe la experiencia subjetiva', 'Cómo memorizar más rápido', 'Cuántas neuronas hay', 'Por qué olvidamos'], c: 0 },
        { p: '¿Qué propone el test de Turing?', o: ['Juzgar si una máquina piensa por si su conversación parece humana', 'Medir la inteligencia con números', 'Comprobar si una máquina siente dolor', 'Contar las palabras de un texto'], c: 0 },
        { p: '¿Qué teoría deja abierta la posibilidad de que una máquina tenga mente?', o: ['El funcionalismo', 'El dualismo de sustancias', 'El mito', 'Ninguna'], c: 0 },
        { p: '¿Qué crítica se hace al test de Turing?', o: ['Imitar una conversación no prueba comprensión', 'Es demasiado difícil de hacer', 'Solo vale para animales', 'No usa preguntas'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Libertad y determinismo',
      teoria: [
        'El determinismo sostiene que todo lo que ocurre, incluidas nuestras decisiones, está causado por lo que pasó antes y por las leyes de la naturaleza. Si fuera así, ¿podríamos haber actuado de otra manera?',
        'Los libertaristas creen que somos realmente libres y que el determinismo es falso, al menos en nuestras decisiones. Los compatibilistas, como David Hume, sostienen que libertad y determinismo no chocan: eres libre si actúas según tus propios deseos y nadie te obliga, aunque esos deseos tengan causas.',
        'El existencialismo, con Jean-Paul Sartre, llevó la libertad al centro: «estamos condenados a ser libres», porque incluso no elegir es elegir, y somos responsables de lo que hacemos de nosotros mismos. La pregunta importa en la vida real: de ella depende cómo entendemos la responsabilidad y el castigo.',
      ],
      ejemplo: {
        enunciado: 'Ana elige té en vez de café porque le apetece. Su elección tiene causas (gustos, costumbres). ¿Es libre?',
        pasos: [
          { texto: 'Un compatibilista diría que sí: actúa según su propio deseo y nadie la obliga.' },
          { texto: 'Un determinista estricto respondería que, dadas las causas, no podía elegir otra cosa; un libertarista, que sí podía.' },
        ],
      },
      preguntas: [
        { p: '¿Qué sostiene el determinismo?', o: ['Que todo, incluidas las decisiones, tiene causas previas', 'Que todo ocurre al azar', 'Que somos totalmente libres', 'Que el futuro no existe'], c: 0 },
        { p: '¿Qué afirman los compatibilistas?', o: ['Que libertad y determinismo pueden convivir', 'Que nadie es libre', 'Que todo es azar', 'Que las leyes de la naturaleza no existen'], c: 0 },
        { p: '¿Qué filósofo es un compatibilista clásico?', o: ['David Hume', 'Platón', 'Tales', 'Confucio'], c: 0 },
        { p: '¿Qué creen los libertaristas sobre la libertad?', o: ['Que somos realmente libres y el determinismo es falso', 'Que no existe', 'Que solo los reyes son libres', 'Que depende del dinero'], c: 0 },
        { p: '«Estamos condenados a ser libres» es una idea de…', o: ['Sartre', 'Aristóteles', 'Hume', 'Descartes'], c: 0 },
        { p: 'Para un compatibilista, ¿cuándo eres libre?', o: ['Cuando actúas según tus deseos sin que te obliguen', 'Nunca', 'Solo si tus actos no tienen causa', 'Solo al dormir'], c: 0 },
        { p: '¿Por qué importa el debate sobre la libertad?', o: ['Afecta a cómo entendemos la responsabilidad', 'No tiene ninguna consecuencia', 'Solo importa en matemáticas', 'Solo afecta al clima'], c: 0 },
        { p: 'Según Sartre, no elegir es…', o: ['También una elección', 'Una forma de no ser responsable', 'Imposible', 'Lo más libre'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Razonar bien: lógica',
      teoria: [
        'Un argumento tiene premisas (las razones) y una conclusión. En un argumento deductivo, si las premisas son verdaderas la conclusión tiene que serlo: «Todos los humanos son mortales; Sócrates es humano; luego Sócrates es mortal». Este esquema se llama silogismo y lo estudió Aristóteles.',
        'Un argumento es válido si su forma garantiza la conclusión, aunque las premisas sean falsas: «todos los peces vuelan; Nemo es un pez; luego Nemo vuela» es válido pero falso. Es sólido cuando además las premisas son verdaderas.',
        'La inducción generaliza a partir de casos: «todos los cisnes que he visto son blancos, luego todos lo son». Es útil pero no da certeza: en Australia hay cisnes negros. Así razonan muchas ciencias, siempre abiertas a corregirse.',
      ],
      ejemplo: {
        enunciado: '«Si llueve, el suelo se moja. El suelo está mojado. Luego llovió.» ¿Es válido?',
        pasos: [
          { texto: 'No: el suelo puede estar mojado por otra causa, como un aspersor.' },
          { texto: 'Es la falacia de afirmar el consecuente. Lo válido sería: «llueve, luego el suelo se moja».' },
        ],
      },
      preguntas: [
        { p: '¿Qué son las premisas de un argumento?', o: ['Las razones que apoyan la conclusión', 'La conclusión', 'El título', 'Las preguntas'], c: 0 },
        { p: 'En un argumento deductivo válido con premisas verdaderas, la conclusión es…', o: ['Necesariamente verdadera', 'Probablemente falsa', 'Siempre dudosa', 'Irrelevante'], c: 0 },
        { p: '¿Quién estudió el silogismo?', o: ['Aristóteles', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '«Todos los peces vuelan; Nemo es un pez; luego Nemo vuela» es…', o: ['Válido pero no sólido', 'Sólido', 'Inválido', 'Inductivo'], c: 0, x: 'La forma es correcta (válido), pero una premisa es falsa, así que no es sólido.' },
        { p: '¿Qué es la inducción?', o: ['Generalizar a partir de casos observados', 'Deducir con certeza absoluta', 'Inventar premisas', 'Negar la conclusión'], c: 0 },
        { p: '¿Qué enseña el ejemplo de los cisnes negros?', o: ['La inducción no da certeza', 'Todos los cisnes son blancos', 'La deducción falla siempre', 'Los cisnes no existen'], c: 0 },
        { p: '«Si llueve, se moja el suelo; está mojado; luego llovió» es…', o: ['Una falacia: afirmar el consecuente', 'Un argumento válido', 'Un silogismo correcto', 'Una inducción perfecta'], c: 0 },
        { p: 'Un argumento es sólido cuando…', o: ['Es válido y sus premisas son verdaderas', 'Es largo', 'Convence a la mayoría', 'Usa palabras técnicas'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: '¿Qué podemos saber?',
      teoria: [
        'Desde Platón, el conocimiento se ha definido como creencia verdadera y justificada: no basta con acertar por suerte, hay que tener buenas razones. La epistemología estudia qué cuenta como buena razón.',
        'Los racionalistas, como Descartes, confiaban en la razón: dudando de todo llegó a algo indudable, «pienso, luego existo». Los empiristas, como John Locke y David Hume, sostenían que todo conocimiento viene de la experiencia: la mente empieza como una hoja en blanco.',
        'Immanuel Kant intentó unir ambas posturas: el conocimiento empieza con la experiencia, pero la mente la ordena con sus propias formas, como el espacio, el tiempo y la causalidad. El escepticismo, por su parte, nos recuerda que podemos equivocarnos y que conviene revisar nuestras certezas.',
      ],
      ejemplo: {
        enunciado: 'Miras un reloj parado que, por casualidad, marca la hora exacta. ¿Sabes qué hora es?',
        pasos: [
          { texto: 'Tu creencia es verdadera y parece justificada, porque miraste un reloj.' },
          { texto: 'Pero acertaste por suerte: muchos filósofos dirían que eso no es conocimiento. Casos así ponen a prueba la definición clásica.' },
        ],
      },
      preguntas: [
        { p: '¿Cómo se ha definido clásicamente el conocimiento?', o: ['Creencia verdadera y justificada', 'Cualquier opinión', 'Lo que dice la mayoría', 'Lo que se siente'], c: 0 },
        { p: '«Pienso, luego existo» es de…', o: ['Descartes', 'Hume', 'Locke', 'Kant'], c: 0 },
        { p: '¿Qué sostienen los empiristas?', o: ['Que todo conocimiento viene de la experiencia', 'Que nacemos sabiéndolo todo', 'Que la razón no sirve', 'Que nada existe'], c: 0 },
        { p: '¿En qué confiaban los racionalistas?', o: ['En la razón', 'Solo en los sentidos', 'En la tradición', 'En el azar'], c: 0 },
        { p: '¿Qué filósofo intentó unir racionalismo y empirismo?', o: ['Kant', 'Sócrates', 'Tales', 'Sartre'], c: 0 },
        { p: 'La imagen de la mente como «hoja en blanco» es del…', o: ['Empirismo', 'Racionalismo', 'Existencialismo', 'Utilitarismo'], c: 0 },
        { p: '¿Qué aporta el escepticismo?', o: ['Recordar que podemos equivocarnos', 'Certeza absoluta', 'Rechazar toda pregunta', 'Creer todo lo que se oye'], c: 0 },
        { p: 'Acertar la hora con un reloj parado muestra que…', o: ['Una creencia verdadera puede no ser conocimiento', 'Los relojes no sirven', 'Todo es conocimiento', 'El tiempo no existe'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Filosofía de la ciencia',
      teoria: [
        'La filosofía de la ciencia se pregunta qué hace científica a una teoría. Francis Bacon defendió observar y experimentar en vez de fiarse de la autoridad: es el origen del método experimental.',
        'Karl Popper propuso el criterio de falsabilidad: una teoría es científica si podría demostrarse falsa con alguna observación. «Todos los metales se dilatan con el calor» es falsable; «algo misterioso guía nuestro destino» no lo es. Para Popper, la ciencia avanza poniendo a prueba sus teorías e intentando refutarlas.',
        'Thomas Kuhn describió que la ciencia trabaja dentro de un paradigma, un marco compartido, hasta que las anomalías se acumulan y llega una revolución científica, como el paso del modelo de Ptolomeo, con la Tierra en el centro, al de Copérnico.',
      ],
      ejemplo: {
        enunciado: '«Esta pulsera mejora tu energía de formas que ningún aparato puede medir.» ¿Es una afirmación científica?',
        pasos: [
          { texto: 'No hay ninguna observación posible que pueda demostrar que es falsa.' },
          { texto: 'Según Popper, no es falsable y por eso no es científica, aunque se presente con palabras técnicas.' },
        ],
      },
      preguntas: [
        { p: '¿Qué es la falsabilidad según Popper?', o: ['Que una teoría pueda demostrarse falsa con alguna observación', 'Que una teoría sea falsa', 'Que nadie la entienda', 'Que sea muy antigua'], c: 0 },
        { p: '¿Cuál de estas afirmaciones es falsable?', o: ['Todos los metales se dilatan con el calor', 'Una fuerza invisible e indetectable nos guía', 'El destino está escrito', 'Todo pasa por algo'], c: 0 },
        { p: '¿Qué es un paradigma para Kuhn?', o: ['Un marco compartido dentro del que trabaja la ciencia', 'Un experimento fallido', 'Una ley física', 'Un libro de texto'], c: 0 },
        { p: '¿Qué ejemplo de revolución científica es clásico?', o: ['De Ptolomeo a Copérnico', 'De la rueda al carro', 'Del papel a la pantalla', 'Del latín al español'], c: 0 },
        { p: '¿Qué defendió Francis Bacon?', o: ['Observar y experimentar en vez de fiarse de la autoridad', 'Confiar solo en los antiguos', 'No hacer experimentos', 'Que la ciencia es imposible'], c: 0 },
        { p: 'Para Popper, la ciencia avanza…', o: ['Intentando refutar sus teorías', 'Confirmando siempre lo mismo', 'Ignorando los datos', 'Por votación'], c: 0 },
        { p: '¿Qué provoca una revolución científica según Kuhn?', o: ['La acumulación de anomalías', 'Un cambio de gobierno', 'La moda', 'El azar puro'], c: 0 },
        { p: 'Una afirmación que ninguna observación podría refutar es, según Popper…', o: ['No científica', 'La más científica', 'Siempre verdadera', 'Una ley'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Teorías éticas',
      teoria: [
        'El utilitarismo, de Jeremy Bentham y John Stuart Mill, juzga las acciones por sus consecuencias: lo correcto es lo que produce el mayor bienestar para el mayor número de personas.',
        'La ética deontológica de Immanuel Kant juzga las acciones por el deber, no por sus resultados. Su imperativo categórico pide actuar solo según reglas que pudieras querer que todos siguieran, y tratar a las personas siempre como fines, nunca solo como medios.',
        'La ética de la virtud, de Aristóteles, pregunta qué tipo de persona quieres ser: las virtudes como la valentía o la generosidad son un término medio entre dos extremos y se adquieren con la práctica, buscando una vida plena (eudaimonía).',
      ],
      ejemplo: {
        enunciado: '¿Está bien mentir a un amigo para no herir sus sentimientos? ¿Qué diría cada teoría?',
        pasos: [
          { texto: 'Un utilitarista sopesaría las consecuencias: si la mentira evita un daño mayor, podría estar justificada.' },
          { texto: 'Kant diría que no: no podrías querer que todos mintieran. Aristóteles buscaría el término medio entre la crueldad y el engaño: decir la verdad con tacto.' },
        ],
      },
      preguntas: [
        { p: '¿Cómo juzga el utilitarismo las acciones?', o: ['Por sus consecuencias', 'Por la intención únicamente', 'Por la tradición', 'Por la ley'], c: 0 },
        { p: '¿Quiénes son autores utilitaristas?', o: ['Bentham y Mill', 'Platón y Sócrates', 'Kant y Descartes', 'Popper y Kuhn'], c: 0 },
        { p: '¿En qué se basa la ética de Kant?', o: ['En el deber', 'En el placer', 'En el resultado', 'En la mayoría'], c: 0 },
        { p: 'Tratar a las personas como fines y nunca solo como medios es una idea de…', o: ['Kant', 'Bentham', 'Aristóteles', 'Hume'], c: 0 },
        { p: 'Para Aristóteles, la virtud es…', o: ['Un término medio entre dos extremos', 'Hacer siempre lo que dice la ley', 'Buscar el máximo placer', 'Obedecer sin pensar'], c: 0 },
        { p: '¿Cómo se adquieren las virtudes según Aristóteles?', o: ['Con la práctica', 'Al nacer', 'Leyendo un libro', 'Por sorteo'], c: 0 },
        { p: 'La valentía es el término medio entre…', o: ['La cobardía y la temeridad', 'La alegría y la tristeza', 'La riqueza y la pobreza', 'El día y la noche'], c: 0 },
        { p: '«El mayor bienestar para el mayor número» resume…', o: ['El utilitarismo', 'La deontología', 'La ética de la virtud', 'El escepticismo'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Justicia y sociedad',
      teoria: [
        'Las teorías del contrato social explican el Estado como un acuerdo entre personas. Thomas Hobbes pensaba que sin Estado la vida sería «solitaria, pobre, brutal y corta», y que aceptamos un poder fuerte a cambio de seguridad. John Locke defendió derechos naturales a la vida, la libertad y la propiedad, que el gobierno debe proteger.',
        'Jean-Jacques Rousseau habló de la «voluntad general»: las leyes legítimas son las que el pueblo se da a sí mismo. Estas ideas inspiraron las revoluciones y las democracias modernas.',
        'En el siglo XX, John Rawls propuso el velo de ignorancia: elegir las reglas de una sociedad sin saber qué lugar ocuparías en ella (rico o pobre, sano o enfermo). Así, decía, elegiríamos reglas justas para todos. Robert Nozick, en cambio, defendió que lo justo es respetar la propiedad adquirida legítimamente.',
      ],
      ejemplo: {
        enunciado: 'Debes diseñar el sistema de salud de un país sin saber si serás rico o pobre. ¿Qué harías?',
        pasos: [
          { texto: 'Es el experimento del velo de ignorancia de Rawls.' },
          { texto: 'Como podrías ser pobre o estar enfermo, probablemente asegurarías una atención mínima para todos.' },
        ],
      },
      preguntas: [
        { p: '¿Qué explica el contrato social?', o: ['El Estado como un acuerdo entre personas', 'El origen del universo', 'Cómo se escribe un contrato de trabajo', 'La evolución de las especies'], c: 0 },
        { p: 'Según Hobbes, sin Estado la vida sería…', o: ['Solitaria, pobre, brutal y corta', 'Feliz y pacífica', 'Igual que ahora', 'Más justa'], c: 0 },
        { p: '¿Qué derechos naturales defendió Locke?', o: ['Vida, libertad y propiedad', 'Comida, ropa y casa', 'Votar y ser votado únicamente', 'Ninguno'], c: 0 },
        { p: '¿A quién se asocia la «voluntad general»?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: '¿Qué es el velo de ignorancia de Rawls?', o: ['Elegir reglas sin saber qué lugar ocuparás', 'No saber leer', 'Ocultar las leyes', 'Votar en secreto'], c: 0 },
        { p: '¿Qué defendió Nozick frente a Rawls?', o: ['Que lo justo es respetar la propiedad adquirida legítimamente', 'Que todo debe repartirse igual', 'Que no hace falta Estado ni leyes', 'Que el velo es obligatorio'], c: 0 },
        { p: '¿Qué inspiraron las teorías del contrato social?', o: ['Las revoluciones y democracias modernas', 'Las monarquías absolutas medievales', 'La agricultura', 'La filosofía griega'], c: 0 },
        { p: 'Para Hobbes, aceptamos un poder fuerte a cambio de…', o: ['Seguridad', 'Riqueza', 'Diversión', 'Viajes'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bioética y ética aplicada',
      teoria: [
        'La bioética aplica la ética a la medicina, la biología y la tecnología. Sus cuatro principios clásicos son: autonomía (respetar las decisiones de cada persona sobre su cuerpo), beneficencia (hacer el bien), no maleficencia (no causar daño) y justicia (repartir los recursos de forma equitativa).',
        'De la autonomía nace el consentimiento informado: antes de un tratamiento o de participar en una investigación, la persona debe entender sus riesgos y aceptar libremente. Muchos dilemas surgen cuando los principios chocan, por ejemplo, cuando lo que alguien quiere puede dañarle.',
        'La ética aplicada también estudia las nuevas tecnologías: la edición genética, la privacidad de los datos o la inteligencia artificial plantean preguntas como quién es responsable de las decisiones de una máquina o cómo evitar que discrimine. No hay respuestas automáticas: se trata de argumentar bien.',
      ],
      ejemplo: {
        enunciado: 'Un hospital quiere usar un algoritmo para decidir a quién atiende primero. ¿Qué preguntas éticas plantea?',
        pasos: [
          { texto: 'Justicia: ¿trata igual a todos o discrimina a algunos grupos por cómo se entrenó?' },
          { texto: 'Responsabilidad y transparencia: ¿quién responde si se equivoca y pueden los pacientes saber por qué se decidió así?' },
        ],
      },
      preguntas: [
        { p: '¿Qué estudia la bioética?', o: ['La ética aplicada a la medicina, la biología y la tecnología', 'La biología de las plantas', 'La historia de la medicina', 'La química de los fármacos'], c: 0 },
        { p: '¿Qué pide el principio de autonomía?', o: ['Respetar las decisiones de cada persona sobre sí misma', 'Que el médico decida siempre', 'Que nadie decida nada', 'Hacer lo que diga la mayoría'], c: 0 },
        { p: '¿Qué significa «no maleficencia»?', o: ['No causar daño', 'Hacer el bien a toda costa', 'Repartir recursos', 'Investigar más'], c: 0 },
        { p: '¿Qué es el consentimiento informado?', o: ['Aceptar libremente un tratamiento entendiendo sus riesgos', 'Firmar sin leer', 'Que la familia decida por ti', 'Un seguro médico'], c: 0 },
        { p: '¿Qué principio pide repartir los recursos de forma equitativa?', o: ['Justicia', 'Autonomía', 'Beneficencia', 'No maleficencia'], c: 0 },
        { p: '¿Cuándo surgen los dilemas bioéticos?', o: ['Cuando los principios chocan entre sí', 'Nunca', 'Solo en las películas', 'Solo con animales'], c: 0 },
        { p: '¿Qué pregunta ética plantea la inteligencia artificial?', o: ['Quién responde de las decisiones de una máquina', 'De qué color es', 'Cuánto pesa', 'Qué idioma habla'], c: 0 },
        { p: '¿Cuántos principios clásicos tiene la bioética?', o: ['Cuatro', 'Dos', 'Diez', 'Uno'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'Qué es la filosofía y cómo nació, y dos de sus grandes preguntas: qué es la mente y si somos libres.',
      errores: [
        'Creer que la filosofía solo da opiniones: busca razones y las pone a prueba.',
        'Confundir el determinismo con el fatalismo: no dice que todo dé igual, sino que todo tiene causas.',
        'Pensar que el test de Turing demuestra que una máquina siente: solo mira cómo conversa.',
      ],
      consejo: 'Toma una creencia tuya y hazle tres «¿por qué?» seguidos, como haría Sócrates.',
    },
    conocer: {
      intro: 'Cómo razonar bien, qué cuenta como saber algo y qué distingue a la ciencia de lo que solo lo parece.',
      errores: [
        'Confundir un argumento válido con uno verdadero: la validez es de la forma.',
        'Creer que la inducción da certeza: generaliza, y puede fallar.',
        'Pensar que una teoría es más científica cuanto menos se puede refutar: es al revés.',
      ],
      consejo: 'Ante una afirmación, pregunta: ¿qué observación podría demostrar que es falsa?',
    },
    etica: {
      intro: 'Las grandes teorías éticas, qué hace justa a una sociedad y cómo se aplica todo eso a la medicina y la tecnología.',
      errores: [
        'Pensar que hay una teoría que resuelve todos los dilemas: cada una ilumina algo distinto.',
        'Reducir el utilitarismo a «el fin justifica los medios»: cuenta el bienestar de todos los afectados.',
        'Ver la ética como una lista de prohibiciones: es aprender a argumentar qué es mejor hacer.',
      ],
      consejo: 'Toma un dilema de las noticias y analízalo con las tres teorías: consecuencias, deber y virtud.',
    },
  },
}
