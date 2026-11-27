import { AprenderLengua } from '../../../idiomas/lengua/AprenderLengua'

/** Lengua y literatura en la Biblioteca: la ruta de Idiomas tal cual. Mismo ámbito (`idiomas`). */
export default function Aprender({ leccion }: { leccion?: string }) {
  return <AprenderLengua leccionInicial={leccion} />
}
