import { useState } from 'react'
import { intencionApp } from '../../core/state/intencionApp'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { COLOR } from './costosIA'
import { Catalogo } from './maquinas/Catalogo'
import { Constructor } from './maquinas/Constructor'
import { nuevoId, type Diseno } from './maquinas/modelo'
import { ListaRetos } from './maquinas/ListaRetos'
import { RETOS, retoPorId, type RetoId } from './maquinas/retos'
import { useTextosTaller } from './maquinas/textosI18n'

type Tab = 'maquinas' | 'retos' | 'crear'

const TABS: ItemPestana<Tab>[] = [
  { id: 'maquinas', icono: 'ajustes', labelEs: 'Máquinas' },
  { id: 'retos', icono: 'trofeo', labelEs: 'Retos' },
  { id: 'crear', icono: 'construir', labelEs: 'Crear' },
]

/**
 * El Taller: máquinas en 3D para entender cómo funcionan. «Máquinas» trae las
 * seis máquinas simples, mecanismos y vehículos animados y explicados; «Crear»
 * es el constructor para armar las tuyas con engranajes, cadenas, poleas,
 * ruedas, pistones y motores. «Retos» propone metas que se comprueban solas en
 * el constructor (`maquinas/retos.ts`). Gratis; lo guardado viaja con la cuenta.
 * La ruta de oficios que vivía aquí se estudia desde Biblioteca · Aprender (`rooms/taller/aprender/`, ámbito `taller`).
 */
export function TallerApp() {
  // La intención se lee UNA vez (caduca a los 15 s): `abrirApp('taller', 'crear')`.
  const [tab, setTab] = useState<Tab>(() => {
    const s = intencionApp('taller')?.seccion
    return TABS.some((x) => x.id === s) ? (s as Tab) : 'maquinas'
  })
  const [plegado, setPlegado] = useState(false)
  const tx = useTextosTaller()
  // Lo que se manda a la pestaña Crear (una máquina o un reto); la clave remonta el constructor.
  const [aConstruir, setAConstruir] = useState<{ d: Diseno; n: number; reto?: RetoId } | null>(null)

  const construir = (d: Diseno, reto?: RetoId) => {
    setAConstruir((x) => ({ d, n: (x?.n ?? 0) + 1, reto }))
    setTab('crear')
  }
  const empezarReto = (id: RetoId) =>
    construir({ ...structuredClone(retoPorId(id).inicial), id: nuevoId(), nombre: tx.retos[id].titulo }, id)
  /** Tras superar uno, el siguiente de la lista; después del último, vuelve a la lista. */
  const siguienteReto = (id: RetoId) => {
    const sig = RETOS[RETOS.findIndex((r) => r.id === id) + 1]
    if (sig) empezarReto(sig.id)
    else setTab('retos')
  }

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
        <Catalogo onAbrirConstructor={(d) => construir({ ...structuredClone(d), id: nuevoId() })} />
      )}
      {!plegado && tab === 'retos' && <ListaRetos onEmpezar={empezarReto} />}
      {/* Montado aunque no se vea, para no perder lo que se está armando al ir a ver una máquina. */}
      <div hidden={plegado || tab !== 'crear'}>
        <Constructor
          key={aConstruir?.n ?? 0}
          inicial={aConstruir?.d ?? null}
          reto={aConstruir?.reto ?? null}
          onSiguienteReto={siguienteReto}
          visible={!plegado && tab === 'crear'}
        />
      </div>
    </div>
  )
}
