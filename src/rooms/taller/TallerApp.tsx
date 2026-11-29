import { useState } from 'react'
import { intencionApp } from '../../core/state/intencionApp'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { COLOR } from './costosIA'
import { Catalogo } from './maquinas/Catalogo'
import { Constructor } from './maquinas/Constructor'
import { nuevoId, type Diseno } from './maquinas/modelo'

type Tab = 'maquinas' | 'crear'

const TABS: ItemPestana<Tab>[] = [
  { id: 'maquinas', icono: 'ajustes', labelEs: 'Máquinas' },
  { id: 'crear', icono: 'construir', labelEs: 'Crear' },
]

/**
 * El Taller: máquinas en 3D para entender cómo funcionan. «Máquinas» trae las
 * seis máquinas simples, mecanismos y vehículos animados y explicados; «Crear»
 * es el constructor para armar las tuyas con engranajes, cadenas, poleas,
 * ruedas, pistones y motores. Todo local y gratis. La ruta de oficios que vivía
 * aquí se estudia desde Biblioteca · Aprender (`rooms/taller/aprender/`, ámbito `taller`).
 */
export function TallerApp() {
  // La intención se lee UNA vez (caduca a los 15 s): `abrirApp('taller', 'crear')`.
  const [tab, setTab] = useState<Tab>(() => {
    const s = intencionApp('taller')?.seccion
    return TABS.some((x) => x.id === s) ? (s as Tab) : 'maquinas'
  })
  const [plegado, setPlegado] = useState(false)
  // Lo que «Modificarla en el constructor» manda a la pestaña Crear; la clave remonta el constructor.
  const [aConstruir, setAConstruir] = useState<{ d: Diseno; n: number } | null>(null)

  return (
    <div className="space-y-3">
      <div className="mx-auto w-full max-w-3xl">
        <PestanasCarpeta
          items={TABS}
          activo={tab}
          onCambio={setTab}
          prefijoClave="taller.tab"
          color={COLOR}
          variante="raiz"
          plegado={plegado}
          onAlternarPliegue={() => setPlegado((v) => !v)}
        />
      </div>
      {!plegado && tab === 'maquinas' && (
        <Catalogo
          onAbrirConstructor={(d) => {
            setAConstruir((x) => ({ d: { ...structuredClone(d), id: nuevoId() }, n: (x?.n ?? 0) + 1 }))
            setTab('crear')
          }}
        />
      )}
      {/* Montado aunque no se vea, para no perder lo que se está armando al ir a ver una máquina. */}
      <div hidden={plegado || tab !== 'crear'}>
        <Constructor key={aConstruir?.n ?? 0} inicial={aConstruir?.d ?? null} visible={!plegado && tab === 'crear'} />
      </div>
    </div>
  )
}
