import type { NombreIcono } from '../../../core/ui/iconos/catalogo'
import type { TextosLab } from './textos'

/**
 * Los experimentos del Laboratorio: sus controles y sus cuentas. Es puro (sin
 * React ni three): las escenas 3D (`Escenas3D.tsx`) usan los mismos valores y
 * las funciones de aquí (`elemento`, `MOLECULAS`, `simularPoblacion`, `cadenaAdn`…).
 */

export type Ciencia = 'fisica' | 'quimica' | 'biologia' | 'matematicas' | 'tierra'
export type ExpId =
  | 'sistemaSolar'
  | 'estaciones'
  | 'fasesLuna'
  | 'placas'
  | 'pendulo'
  | 'tiro'
  | 'resorte'
  | 'atomo'
  | 'moleculas'
  | 'gases'
  | 'celula'
  | 'adn'
  | 'poblacion'
  | 'superficies'
  | 'solidos'
  | 'trigonometria'
  | 'refraccion'
  | 'circuito'
  | 'ph'
  | 'estados'
  | 'mendel'
  | 'seleccion'
  | 'probabilidad'
  | 'fractal'
  | 'eclipses'
  | 'cicloAgua'

export interface EntradaExp {
  id: ExpId
  ciencia: Ciencia
  icono: NombreIcono
}

export const EXPERIMENTOS: EntradaExp[] = [
  { id: 'pendulo', ciencia: 'fisica', icono: 'reloj-arena' },
  { id: 'tiro', ciencia: 'fisica', icono: 'basquet' },
  { id: 'resorte', ciencia: 'fisica', icono: 'saltar' },
  { id: 'refraccion', ciencia: 'fisica', icono: 'gema' },
  { id: 'circuito', ciencia: 'fisica', icono: 'foco' },
  { id: 'atomo', ciencia: 'quimica', icono: 'atomo' },
  { id: 'moleculas', ciencia: 'quimica', icono: 'nodos' },
  { id: 'gases', ciencia: 'quimica', icono: 'burbujas' },
  { id: 'ph', ciencia: 'quimica', icono: 'ciencia' },
  { id: 'estados', ciencia: 'quimica', icono: 'olas' },
  { id: 'celula', ciencia: 'biologia', icono: 'lupa' },
  { id: 'adn', ciencia: 'biologia', icono: 'hilo' },
  { id: 'poblacion', ciencia: 'biologia', icono: 'animal' },
  { id: 'mendel', ciencia: 'biologia', icono: 'flor' },
  { id: 'seleccion', ciencia: 'biologia', icono: 'ave' },
  { id: 'superficies', ciencia: 'matematicas', icono: 'grafica' },
  { id: 'solidos', ciencia: 'matematicas', icono: 'cubo-vistas' },
  { id: 'trigonometria', ciencia: 'matematicas', icono: 'compas' },
  { id: 'probabilidad', ciencia: 'matematicas', icono: 'dados' },
  { id: 'fractal', ciencia: 'matematicas', icono: 'arbol' },
  { id: 'sistemaSolar', ciencia: 'tierra', icono: 'planeta' },
  { id: 'estaciones', ciencia: 'tierra', icono: 'amanecer' },
  { id: 'fasesLuna', ciencia: 'tierra', icono: 'luna-nueva' },
  { id: 'placas', ciencia: 'tierra', icono: 'mundo' },
  { id: 'eclipses', ciencia: 'tierra', icono: 'brillo' },
  { id: 'cicloAgua', ciencia: 'tierra', icono: 'lluvia' },
]

/** Opciones de los controles de elección; sus nombres viven en `textos.opciones`. */
export type OpcionId =
  | 'tierra'
  | 'luna'
  | 'marte'
  | 'jupiter'
  | 'animal'
  | 'vegetal'
  | 'paraboloide'
  | 'silla'
  | 'onda'
  | 'campana'
  | 'cubo'
  | 'cilindro'
  | 'cono'
  | 'esfera'
  | 'piramide'
  | 'lineal'
  | 'angular'
  | 'tetraedrica'
  | 'piramidal'
  | 'plana'
  | 'mercurio'
  | 'venus'
  | 'saturno'
  | 'urano'
  | 'neptuno'
  | 'primavera'
  | 'verano'
  | 'otono'
  | 'invierno'
  | 'nueva'
  | 'creciente'
  | 'cuartoCreciente'
  | 'gibosaCreciente'
  | 'llena'
  | 'gibosaMenguante'
  | 'cuartoMenguante'
  | 'menguante'
  | 'divergente'
  | 'convergente'
  | 'transformante'
  | 'formaDivergente'
  | 'formaConvergente'
  | 'formaTransformante'
  | 'ejDivergente'
  | 'ejConvergente'
  | 'ejTransformante'
  | 'agua'
  | 'vidrio'
  | 'diamante'
  | 'serie'
  | 'paralelo'
  | 'acido'
  | 'neutro'
  | 'basico'
  | 'phBateria'
  | 'phLimon'
  | 'phVinagre'
  | 'phCafe'
  | 'phLeche'
  | 'phAgua'
  | 'phBicarbonato'
  | 'phJabon'
  | 'phAmoniaco'
  | 'phCloro'
  | 'solido'
  | 'liquido'
  | 'gas'
  | 'troncoClaro'
  | 'troncoHollin'
  | 'solar'
  | 'lunar'
  | 'total'
  | 'parcial'
  | 'ninguno'
  | 'franja'
  | 'mitadNoche'
  | 'AA'
  | 'Aa'
  | 'aa'

export type MolId = 'agua' | 'co2' | 'metano' | 'amoniaco' | 'oxigeno' | 'etileno'
export type OrgId =
  | 'membrana'
  | 'pared'
  | 'citoplasma'
  | 'nucleo'
  | 'mitocondria'
  | 'ribosomas'
  | 'reticulo'
  | 'golgi'
  | 'lisosoma'
  | 'vacuola'
  | 'cloroplasto'

