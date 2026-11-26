import { useState } from 'react'
import { registrarRonda, useProgreso } from '../../../core/aprendizaje/progreso'
import { semillaNueva } from '../../../core/aprendizaje/rng'
import type { ProgresoLeccion } from '../../../core/data/db'
import { fechaLocalISO } from '../../../core/fechaLocal'
import { useT } from '../../../core/i18n/useT'
import { GuiaUnidad } from '../../_shared/aprendizaje/GuiaUnidad'
import { RutaAprender } from '../../_shared/aprendizaje/RutaAprender'
import { SesionPractica } from '../../_shared/aprendizaje/SesionPractica'
import { TeoriaLeccion } from '../../_shared/aprendizaje/TeoriaLeccion'
import { Spinner } from '../../_shared/ui'
import { COLOR } from '../constantes'
import { OP_TUTOR } from '../costosIA'
import { useMotor } from '../useMotor'
import { useContenidoRuta } from './contenidoI18n'
import { EntradaMate, MotorAprender, TexMate } from './EntradaMate'
import { rondaLeccion, rondaRepaso } from './generadores'
import { RUTA_MATEMATICAS, todasLasLecciones } from './ruta'
import { corregir } from './verificar'

type Vista =
  | { tipo: 'ruta' }
  | { tipo: 'guia'; id: string }
  | { tipo: 'leccion'; id: string }
  | { tipo: 'practica'; id: string; semilla: number; repaso: string[] | null }

const VACIO = new Map<string, ProgresoLeccion>()

/**
 * La ruta de matemáticas: el mapa de lecciones, la teoría de cada una y sus
 * rondas de práctica. Corregir, generar y enseñar los pasos es local y gratis;
 * solo la pista del tutor usa IA.
 */
export function AprenderTab({
  leccionInicial,
  onHerramienta,
}: {
  /** Lección que pidió un enlace (`abrirApp('computo','aprender','<id>')`). */
  leccionInicial?: string
  /** Abrir la calculadora en una sección (`destinoInicial`). */
  onHerramienta: (seccion: string) => void
}) {
  const t = useT()
  const { motor } = useMotor()
  const contenido = useContenidoRuta()
  const progreso = useProgreso('computo') ?? VACIO
  const [vista, setVista] = useState<Vista>(() =>
    leccionInicial && todasLasLecciones().some((l) => l.id === leccionInicial) ? { tipo: 'leccion', id: leccionInicial } : { tipo: 'ruta' },
  )

  const hoy = fechaLocalISO()
  const vencidas = todasLasLecciones()
    .filter((l) => {
      const p = progreso.get(l.id)
      return p?.completadaEn && p.proximaISO <= hoy
    })
    .map((l) => l.id)

  const titulo = (id: string) => contenido.lecciones[id]?.titulo ?? id
  const tituloPilar = t('biblioteca.nodo.matematicas', 'Matemáticas y lógica')

  let cuerpo
  if (vista.tipo === 'ruta') {
    cuerpo = (
      <RutaAprender
        ruta={RUTA_MATEMATICAS}
        progreso={progreso}
        tituloUnidad={(id) => contenido.unidades[id] ?? id}
        tituloLeccion={titulo}
        color={COLOR}
        vencidas={vencidas.length}
        onRepaso={() => setVista({ tipo: 'practica', id: 'repaso', semilla: semillaNueva(), repaso: vencidas })}
        onAbrir={(id) => setVista({ tipo: 'leccion', id })}
        onGuia={(id) => setVista({ tipo: 'guia', id })}
      />
    )
  } else if (vista.tipo === 'guia') {
    const u = RUTA_MATEMATICAS.unidades.find((x) => x.id === vista.id)
    const g = contenido.guias[vista.id]
    cuerpo =
      u && g ? (
        <GuiaUnidad
          titulo={contenido.unidades[u.id] ?? u.id}
          guia={g}
          lecciones={u.lecciones.map((l) => ({ id: l.id, titulo: titulo(l.id), formula: contenido.lecciones[l.id]?.formula }))}
          Tex={TexMate}
          color={COLOR}
          onVolver={() => setVista({ tipo: 'ruta' })}
          onAbrir={(id) => setVista({ tipo: 'leccion', id })}
        />
      ) : null
  } else if (vista.tipo === 'leccion') {
    const l = todasLasLecciones().find((x) => x.id === vista.id)
    const c = contenido.lecciones[vista.id]
    cuerpo = c ? (
      <TeoriaLeccion
        contenido={c}
        progreso={progreso.get(vista.id)}
        Tex={TexMate}
        color={COLOR}
        onVolver={() => setVista({ tipo: 'ruta' })}
        onPracticar={() => setVista({ tipo: 'practica', id: vista.id, semilla: semillaNueva(), repaso: null })}
        onHerramienta={l?.herramienta ? () => onHerramienta(l.herramienta!) : undefined}
      />
    ) : null
  } else if (!motor) {
    // Sin motor no se corrige: se espera a que cargue (es el mismo chunk de la calculadora).
    cuerpo = (
      <div className="grid place-items-center py-10">
        <Spinner />
      </div>
    )
  } else {
    const ejercicios = vista.repaso ? rondaRepaso(vista.repaso, vista.semilla) : rondaLeccion(vista.id, vista.semilla)
    const salir = () => setVista(vista.repaso ? { tipo: 'ruta' } : { tipo: 'leccion', id: vista.id })
    cuerpo = (
      <SesionPractica
        // Cambiar de semilla es otra ronda: se remonta con el estado limpio.
        key={vista.semilla}
        ejercicios={ejercicios}
        ambito="computo"
        pilarId={RUTA_MATEMATICAS.pilarId}
        leccionId={vista.id}
        tema={`${tituloPilar} · ${vista.repaso ? t('aprender.ruta.repaso', 'Repaso de hoy') : titulo(vista.id)}`}
        Tex={TexMate}
        Entrada={EntradaMate}
        verificar={async (e, valor) => corregir(motor, e.ejercicio, valor)}
        color={COLOR}
        opTutor={OP_TUTOR}
        onGuardar={registrarRonda}
        onOtra={() =>
          // Si el repaso dejó todo al día, «otra ronda» vuelve a la ruta.
          vista.repaso && !vencidas.length
            ? setVista({ tipo: 'ruta' })
            : setVista({ ...vista, semilla: semillaNueva(), repaso: vista.repaso ? vencidas : null })
        }
        onSalir={salir}
      />
    )
  }

  return (
    <MotorAprender.Provider value={motor}>
      <div className="mx-auto w-full max-w-3xl">{cuerpo}</div>
    </MotorAprender.Provider>
  )
}
