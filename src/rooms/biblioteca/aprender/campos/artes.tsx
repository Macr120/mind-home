import { abrirAppOPlantilla } from '../../../../core/abrirApp'
import { AprenderArte } from '../../../arte/aprender/AprenderArte'

/**
 * Artes en la Biblioteca: la ruta de Arte tal cual. «Dibujar con esta guía» crea
 * el dibujo y lo abre en el editor del cuarto Arte. Mismo ámbito (`arte`).
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  return <AprenderArte leccionInicial={leccion} onAbrirDibujo={(id) => abrirAppOPlantilla('arte', undefined, `dibujo:${id}`)} />
}