export interface ParamDef {
  id: string
  clave: string
  es: string
  min: number
  max: number
  paso: number
  def: number
  unidad: string
  /** Control de elección: el valor es el índice en esta lista (opciones o moléculas). */
  opciones?: string[]
  /** Se esconde cuando no aplica (p. ej. la altura de un cubo). */
  visible?: (v: Record<string, number>) => boolean
}

const p = (id: string, es: string, min: number, max: number, paso: number, def: number, unidad = ''): ParamDef => ({
  id,
  clave: `laboratorio.param.${id}`,
  es,
  min,
  max,
  paso,
  def,
  unidad,
})
const elegir = (id: string, es: string, opciones: string[], def = 0): ParamDef => ({
  ...p(id, es, 0, opciones.length - 1, 1, def),
  opciones,
})

export const PLANETAS: OpcionId[] = ['tierra', 'luna', 'marte', 'jupiter']
export const GRAVEDAD = [9.81, 1.62, 3.71, 24.79]
export const TIPOS_CELULA: OpcionId[] = ['animal', 'vegetal']
export const FUNCIONES: OpcionId[] = ['paraboloide', 'silla', 'onda', 'campana']
export const SOLIDOS: OpcionId[] = ['cubo', 'cilindro', 'cono', 'esfera', 'piramide']
export const MOL_IDS: MolId[] = ['agua', 'co2', 'metano', 'amoniaco', 'oxigeno', 'etileno']

/** Los ocho planetas: distancia media al Sol (UA), año (días), gravedad (m/s²), lunas conocidas, radio (km) y color. */
export const PLANETAS_SOL: OpcionId[] = ['mercurio', 'venus', 'tierra', 'marte', 'jupiter', 'saturno', 'urano', 'neptuno']
export const DATOS_PLANETAS = [
  { ua: 0.387, dias: 87.97, g: 3.7, lunas: 0, radio: 2440, color: '#a8a29e' },
  { ua: 0.723, dias: 224.7, g: 8.87, lunas: 0, radio: 6052, color: '#e7c27d' },
  { ua: 1, dias: 365.26, g: 9.81, lunas: 1, radio: 6371, color: '#3b82f6' },
  { ua: 1.524, dias: 686.98, g: 3.71, lunas: 2, radio: 3390, color: '#dc6b3f' },
  { ua: 5.203, dias: 4332.6, g: 24.79, lunas: 95, radio: 69911, color: '#d9a066' },
  { ua: 9.537, dias: 10759, g: 10.44, lunas: 146, radio: 58232, color: '#e8d49a' },
  { ua: 19.19, dias: 30687, g: 8.87, lunas: 28, radio: 25362, color: '#7dd3fc' },
  { ua: 30.07, dias: 60190, g: 11.15, lunas: 16, radio: 24622, color: '#4f6bed' },
]
export const TIPOS_PLACA: OpcionId[] = ['divergente', 'convergente', 'transformante']
const FORMA_PLACA: OpcionId[] = ['formaDivergente', 'formaConvergente', 'formaTransformante']
const EJEMPLO_PLACA: OpcionId[] = ['ejDivergente', 'ejConvergente', 'ejTransformante']
const FASES: OpcionId[] = ['nueva', 'creciente', 'cuartoCreciente', 'gibosaCreciente', 'llena', 'gibosaMenguante', 'cuartoMenguante', 'menguante']
export const MES_LUNAR = 29.53

/** Declinación del Sol (°) el día `dia` del año con el eje inclinado `incl` grados. */
export const declinacion = (dia: number, incl: number) => -incl * Math.cos((2 * Math.PI * (dia + 10)) / 365)

/** Horas de luz a una latitud con el Sol en esa declinación (0 o 24 en los polos). */
export function horasDeLuz(lat: number, decl: number) {
  const x = -Math.tan(rad(lat)) * Math.tan(rad(decl))
  if (x <= -1) return 24
  if (x >= 1) return 0
  return (24 / Math.PI) * Math.acos(x)
}

/** Estación astronómica del hemisferio norte: 0 primavera, 1 verano, 2 otoño, 3 invierno. */
const estacionNorte = (dia: number) => (dia >= 79 && dia < 172 ? 0 : dia >= 172 && dia < 266 ? 1 : dia >= 266 && dia < 355 ? 2 : 3)
const ESTACIONES: OpcionId[] = ['primavera', 'verano', 'otono', 'invierno']

/* ─────────────── Luz, circuitos, pH, estados, Mendel, polillas, dados, eclipses y agua ─────────────── */

export const MATERIALES: OpcionId[] = ['agua', 'vidrio', 'diamante']
export const INDICE = [1.333, 1.5, 2.417]
export const CONEXIONES: OpcionId[] = ['serie', 'paralelo']

/** Dos focos iguales con la misma pila: corriente total, de cada foco y su potencia. */
export function circuito(v: Record<string, number>) {
  const serie = CONEXIONES[v.conexion] === 'serie'
  const rTotal = serie ? v.resistencia * 2 : v.resistencia / 2
  const i = v.voltaje / rTotal
  const iFoco = serie ? i : i / 2
  return { rTotal, i, iFoco, potencia: iFoco * iFoco * v.resistencia }
}

/** Cosas de la casa con su pH aproximado, de más ácido a más básico. */
const EJEMPLOS_PH: [number, OpcionId][] = [
  [0.8, 'phBateria'],
  [2, 'phLimon'],
  [3, 'phVinagre'],
  [5, 'phCafe'],
  [6.5, 'phLeche'],
  [7, 'phAgua'],
  [8.3, 'phBicarbonato'],
  [10, 'phJabon'],
  [11.6, 'phAmoniaco'],
  [12.6, 'phCloro'],
]
const ejemploPh = (ph: number) => EJEMPLOS_PH.reduce((a, b) => (Math.abs(b[0] - ph) < Math.abs(a[0] - ph) ? b : a))[1]

