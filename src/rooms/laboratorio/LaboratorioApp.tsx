import { useState } from 'react'
import { intencionApp } from '../../core/state/intencionApp'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { COLOR } from './costosIA'
import type { Ciencia } from './experimentos/experimentos'
import { Mesa } from './experimentos/Mesa'

const TABS: ItemPestana<Ciencia>[] = [
  { id: 'fisica', icono: 'energia', labelEs: 'Física' },
  { id: 'quimica', icono: 'atomo', labelEs: 'Química' },
  { id: 'biologia', icono: 'rama', labelEs: 'Biología' },
  { id: 'matematicas', icono: 'sigma', labelEs: 'Matemáticas' },
  { id: 'tierra', icono: 'planeta', labelEs: 'Tierra y espacio' },
]

/**
 * El Laboratorio: experimentos científicos en 3D de física, química, biología,
 * matemáticas y Tierra y espacio, con controles, números en vivo y explicación. Todo local y gratis.
 * La ruta de ciencias naturales que vivía aquí se estudia desde Biblioteca · Aprender
 * (`rooms/laboratorio/aprender/`, ámbito `laboratorio`).
 */
export function LaboratorioApp() {
  // La intención se lee UNA vez (caduca a los 15 s): `abrirApp('laboratorio', 'quimica')`.
  const [tab, setTab] = useState<Ciencia>(() => {
    const s = intencionApp('laboratorio')?.seccion
    return TABS.some((x) => x.id === s) ? (s as Ciencia) : 'fisica'
  })
  const [plegado, setPlegado] = useState(false)

  return (
    <div className="space-y-3">
      <div className="mx-auto w-full max-w-3xl">
        <PestanasCarpeta
          items={TABS}
          activo={tab}
          onCambio={setTab}
          prefijoClave="laboratorio.tab"
          color={COLOR}
          variante="raiz"
          plegado={plegado}
          onAlternarPliegue={() => setPlegado((v) => !v)}
        />
      </div>
      {!plegado && <Mesa key={tab} ciencia={tab} />}
    </div>
  )
}
