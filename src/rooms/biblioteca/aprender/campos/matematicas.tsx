import { abrirAppOPlantilla } from '../../../../core/abrirApp'
import { AprenderTab } from '../../../computo/aprender/AprenderTab'

/**
 * Matemáticas en la Biblioteca: la pestaña Aprender de Cómputo tal cual (corrige
 * con su motor y pinta con KaTeX). «Probar en la herramienta» abre la
 * calculadora en su cuarto. Mismo ámbito (`computo`): el progreso es uno solo.
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  return <AprenderTab leccionInicial={leccion} onHerramienta={(seccion) => abrirAppOPlantilla('computo', seccion)} />
}
