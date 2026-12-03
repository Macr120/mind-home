import { useEffect, useState } from 'react'
import { registrarRonda } from '../../../core/aprendizaje/progreso'
import { esDominada } from '../../../core/aprendizaje/srs'
import { AMBITO_ENCICLOPEDIA, useGuardaProgreso, useProgresoEnciclopedia } from '../../../core/enciclopedia/progreso'
import { estadoEntrada } from '../../../core/enciclopedia/puro'
import { cargarEntrada } from '../../../core/enciclopedia/cliente'
import type { EntradaFabrica, FilaIndiceVista } from '../../../core/enciclopedia/tipos'
import { VACIO, alternarGuardadaEnciclopedia, entradasBiblioRepo, guardadasEnciclopediaRepo } from '../../../core/data/repository'
import { useT } from '../../../core/i18n/useT'
import { useCuotaAgotada } from '../../../core/state/avisosPlanStore'
import { Icono } from '../../../core/ui/iconos/Icono'
import { TexMate } from '../../computo/aprender/EntradaMate'
import { corregirSimple, ejerciciosDePreguntas } from '../../_shared/aprendizaje/banco'
import { EntradaSimple } from '../../_shared/aprendizaje/EntradaSimple'
import { SesionPractica } from '../../_shared/aprendizaje/SesionPractica'
import { COLOR } from '../constantes'
import { EntradaForm } from '../EntradaForm'
import { pilarDeTema } from './pilarDeTema'

const semillaNueva = () => Math.floor(Math.random() * 2 ** 31)

/** Insignia de estado (solo si el progreso se guarda en esta casa). */
export function EstadoEntradaFabrica({ id }: { id: string }) {
  const t = useT()
  const guarda = useGuardaProgreso()
  const progreso = useProgresoEnciclopedia()
  if (!guarda || !progreso) return null
  const p = progreso.get(id)
  const estado = estadoEntrada(p, esDominada)
  const texto = {
    nueva: t('biblioteca.fab.estado.nueva', 'Nueva'),
    vista: t('biblioteca.fab.estado.vista', 'Vista'),
    comprobada: t('biblioteca.fab.estado.comprobada', 'Comprobada'),
    dominada: t('biblioteca.fab.estado.dominada', 'Dominada'),
  }[estado]
  return (
    <span className="flex items-center gap-1.5 text-xs">
      <span
        className={`rounded-full px-2 py-0.5 font-semibold ${
          estado === 'dominada' || estado === 'comprobada' ? 'ui-accent-bg' : 'bg-white/10 text-white/70'
        }`}
      >
        {texto}
      </span>
      {p?.practicadaEn && (
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-white/70">
          {t('biblioteca.fab.estado.practicada', 'Practicada')}
        </span>
      )}
    </span>
  )
}

/**
 * «Comprueba»: las preguntas de la entrada en una ronda. Con pago (o en la
 * demo) la ronda mueve el progreso y el repaso; sin pago se ve el resultado y
 * se ofrece suscribirse para guardarlo.
 */
export function CompruebaEntrada({ entrada, pilarId }: { entrada: EntradaFabrica; pilarId: string }) {
  const t = useT()
  const guarda = useGuardaProgreso()
  const [semilla, setSemilla] = useState<number | null>(null)

  if (semilla == null)
    return (
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setSemilla(semillaNueva())}
          className="ui-boton ui-accent-bg rounded-lg px-4 py-2 text-sm font-semibold"
        >
          {t('biblioteca.fab.empezar', 'Empezar')}
        </button>
        <span className="text-sm text-white/55">
          {t('biblioteca.fab.nPreguntas', '{n} preguntas', { n: String(entrada.comprueba.length) })}
        </span>
      </div>
    )

  return (
    <SesionPractica
      key={semilla}
      ejercicios={ejerciciosDePreguntas(entrada.comprueba, semilla, entrada.id, entrada.temaId)}
      ambito={AMBITO_ENCICLOPEDIA}
      pilarId={pilarId}
      leccionId={entrada.id}
      tema={entrada.titulo}
      Tex={TexMate}
      Entrada={EntradaSimple}
      verificar={async (e, valor) => corregirSimple(e.ejercicio, valor)}
      color={COLOR}
      onGuardar={async (r) => {
        if (guarda) await registrarRonda(r)
        else useCuotaAgotada.getState().abrir('enciclopedia')
      }}
      onOtra={() => setSemilla(semillaNueva())}
      onSalir={() => setSemilla(null)}
    />
  )
}

