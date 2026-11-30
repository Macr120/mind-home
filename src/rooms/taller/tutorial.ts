/**
 * ESENCIAL del Taller: corre en la casa real y no crea datos. Recorre el
 * catálogo de máquinas y el constructor pulsando sus pestañas.
 */
import { abrirApp } from '../../core/abrirApp'
import { clickTut, esperarTut } from '../../core/tutorial/dom'
import type { CuerpoTutorial, TextoTut } from '../../core/tutorial/tipos'

const T = (clave: string, es: string): TextoTut => ({ clave, es })

const aPestana = (tab: string, ancla: string) => async () => {
  if (clickTut(`taller.tab.${tab}`)) await esperarTut(ancla, 3000)
}

export const cuerpoEsencial: CuerpoTutorial = {
  preparar: () => {
    abrirApp('taller')
  },
  pasos: [
    {
      titulo: T('tut.app-taller--esencial.1.titulo', 'Tu taller de máquinas'),
      texto: T(
        'tut.app-taller--esencial.1.texto',
        'Aquí ves por dentro cómo funcionan las máquinas: todo en 3D, se mueve y se gira con el dedo. Es local y gratis.',
      ),
    },
    {
      sel: 'taller.catalogo',
      titulo: T('tut.app-taller--esencial.2.titulo', 'Las máquinas'),
      texto: T(
        'tut.app-taller--esencial.2.texto',
        'Palanca, plano inclinado, poleas, rueda y eje, tornillo y cuña, con controles para cambiar sus números; y engranajes, bandas, pistón, leva, bicicleta y moto. Toca una para ver cómo funciona y dónde la ves en la vida diaria.',
      ),
      alEntrar: aPestana('maquinas', 'taller.catalogo'),
    },
    {
      sel: 'taller.retos',
      titulo: T('tut.app-taller--esencial.retos.titulo', 'Retos'),
      texto: T(
        'tut.app-taller--esencial.retos.texto',
        'Diez retos de menos a más: cada uno trae una máquina a medio armar y una meta, como hacer que algo gire 12 veces más lento. Se comprueba solo mientras armas y, al lograrlo, te explica la idea.',
      ),
      alEntrar: aPestana('retos', 'taller.retos'),
    },
    {
      sel: 'taller.paleta',
      titulo: T('tut.app-taller--esencial.3.titulo', 'Crear'),
      texto: T(
        'tut.app-taller--esencial.3.texto',
        'Elige una pieza y toca el tablero para ponerla; sobre otra pieza, se monta en su mismo eje. Los engranajes se acomodan solos para engranar, y las catarinas y poleas se unen con cadena o banda.',
      ),
      alEntrar: aPestana('crear', 'taller.paleta'),
    },
    {
      sel: 'taller.escena',
      titulo: T('tut.app-taller--esencial.4.titulo', 'Mira cómo se mueve'),
      texto: T(
        'tut.app-taller--esencial.4.texto',
        'Con un motor o una manivela, todo el tren gira: cada pieza dice sus vueltas por minuto, su sentido y cuánta fuerza gana. Si algo se traba, se pinta de rojo. Guarda tus máquinas en «Mis máquinas».',
      ),
    },
  ],
}
