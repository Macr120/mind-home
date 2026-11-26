import { useState, type ReactNode } from 'react'
import type { OperacionIA } from '../../../core/cuenta/catalogoIA'
import { registrarRonda, useProgreso } from '../../../core/aprendizaje/progreso'
import { semillaNueva } from '../../../core/aprendizaje/rng'
import type { Generador, Ruta } from '../../../core/aprendizaje/tipos'
import type { ProgresoLeccion } from '../../../core/data/db'
import { fechaLocalISO } from '../../../core/fechaLocal'
import { useT } from '../../../core/i18n/useT'
import { corregirSimple, crearRondas, type ContenidoRuta } from './banco'
import { EntradaSimple, TexPlano } from './EntradaSimple'
import { GuiaUnidad } from './GuiaUnidad'
import { RutaAprender } from './RutaAprender'
import { SesionPractica } from './SesionPractica'
import { TeoriaLeccion } from './TeoriaLeccion'

type Vista =
  | { tipo: 'ruta' }
  | { tipo: 'guia'; id: string }
  | { tipo: 'leccion'; id: string }
  | { tipo: 'practica'; id: string; semilla: number; repaso: string[] | null }

const VACIO = new Map<string, ProgresoLeccion>()

/**
 * La pestaña Aprender completa para un cuarto sin motor matemático: el mapa
 * de la ruta, la teoría de cada lección y sus rondas (banco, fechas y
 * generadores numéricos). Todo local y gratis salvo la pista del tutor.
 * Cómputo tiene la suya propia porque corrige con mathjs y pinta con KaTeX.
 */
export function PestanaAprender({
  ruta,
  generadores,
  contenido,
  tituloPilar,
  color,
  opTutor,
  leccionInicial,
  extraLeccion,
}: {
  ruta: Ruta
  generadores: Record<string, Generador>
  contenido: ContenidoRuta
  /** «Ciencias naturales», para el tutor. */
  tituloPilar: string
  color: string
  opTutor: OperacionIA
  /** Lección que pidió un enlace (`abrirApp(<cuarto>, 'aprender', '<id>')`). */
  leccionInicial?: string
  /** Lo propio del cuarto dentro de una lección, bajo el ejemplo (Arte: la guía de dibujo). */
  extraLeccion?: (leccionId: string) => ReactNode
}) {
  const t = useT()
  const [rondas] = useState(() => crearRondas(ruta, generadores))
  const progreso = useProgreso(ruta.ambito) ?? VACIO
  const [vista, setVista] = useState<Vista>(() =>
    leccionInicial && rondas.lecciones.some((l) => l.id === leccionInicial) ? { tipo: 'leccion', id: leccionInicial } : { tipo: 'ruta' },
  )

  const hoy = fechaLocalISO()
  const vencidas = rondas.lecciones
    .filter((l) => {
      const p = progreso.get(l.id)
      return p?.completadaEn && p.proximaISO <= hoy
    })
    .map((l) => l.id)

  const titulo = (id: string) => contenido.lecciones[id]?.titulo ?? id
  const guias = contenido.guias ?? {}

  let cuerpo
  if (vista.tipo === 'ruta') {
    cuerpo = (
      <RutaAprender
        ruta={ruta}
        progreso={progreso}
        tituloUnidad={(id) => contenido.unidades[id] ?? id}
        tituloLeccion={titulo}
        color={color}
        vencidas={vencidas.length}
        onRepaso={() => setVista({ tipo: 'practica', id: 'repaso', semilla: semillaNueva(), repaso: vencidas })}
        onAbrir={(id) => setVista({ tipo: 'leccion', id })}
        onGuia={Object.keys(guias).length ? (id) => guias[id] && setVista({ tipo: 'guia', id }) : undefined}
      />
    )
  } else if (vista.tipo === 'guia') {
    const u = ruta.unidades.find((x) => x.id === vista.id)
    const g = guias[vista.id]
    cuerpo =
      u && g ? (
        <GuiaUnidad
          titulo={contenido.unidades[u.id] ?? u.id}
          guia={g}
          lecciones={u.lecciones.map((l) => ({ id: l.id, titulo: titulo(l.id), formula: contenido.lecciones[l.id]?.formula }))}
          Tex={TexPlano}
          color={color}
          onVolver={() => setVista({ tipo: 'ruta' })}
          onAbrir={(id) => setVista({ tipo: 'leccion', id })}
        />
      ) : null
  } else if (vista.tipo === 'leccion') {
    const c = contenido.lecciones[vista.id]
    cuerpo = c ? (
      <TeoriaLeccion
        contenido={c}
        progreso={progreso.get(vista.id)}
        Tex={TexPlano}
        color={color}
        onVolver={() => setVista({ tipo: 'ruta' })}
        onPracticar={() => setVista({ tipo: 'practica', id: vista.id, semilla: semillaNueva(), repaso: null })}
      >
        {extraLeccion?.(vista.id)}
      </TeoriaLeccion>
    ) : null
  } else {
    const ejercicios = vista.repaso
      ? rondas.rondaRepaso(vista.repaso, vista.semilla, contenido)
      : rondas.rondaLeccion(vista.id, vista.semilla, contenido)
    cuerpo = (
      <SesionPractica
        // Otra semilla es otra ronda: se remonta con el estado limpio.
        key={vista.semilla}
        ejercicios={ejercicios}
        ambito={ruta.ambito}
        pilarId={ruta.pilarId}
        leccionId={vista.id}
        tema={`${tituloPilar} · ${vista.repaso ? t('aprender.ruta.repaso', 'Repaso de hoy') : titulo(vista.id)}`}
        Tex={TexPlano}
        Entrada={EntradaSimple}
        verificar={async (e, valor) => corregirSimple(e.ejercicio, valor)}
        color={color}
        opTutor={opTutor}
        onGuardar={registrarRonda}
        onOtra={() =>
          vista.repaso && !vencidas.length
            ? setVista({ tipo: 'ruta' })
            : setVista({ ...vista, semilla: semillaNueva(), repaso: vista.repaso ? vencidas : null })
        }
        onSalir={() => setVista(vista.repaso ? { tipo: 'ruta' } : { tipo: 'leccion', id: vista.id })}
      />
    )
  }

  return <div className="mx-auto w-full max-w-3xl">{cuerpo}</div>
}
