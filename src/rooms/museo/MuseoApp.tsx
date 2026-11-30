import { useEffect, useMemo, useState } from 'react'
import { abrirEnlace } from '../../core/enlaces'
import { useT } from '../../core/i18n/useT'
import { useAjustes } from '../../core/state/ajustesStore'
import { confirmar } from '../../core/state/confirmarStore'
import { intencionApp } from '../../core/state/intencionApp'
import { Icono } from '../../core/ui/iconos/Icono'
import type { NombreIcono } from '../../core/ui/iconos/catalogo'
import { Foto } from '../_shared/fotos'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { BotonPeligro, BotonPrimario, BotonSecundario, INPUT, Modal, Spinner, TARJETA, Vacio } from '../_shared/ui'
import { buscar, type ModoBusqueda } from './coleccion/buscar'
import { FormObraPropia } from './coleccion/FormObraPropia'
import { Lector } from './coleccion/Lector'
import { useMiColeccion, type Guardada, type PiezaExterna, type PiezaPropia } from './coleccion/miColeccion'
import { OBRAS } from './coleccion/obras'
import { autorDe, formatoAnio, useTextosColeccion } from './coleccion/textosI18n'
import type { Obra, SalaId, TextosColeccion } from './coleccion/tipos'
import { VisorZoom } from './coleccion/VisorZoom'
import { COLOR } from './costosIA'

type Tab = 'salas' | 'buscar' | 'mia'

const TABS: ItemPestana<Tab>[] = [
  { id: 'salas', icono: 'imagen', labelEs: 'Salas' },
  { id: 'buscar', icono: 'lupa', labelEs: 'Buscar' },
  { id: 'mia', icono: 'corazon', labelEs: 'Mi colección' },
]

const SALAS: SalaId[] = ['renacimiento', 'barroco', 'romanticismo', 'impresionismo', 'asia', 'americas', 'escultura', 'letras', 'musica']

/** Lo que pinta una tarjeta y su ficha, venga de la colección curada o del buscador. */
interface Ficha {
  clave: string
  tipo: Obra['tipo']
  titulo: string
  autor: string
  anio?: string
  nota?: string
  img?: string
  audio?: string
  enlace: string
  licencia?: string
  origen: string
  /** Lo que se guarda en «Mi colección». */
  guardable: Guardada
  /** Solo libros curados: consulta para Project Gutenberg. */
  gutenberg?: string
  /** Solo obras que subió el usuario. */
  propia?: PiezaPropia
}

function fichaDeObra(o: Obra, tx: TextosColeccion): Ficha {
  const [titulo, nota] = tx.obras[o.id] ?? [o.id, '']
  return {
    clave: `c:${o.id}`,
    tipo: o.tipo,
    titulo,
    nota,
    autor: autorDe(o, tx),
    anio: formatoAnio(o.anio, tx),
    img: o.img,
    audio: o.audio,
    enlace: o.fuenteAudio ?? o.fuente,
    licencia: o.licenciaAudio ?? o.licencia,
    origen: 'Wikimedia Commons',
    guardable: { clave: `c:${o.id}` },
    gutenberg: o.gutenberg,
  }
}

const fichaExterna = (p: PiezaExterna): Ficha => ({ ...p, guardable: p })

const fichaPropia = (p: PiezaPropia, origen: string): Ficha => ({
  clave: p.clave,
  tipo: p.tipo,
  titulo: p.titulo,
  autor: p.autor,
  anio: p.anio,
  nota: p.nota,
  enlace: '',
  origen,
  guardable: p,
  propia: p,
})

/** URL de un Blob que nace y muere con él. */
function useUrlBlob(blob?: Blob): string | undefined {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    if (!blob) return
    const u = URL.createObjectURL(blob)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la URL nace y se revoca en el mismo efecto (con useMemo, StrictMode la revocaba)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [blob])
  return blob ? url : undefined
}

const ICONO_TIPO: Record<Obra['tipo'], NombreIcono> = { pintura: 'paleta', escultura: 'imagen', libro: 'libro', musica: 'musica' }

/**
 * El Museo: una colección universal de arte, literatura y música de uso libre
 * (dominio público o licencias abiertas). Salas curadas con fichas traducidas,
 * un buscador en vivo sobre catálogos abiertos y «Mi colección» con lo guardado.
 * Nada cuesta créditos: las imágenes y los audios vienen de sus catálogos.
 */
