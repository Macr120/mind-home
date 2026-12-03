/** Tema leaf en el índice enciclopédico. */
interface TemaIndice {
  id: string
  titulo: string
  descripcion: string
}

interface RamaIndice {
  id: string
  titulo: string
  temas: TemaIndice[]
}

export interface PilarConocimiento {
  id: string
  titulo: string
  icon: string
  descripcion: string
  ramas: RamaIndice[]
}

/**
 * Pilares retirados en la reforma de v157 y el que los sustituye. Cubre las
 * filas que aún lleguen de clientes viejos (sync o paquetes compartidos).
 */
export const PILAR_SUCESOR: Record<string, string> = { idiomas: 'lengua' }

/**
 * Los 12 pilares del conocimiento — mapa temático de la enciclopedia.
 *
 * Reforma del 1 dic 2026: los ids NUNCA cambian (la demo, los ejemplos y las
 * entradas del usuario cuelgan de ellos). Las ramas que cambiaron de pilar
 * (religión, economía, idiomas) se reasignan en la migración v157 de `db.ts`.
 */
export const PILARES: PilarConocimiento[] = [
  {
    id: 'filosofia',
    titulo: 'Filosofía y religión',
    icon: '🧠',
    descripcion: 'Preguntas fundamentales sobre la realidad, el conocimiento y la conducta, y las tradiciones religiosas.',
    ramas: [
      {
        id: 'fil-historia',
        titulo: 'Historia del pensamiento',
        temas: [
          { id: 'fil-antigua', titulo: 'Filosofía antigua', descripcion: 'Presocráticos, Sócrates, Platón, Aristóteles y helenismo.' },
          { id: 'fil-medieval', titulo: 'Filosofía medieval', descripcion: 'Fe y razón: Agustín, Tomás de Aquino, Averroes y Maimónides.' },
          { id: 'fil-moderna', titulo: 'Filosofía moderna', descripcion: 'Racionalismo, empirismo, Ilustración y Kant.' },
          { id: 'fil-contemporanea', titulo: 'Filosofía contemporánea', descripcion: 'Existencialismo, fenomenología, filosofía analítica y posmodernidad.' },
          { id: 'fil-oriental', titulo: 'Pensamiento oriental', descripcion: 'Confucio, Laozi y las filosofías del budismo y el hinduismo.' },
        ],
      },
      {
        id: 'fil-metafisica',
        titulo: 'Metafísica y ontología',
        temas: [
          { id: 'fil-ser', titulo: 'Ser y existencia', descripcion: 'Qué significa que algo exista.' },
          { id: 'fil-mente', titulo: 'Mente y conciencia', descripcion: 'Problema mente-cuerpo y fenomenología.' },
          { id: 'fil-libre', titulo: 'Libertad y determinismo', descripcion: '¿Somos libres o todo está causado?' },
        ],
      },
      {
        id: 'fil-epistemologia',
        titulo: 'Epistemología',
        temas: [
          { id: 'fil-conocimiento', titulo: 'Teoría del conocimiento', descripcion: 'Justificación, verdad y creencia.' },
          { id: 'fil-ciencia-fil', titulo: 'Filosofía de la ciencia', descripcion: 'Método, paradigmas y demarcación.' },
          { id: 'fil-escepticismo', titulo: 'Escepticismo', descripcion: 'Límites de lo que podemos saber.' },
          { id: 'fil-lenguaje', titulo: 'Filosofía del lenguaje', descripcion: 'Significado, referencia y actos de habla.' },
        ],
      },
      {
        id: 'fil-etica',
        titulo: 'Ética, estética y política',
        temas: [
          { id: 'fil-moral', titulo: 'Teorías morales', descripcion: 'Deontología, utilitarismo, virtud.' },
          { id: 'fil-justicia', titulo: 'Justicia social', descripcion: 'Equidad, derechos y bien común.' },
          { id: 'fil-estetica', titulo: 'Estética', descripcion: 'La belleza, el arte y el gusto.' },
          { id: 'fil-bioetica', titulo: 'Bioética', descripcion: 'Vida, medicina y tecnología aplicada.' },
        ],
      },
      {
        id: 'hum-religion',
        titulo: 'Religión y mitología',
        temas: [
          { id: 'hum-comparada', titulo: 'Religiones comparadas', descripcion: 'Tradiciones, textos y prácticas.' },
          { id: 'hum-mito', titulo: 'Mitología', descripcion: 'Narrativas fundacionales y arquetipos.' },
          { id: 'hum-espiritualidad', titulo: 'Espiritualidad y meditación', descripcion: 'Oración, contemplación y meditación en las tradiciones.' },
        ],
      },
    ],
  },
  {
    id: 'psicologia',
    titulo: 'Psicología y mente humana',
    icon: '🧩',
    descripcion: 'Cognición, emoción, desarrollo y bienestar psicológico.',
    ramas: [
      {
        id: 'psi-practica',
        titulo: 'Psicología práctica',
        temas: [
          { id: 'psi-emociones', titulo: 'Emociones', descripcion: 'Qué son, para qué sirven y cómo regularlas.' },
          { id: 'psi-habitos', titulo: 'Hábitos y motivación', descripcion: 'Cómo se forman, se mantienen y se cambian.' },
          { id: 'psi-productividad', titulo: 'Productividad y gestión del tiempo', descripcion: 'Prioridades, planificación y enfoque.' },
          { id: 'psi-decisiones', titulo: 'Toma de decisiones', descripcion: 'Sesgos, atajos mentales y métodos para decidir mejor.' },
          { id: 'psi-relaciones', titulo: 'Relaciones', descripcion: 'Comunicación, vínculos y manejo de conflictos.' },
          { id: 'psi-estres', titulo: 'Estrés y resiliencia', descripcion: 'Cómo responde el cuerpo al estrés y cómo recuperarse.' },
        ],
      },
      {
        id: 'psi-cognitiva',
        titulo: 'Psicología cognitiva',
        temas: [
          { id: 'psi-percepcion', titulo: 'Percepción y atención', descripcion: 'Cómo procesamos estímulos.' },
          { id: 'psi-memoria', titulo: 'Memoria y aprendizaje', descripcion: 'Codificación, recuerdo y olvido.' },
          { id: 'psi-lenguaje-psi', titulo: 'Psicolingüística', descripcion: 'Adquisición y procesamiento del lenguaje.' },
        ],
      },
      {
        id: 'psi-desarrollo',
        titulo: 'Desarrollo y personalidad',
        temas: [
          { id: 'psi-infancia', titulo: 'Desarrollo infantil', descripcion: 'Hitos cognitivos y sociales.' },
          { id: 'psi-personalidad', titulo: 'Personalidad', descripcion: 'Rasgos, temperamentos y modelos.' },
          { id: 'psi-social-psi', titulo: 'Psicología social', descripcion: 'Grupos, actitudes y conformidad.' },
        ],
      },
      {
        id: 'psi-clinica',
        titulo: 'Salud mental',
        temas: [
          { id: 'psi-clinica-gen', titulo: 'Psicología clínica', descripcion: 'Trastornos, diagnóstico y terapia.' },
          { id: 'psi-neuropsi', titulo: 'Neuropsicología', descripcion: 'Cerebro, lesión y rehabilitación.' },
        ],
      },
    ],
  },
  {
    id: 'matematicas',
    titulo: 'Matemáticas y lógica',
    icon: '🔢',
    descripcion: 'Estructuras abstractas, razonamiento formal y modelos cuantitativos.',
    ramas: [
      {
        id: 'mat-basicas',
        titulo: 'Matemáticas básicas',
        temas: [
          { id: 'mat-aritmetica', titulo: 'Aritmética', descripcion: 'Operaciones, divisibilidad y tipos de números.' },
          { id: 'mat-porcentajes', titulo: 'Fracciones, porcentajes y proporciones', descripcion: 'Partes de un todo, razones y regla de tres.' },
          { id: 'mat-algebra-elem', titulo: 'Álgebra elemental', descripcion: 'Expresiones, ecuaciones y funciones básicas.' },
          { id: 'mat-geo-elem', titulo: 'Geometría elemental y trigonometría', descripcion: 'Figuras, áreas, volúmenes y triángulos.' },
          { id: 'mat-historia', titulo: 'Historia de las matemáticas', descripcion: 'Cómo se inventaron los números, el cero y el cálculo.' },
        ],
      },
      {
        id: 'mat-puras',
        titulo: 'Matemáticas puras',
        temas: [
          { id: 'mat-algebra', titulo: 'Álgebra', descripcion: 'Estructuras, ecuaciones y simetrías.' },
          { id: 'mat-analisis', titulo: 'Análisis', descripcion: 'Límites, continuidad y cálculo.' },
          { id: 'mat-geometria', titulo: 'Geometría y topología', descripcion: 'Formas, espacios y transformaciones.' },
        ],
      },
      {
        id: 'mat-aplicadas',
        titulo: 'Matemáticas aplicadas',
        temas: [
          { id: 'mat-prob', titulo: 'Probabilidad', descripcion: 'Incertidumbre y eventos aleatorios.' },
          { id: 'mat-stats', titulo: 'Estadística', descripcion: 'Datos, inferencia y modelos.' },
          { id: 'mat-discreta', titulo: 'Matemática discreta', descripcion: 'Combinatoria, grafos y recursión.' },
        ],
      },
      {
        id: 'mat-logica',
        titulo: 'Lógica',
        temas: [
          { id: 'mat-log-formal', titulo: 'Lógica formal', descripcion: 'Proposiciones, predicados y demostración.' },
          { id: 'mat-log-comput', titulo: 'Lógica computacional', descripcion: 'Algoritmos, complejidad y verificación.' },
        ],
      },
    ],
  },
  {
    id: 'naturales',
    titulo: 'Ciencias naturales',
    icon: '⚛️',
    descripcion: 'Leyes del universo físico, la materia, la energía y los sistemas vivos.',
    ramas: [
      {
        id: 'nat-fisica',
        titulo: 'Física',
        temas: [
          { id: 'nat-mecanica', titulo: 'Mecánica clásica', descripcion: 'Movimiento, fuerzas y energía.' },
          { id: 'nat-cuantica', titulo: 'Física cuántica', descripcion: 'Partículas, ondas y probabilidad.' },
          { id: 'nat-relatividad', titulo: 'Relatividad', descripcion: 'Espacio-tiempo y cosmología.' },
          { id: 'nat-termodinamica', titulo: 'Termodinámica', descripcion: 'Calor, entropía y equilibrio.' },
          { id: 'nat-electromag', titulo: 'Electromagnetismo', descripcion: 'Carga, corriente, campos e inducción.' },
          { id: 'nat-ondas', titulo: 'Ondas, luz y sonido', descripcion: 'Vibraciones, óptica y acústica.' },
          { id: 'nat-nuclear', titulo: 'Física nuclear y de partículas', descripcion: 'El núcleo, la radiactividad y las partículas elementales.' },
        ],
      },
      {
        id: 'nat-quimica',
        titulo: 'Química',
        temas: [
          { id: 'nat-quim-general', titulo: 'Química general', descripcion: 'Átomo, tabla periódica, enlaces y reacciones.' },
          { id: 'nat-org', titulo: 'Química orgánica', descripcion: 'Carbono, biomoléculas y reacciones.' },
          { id: 'nat-inorg', titulo: 'Química inorgánica', descripcion: 'Elementos, enlaces y materiales.' },
          { id: 'nat-fisicoquim', titulo: 'Fisicoquímica', descripcion: 'Energía en reacciones y equilibrio.' },
          { id: 'nat-bioquimica', titulo: 'Bioquímica', descripcion: 'Las moléculas de la vida y el metabolismo.' },
        ],
      },
      {
        id: 'nat-biologia',
        titulo: 'Biología',
        temas: [
          { id: 'nat-celula', titulo: 'Biología celular', descripcion: 'Célula, metabolismo y señalización.' },
          { id: 'nat-genetica', titulo: 'Genética y evolución', descripcion: 'ADN, selección y filogenia.' },
          { id: 'nat-ecologia', titulo: 'Ecología', descripcion: 'Ecosistemas, biodiversidad y ciclos.' },
        ],
      },
      {
        id: 'nat-vivos',
        titulo: 'Seres vivos',
        temas: [
          { id: 'nat-botanica', titulo: 'Botánica', descripcion: 'Plantas: estructura, ciclos y cultivo.' },
          { id: 'nat-zoologia', titulo: 'Zoología', descripcion: 'Animales: diversidad, conducta y cuidado.' },
          { id: 'nat-microbio', titulo: 'Microbiología', descripcion: 'Bacterias, virus, hongos y fermentación.' },
        ],
      },
    ],
  },
  {
    id: 'tierra',
    titulo: 'Tierra y universo',
    icon: '🌍',
    descripcion: 'Planeta, atmósfera, océanos, procesos geológicos y el cosmos.',
    ramas: [
      {
        id: 'tie-geologia',
        titulo: 'Geología y geofísica',
        temas: [
          { id: 'tie-placas', titulo: 'Tectónica de placas', descripcion: 'Formación del relieve y sismos.' },
          { id: 'tie-minerales', titulo: 'Mineralogía', descripcion: 'Rocas, minerales y recursos.' },
          { id: 'tie-paleont', titulo: 'Paleontología', descripcion: 'Fósiles y historia de la vida.' },
        ],
      },
      {
        id: 'tie-clima',
        titulo: 'Clima y atmósfera',
        temas: [
          { id: 'tie-meteorologia', titulo: 'Meteorología', descripcion: 'Tiempo, presión y precipitación.' },
          { id: 'tie-climatologia', titulo: 'Climatología', descripcion: 'Patrones a largo plazo y cambio climático.' },
          { id: 'tie-oceanos', titulo: 'Oceanografía', descripcion: 'Corrientes, mares y costas.' },
          { id: 'tie-hidrologia', titulo: 'Hidrología', descripcion: 'Ríos, lagos, acuíferos y el ciclo del agua.' },
        ],
      },
      {
        id: 'tie-espacial',
        titulo: 'Geografía y espacio',
        temas: [
          { id: 'tie-cartografia', titulo: 'Cartografía', descripcion: 'Mapas, coordenadas y SIG.' },
          { id: 'tie-geomorf', titulo: 'Geomorfología', descripcion: 'Paisajes y erosión.' },
        ],
      },
      {
        id: 'tie-universo',
        titulo: 'Astronomía',
        temas: [
          { id: 'tie-sistema-solar', titulo: 'Sistema solar', descripcion: 'Sol, planetas, lunas y sus movimientos.' },
          { id: 'tie-estrellas', titulo: 'Estrellas y galaxias', descripcion: 'Vida de las estrellas y estructura del universo.' },
          { id: 'tie-cosmologia', titulo: 'Cosmología y exploración espacial', descripcion: 'El origen del universo, las misiones y los satélites.' },
          { id: 'tie-cielo', titulo: 'Observar el cielo', descripcion: 'Constelaciones, fases y eclipses a simple vista.' },
        ],
      },
      {
        id: 'tie-ambiente',
        titulo: 'Medio ambiente',
        temas: [
          { id: 'tie-cambio-clima', titulo: 'Cambio climático', descripcion: 'Causas, efectos y cómo responder.' },
          { id: 'tie-biodiversidad', titulo: 'Biodiversidad y conservación', descripcion: 'Especies, ecosistemas y áreas protegidas.' },
          { id: 'tie-contaminacion', titulo: 'Contaminación y residuos', descripcion: 'Aire, agua, suelo y reciclaje.' },
        ],
      },
    ],
  },
  {
    id: 'salud',
    titulo: 'Salud, alimentación y deporte',
    icon: '🏥',
    descripcion: 'Cuerpo humano, enfermedad, prevención, comida y actividad física.',
    ramas: [
      {
        id: 'sal-anatomia',
        titulo: 'Anatomía y fisiología',
        temas: [
          { id: 'sal-cuerpo', titulo: 'Sistemas del cuerpo', descripcion: 'Órganos, homeostasis y integración.' },
          { id: 'sal-neuro', titulo: 'Neurociencia médica', descripcion: 'Cerebro, sensores y movimiento.' },
        ],
      },
      {
        id: 'sal-clinica',
        titulo: 'Medicina clínica',
        temas: [
          { id: 'sal-enfermedades', titulo: 'Enfermedades comunes', descripcion: 'Síntomas, cuidados en casa y cuándo ir al médico.' },
          { id: 'sal-primeros', titulo: 'Primeros auxilios', descripcion: 'Qué hacer en una emergencia hasta que llegue ayuda.' },
          { id: 'sal-patologia', titulo: 'Patología', descripcion: 'Enfermedad, diagnóstico y causas.' },
          { id: 'sal-farmacologia', titulo: 'Farmacología', descripcion: 'Fármacos, dosis y efectos.' },
          { id: 'sal-salud-pub', titulo: 'Salud pública', descripcion: 'Epidemiología, vacunas y políticas.' },
        ],
      },
      {
        id: 'sal-bienestar',
        titulo: 'Bienestar y nutrición',
        temas: [
          { id: 'sal-nutricion', titulo: 'Nutrición clínica', descripcion: 'Dietas, metabolismo y micronutrientes.' },
          { id: 'sal-prevencion', titulo: 'Medicina preventiva', descripcion: 'Hábitos, cribado y longevidad.' },
          { id: 'sal-sexual', titulo: 'Salud sexual y reproductiva', descripcion: 'Anticoncepción, infecciones de transmisión sexual y embarazo.' },
          { id: 'sal-sueno', titulo: 'Sueño y descanso', descripcion: 'Ciclos del sueño, higiene y recuperación.' },
        ],
      },
      {
        id: 'sal-alimentacion',
        titulo: 'Alimentación y cocina',
        temas: [
          { id: 'sal-cocina', titulo: 'Técnicas de cocina', descripcion: 'Cortes, cocción, sazón y recetas base.' },
          { id: 'sal-alimentos', titulo: 'Alimentos y conservación', descripcion: 'Grupos de alimentos, higiene y almacenamiento.' },
        ],
      },
      {
        id: 'sal-deporte',
        titulo: 'Actividad física y deporte',
        temas: [
          { id: 'sal-entrenamiento', titulo: 'Entrenamiento', descripcion: 'Fuerza, resistencia, movilidad y progresión.' },
          { id: 'sal-deportes', titulo: 'Deportes', descripcion: 'Reglas, técnica y táctica de cada disciplina.' },
          { id: 'sal-movilidad', titulo: 'Movilidad y flexibilidad', descripcion: 'Estiramientos, postura y yoga.' },
        ],
      },
    ],
  },
  {
    id: 'tecnologia',
    titulo: 'Tecnología, ingeniería y oficios',
    icon: '⚙️',
    descripcion: 'Aplicar el conocimiento para resolver problemas, construir y mantener lo que usamos.',
    ramas: [
      {
        id: 'tec-informatica',
        titulo: 'Informática',
        temas: [
          { id: 'tec-programacion', titulo: 'Programación', descripcion: 'Lenguajes, lógica y primeros programas.' },
          { id: 'tec-algoritmos', titulo: 'Algoritmos y estructuras', descripcion: 'Eficiencia, datos y diseño.' },
          { id: 'tec-ia', titulo: 'Inteligencia artificial', descripcion: 'Aprendizaje automático y ética de IA.' },
          { id: 'tec-redes', titulo: 'Redes y sistemas', descripcion: 'Internet, seguridad y distribución.' },
          { id: 'tec-ciberseguridad', titulo: 'Ciberseguridad', descripcion: 'Contraseñas, fraudes en línea y privacidad.' },
          { id: 'tec-ofimatica', titulo: 'Ofimática y hojas de cálculo', descripcion: 'Documentos, presentaciones y hojas de cálculo.' },
          { id: 'tec-digital', titulo: 'Vida digital', descripcion: 'Seguridad, contraseñas, respaldos y privacidad.' },
        ],
      },
      {
        id: 'tec-ingenieria',
        titulo: 'Ingeniería',
        temas: [
          { id: 'tec-mecanica', titulo: 'Ingeniería mecánica', descripcion: 'Máquinas, materiales y manufactura.' },
          { id: 'tec-electrica', titulo: 'Ingeniería eléctrica', descripcion: 'Circuitos, energía y electrónica.' },
          { id: 'tec-electronica', titulo: 'Electrónica', descripcion: 'Componentes, circuitos y microcontroladores.' },
          { id: 'tec-civil', titulo: 'Ingeniería civil', descripcion: 'Infraestructura, hidráulica y estructuras.' },
        ],
      },
      {
        id: 'tec-energia',
        titulo: 'Energía y sostenibilidad',
        temas: [
          { id: 'tec-renovables', titulo: 'Energías renovables', descripcion: 'Solar, eólica e hidrógeno.' },
          { id: 'tec-ambiental', titulo: 'Ingeniería ambiental', descripcion: 'Residuos, agua y huella ecológica.' },
        ],
      },
      {
        id: 'tec-oficios',
        titulo: 'Oficios y hogar',
        temas: [
          { id: 'tec-hogar', titulo: 'Mantenimiento del hogar', descripcion: 'Plomería, electricidad doméstica, pintura y reparaciones.' },
          { id: 'tec-vehiculos', titulo: 'Mecánica de vehículos', descripcion: 'Motor, frenos, llantas y mantenimiento.' },
          { id: 'tec-fabricacion', titulo: 'Carpintería y fabricación', descripcion: 'Herramientas, madera, metal y proyectos.' },
        ],
      },
      {
        id: 'tec-campo',
        titulo: 'Campo',
        temas: [
          { id: 'tec-huerto', titulo: 'Huerto y jardinería', descripcion: 'Suelo, siembra, riego y plagas.' },
          { id: 'tec-animales', titulo: 'Cría y cuidado de animales', descripcion: 'Animales de granja y mascotas.' },
        ],
      },
    ],
  },
  {
    id: 'economia',
    titulo: 'Economía, trabajo y derecho',
    icon: '💼',
    descripcion: 'Dinero, mercados, empresas, empleo y las reglas que los ordenan.',
    ramas: [
      {
        id: 'eco-personales',
        titulo: 'Finanzas personales',
        temas: [
          { id: 'eco-presupuesto', titulo: 'Presupuesto y ahorro', descripcion: 'Ingresos, gastos, fondo de emergencia y metas.' },
          { id: 'eco-inversion', titulo: 'Inversión', descripcion: 'Interés compuesto, riesgo y diversificación.' },
          { id: 'eco-credito', titulo: 'Crédito y deudas', descripcion: 'Tasas, tarjetas, préstamos y cómo salir de deudas.' },
          { id: 'eco-seguros', titulo: 'Seguros y retiro', descripcion: 'Seguros, pensiones y ahorro para el retiro.' },
          { id: 'eco-vivienda', titulo: 'Vivienda', descripcion: 'Rentar, comprar e hipotecas.' },
        ],
      },
      {
        id: 'soc-economia',
        titulo: 'Economía',
        temas: [
          { id: 'soc-micro', titulo: 'Microeconomía', descripcion: 'Oferta, demanda y decisiones.' },
          { id: 'soc-macro', titulo: 'Macroeconomía', descripcion: 'PIB, inflación y política fiscal.' },
          { id: 'soc-comercio', titulo: 'Comercio internacional', descripcion: 'Globalización y cadenas de valor.' },
          { id: 'eco-historia-eco', titulo: 'Historia económica', descripcion: 'Sistemas económicos y grandes crisis.' },
        ],
      },
      {
        id: 'eco-empresa',
        titulo: 'Empresa y trabajo',
        temas: [
          { id: 'eco-emprender', titulo: 'Emprendimiento', descripcion: 'Idea, modelo de negocio y primeros clientes.' },
          { id: 'eco-contabilidad', titulo: 'Contabilidad y finanzas de empresa', descripcion: 'Estados financieros, costos y flujo de caja.' },
          { id: 'eco-marketing', titulo: 'Marketing y ventas', descripcion: 'Público, mensaje, canales y precio.' },
          { id: 'eco-carrera', titulo: 'Empleo y carrera', descripcion: 'Currículum, entrevistas, negociación y productividad.' },
        ],
      },
      {
        id: 'eco-derecho',
        titulo: 'Derecho práctico',
        temas: [
          { id: 'eco-contratos', titulo: 'Contratos', descripcion: 'Qué firmar, cláusulas y obligaciones.' },
          { id: 'eco-consumidor', titulo: 'Derechos del consumidor', descripcion: 'Garantías, devoluciones y reclamaciones.' },
          { id: 'eco-laboral', titulo: 'Derecho laboral', descripcion: 'Contrato de trabajo, jornada y prestaciones.' },
          { id: 'eco-familia', titulo: 'Derecho familiar y herencias', descripcion: 'Matrimonio, divorcio, custodia y testamentos.' },
          { id: 'eco-impuestos', titulo: 'Impuestos', descripcion: 'Qué se paga, por qué y cómo declarar.' },
          { id: 'eco-tramites', titulo: 'Trámites y documentos', descripcion: 'Identificaciones, actas y gestiones con el gobierno.' },
        ],
      },
    ],
  },
  {
    id: 'sociales',
    titulo: 'Sociedad y política',
    icon: '👥',
    descripcion: 'Sociedades, culturas, instituciones, educación y vida en común.',
    ramas: [
      {
        id: 'soc-sociologia',
        titulo: 'Sociología y antropología',
        temas: [
          { id: 'soc-estructura', titulo: 'Estructura social', descripcion: 'Clases, redes y desigualdad.' },
          { id: 'soc-cultura', titulo: 'Antropología cultural', descripcion: 'Rituales, identidad y símbolos.' },
          { id: 'soc-familia', titulo: 'Familia, género y migración', descripcion: 'Cómo cambian la familia, los roles y los movimientos de población.' },
          { id: 'soc-urbano', titulo: 'Estudios urbanos', descripcion: 'Ciudad, migración y territorio.' },
        ],
      },
      {
        id: 'soc-politica',
        titulo: 'Ciencia política',
        temas: [
          { id: 'soc-estado', titulo: 'Estado y gobierno', descripcion: 'Poder, leyes y democracia.' },
          { id: 'soc-ideologias', titulo: 'Ideologías y sistemas políticos', descripcion: 'Liberalismo, socialismo, conservadurismo y formas de gobierno.' },
          { id: 'soc-derechos', titulo: 'Derechos humanos', descripcion: 'Libertades, justicia y ciudadanía.' },
          { id: 'soc-relaciones', titulo: 'Relaciones internacionales', descripcion: 'Diplomacia, conflictos y cooperación.' },
          { id: 'soc-medios', titulo: 'Medios y opinión pública', descripcion: 'Propaganda, desinformación y redes sociales.' },
        ],
      },
      {
        id: 'soc-educacion',
        titulo: 'Educación',
        temas: [
          { id: 'soc-estudio', titulo: 'Técnicas de estudio', descripcion: 'Cómo aprender, repasar y recordar mejor.' },
          { id: 'soc-pedagogia', titulo: 'Pedagogía', descripcion: 'Cómo se enseña y se aprende; sistemas educativos.' },
          { id: 'soc-ciudadania', titulo: 'Educación cívica', descripcion: 'Participación, voto y vida en comunidad.' },
        ],
      },
    ],
  },
  {
    id: 'humanidades',
    titulo: 'Historia y geografía',
    icon: '📜',
    descripcion: 'La experiencia humana en el tiempo y en el espacio: historia, patrimonio, países y culturas.',
    ramas: [
      {
        id: 'hum-historia',
        titulo: 'Historia',
        temas: [
          { id: 'hum-prehistoria', titulo: 'Prehistoria', descripcion: 'Paleolítico, Neolítico y primeras sociedades.' },
          { id: 'hum-antigua', titulo: 'Historia antigua', descripcion: 'Civilizaciones clásicas y orígenes.' },
          { id: 'hum-medieval', titulo: 'Edad Media', descripcion: 'Feudalismo, Iglesia, islam y reinos medievales.' },
          { id: 'hum-moderna', titulo: 'Edad moderna y contemporánea', descripcion: 'Revoluciones, estados y globalización.' },
          { id: 'hum-america', titulo: 'Historia de América y México', descripcion: 'Pueblos originarios, conquista, independencias y siglo XX.' },
          { id: 'hum-asia-africa', titulo: 'Historia de Asia y África', descripcion: 'Imperios, colonización y descolonización.' },
          { id: 'hum-ciencia-hist', titulo: 'Historia de la ciencia', descripcion: 'Los grandes descubrimientos y cómo se hicieron.' },
          { id: 'hum-metodo', titulo: 'Historiografía', descripcion: 'Fuentes, interpretación y debate.' },
        ],
      },
      {
        id: 'hum-patrimonio',
        titulo: 'Patrimonio y estudios culturales',
        temas: [
          { id: 'hum-museos', titulo: 'Patrimonio material', descripcion: 'Museos, conservación y artefactos.' },
          { id: 'hum-memoria', titulo: 'Memoria colectiva', descripcion: 'Testimonio, archivo y olvido.' },
        ],
      },
      {
        id: 'hum-geografia',
        titulo: 'Geografía humana',
        temas: [
          { id: 'hum-paises', titulo: 'Países y regiones', descripcion: 'Territorios, capitales, fronteras y diversidad.' },
          { id: 'hum-geo-humana', titulo: 'Población y territorio', descripcion: 'Dónde y cómo vive la gente, y por qué.' },
        ],
      },
      {
        id: 'hum-viajes',
        titulo: 'Viajes',
        temas: [
          { id: 'hum-planear-viaje', titulo: 'Planear un viaje', descripcion: 'Presupuesto, documentos, equipaje y seguridad.' },
          { id: 'hum-destinos', titulo: 'Destinos y culturas', descripcion: 'Lugares, costumbres y cómo viajar con respeto.' },
        ],
      },
    ],
  },
  {
    id: 'lengua',
    titulo: 'Lengua, literatura e idiomas',
    icon: '📖',
    descripcion: 'Comunicación, textos, tradición escrita y aprendizaje de otras lenguas.',
    ramas: [
      {
        id: 'len-linguistica',
        titulo: 'Lingüística',
        temas: [
          { id: 'len-fonetica', titulo: 'Fonética y fonología', descripcion: 'Sonidos y sistemas fonológicos.' },
          { id: 'len-sintaxis', titulo: 'Sintaxis y morfología', descripcion: 'Estructura de oraciones y palabras.' },
          { id: 'len-semantica', titulo: 'Semántica y pragmática', descripcion: 'Significado en contexto.' },
        ],
      },
      {
        id: 'len-literatura',
        titulo: 'Literatura',
        temas: [
          { id: 'len-generos', titulo: 'Géneros literarios', descripcion: 'Novela, poesía, teatro y ensayo.' },
          { id: 'len-teoria-lit', titulo: 'Teoría literaria', descripcion: 'Crítica, narratología y canones.' },
          { id: 'len-mundo', titulo: 'Literaturas del mundo', descripcion: 'Tradiciones regionales y traducción.' },
        ],
      },
      {
        id: 'len-comunicacion',
        titulo: 'Comunicación',
        temas: [
          { id: 'len-periodismo', titulo: 'Periodismo', descripcion: 'Noticia, verificación y opinión.' },
          { id: 'len-retorica', titulo: 'Retórica y argumentación', descripcion: 'Persuasión y debate público.' },
          { id: 'len-ortografia', titulo: 'Ortografía y redacción', descripcion: 'Acentos, puntuación y cómo escribir claro.' },
        ],
      },
      {
        id: 'idi-aprendizaje',
        titulo: 'Fundamentos del aprendizaje',
        temas: [
          { id: 'idi-vocabulario', titulo: 'Vocabulario', descripcion: 'Adquisición y repaso de palabras y frases útiles.' },
          { id: 'idi-gramatica', titulo: 'Gramática', descripcion: 'Estructuras, tiempos verbales y sintaxis comparada.' },
          { id: 'idi-pronunciacion', titulo: 'Pronunciación y escucha', descripcion: 'Fonética, acento y comprensión oral.' },
        ],
      },
      {
        id: 'idi-lenguas',
        titulo: 'Lenguas del mundo',
        temas: [
          { id: 'idi-ingles', titulo: 'Inglés', descripcion: 'La lengua franca global.' },
          { id: 'idi-romances', titulo: 'Lenguas romances', descripcion: 'Francés, italiano, portugués y sus parentescos.' },
          { id: 'idi-asiaticas', titulo: 'Lenguas asiáticas', descripcion: 'Japonés, chino, coreano y sus escrituras.' },
          { id: 'idi-originarias', titulo: 'Lenguas originarias', descripcion: 'Náhuatl, maya, quechua y otras lenguas indígenas.' },
        ],
      },
      {
        id: 'idi-practica',
        titulo: 'Práctica y cultura',
        temas: [
          { id: 'idi-conversacion', titulo: 'Conversación', descripcion: 'Fluidez, expresiones y situaciones cotidianas.' },
          { id: 'idi-lectura', titulo: 'Lectura y escritura', descripcion: 'Textos graduados, redacción y ortografía.' },
          { id: 'idi-inmersion', titulo: 'Cultura e inmersión', descripcion: 'Costumbres, medios y viajes para aprender.' },
        ],
      },
    ],
  },
  {
    id: 'artes',
    titulo: 'Artes, diseño y ocio',
    icon: '🎨',
    descripcion: 'Creación estética, diseño, cultura visual y sonora, juego y aficiones.',
    ramas: [
      {
        id: 'art-visuales',
        titulo: 'Artes visuales',
        temas: [
          { id: 'art-pintura', titulo: 'Pintura y dibujo', descripcion: 'Técnicas, composición y color.' },
          { id: 'art-escultura', titulo: 'Escultura y arquitectura', descripcion: 'Espacio, forma y diseño.' },
          { id: 'art-fotografia', titulo: 'Fotografía', descripcion: 'Luz, encuadre y narrativa visual.' },
        ],
      },
      {
        id: 'art-musica',
        titulo: 'Música',
        temas: [
          { id: 'art-teoria-mus', titulo: 'Teoría musical', descripcion: 'Armonía, ritmo y notación.' },
          { id: 'art-historia-mus', titulo: 'Historia de la música', descripcion: 'Estilos, épocas y compositores.' },
          { id: 'art-instrumentos', titulo: 'Instrumentos y canto', descripcion: 'Cómo empezar a tocar y a cantar.' },
          { id: 'art-produccion-mus', titulo: 'Producción musical', descripcion: 'Grabación, mezcla y creación digital.' },
        ],
      },
      {
        id: 'art-escenicas',
        titulo: 'Artes escénicas y cine',
        temas: [
          { id: 'art-teatro', titulo: 'Teatro y performance', descripcion: 'Dramaturgia, actuación y escena.' },
          { id: 'art-danza', titulo: 'Danza', descripcion: 'Estilos, historia y técnica.' },
          { id: 'art-cine', titulo: 'Cine y audiovisual', descripcion: 'Guion, montaje y lenguaje fílmico.' },
          { id: 'art-video', titulo: 'Producción de video', descripcion: 'Guion, grabación y edición.' },
        ],
      },
      {
        id: 'art-diseno',
        titulo: 'Diseño',
        temas: [
          { id: 'art-grafico', titulo: 'Diseño gráfico', descripcion: 'Tipografía, color, composición y marca.' },
          { id: 'art-producto', titulo: 'Diseño de producto y moda', descripcion: 'Objetos, prendas, materiales y uso.' },
          { id: 'art-interiores', titulo: 'Diseño de interiores', descripcion: 'Espacio, luz, color y mobiliario.' },
          { id: 'art-web', titulo: 'Diseño web y UX', descripcion: 'Interfaces, usabilidad y experiencia de uso.' },
        ],
      },
      {
        id: 'art-ocio',
        titulo: 'Juego y aficiones',
        temas: [
          { id: 'art-juegos', titulo: 'Juegos', descripcion: 'Juegos de mesa, videojuegos y diseño de juegos.' },
          { id: 'art-videojuegos', titulo: 'Videojuegos', descripcion: 'Historia, géneros y cómo se crean.' },
          { id: 'art-manualidades', titulo: 'Manualidades y aficiones', descripcion: 'Tejido, modelismo, coleccionismo y más.' },
        ],
      },
    ],
  },
]