/** Color del indicador universal: rojo (ácido), verde (neutro), morado (básico). */
export function colorPh(ph: number) {
  const tono = ph <= 7 ? (ph / 7) * 120 : 120 + ((ph - 7) / 7) * 160
  return `hsl(${tono.toFixed(0)}, 75%, 50%)`
}

/** El agua a 1 atm: 0 sólido, 1 líquido, 2 gas. */
export const estadoAgua = (c: number) => (c < 0 ? 0 : c < 100 ? 1 : 2)
const ESTADOS: OpcionId[] = ['solido', 'liquido', 'gas']

export const GENOTIPOS: OpcionId[] = ['AA', 'Aa', 'aa']
/** Los cuatro hijos del cuadro de Punnett: cuántas «A» (morada, dominante) tiene cada uno. */
export function punnett(v: Record<string, number>) {
  const gametos = (g: number) => (g === 0 ? [1, 1] : g === 1 ? [1, 0] : [0, 0])
  const b = gametos(v.padre2)
  return gametos(v.padre1).flatMap((x) => b.map((y) => x + y))
}

export const TRONCOS: OpcionId[] = ['troncoClaro', 'troncoHollin']
/** Fracción de polillas oscuras en cada generación: los pájaros cazan más a las que se notan. */
export function polillas(v: Record<string, number>) {
  const caza = v.caza / 100
  const claro = TRONCOS[v.tronco] === 'troncoClaro'
  const vOscura = claro ? 1 - caza : 1
  const vClara = claro ? 1 : 1 - caza
  let p = 0.5
  const serie = [p]
  for (let g = 0; g < v.generaciones; g++) {
    p = (p * vOscura) / (p * vOscura + (1 - p) * vClara)
    serie.push(p)
  }
  return serie
}

/** Tiradas de dados con semilla: la misma ronda da los mismos resultados. */
export function tirarDados(v: Record<string, number>) {
  const r = azar(v.ronda * 104729 + v.dados * 31)
  const cuenta = Array<number>(v.dados * 6 + 1).fill(0)
  let suma = 0
  for (let i = 0; i < v.tiradas; i++) {
    let s = 0
    for (let d = 0; d < v.dados; d++) s += 1 + Math.floor(r() * 6)
    cuenta[s]++
    suma += s
  }
  return { cuenta, promedio: suma / v.tiradas }
}

/** Probabilidad exacta de cada suma con `dados` dados de seis caras. */
export function teoriaDados(dados: number) {
  let dist = [1]
  for (let d = 0; d < dados; d++) {
    const nueva = Array<number>(dist.length + 6).fill(0)
    dist.forEach((q, s) => {
      for (let c = 1; c <= 6; c++) nueva[s + c] += q / 6
    })
    dist = nueva
  }
  return dist
}

export const TIPOS_ECLIPSE: OpcionId[] = ['solar', 'lunar']
/** Inclinación de la órbita de la Luna respecto a la de la Tierra (°). */
export const INCL_LUNA = 5.145
/** Qué se ve según lo lejos que esté la Luna de un nodo (límites aproximados). */
export function eclipse(v: Record<string, number>): OpcionId {
  const [total, parcial] = TIPOS_ECLIPSE[v.tipoEclipse] === 'solar' ? [10.5, 17] : [5, 11.5]
  return v.nodo < total ? 'total' : v.nodo < parcial ? 'parcial' : 'ninguno'
}

/** Presión del vapor saturado (hPa) y punto de rocío (°C): fórmula de Magnus. */
const MAGNUS = { a: 17.62, b: 243.12 }
export const presionSaturada = (c: number) => 6.112 * Math.exp((MAGNUS.a * c) / (MAGNUS.b + c))
export function puntoRocio(c: number, humedad: number) {
  const g = Math.log(humedad / 100) + (MAGNUS.a * c) / (MAGNUS.b + c)
  return (MAGNUS.b * g) / (MAGNUS.a - g)
}

const conAltura = (v: Record<string, number>) => SOLIDOS[v.solido] !== 'cubo' && SOLIDOS[v.solido] !== 'esfera'