export function MuseoApp() {
  // La intención se lee UNA vez (caduca a los 15 s): `abrirApp('museo', 'buscar')`.
  const [tab, setTab] = useState<Tab>(() => {
    const s = intencionApp('museo')?.seccion
    return TABS.some((x) => x.id === s) ? (s as Tab) : 'salas'
  })
  const [plegado, setPlegado] = useState(false)
  const [abierta, setAbierta] = useState<Ficha | null>(null)
  // null = cerrado; 'nueva' = alta; una pieza = edición.
  const [formulario, setFormulario] = useState<PiezaPropia | 'nueva' | null>(null)

  return (
    <div className="space-y-3">
      <div className="mx-auto w-full max-w-3xl">
        <PestanasCarpeta
          items={TABS}
          activo={tab}
          onCambio={setTab}
          prefijoClave="museo.tab"
          color={COLOR}
          variante="raiz"
          plegado={plegado}
          onAlternarPliegue={() => setPlegado((v) => !v)}
        />
      </div>
      {!plegado && tab === 'salas' && <Salas onAbrir={setAbierta} />}
      {!plegado && tab === 'buscar' && <Buscador onAbrir={setAbierta} />}
      {!plegado && tab === 'mia' && <MiColeccion onAbrir={setAbierta} onAnadir={() => setFormulario('nueva')} />}
      {abierta && (
        <FichaObra
          ficha={abierta}
          onCerrar={() => setAbierta(null)}
          onEditar={(p) => {
            setAbierta(null)
            setFormulario(p)
          }}
        />
      )}
      {formulario && (
        <FormObraPropia inicial={formulario === 'nueva' ? undefined : formulario} onCerrar={() => setFormulario(null)} />
      )}
    </div>
  )
}

function Salas({ onAbrir }: { onAbrir: (f: Ficha) => void }) {
  const t = useT()
  const tx = useTextosColeccion()
  const [sala, setSala] = useState<SalaId>('renacimiento')
  const obras = useMemo(() => OBRAS.filter((o) => o.sala === sala).map((o) => fichaDeObra(o, tx)), [sala, tx])
  const [nombre, descripcion] = tx.salas[sala]
  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <p className="text-center text-xs text-white/50">
        {t('museo.intro', 'Arte, literatura y música de dominio público o con licencia libre, para mirar, leer y escuchar gratis.')}
      </p>
      <div className="flex flex-wrap justify-center gap-1.5" data-tut="museo.salas">
        {SALAS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSala(s)}
            className={`ui-boton rounded-full px-3 py-1 text-xs font-semibold transition ${
              s === sala ? 'ui-accent-bg' : 'bg-white/10 text-white/70 hover:bg-white/15'
            }`}
          >
            {tx.salas[s][0]}
          </button>
        ))}
      </div>
      <div className="text-center">
        <p className="text-base font-bold">{nombre}</p>
        <p className="text-xs text-white/55">{descripcion}</p>
      </div>
      <Cuadricula fichas={obras} onAbrir={onAbrir} />
    </div>
  )
}

function Cuadricula({ fichas, onAbrir }: { fichas: Ficha[]; onAbrir: (f: Ficha) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {fichas.map((f) => (
        <button
          key={f.clave}
          type="button"
          onClick={() => onAbrir(f)}
          className="group overflow-hidden rounded-xl border border-white/10 bg-white/5 text-start transition hover:bg-white/10"
        >
          <div className="grid aspect-[4/5] place-items-center overflow-hidden bg-black/30">
            {f.propia ? (
              <Foto blob={f.propia.miniatura} className="h-full w-full object-cover transition group-hover:scale-105" />
            ) : f.img ? (
              <img src={f.img} alt={f.titulo} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" />
            ) : (
              <span className="text-4xl text-white/40">
                <Icono nombre={ICONO_TIPO[f.tipo]} />
              </span>
            )}
          </div>
          <div className="space-y-0.5 p-2">
            <p className="line-clamp-2 text-sm font-semibold leading-snug">{f.titulo}</p>
            <p className="truncate text-xs text-white/55">{[f.autor, f.anio].filter(Boolean).join(' · ')}</p>
          </div>
        </button>
      ))}
    </div>
  )
}

const MODOS: { id: ModoBusqueda; icono: NombreIcono; clave: string; es: string; ayuda: string; ayudaEs: string }[] = [
  { id: 'arte', icono: 'paleta', clave: 'museo.buscar.arte', es: 'Arte', ayuda: 'museo.buscar.ayuda.arte', ayudaEs: 'Obras CC0 y de dominio público del Cleveland Museum of Art y The Met.' },
  { id: 'libros', icono: 'libro', clave: 'museo.buscar.libros', es: 'Literatura', ayuda: 'museo.buscar.ayuda.libros', ayudaEs: 'Textos libres de Wikisource en tu idioma.' },
  { id: 'musica', icono: 'musica', clave: 'museo.buscar.musica', es: 'Música', ayuda: 'museo.buscar.ayuda.musica', ayudaEs: 'Grabaciones con licencia libre de Wikimedia Commons.' },
]