/** «Guardar en mi enciclopedia» (gratis) y «Mis notas» (con pago o en la demo). */
export function AccionesEntrada({
  entrada,
  pilarId,
  onAbrirNota,
}: {
  entrada: EntradaFabrica
  pilarId: string
  onAbrirNota: (entradaId: number) => void
}) {
  const t = useT()
  const guarda = useGuardaProgreso()
  const guardadas = guardadasEnciclopediaRepo.useAll() ?? VACIO
  const propias = entradasBiblioRepo.useAll() ?? VACIO
  const [escribiendo, setEscribiendo] = useState(false)
  const guardada = guardadas.some((g) => g.entradaId === entrada.id)
  const nota = propias.find((e) => e.deFabrica === entrada.id)

  const notas = () => {
    if (!guarda) return useCuotaAgotada.getState().abrir('enciclopedia')
    if (nota?.id != null) onAbrirNota(nota.id)
    else setEscribiendo(true)
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => void alternarGuardadaEnciclopedia(entrada.id)}
        className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-sm text-white/80 transition hover:bg-white/10"
      >
        <Icono nombre="estrella" />
        {guardada ? t('biblioteca.fab.guardada', 'Guardada') : t('biblioteca.fab.guardar', 'Guardar en mi enciclopedia')}
      </button>
      <button
        type="button"
        onClick={notas}
        className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-sm text-white/80 transition hover:bg-white/10"
      >
        <Icono nombre="nota" /> {t('biblioteca.fab.notas', 'Mis notas')}
      </button>
      {escribiendo && (
        <EntradaForm
          inicial={{
            titulo: entrada.titulo,
            resumen: '',
            puntosClave: [],
            pilarId,
            temaId: entrada.temaId,
            deFabrica: entrada.id,
          }}
          onCerrar={() => setEscribiendo(false)}
        />
      )}
    </div>
  )
}

/**
 * «Repaso de hoy» de la enciclopedia: una ronda con las preguntas de las
 * entradas cuyo repaso espaciado ya venció (spec §7.3).
 */
export function RepasoEnciclopedia({ filas, onSalir }: { filas: FilaIndiceVista[]; onSalir: () => void }) {
  const t = useT()
  const [entradas, setEntradas] = useState<EntradaFabrica[]>()
  const [semilla, setSemilla] = useState(semillaNueva)

  useEffect(() => {
    let vivo = true
    void Promise.all(filas.map(cargarEntrada)).then(
      (lista) => vivo && setEntradas(lista.filter((e): e is EntradaFabrica => e != null)),
    )
    return () => {
      vivo = false
    }
  }, [filas])

  if (!entradas) return null
  const primera = entradas[0]
  // Sin red y sin copia guardada de ninguna entrada vencida.
  if (!primera)
    return (
      <div className="space-y-2 text-sm text-white/70">
        <p>{t('biblioteca.fab.noDisponible', 'Esta entrada no está disponible ahora. Revisa tu conexión e inténtalo de nuevo.')}</p>
        <button type="button" onClick={onSalir} className="text-white/60 underline hover:text-white">
          {t('biblioteca.fab.volver', 'Enciclopedia')}
        </button>
      </div>
    )
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-white/80">{t('biblioteca.fab.repaso', 'Repaso de hoy')}</p>
      <SesionPractica
        key={semilla}
        ejercicios={entradas.flatMap((e, i) => ejerciciosDePreguntas(e.comprueba, semilla + i, e.id, e.temaId))}
        ambito={AMBITO_ENCICLOPEDIA}
        pilarId={pilarDeTema(primera.temaId) ?? ''}
        leccionId="repaso"
        tema={t('biblioteca.fab.repaso', 'Repaso de hoy')}
        Tex={TexMate}
        Entrada={EntradaSimple}
        verificar={async (e, valor) => corregirSimple(e.ejercicio, valor)}
        color={COLOR}
        onGuardar={registrarRonda}
        onOtra={() => setSemilla(semillaNueva())}
        onSalir={onSalir}
      />
    </div>
  )
}
