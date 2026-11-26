import type { Ruta } from '../../../core/aprendizaje/tipos'

/**
 * La ruta de matemáticas de Cómputo: solo estructura e ids. Los títulos y la
 * teoría están en `contenido.ts` (y sus traducciones); los ejercicios, en
 * `generadores/`. `herramienta` es la sección de `destinoInicial()` donde se
 * practica con la calculadora de verdad.
 */
export const RUTA_MATEMATICAS: Ruta = {
  ambito: 'computo',
  pilarId: 'matematicas',
  unidades: [
    {
      // Sin herramienta: la calculadora es justo lo que aquí no se usa.
      id: 'mental',
      temaPilar: 'mat-algebra',
      lecciones: [
        { id: 'men-sumas', generadores: ['sumaResta'] },
        { id: 'men-tablas', generadores: ['tablas'] },
        { id: 'men-trucos', generadores: ['trucos'] },
        { id: 'men-porcentajes', generadores: ['porcentajeMental'] },
      ],
    },
    {
      id: 'aritmetica',
      temaPilar: 'mat-algebra',
      lecciones: [
        { id: 'ari-jerarquia', generadores: ['jerarquia'], herramienta: 'calculadora' },
        { id: 'ari-divisibilidad', generadores: ['mcd', 'mcm', 'mayorPrimo'], herramienta: 'calculadora' },
        { id: 'ari-potencias', generadores: ['potencias'], herramienta: 'calculadora' },
        { id: 'ari-cientifica', generadores: ['cientifica'], herramienta: 'calculadora' },
      ],
    },
    {
      id: 'fracciones',
      temaPilar: 'mat-algebra',
      lecciones: [
        { id: 'fra-fracciones', generadores: ['simplificar', 'operarFracciones'], herramienta: 'calculadora' },
        { id: 'fra-decimales', generadores: ['aDecimal', 'multDecimales'], herramienta: 'calculadora' },
        { id: 'fra-porcentajes', generadores: ['porcentaje'], herramienta: 'propina' },
        { id: 'fra-regla3', generadores: ['reglaTres'], herramienta: 'regla3' },
      ],
    },
    {
      id: 'algebra',
      temaPilar: 'mat-algebra',
      lecciones: [
        { id: 'alg-expresiones', generadores: ['valorNumerico', 'semejantes', 'factorizar'], herramienta: 'calculadora' },
        { id: 'alg-lineales', generadores: ['lineal'], herramienta: 'calculadora' },
        { id: 'alg-cuadraticas', generadores: ['cuadratica'], herramienta: 'grafica' },
        { id: 'alg-sistemas', generadores: ['sistema'], herramienta: 'sistemas' },
        { id: 'alg-desigualdades', generadores: ['desigualdad'], herramienta: 'grafica' },
      ],
    },
    {
      id: 'funciones',
      temaPilar: 'mat-analisis',
      lecciones: [
        { id: 'fun-concepto', generadores: ['evaluar', 'dominio'], herramienta: 'grafica' },
        { id: 'fun-lineales', generadores: ['pendiente'], herramienta: 'grafica' },
        { id: 'fun-cuadraticas', generadores: ['vertice'], herramienta: 'grafica' },
        { id: 'fun-exponenciales', generadores: ['exponencial'], herramienta: 'grafica' },
        { id: 'fun-trigonometricas', generadores: ['trigonometricas'], herramienta: 'grafica' },
      ],
    },
    {
      id: 'geometria',
      temaPilar: 'mat-geometria',
      lecciones: [
        { id: 'geo-angulos', generadores: ['angulos'], herramienta: 'calculadora' },
        { id: 'geo-areas', generadores: ['areas'], herramienta: 'calculadora' },
        { id: 'geo-pitagoras', generadores: ['pitagoras'], herramienta: 'calculadora' },
        { id: 'geo-volumenes', generadores: ['volumenes'], herramienta: 'calculadora' },
        { id: 'geo-trigonometria', generadores: ['trigTriangulo'], herramienta: 'calculadora' },
      ],
    },
    {
      id: 'probabilidad',
      temaPilar: 'mat-prob',
      lecciones: [
        { id: 'pro-centrales', generadores: ['centrales'], temaPilar: 'mat-stats', herramienta: 'hojas' },
        { id: 'pro-simple', generadores: ['probabilidad'], herramienta: 'calculadora' },
        { id: 'pro-combinatoria', generadores: ['combinatoria'], temaPilar: 'mat-discreta', herramienta: 'calculadora' },
        { id: 'pro-normal', generadores: ['normal'], temaPilar: 'mat-stats', herramienta: 'hojas' },
      ],
    },
    {
      id: 'calculo',
      temaPilar: 'mat-analisis',
      lecciones: [
        { id: 'cal-limites', generadores: ['limite'], herramienta: 'grafica' },
        { id: 'cal-derivadas', generadores: ['derivada'], herramienta: 'grafica' },
        { id: 'cal-reglas', generadores: ['reglas'], herramienta: 'grafica' },
        { id: 'cal-integrales', generadores: ['integral'], herramienta: 'grafica' },
        { id: 'cal-aplicaciones', generadores: ['aplicaciones'], herramienta: 'grafica' },
      ],
    },
    {
      id: 'lineal',
      temaPilar: 'mat-algebra',
      lecciones: [
        { id: 'lin-vectores', generadores: ['vectores'], herramienta: 'matrices' },
        { id: 'lin-matrices', generadores: ['matrices'], herramienta: 'matrices' },
        { id: 'lin-determinantes', generadores: ['determinante'], herramienta: 'matrices' },
        { id: 'lin-sistemas', generadores: ['sistemaMatricial'], herramienta: 'sistemas' },
      ],
    },
    {
      id: 'logica',
      temaPilar: 'mat-log-formal',
      lecciones: [
        { id: 'log-proposiciones', generadores: ['proposiciones'] },
        { id: 'log-conjuntos', generadores: ['conjuntos'], temaPilar: 'mat-discreta' },
        { id: 'log-bases', generadores: ['bases'], temaPilar: 'mat-log-comput', herramienta: 'bases' },
        { id: 'log-induccion', generadores: ['induccion'], temaPilar: 'mat-discreta' },
      ],
    },
  ],
}

export const todasLasLecciones = () => RUTA_MATEMATICAS.unidades.flatMap((u) => u.lecciones.map((l) => ({ ...l, unidad: u })))