export const PARAMS: Record<ExpId, ParamDef[]> = {
  pendulo: [p('largo', 'Largo del hilo', 0.2, 3, 0.1, 1, 'm'), elegir('gravedad', 'Dónde', PLANETAS), p('amplitud', 'Ángulo inicial', 5, 60, 1, 20, '°')],
  tiro: [p('velocidad', 'Velocidad de salida', 5, 40, 1, 20, 'm/s'), p('angulo', 'Ángulo', 5, 85, 1, 45, '°'), elegir('gravedad', 'Dónde', PLANETAS)],
  resorte: [p('masa', 'Masa', 0.1, 5, 0.1, 1, 'kg'), p('k', 'Rigidez del resorte (k)', 5, 200, 5, 50, 'N/m'), p('amplitudCm', 'Lo que lo jalas', 1, 20, 1, 8, 'cm')],
  atomo: [p('z', 'Número atómico (Z)', 1, 20, 1, 6)],
  moleculas: [elegir('molecula', 'Molécula', MOL_IDS)],
  gases: [p('particulas', 'Partículas', 10, 200, 10, 60), p('temperatura', 'Temperatura', 100, 600, 10, 300, 'K'), p('volumen', 'Volumen', 1, 10, 0.5, 5, 'L')],
  celula: [elegir('tipo', 'Tipo de célula', TIPOS_CELULA)],
  adn: [p('pares', 'Pares de bases', 6, 30, 1, 12), p('gc', 'Proporción de G y C', 0, 100, 10, 50, '%'), p('secuencia', 'Secuencia n.º', 1, 20, 1, 1)],
  poblacion: [p('conejos', 'Conejos al inicio', 10, 120, 5, 60), p('zorros', 'Zorros al inicio', 2, 40, 1, 10), p('natalidad', 'Natalidad de los conejos', 0.3, 1.2, 0.05, 0.6)],
  superficies: [elegir('funcion', 'Función', FUNCIONES), p('a', 'a', 0.2, 2, 0.1, 1), p('b', 'b', 0.5, 3, 0.1, 1)],
  solidos: [
    elegir('solido', 'Sólido', SOLIDOS),
    p('medida', 'Lado o radio', 1, 10, 0.5, 3, 'cm'),
    { ...p('altura', 'Altura', 1, 20, 0.5, 6, 'cm'), visible: conAltura },
  ],
  trigonometria: [p('grados', 'Ángulo', 0, 360, 1, 30, '°')],
  sistemaSolar: [elegir('planeta', 'Planeta', PLANETAS_SOL, 2), p('diasPorSegundo', 'Días por segundo', 1, 200, 1, 30)],
  estaciones: [p('dia', 'Día del año', 1, 365, 1, 172), p('latitud', 'Latitud', -90, 90, 1, 19, '°'), p('inclinacion', 'Inclinación del eje', 0, 45, 0.5, 23.5, '°')],
  fasesLuna: [p('diaLunar', 'Día del ciclo lunar', 0, 29.5, 0.5, 7)],
  refraccion: [elegir('material', 'Material', MATERIALES, 1), p('anguloLuz', 'Ángulo de entrada', 0, 85, 1, 40, '°')],
  circuito: [p('voltaje', 'Voltaje de la pila', 1.5, 12, 0.5, 6, 'V'), p('resistencia', 'Resistencia de cada foco', 2, 50, 1, 12, 'Ω'), elegir('conexion', 'Conexión', CONEXIONES)],
  ph: [p('ph', 'pH', 0, 14, 0.5, 3)],
  estados: [p('temperaturaC', 'Temperatura', -60, 160, 1, 20, '°C')],
  mendel: [elegir('padre1', 'Planta 1', GENOTIPOS, 1), elegir('padre2', 'Planta 2', GENOTIPOS, 1)],
  seleccion: [elegir('tronco', 'Color de los troncos', TRONCOS, 1), p('generaciones', 'Generaciones', 0, 60, 1, 20), p('caza', 'Cuánto más cazan a las que se notan', 5, 50, 1, 20, '%')],
  probabilidad: [p('dados', 'Dados', 1, 3, 1, 2), p('tiradas', 'Tiradas', 10, 2000, 10, 200), p('ronda', 'Ronda n.º', 1, 20, 1, 1)],
  fractal: [p('niveles', 'Niveles', 1, 9, 1, 6), p('abertura', 'Ángulo de las ramas', 10, 60, 1, 30, '°'), p('reduccion', 'Largo de cada rama nueva', 50, 85, 1, 70, '%')],
  eclipses: [elegir('tipoEclipse', 'Eclipse', TIPOS_ECLIPSE), p('nodo', 'Distancia de la Luna al nodo', 0, 30, 0.5, 4, '°')],
  cicloAgua: [p('temperaturaAire', 'Temperatura del aire', -10, 40, 1, 25, '°C'), p('humedad', 'Humedad relativa', 10, 100, 1, 60, '%')],
  placas: [elegir('tipoPlaca', 'Tipo de límite', TIPOS_PLACA), p('cmAnio', 'Velocidad de la placa (por año)', 1, 15, 0.5, 5, 'cm'), p('millones', 'Tiempo (millones de años)', 1, 100, 1, 10)],
}

export const valoresPorDefecto = (id: ExpId): Record<string, number> =>
  Object.fromEntries(PARAMS[id].map((x) => [x.id, x.def]))

/* ─────────────── Datos de química ─────────────── */

const SIMBOLOS = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca']
const MASAS = [1.008, 4.0026, 6.94, 9.0122, 10.81, 12.011, 14.007, 15.999, 18.998, 20.18, 22.99, 24.305, 26.982, 28.085, 30.974, 32.06, 35.45, 39.948, 39.098, 40.078]
/** Neutrones del isótopo más común. */
const NEUTRONES = [0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20]

export function elemento(z: number) {
  const i = Math.min(20, Math.max(1, Math.round(z))) - 1
  const Z = i + 1
  // Modelo de Bohr simplificado (vale hasta el calcio): capas de 2, 8, 8 y 2.
  const capas: number[] = []
  let resto = Z
  for (const cupo of [2, 8, 8, 2]) {
    if (resto <= 0) break
    capas.push(Math.min(cupo, resto))
    resto -= cupo
  }
  const valencia = capas[capas.length - 1]
  const periodo = capas.length
  const grupo = periodo === 1 ? (Z === 1 ? 1 : 18) : valencia <= 2 ? valencia : valencia + 10
  return { Z, simbolo: SIMBOLOS[i], masa: MASAS[i], neutrones: NEUTRONES[i], capas, periodo, grupo }
}

const masaDe = (s: string) => MASAS[SIMBOLOS.indexOf(s)]

export interface Molecula {
  formula: string
  geometria: OpcionId
  /** Ángulo entre enlaces, o null si solo hay un enlace. */
  angulo: number | null
  atomos: { s: string; p: [number, number, number] }[]
  /** [átomo, átomo, orden del enlace]. */
  enlaces: [number, number, number][]
}

const rad = (g: number) => (g * Math.PI) / 180
const T = 1 / Math.sqrt(3)
// Amoníaco: cada N–H se abre φ desde el eje para que dos de ellos formen 107°.
const PHI_NH3 = Math.acos(Math.sqrt((1 + 2 * Math.cos(rad(107))) / 3))

