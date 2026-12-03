import { abrirApp } from '../../../core/abrirApp'
import { clickTut, esperarTut } from '../../../core/tutorial/dom'
import type { CuerpoTutorial, TextoTut } from '../../../core/tutorial/tipos'

const T = (clave: string, es: string): TextoTut => ({ clave, es })

/**
 * «Lo esencial» de los cuartos que son solo la pestaña Aprender (Laboratorio,
 * Museo, Taller): qué se aprende ahí, el avance, las unidades con su guía y una
 * lección por dentro. El primer y el último paso son del cuarto; los del
 * medio dicen lo mismo en todos y reutilizan los textos de Cómputo y Arte.
 */
export function cuerpoAprender(
  plantillaId: string,
  intro: [TextoTut, TextoTut],
  leccion: [TextoTut, TextoTut],
  /** La pestaña, en los cuartos donde Aprender no es la única (Biblioteca). */
  seccion?: string,
  /** El campo que se abre, donde Aprender empieza por elegirlo (la cuadrícula de la Biblioteca). */
  campo?: string,
  /** Qué se pulsa para llegar a Aprender con el cuarto ya abierto (por defecto, su pestaña). */
  pulsar: string[] = seccion ? [`${plantillaId}.tab.${seccion}`] : [],
): CuerpoTutorial {
  return {
    preparar: () => {
      abrirApp(plantillaId, seccion, campo)
    },
    pasos: [
      { titulo: intro[0], texto: intro[1] },
      {
        sel: 'aprender.ruta.avance',
        titulo: T('tut.app-computo--aprender.2.titulo', 'Tu avance'),
        texto: T(
          'tut.app-computo--aprender.2.texto',
          '«Continuar» abre la siguiente lección sin aprobar. Lo que apruebas vuelve después en el «Repaso de hoy», cada vez más espaciado, para que no se olvide.',
        ),
        alEntrar: async () => {
          // Con el cuarto ya abierto en otra pestaña, `abrirApp` no lo remonta: se pulsa la pestaña.
          for (const sel of pulsar) if (await esperarTut(sel, 2000)) clickTut(sel)
          if (campo && (await esperarTut(`aprender.campo.${campo}`, 2000))) clickTut(`aprender.campo.${campo}`)
          await esperarTut('aprender.ruta.avance', 4000)
        },
      },
      {
        sel: 'aprender.ruta.unidad',
        titulo: T('tut.app-arte--aprender.3.titulo', 'Unidades y guías'),
        texto: T(
          'tut.app-arte--aprender.3.texto',
          'Cada unidad se despliega con sus lecciones y su guía: de qué va, los errores más comunes y cómo estudiarla.',
        ),
      },
      { titulo: leccion[0], texto: leccion[1] },
    ],
  }
}