function Buscador({ onAbrir }: { onAbrir: (f: Ficha) => void }) {
  const t = useT()
  const idioma = useAjustes((s) => s.idioma)
  const [modo, setModo] = useState<ModoBusqueda>('arte')
  const [q, setQ] = useState('')
  const [estado, setEstado] = useState<'listo' | 'cargando' | 'error'>('listo')
  const [resultados, setResultados] = useState<Ficha[] | null>(null)

  const lanzar = async (m: ModoBusqueda = modo) => {
    const consulta = q.trim()
    if (!consulta) return
    setEstado('cargando')
    try {
      const r = await buscar(consulta, m, idioma)
      setResultados(r.map(fichaExterna))
      setEstado('listo')
    } catch {
      setEstado('error')
    }
  }

  const modoActual = MODOS.find((m) => m.id === modo)!
  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {MODOS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setModo(m.id)
              setResultados(null)
              void lanzar(m.id)
            }}
            className={`ui-boton rounded-full px-3 py-1 text-xs font-semibold transition ${
              m.id === modo ? 'ui-accent-bg' : 'bg-white/10 text-white/70 hover:bg-white/15'
            }`}
          >
            <Icono nombre={m.icono} /> {t(m.clave, m.es)}
          </button>
        ))}
      </div>
      <form
        className="mx-auto flex max-w-xl gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          void lanzar()
        }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('museo.buscar.placeholder', 'Una obra, un artista o un tema…')}
          aria-label={t('museo.buscar.placeholder', 'Una obra, un artista o un tema…')}
          className={INPUT}
        />
        <BotonPrimario type="submit" app={COLOR} disabled={estado === 'cargando' || !q.trim()}>
          {t('museo.buscar.boton', 'Buscar')}
        </BotonPrimario>
      </form>
      <p className="text-center text-xs text-white/45">{t(modoActual.ayuda, modoActual.ayudaEs)}</p>
      {estado === 'cargando' && (
        <div className="grid place-items-center py-8">
          <Spinner />
        </div>
      )}
      {estado === 'error' && (
        <p className={`${TARJETA} text-center text-sm text-white/70`}>
          {t('museo.buscar.error', 'No se pudo consultar el catálogo. Revisa tu conexión e inténtalo de nuevo.')}
        </p>
      )}
      {estado === 'listo' && resultados?.length === 0 && (
        <p className={`${TARJETA} text-center text-sm text-white/70`}>
          {t('museo.buscar.nada', 'Sin resultados. Prueba con otras palabras; en inglés suele haber más.')}
        </p>
      )}
      {estado === 'listo' && !!resultados?.length && <Cuadricula fichas={resultados} onAbrir={onAbrir} />}
    </div>
  )
}

function MiColeccion({ onAbrir, onAnadir }: { onAbrir: (f: Ficha) => void; onAnadir: () => void }) {
  const t = useT()
  const tx = useTextosColeccion()
  const { piezas } = useMiColeccion()
  const fichas = useMemo(
    () =>
      piezas.flatMap((p): Ficha[] => {
        if ('propia' in p) return [fichaPropia(p, t('museo.propia.origen', 'Subida por ti'))]
        if ('origen' in p) return [fichaExterna(p)]
        const o = OBRAS.find((x) => `c:${x.id}` === p.clave)
        return o ? [fichaDeObra(o, tx)] : []
      }),
    [piezas, tx, t],
  )
  const anadir = t('museo.propia.anadir', 'Añadir una obra')
  if (!fichas.length) {
    return (
      <Vacio
        icono="corazon"
        titulo={t('museo.mia.vacia', 'Tu colección está vacía')}
        sub={t('museo.mia.vaciaSub', 'Toca el corazón en cualquier obra para guardarla aquí.')}
        cta={{ texto: anadir, onClick: onAnadir }}
        className="mx-auto max-w-md"
      />
    )
  }
  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <div className="flex justify-center">
        <BotonPrimario type="button" app={COLOR} pequeno onClick={onAnadir}>
          <Icono nombre="agregar" /> {anadir}
        </BotonPrimario>
      </div>
      <Cuadricula fichas={fichas} onAbrir={onAbrir} />
    </div>
  )
}