export const MOLECULAS: Record<MolId, Molecula> = {
  agua: {
    formula: 'H₂O',
    geometria: 'angular',
    angulo: 104.5,
    atomos: [
      { s: 'O', p: [0, 0.25, 0] },
      { s: 'H', p: [-Math.sin(rad(52.25)), 0.25 - Math.cos(rad(52.25)), 0] },
      { s: 'H', p: [Math.sin(rad(52.25)), 0.25 - Math.cos(rad(52.25)), 0] },
    ],
    enlaces: [
      [0, 1, 1],
      [0, 2, 1],
    ],
  },
  co2: {
    formula: 'CO₂',
    geometria: 'lineal',
    angulo: 180,
    atomos: [
      { s: 'C', p: [0, 0, 0] },
      { s: 'O', p: [-1.2, 0, 0] },
      { s: 'O', p: [1.2, 0, 0] },
    ],
    enlaces: [
      [0, 1, 2],
      [0, 2, 2],
    ],
  },
  metano: {
    formula: 'CH₄',
    geometria: 'tetraedrica',
    angulo: 109.5,
    atomos: [
      { s: 'C', p: [0, 0, 0] },
      { s: 'H', p: [T, T, T] },
      { s: 'H', p: [T, -T, -T] },
      { s: 'H', p: [-T, T, -T] },
      { s: 'H', p: [-T, -T, T] },
    ],
    enlaces: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1],
      [0, 4, 1],
    ],
  },
  amoniaco: {
    formula: 'NH₃',
    geometria: 'piramidal',
    angulo: 107,
    atomos: [
      { s: 'N', p: [0, 0.3, 0] },
      ...[0, 1, 2].map((k) => ({
        s: 'H',
        p: [Math.sin(PHI_NH3) * Math.cos((k * 2 * Math.PI) / 3), 0.3 - Math.cos(PHI_NH3), Math.sin(PHI_NH3) * Math.sin((k * 2 * Math.PI) / 3)] as [number, number, number],
      })),
    ],
    enlaces: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1],
    ],
  },
  oxigeno: {
    formula: 'O₂',
    geometria: 'lineal',
    angulo: null,
    atomos: [
      { s: 'O', p: [-0.6, 0, 0] },
      { s: 'O', p: [0.6, 0, 0] },
    ],
    enlaces: [[0, 1, 2]],
  },
  etileno: {
    formula: 'C₂H₄',
    geometria: 'plana',
    angulo: 120,
    atomos: [
      { s: 'C', p: [-0.67, 0, 0] },
      { s: 'C', p: [0.67, 0, 0] },
      { s: 'H', p: [-1.17, 0.87, 0] },
      { s: 'H', p: [-1.17, -0.87, 0] },
      { s: 'H', p: [1.17, 0.87, 0] },
      { s: 'H', p: [1.17, -0.87, 0] },
    ],
    enlaces: [
      [0, 1, 2],
      [0, 2, 1],
      [0, 3, 1],
      [1, 4, 1],
      [1, 5, 1],
    ],
  },
}

export const masaMolar = (m: Molecula) => m.atomos.reduce((s, a) => s + masaDe(a.s), 0)

/** Cada partícula del recipiente cuenta como 0.01 mol. */
export const MOL_POR_PARTICULA = 0.01

/* ─────────────── Datos de biología ─────────────── */

export const ORGANELOS: Record<'animal' | 'vegetal', OrgId[]> = {
  animal: ['membrana', 'citoplasma', 'nucleo', 'mitocondria', 'ribosomas', 'reticulo', 'golgi', 'lisosoma'],
  vegetal: ['pared', 'membrana', 'citoplasma', 'nucleo', 'mitocondria', 'ribosomas', 'reticulo', 'golgi', 'vacuola', 'cloroplasto'],
}

