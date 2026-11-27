import { AprenderFilosofia } from '../../../ideas/filosofia/AprenderFilosofia'

/** Filosofía en la Biblioteca: la ruta de Ideas tal cual. Mismo ámbito (`ideas`). */
export default function Aprender({ leccion }: { leccion?: string }) {
  return <AprenderFilosofia leccionInicial={leccion} />
}