function FichaObra({
  ficha: f,
  onCerrar,
  onEditar,
}: {
  ficha: Ficha
  onCerrar: () => void
  onEditar: (p: PiezaPropia) => void
}) {
  const t = useT()
  const idioma = useAjustes((s) => s.idioma)
  const coleccion = useMiColeccion()
  const guardada = coleccion.tiene(f.clave)
  const alternar = coleccion.alternar
  const [grande, setGrande] = useState(false)
  const [leyendo, setLeyendo] = useState(false)
  const urlPropia = useUrlBlob(f.propia?.foto)
  const img = urlPropia ?? f.img
  const borrar = async () => {
    const ok = await confirmar({
      titulo: t('museo.propia.borrarPregunta', '¿Borrar esta obra de tu museo?'),
      mensaje: t('museo.propia.borrarMensaje', 'También se borra de tus otros dispositivos.'),
      textoOk: t('museo.propia.borrar', 'Borrar obra'),
      peligro: true,
    })
    if (!ok) return
    alternar(f.guardable)
    onCerrar()
  }
  // Libro del buscador: `ws:<idioma>:<página>` abre esa página; libro curado: se busca
  // por su título traducido en la Wikisource del idioma activo y eliges la edición.
  const libroWs = f.tipo === 'libro' && f.clave.startsWith('ws:') ? f.clave.split(':') : null
  const lector =
    f.tipo !== 'libro'
      ? null
      : libroWs
        ? { idioma: libroWs[1], inicio: { tipo: 'pagina' as const, titulo: libroWs.slice(2).join(':') } }
        : { idioma, inicio: { tipo: 'busqueda' as const, q: f.titulo } }
  return (
    <Modal titulo={f.titulo} onCerrar={onCerrar} ancho="max-w-2xl" tut="museo.ficha">
      {img && (
        <button
          type="button"
          onClick={() => setGrande(true)}
          aria-label={t('museo.ampliar', 'Ver en grande')}
          title={t('museo.ampliar', 'Ver en grande')}
          className="block w-full overflow-hidden rounded-xl bg-black/30"
        >
          <img src={img} alt={f.titulo} className="mx-auto max-h-[50vh] object-contain" />
        </button>
      )}
      <div className="space-y-1">
        {(f.autor || f.anio) && <p className="text-sm font-semibold text-white/80">{[f.autor, f.anio].filter(Boolean).join(' · ')}</p>}
        {f.nota && <p className="text-sm leading-relaxed text-white/70">{f.nota}</p>}
      </div>
      {f.audio && <audio controls preload="none" src={f.audio} className="w-full" />}
      <div className="flex flex-wrap gap-2">
        {f.propia ? (
          <>
            <BotonPrimario type="button" app={COLOR} pequeno onClick={() => onEditar(f.propia!)}>
              <Icono nombre="editar" /> {t('museo.propia.editar', 'Editar obra')}
            </BotonPrimario>
            <BotonPeligro pequeno onClick={() => void borrar()}>
              <Icono nombre="basura" /> {t('museo.propia.borrar', 'Borrar obra')}
            </BotonPeligro>
          </>
        ) : (
          <BotonPrimario type="button" app={COLOR} pequeno onClick={() => alternar(f.guardable)}>
            <Icono nombre="corazon" />{' '}
            {guardada ? t('museo.quitar', 'Quitar de mi colección') : t('museo.guardar', 'Guardar en mi colección')}
          </BotonPrimario>
        )}
        {lector && (
          <BotonSecundario pequeno onClick={() => setLeyendo(true)}>
            <Icono nombre="libro" /> {t('museo.leer', 'Leer aquí')}
          </BotonSecundario>
        )}
        {f.gutenberg && (
          <BotonSecundario
            pequeno
            onClick={() => void abrirEnlace(`https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(f.gutenberg!)}`, f.titulo)}
          >
            <Icono nombre="libro" /> {t('museo.gutenberg', 'Buscar en Project Gutenberg')}
          </BotonSecundario>
        )}
        {!libroWs && !f.propia && (
          <BotonSecundario pequeno onClick={() => void abrirEnlace(f.enlace, f.titulo)}>
            <Icono nombre="mundo" /> {t('museo.fuente', 'Ver la fuente')}
          </BotonSecundario>
        )}
      </div>
      <p className="text-[11px] text-white/40">
        {t('museo.origen', 'Fuente')}: {f.origen}
        {f.licencia && ` · ${t('museo.licencia', 'Licencia')}: ${f.licencia}`}
      </p>
      {grande && img && <VisorZoom url={img} alt={f.titulo} onCerrar={() => setGrande(false)} />}
      {leyendo && lector && (
        <Lector idioma={lector.idioma} inicio={lector.inicio} libro={f.clave} titulo={f.titulo} onCerrar={() => setLeyendo(false)} />
      )}
    </Modal>
  )
}