/** Generador pseudoaleatorio con semilla: la misma secuencia n.º da las mismas bases. */
function azar(semilla: number) {
  let a = semilla >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const PAREJA: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' }

/** La hebra 5'→3' del ADN; la otra es su complementaria. */
export function cadenaAdn(v: Record<string, number>): string[] {
  const r = azar(v.secuencia * 7919 + 13)
  return Array.from({ length: v.pares }, () => {
    const gc = r() < v.gc / 100
    const primero = r() < 0.5
    return gc ? (primero ? 'G' : 'C') : primero ? 'A' : 'T'
  })
}

/** Depredador y presa (Lotka-Volterra): conejos x, zorros y, por mes. */
export const POB = { meses: 80, paso: 0.5, caza: 0.015, aprovecha: 0.01, muerte: 0.4 }

export function simularPoblacion(v: Record<string, number>) {
  let x = v.conejos
  let y = v.zorros
  const dx = (x: number, y: number) => v.natalidad * x - POB.caza * x * y
  const dy = (x: number, y: number) => POB.aprovecha * x * y - POB.muerte * y
  const h = 0.02
  const puntos: { t: number; x: number; y: number }[] = [{ t: 0, x, y }]
  const cada = Math.round(POB.paso / h)
  for (let i = 1; i <= POB.meses / h; i++) {
    // Runge-Kutta de orden 4: aguanta los ciclos sin que se inflen.
    const k1x = dx(x, y), k1y = dy(x, y)
    const k2x = dx(x + (h / 2) * k1x, y + (h / 2) * k1y), k2y = dy(x + (h / 2) * k1x, y + (h / 2) * k1y)
    const k3x = dx(x + (h / 2) * k2x, y + (h / 2) * k2y), k3y = dy(x + (h / 2) * k2x, y + (h / 2) * k2y)
    const k4x = dx(x + h * k3x, y + h * k3y), k4y = dy(x + h * k3x, y + h * k3y)
    x = Math.max(0, x + (h / 6) * (k1x + 2 * k2x + 2 * k3x + k4x))
    y = Math.max(0, y + (h / 6) * (k1y + 2 * k2y + 2 * k3y + k4y))
    if (i % cada === 0) puntos.push({ t: i * h, x, y })
  }
  return puntos
}

/* ─────────────── Datos de matemáticas ─────────────── */

export function alturaSuperficie(f: OpcionId, a: number, b: number, x: number, y: number) {
  switch (f) {
    case 'silla':
      return a * (x * x - y * y) * 0.5
    case 'onda':
      return a * Math.sin(b * x) * Math.cos(b * y)
    case 'campana':
      return a * 2 * Math.exp(-b * (x * x + y * y))
    default:
      return a * (x * x + y * y) * 0.5
  }
}

const n = (v: number, d = 2) => v.toLocaleString(undefined, { maximumFractionDigits: d })

export function formulaSuperficie(f: OpcionId, a: number, b: number) {
  const A = n(a), B = n(b)
  switch (f) {
    case 'silla':
      return `z = ${n(a / 2)}·(x² − y²)`
    case 'onda':
      return `z = ${A}·sen(${B}x)·cos(${B}y)`
    case 'campana':
      return `z = ${n(a * 2)}·e^(−${B}(x² + y²))`
    default:
      return `z = ${n(a / 2)}·(x² + y²)`
  }
}

/* ─────────────── Las cuentas ─────────────── */

export interface Fila {
  clave: string
  es: string
  valor: string
}

const f = (clave: string, es: string, valor: string): Fila => ({ clave: `laboratorio.res.${clave}`, es, valor })

export function calcular(id: ExpId, v: Record<string, number>, tx: TextosLab): Fila[] {
  switch (id) {
    case 'pendulo': {
      const g = GRAVEDAD[v.gravedad]
      const th = rad(v.amplitud)
      // Periodo con la corrección de amplitud (la fórmula simple vale para ángulos chicos).
      const T = 2 * Math.PI * Math.sqrt(v.largo / g) * (1 + (th * th) / 16 + (11 * th ** 4) / 3072)
      return [
        f('periodo', 'Periodo (ida y vuelta)', `${n(T)} s`),
        f('frecuencia', 'Oscilaciones por minuto', n(60 / T, 1)),
        f('vMax', 'Velocidad máxima', `${n(Math.sqrt(2 * g * v.largo * (1 - Math.cos(th))))} m/s`),
        f('gravedad', 'Gravedad', `${n(g)} m/s²`),
      ]
    }
    case 'tiro': {
      const g = GRAVEDAD[v.gravedad]
      const s = Math.sin(rad(v.angulo))
      return [
        f('alcance', 'Alcance', `${n((v.velocidad ** 2 * Math.sin(rad(2 * v.angulo))) / g, 1)} m`),
        f('alturaMax', 'Altura máxima', `${n((v.velocidad * s) ** 2 / (2 * g), 1)} m`),
        f('tiempo', 'Tiempo de vuelo', `${n((2 * v.velocidad * s) / g)} s`),
        f('gravedad', 'Gravedad', `${n(g)} m/s²`),
      ]
    }
    case 'resorte': {
      const A = v.amplitudCm / 100
      const T = 2 * Math.PI * Math.sqrt(v.masa / v.k)
      return [
        f('reposo', 'Cuánto se estira con el peso', `${n(((v.masa * 9.81) / v.k) * 100, 1)} cm`),
        f('periodo', 'Periodo (ida y vuelta)', `${n(T)} s`),
        f('vMax', 'Velocidad máxima', `${n(A * Math.sqrt(v.k / v.masa))} m/s`),
        f('energia', 'Energía guardada al jalarlo', `${n(0.5 * v.k * A * A, 3)} J`),
      ]
    }
    case 'atomo': {
      const e = elemento(v.z)
      return [
        f('elemento', 'Elemento', `${tx.elementos[e.Z - 1]} (${e.simbolo})`),
        f('particulas', 'Protones · neutrones · electrones', `${e.Z} · ${e.neutrones} · ${e.Z}`),
        f('capas', 'Electrones por capa', e.capas.join(' · ')),
        f('masaAtomica', 'Masa atómica', `${n(e.masa, 3)} u`),
        f('grupoPeriodo', 'Grupo · periodo', `${e.grupo} · ${e.periodo}`),
      ]
    }
    case 'moleculas': {
      const m = MOLECULAS[MOL_IDS[v.molecula]]
      return [
        f('formula', 'Fórmula', m.formula),
        f('masaMolar', 'Masa molar', `${n(masaMolar(m))} g/mol`),
        f('geometria', 'Forma', tx.opciones[m.geometria]),
        f('anguloEnlace', 'Ángulo entre enlaces', m.angulo === null ? '—' : `${n(m.angulo, 1)}°`),
      ]
    }
    case 'gases': {
      const mol = v.particulas * MOL_POR_PARTICULA
      const P = (mol * 0.082057 * v.temperatura) / v.volumen
      return [
        f('presion', 'Presión', `${n(P)} atm · ${n(P * 101.325, 0)} kPa`),
        f('moles', 'Cantidad de gas', `${n(mol)} mol`),
        f('vMedia', 'Rapidez media de las moléculas (aire)', `${n(Math.sqrt((3 * 8.314 * v.temperatura) / 0.029), 0)} m/s`),
        f('celsius', 'Temperatura en °C', `${n(v.temperatura - 273.15, 0)} °C`),
      ]
    }
    case 'celula':
      return []
    case 'adn': {
      const hebra = cadenaAdn(v)
      const gc = hebra.filter((b) => b === 'G' || b === 'C').length
      return [
        f('hebra', 'Hebra 5′→3′', hebra.join('')),
        f('complementaria', 'Complementaria 3′→5′', hebra.map((b) => PAREJA[b]).join('')),
        f('puentes', 'Puentes de hidrógeno', n(gc * 3 + (hebra.length - gc) * 2, 0)),
        f('vueltas', 'Vueltas de la hélice', n(hebra.length / 10.5, 1)),
        f('longitud', 'Largo', `${n(hebra.length * 0.34)} nm`),
      ]
    }
    case 'poblacion': {
      const s = simularPoblacion(v)
      // Duración del ciclo: distancia media entre los picos de conejos.
      const picos = s.filter((q, i) => i > 0 && i < s.length - 1 && q.x > s[i - 1].x && q.x >= s[i + 1].x).map((q) => q.t)
      const ciclo = picos.length > 1 ? (picos[picos.length - 1] - picos[0]) / (picos.length - 1) : null
      return [
        f('maxConejos', 'Máximo de conejos', n(Math.max(...s.map((q) => q.x)), 0)),
        f('maxZorros', 'Máximo de zorros', n(Math.max(...s.map((q) => q.y)), 0)),
        f('equilibrio', 'Equilibrio (conejos · zorros)', `${n(POB.muerte / POB.aprovecha, 0)} · ${n(v.natalidad / POB.caza, 0)}`),
        f('ciclo', 'Duración de un ciclo', ciclo === null ? '—' : `${n(ciclo, 1)} m`),
      ]
    }
    case 'superficies': {
      const fn = FUNCIONES[v.funcion]
      let max = -Infinity
      let min = Infinity
      for (let i = 0; i <= 40; i++)
        for (let j = 0; j <= 40; j++) {
          const z = alturaSuperficie(fn, v.a, v.b, -2 + i / 10, -2 + j / 10)
          max = Math.max(max, z)
          min = Math.min(min, z)
        }
      return [
        f('formula', 'Fórmula', formulaSuperficie(fn, v.a, v.b)),
        f('centro', 'z en el centro (0, 0)', n(alturaSuperficie(fn, v.a, v.b, 0, 0))),
        f('maximo', 'Máximo entre −2 y 2', n(max)),
        f('minimo', 'Mínimo entre −2 y 2', n(min)),
      ]
    }
    case 'solidos': {
      const r = v.medida
      const h = v.altura
      const pi = Math.PI
      const [V, A, formula] = ((): [number, number, string] => {
        switch (SOLIDOS[v.solido]) {
          case 'cilindro':
            return [pi * r * r * h, 2 * pi * r * (r + h), 'V = π·r²·h']
          case 'cono':
            return [(pi * r * r * h) / 3, pi * r * (r + Math.hypot(r, h)), 'V = π·r²·h ÷ 3']
          case 'esfera':
            return [(4 / 3) * pi * r ** 3, 4 * pi * r * r, 'V = 4/3·π·r³']
          case 'piramide':
            return [(r * r * h) / 3, r * r + 2 * r * Math.hypot(r / 2, h), 'V = a²·h ÷ 3']
          default:
            return [r ** 3, 6 * r * r, 'V = a³']
        }
      })()
      return [
        f('formula', 'Fórmula', formula),
        f('volumen', 'Volumen', `${n(V, 1)} cm³ = ${n(V, 1)} mL`),
        f('area', 'Área de la superficie', `${n(A, 1)} cm²`),
      ]
    }
    case 'trigonometria': {
      const a = rad(v.grados)
      const c = Math.cos(a)
      const s = Math.sin(a)
      const cero = (x: number) => (Math.abs(x) < 1e-9 ? 0 : x)
      const cuadrante = v.grados % 90 === 0 ? '—' : ['I', 'II', 'III', 'IV'][Math.floor(v.grados / 90) % 4]
      return [
        f('radianes', 'Radianes', `${n(a, 3)} = ${n(v.grados / 180, 3)}π`),
        f('sen', 'Seno (altura)', n(cero(s), 3)),
        f('cos', 'Coseno (ancho)', n(cero(c), 3)),
        f('tan', 'Tangente', Math.abs(c) < 1e-9 ? '∞' : n(cero(s / c), 3)),
        f('cuadrante', 'Cuadrante', cuadrante),
      ]
    }
    case 'sistemaSolar': {
      const d = DATOS_PLANETAS[v.planeta]
      const km = d.ua * 149.6
      const anios = d.dias / 365.26
      return [
        f('distanciaSol', 'Distancia al Sol (UA · millones de km)', `${n(d.ua, 3)} · ${n(km, 0)}`),
        f('anio', 'Un año dura', `${n(d.dias, 0)} d · ${n(anios, 2)} × ${tx.opciones.tierra}`),
        f('vOrbital', 'Velocidad alrededor del Sol', `${n((2 * Math.PI * km * 1e6) / (d.dias * 86400), 1)} km/s`),
        f('gravedad', 'Gravedad', `${n(d.g)} m/s²`),
        f('lunas', 'Lunas conocidas', n(d.lunas, 0)),
        f('kepler', 'Kepler: años² ÷ UA³', n((anios * anios) / d.ua ** 3, 3)),
      ]
    }
    case 'estaciones': {
      const decl = declinacion(v.dia, v.inclinacion)
      const e = estacionNorte(v.dia)
      return [
        f('estacion', 'Estación (norte · sur)', `${tx.opciones[ESTACIONES[e]]} · ${tx.opciones[ESTACIONES[(e + 2) % 4]]}`),
        f('horasLuz', 'Horas de luz', `${n(horasDeLuz(v.latitud, decl), 1)} h`),
        f('alturaSol', 'Altura del Sol a mediodía', `${n(Math.max(0, 90 - Math.abs(v.latitud - decl)), 1)}°`),
        f('declinacion', 'Latitud donde el Sol cae a plomo', `${n(decl, 1)}°`),
      ]
    }
    case 'fasesLuna': {
      const d = v.diaLunar
      const fase = FASES[Math.round((d / MES_LUNAR) * 8) % 8]
      return [
        f('fase', 'Fase', tx.opciones[fase]),
        f('iluminada', 'Parte iluminada', `${n(((1 - Math.cos((2 * Math.PI * d) / MES_LUNAR)) / 2) * 100, 0)} %`),
        f('faltaLlena', 'Días para la luna llena', n((MES_LUNAR / 2 - d + MES_LUNAR) % MES_LUNAR, 1)),
      ]
    }
    case 'placas': {
      const km = v.cmAnio * v.millones * 10
      return [
        f('recorrido', 'Lo que se mueve', `${n(km, 0)} km`),
        f('seForma', 'Qué se forma', tx.opciones[FORMA_PLACA[v.tipoPlaca]]),
        f('ejemplo', 'Ejemplo', tx.opciones[EJEMPLO_PLACA[v.tipoPlaca]]),
        f('unas', 'Comparado con tus uñas (≈ 4 cm/año)', `×${n(v.cmAnio / 4, 2)}`),
      ]
    }
    case 'refraccion': {
      const ni = INDICE[v.material]
      const dentro = Math.asin(Math.sin(rad(v.anguloLuz)) / ni)
      return [
        f('indice', 'Índice de refracción (n)', n(ni, 3)),
        f('anguloDentro', 'Ángulo dentro del material', `${n((dentro * 180) / Math.PI, 1)}°`),
        f('vLuz', 'Velocidad de la luz ahí', `${n(299792 / ni, 0)} km/s`),
        f('critico', 'Ángulo límite al salir (reflexión total)', `${n((Math.asin(1 / ni) * 180) / Math.PI, 1)}°`),
      ]
    }
    case 'circuito': {
      const c = circuito(v)
      return [
        f('resistenciaTotal', 'Resistencia total', `${n(c.rTotal, 1)} Ω`),
        f('corriente', 'Corriente de la pila', `${n(c.i)} A`),
        f('corrienteFoco', 'Corriente de cada foco', `${n(c.iFoco)} A`),
        f('potencia', 'Potencia de cada foco', `${n(c.potencia)} W`),
      ]
    }
    case 'ph': {
      const tipo: OpcionId = v.ph < 7 ? 'acido' : v.ph > 7 ? 'basico' : 'neutro'
      return [
        f('tipoPh', 'Es', tx.opciones[tipo]),
        f('hidronio', 'Iones H₃O⁺ (mol/L)', `10^−${n(v.ph, 1)}`),
        f('frenteAgua', 'Iones H₃O⁺ frente al agua pura', `×${n(10 ** (7 - v.ph), v.ph > 7 ? 7 : 0)}`),
        f('ejemploPh', 'Algo con ese pH', tx.opciones[ejemploPh(v.ph)]),
      ]
    }
    case 'estados': {
      const c = v.temperaturaC
      const e = estadoAgua(c)
      return [
        f('estado', 'Estado del agua', tx.opciones[ESTADOS[e]]),
        f('kelvin', 'En kelvin', `${n(c + 273.15, 0)} K`),
        f('vMoleculas', 'Rapidez media de las moléculas', `${n(Math.sqrt((3 * 8.314 * (c + 273.15)) / 0.018), 0)} m/s`),
        f('siguiente', 'Para el siguiente cambio de estado', e === 2 ? '—' : `+${n((e === 0 ? 0 : 100) - c, 0)} °C`),
      ]
    }
    case 'mendel': {
      const hijos = punnett(v)
      const pct = (k: number) => `${(hijos.filter((h) => h === k).length / 4) * 100} %`
      const moradas = (hijos.filter((h) => h > 0).length / 4) * 100
      return [
        f('cruza', 'Cruza', `${GENOTIPOS[v.padre1]} × ${GENOTIPOS[v.padre2]}`),
        f('genotipos', 'Hijos AA · Aa · aa', `${pct(2)} · ${pct(1)} · ${pct(0)}`),
        f('fenotipo', 'Flores moradas · blancas', `${moradas} % · ${100 - moradas} %`),
      ]
    }
    case 'seleccion': {
      const serie = polillas(v)
      const fin = serie[serie.length - 1]
      const claro = TRONCOS[v.tronco] === 'troncoClaro'
      return [
        f('oscuras', 'Polillas oscuras', `${n(fin * 100, 1)} %`),
        f('claras', 'Polillas claras', `${n((1 - fin) * 100, 1)} %`),
        f('sobreviven', 'Sobreviven por generación (claras · oscuras)', claro ? `100 % · ${100 - v.caza} %` : `${100 - v.caza} % · 100 %`),
      ]
    }
    case 'probabilidad': {
      const { cuenta, promedio } = tirarDados(v)
      const teoria = teoriaDados(v.dados)
      const moda = teoria.indexOf(Math.max(...teoria))
      return [
        f('masProbable', 'Suma más probable', n(moda, 0)),
        f('probTeorica', 'Su probabilidad (teoría · obtenida)', `${n(teoria[moda] * 100, 1)} % · ${n((cuenta[moda] / v.tiradas) * 100, 1)} %`),
        f('promedio', 'Promedio (obtenido · esperado)', `${n(promedio)} · ${n(v.dados * 3.5, 1)}`),
      ]
    }
    case 'fractal': {
      const r = v.reduccion / 100
      const largo = Array.from({ length: v.niveles }, (_, k) => (2 * r) ** k).reduce((a, b) => a + b, 0)
      return [
        f('ramas', 'Ramas', n(2 ** v.niveles - 1, 0)),
        f('puntas', 'Puntas', n(2 ** (v.niveles - 1), 0)),
        f('largoTotal', 'Largo total (tronco = 1)', n(largo, 1)),
      ]
    }
    case 'eclipses': {
      const solar = TIPOS_ECLIPSE[v.tipoEclipse] === 'solar'
      const e = eclipse(v)
      const km = Math.asin(Math.sin(rad(INCL_LUNA)) * Math.sin(rad(v.nodo))) * 384400
      return [
        f('queSeVe', 'Qué se ve', tx.opciones[e]),
        f('alturaLuna', 'La Luna sobre el plano de la Tierra', `${n(km, 0)} km`),
        f('quienLoVe', 'Quién lo ve', e === 'ninguno' ? '—' : tx.opciones[solar ? 'franja' : 'mitadNoche']),
        f('duracionMax', 'Lo más que dura la fase total', solar ? '7 min 32 s' : '1 h 46 min'),
      ]
    }
    case 'cicloAgua': {
      const c = v.temperaturaAire
      const e = (presionSaturada(c) * v.humedad) / 100
      const rocio = puntoRocio(c, v.humedad)
      return [
        f('vapor', 'Agua en el aire', `${n((216.7 * e) / (c + 273.15), 1)} g/m³`),
        f('presionVapor', 'Presión del vapor', `${n(e, 1)} hPa`),
        f('rocio', 'Punto de rocío', `${n(rocio, 1)} °C`),
        f('baseNube', 'Altura a la que nacen las nubes', `${n(Math.max(0, 125 * (c - rocio)), 0)} m`),
      ]
    }
  }
}
