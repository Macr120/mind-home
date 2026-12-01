import { useState } from 'react'
import type { AreaCasa, TecnicoCasa } from '../../core/data/db'
import { tecnicosCasaRepo } from '../../core/data/repository'
import { useT } from '../../core/i18n/useT'
import { Icono } from '../../core/ui/iconos/Icono'
import { borrarTecnico } from './acciones'
import { AREAS, COLOR, getArea, nuevoId } from './constantes'
import {
  AccionIcono,
  BotonBorrar,
  BotonPrimario,
  Campo,
  Formulario,
  INPUT,
  SelectorArea,
  TARJETA,
  Tile,
} from './ui'

function FormularioTecnico({ inicial, onListo }: { inicial?: TecnicoCasa; onListo: () => void }) {
  const t = useT()
  const [area, setArea] = useState<AreaCasa>(inicial?.area ?? 'plomeria')
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [telefono, setTelefono] = useState(inicial?.telefono ?? '')
  const [correo, setCorreo] = useState(inicial?.correo ?? '')
  const [notas, setNotas] = useState(inicial?.notas ?? '')

  const guardar = async () => {
    if (!nombre.trim()) return
    const datos: Omit<TecnicoCasa, 'id'> = {
      tecnicoId: inicial?.tecnicoId ?? nuevoId('tt'),
      nombre: nombre.trim(),
      area,
      telefono: telefono.trim() || undefined,
      correo: correo.trim() || undefined,
      notas: notas.trim() || undefined,
      creadoEn: inicial?.creadoEn ?? new Date().toISOString(),
    }
    if (inicial?.id != null) await tecnicosCasaRepo.update(inicial.id, datos)
    else await tecnicosCasaRepo.add(datos)
    onListo()
  }

  return (
    <Formulario
      icono={inicial ? 'editar' : 'agregar'}
      titulo={inicial ? t('mant.tec.editar', 'Editar técnico') : t('mant.tec.nuevo', 'Nuevo técnico')}
      onGuardar={() => void guardar()}
      onCancelar={onListo}
    >
      <SelectorArea valor={area} onCambio={setArea} />
      <Campo etiqueta={t('garage.taller.nombre', 'Nombre *')}>
        <input className={INPUT} value={nombre} onChange={(e) => setNombre(e.target.value)} />
      </Campo>
      <div className="grid grid-cols-2 gap-2">
        <Campo etiqueta={t('garage.taller.telefono', 'Teléfono')}>
          <input type="tel" className={INPUT} value={telefono} onChange={(e) => setTelefono(e.target.value)} />
        </Campo>
        <Campo etiqueta={t('garage.taller.correo', 'Correo')}>
          <input type="email" className={INPUT} value={correo} onChange={(e) => setCorreo(e.target.value)} />
        </Campo>
      </div>
      <Campo etiqueta={t('garage.taller.notas', 'Notas')}>
        <textarea
          className={`${INPUT} min-h-[50px]`}
          value={notas}
          placeholder={t('mant.tec.notasPh', 'Horario, cuánto cobra la visita, si da factura…')}
          onChange={(e) => setNotas(e.target.value)}
        />
      </Campo>
    </Formulario>
  )
}

/** Libreta de técnicos de confianza, agrupada por especialidad. */
export function TecnicosTab({ tecnicos }: { tecnicos: TecnicoCasa[] }) {
  const t = useT()
  const [creando, setCreando] = useState(false)
  const [editando, setEditando] = useState<TecnicoCasa | null>(null)
  const [borrando, setBorrando] = useState<string | null>(null)

  if (creando || editando) {
    return (
      <FormularioTecnico
        inicial={editando ?? undefined}
        onListo={() => {
          setCreando(false)
          setEditando(null)
        }}
      />
    )
  }

  return (
    <div className="space-y-3" data-tut="mant.tecnicos">
      <BotonPrimario onClick={() => setCreando(true)} className="w-full">
        <Icono nombre="agregar" /> {t('mant.tec.agregar', 'Añadir técnico')}
      </BotonPrimario>

      {tecnicos.length === 0 ? (
        <div className={`${TARJETA} space-y-1 p-6 text-center`}>
          <p className="text-3xl">
            <Icono nombre="telefono" />
          </p>
          <p className="text-xs leading-relaxed text-white/45">
            {t(
              'mant.tec.vacio',
              'Guarda al plomero, al electricista, al del gas y al cerrajero de confianza: cuando algo falla, no hay tiempo de buscarlos.',
            )}
          </p>
        </div>
      ) : (
        AREAS.map((grupo) => {
          const delGrupo = tecnicos.filter((c) => c.area === grupo.id)
          if (delGrupo.length === 0) return null
          return (
            <section key={grupo.id} className="space-y-2">
              <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-white/40">
                {t(`mant.area.${grupo.id}`, grupo.label)}
              </p>
              {delGrupo.map((c) => (
                <div key={c.tecnicoId} className={`group flex items-start gap-3 ${TARJETA} p-3`}>
                  <Tile nombre={getArea(c.area).icono} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-white/95">{c.nombre}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      {c.telefono && (
                        <a
                          href={`tel:${c.telefono}`}
                          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition hover:brightness-110"
                          style={{ background: `color-mix(in srgb, ${COLOR} 13%, transparent)` }}
                        >
                          <Icono nombre="telefono" /> {c.telefono}
                        </a>
                      )}
                      {c.correo && (
                        <a
                          href={`mailto:${c.correo}`}
                          className="inline-flex max-w-full items-center gap-1 truncate rounded-full bg-white/8 px-2 py-0.5 text-[11px] font-semibold transition hover:bg-white/15"
                        >
                          <Icono nombre="correo" /> {c.correo}
                        </a>
                      )}
                    </div>
                    {c.notas && <p className="mt-1 text-xs text-white/45">{c.notas}</p>}
                  </div>
                  <div className="flex shrink-0 items-center opacity-60 transition group-hover:opacity-100">
                    {borrando !== c.tecnicoId && (
                      <AccionIcono nombre="editar" titulo={t('mant.editar', 'Editar')} onClick={() => setEditando(c)} />
                    )}
                    <BotonBorrar
                      confirmando={borrando === c.tecnicoId}
                      onPedir={() => setBorrando(c.tecnicoId)}
                      onConfirmar={() => {
                        void borrarTecnico(c)
                        setBorrando(null)
                      }}
                      onCancelar={() => setBorrando(null)}
                    />
                  </div>
                </div>
              ))}
            </section>
          )
        })
      )}
    </div>
  )
}
