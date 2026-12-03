import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { ObjetoCuarto } from '../../data/db'
import type { Pieza3D } from '../../chat/mascotas'
import { iaActiva, generarModelo3D, mensajeError3D, PideImagen3D, type EstiloModelo3D } from '../../chat/ia'
import { generarImagen } from '../../imagenIA'
import { iaHabilitada } from '../../edicion'
import { Creditos } from '../Creditos'
import { OP_OBJETO_3D } from '../../cuenta/catalogoNucleo'
import { useCuartos } from '../../state/cuartosStore'
import { useDiseño, MAPA_ROOM, esObjetoLibreria } from '../../state/disenoStore'
import { pedirDestinoObjeto } from '../../state/destinoObjetoStore'
import {
  useEditorUi,
  type ObjRaiz,
  type ObjCrear,
  type ObjInv,
} from '../../state/editorUiStore'
import { useTallerMuebles } from '../../state/tallerMueblesStore'
import { PestanasCarpeta, type ItemPestana } from '../../../rooms/_shared/PestanasCarpeta'
import { Carpeta } from '../comun/Carpeta'
import { ObjetosCatalogo, BotonRestaurarObjetos, nombreObjeto as nombreSembrado } from '../ObjetosCatalogo'
import { CATS_ESPECIALES } from '../inventarioGrupos'
import { baseDe, getTema } from '../../house/temas'
import { MiniaturaModelo } from '../../house/Miniatura'
import { RECURSOS } from '../../house/recursos'
import { CATALOGO, TIPO_PIEZAS, TIPO_GLB, piezasDesdeObjeto, grupoAccionDe } from '../../house/catalogo'
import {
  TIPO_CUADRO_FOTO, TIPO_ESPEJO, TIPO_FUENTE, TIPO_ESTANQUE, TIPO_CASCADA,
  TIPO_RESBALADILLA, TIPO_PASAMANOS, TIPO_CARRUSEL, TIPO_COLUMPIO,
  TIPO_ESPECTACULAR, TIPO_LETRERO_VEGAS, TIPO_LETRERO_NEON,
  esTipoEspecial, esAnuncio, comprimirFoto, grupoFx,
} from '../../house/especiales'
import { esVehiculo } from '../../house/vehiculos'
import { esPantalla, GIF_MAX_BYTES } from '../../house/pantallaFoto'
import type { GrupoAccion } from '../../state/accionCuartoStore'
import { ColorPicker } from '../comun/ColorPicker'
import { segundoColorDe, type ParteSegunda } from '../../house/mueblesDetallados'
import { useRealismo } from '../../house/materialesPBR'
import { PropiedadGrupo } from './PropiedadGrupo'
import { PreviewObjeto3D } from './PreviewObjeto3D'
import { EditorPiezas, plantillaObjetoPiezas } from '../comun/EditorPiezas'
import { AjustesVida, EditorAnimacion } from './EditorAnimacion'
import { conPresetVida, esVida } from '../../house/animacion'
import { SliderProp } from '../comun/SliderProp'
import { nivelesDe } from '../../muebles/superficies'
import { NIVEL_SUELO, superficiesDeObjeto } from '../../house/apoyos'
import { META_ESPECIAL_PLANTILLA } from '../../house/especialesPlantillaMeta'
import { useT, type TFunc } from '../../i18n/useT'
import { useNombreCuarto } from '../roomDisplay'
import { Icono } from '../iconos/Icono'
import type { NombreIcono } from '../iconos/catalogo'

const ESCALA_MIN = 0.3
const ESCALA_MAX = 3
const ESCALA_DEFAULT = 1

/** Intensidad de efectos (agua/luz/velocidad del juego) de los objetos especiales. */
const FX_MIN = 0.2
const FX_MAX = 2
const FX_DEFAULT = 1

const nombreRecurso = (id: number, t: TFunc) => {
  const r = RECURSOS.find((x) => x.id === id)
  return r ? t(`recurso.${id}`, r.nombre) : t('objetos.nombreRecurso', 'Recurso {id}', { id })
}

/** Nombre legible de un objeto colocado. */
/** Nombre del control del segundo color según la parte del mueble detallado. */
const PARTE_SEGUNDA: Record<ParteSegunda, [string, string]> = {
  pantalla: ['editor.obj.color2.pantalla', 'Color de la pantalla'],
  colcha: ['editor.obj.color2.colcha', 'Color de la colcha'],
  metal: ['editor.obj.color2.metal', 'Color del metal'],
  patas: ['editor.obj.color2.patas', 'Color de las patas'],
  hojas: ['editor.obj.color2.hojas', 'Color de las hojas'],
  tiradores: ['editor.obj.color2.tiradores', 'Color de los tiradores'],
}

export function nombreObjeto(o: ObjetoCuarto, t: TFunc): string {
  // El nombre sembrado de fábrica se traduce; el que puso el usuario, tal cual.
  if (o.nombre) return nombreSembrado(t, o)
  if (o.tipo === TIPO_PIEZAS) return t('objetos.nombrePiezas', 'Objeto de piezas')
  if (o.tipo === TIPO_GLB) return t('objetos.nombreGlb', 'Modelo subido')
  if (o.tipo === TIPO_CUADRO_FOTO) return t('recursoExtra.cuadro-foto', 'Cuadro con foto')
  if (o.tipo === TIPO_ESPEJO) return t('recursoExtra.espejo', 'Espejo')
  if (o.tipo === TIPO_FUENTE) return t('recursoExtra.fuente', 'Fuente clásica')
  if (o.tipo === TIPO_ESTANQUE) return t('recursoExtra.estanque', 'Estanque con chorro')
  if (o.tipo === TIPO_CASCADA) return t('recursoExtra.cascada-pared', 'Cascada de pared')
  if (o.tipo === TIPO_RESBALADILLA) return t('recursoExtra.resbaladilla', 'Resbaladilla')
  if (o.tipo === TIPO_PASAMANOS) return t('recursoExtra.pasamanos', 'Pasamanos')
  if (o.tipo === TIPO_CARRUSEL) return t('recursoExtra.carrusel', 'Carrusel')
  if (o.tipo === TIPO_COLUMPIO) return t('recursoExtra.columpio', 'Columpio')
  if (o.tipo === TIPO_ESPECTACULAR) return t('recursoExtra.espectacular', 'Espectacular de carretera')
  if (o.tipo === TIPO_LETRERO_VEGAS) return t('recursoExtra.letrero-vegas', 'Letrero Las Vegas')
  if (o.tipo === TIPO_LETRERO_NEON) return t('recursoExtra.letrero-neon', 'Letrero de neón')
  // Los principales de las plantillas (la repisa de juegos, la laptop…).
  const especial = META_ESPECIAL_PLANTILLA[o.tipo]
  if (especial) return t(`recursoExtra.${o.tipo}`, especial.nombre)
  if (o.tipo.startsWith('recurso:')) {
    return nombreRecurso(Number(o.tipo.slice('recurso:'.length)), t)
  }
  const item = CATALOGO.find((i) => i.id === o.tipo)
  return item ? t(`objeto.${item.id}`, item.nombre) : t('objetos.nombreGenerico', 'Objeto')
}

/**
 * Objeto apoyado en un mueble del taller: en qué nivel está (de abajo arriba) y
 * el atajo para bajarlo al piso. Al arrastrarlo encaja solo; esto elige a mano.
 */
function NivelApoyo({ o }: { o: ObjetoCuarto }) {
  const t = useT()
  const mueble = useDiseño((s) => (o.apoyoId != null ? s.objetos.find((x) => x.id === o.apoyoId) : undefined))
  const setObjetoApoyo = useDiseño((s) => s.setObjetoApoyo)
  // Las partes que van en el suelo junto a su base (el banco del piano) no tienen nivel que elegir.
  if (o.id == null || !mueble || o.apoyoNivel === NIVEL_SUELO) return null
  const id = o.id
  const total = nivelesDe(superficiesDeObjeto(mueble))
  if (!total) return null
  const chip = 'rounded-full border px-2 py-1 text-[10px] font-semibold transition'
  return (
    <div className="space-y-1">
      <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">
        <Icono nombre="niveles" />
        <span className="truncate">{t('editor.obj.apoyadoEn', 'Sobre {mueble}', { mueble: nombreObjeto(mueble, t) })}</span>
      </p>
      <div className="flex flex-wrap gap-1">
        {Array.from({ length: total }, (_, n) => (
          <button
            key={n}
            type="button"
            onClick={() => void setObjetoApoyo(id, n)}
            className={`${chip} ${
              o.apoyoNivel === n
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-300'
                : 'border-white/15 text-white/60 hover:border-white/35 hover:text-white'
            }`}
          >
            {n === total - 1 ? t('editor.obj.nivelArriba', 'Arriba') : t('editor.obj.nivel', 'Nivel {n}', { n: n + 1 })}
          </button>
        ))}
        <button
          type="button"
          onClick={() => void setObjetoApoyo(id, null)}
          className={`${chip} border-white/15 text-white/60 hover:border-white/35 hover:text-white`}
        >
          {t('editor.obj.bajarPiso', 'Bajar al piso')}
        </button>
      </div>
    </div>
  )
}

/** Una ubicación con objetos (un cuarto o el mapa) y sus objetos colocados. */
interface Ubicacion {
  id: string
  icon: string
  nombre: string
  objetos: ObjetoCuarto[]
}

/**
 * Editor de objetos (pestaña Objetos), en dos ramas:
 *
 *   Crear ─── Crear (con IA/manual/.glb) · Editar (preview 3D + propiedades)
 *   Inventario ─ Mapa (los ya colocados, por cuarto o sueltos) · Catálogo (la
 *                biblioteca entera, en dos carpetas: normales y especiales)
 *
 * Elegir un objeto —aquí, en la escena 3D, en la rueda o en el catálogo— lleva
 * siempre a Crear > Editar; de eso se encarga `setObjetoSel` del store.
 */
/** Valor del select de «Función especial»: un grupo de acción, «vida» o nada. */
type FuncionEspecial = GrupoAccion | 'vida' | ''

export function EditorObjetosSection() {
  const t = useT()
  const nombreCuarto = useNombreCuarto()
  const cuartos = useCuartos((s) => s.cuartos)
  const objetos = useDiseño((s) => s.objetos)
  const temaId = useDiseño((s) => s.temaGlobal)
  const setObjetoColor = useDiseño((s) => s.setObjetoColor)
  const setObjetoColor2 = useDiseño((s) => s.setObjetoColor2)
  const detallados = useRealismo('mueblesDetallados')
  const setObjetoEscala = useDiseño((s) => s.setObjetoEscala)
  const setObjetoFx = useDiseño((s) => s.setObjetoFx)
  const setObjetoRotEje = useDiseño((s) => s.setObjetoRotEje)
  const setObjetoAltura = useDiseño((s) => s.setObjetoAltura)
  const addObjetoPiezas = useDiseño((s) => s.addObjetoPiezas)
  const addObjetoGlb = useDiseño((s) => s.addObjetoGlb)
  const addObjeto = useDiseño((s) => s.addObjeto)
  const setObjetoModeloGlb = useDiseño((s) => s.setObjetoModeloGlb)
  const setObjetoFoto = useDiseño((s) => s.setObjetoFoto)
  const setObjetoTexto = useDiseño((s) => s.setObjetoTexto)
  const setObjetoPiezas = useDiseño((s) => s.setObjetoPiezas)
  const convertirObjetoAPiezas = useDiseño((s) => s.convertirObjetoAPiezas)
  const restaurarObjetoPredeterminado = useDiseño((s) => s.restaurarObjetoPredeterminado)
  const setObjetoNombre = useDiseño((s) => s.setObjetoNombre)
  const setObjetoGrupoAccion = useDiseño((s) => s.setObjetoGrupoAccion)
  const setObjetoAnimacion = useDiseño((s) => s.setObjetoAnimacion)
  const removeObjeto = useDiseño((s) => s.removeObjeto)
  const objetoSel = useEditorUi((s) => s.objetoSel)
  const setObjetoSel = useEditorUi((s) => s.setObjetoSel)
  // Engrane ⚙️ del preview: con piezas y abierto se edita la Forma; cerrado (o sin
  // piezas) se editan las propiedades del objeto completo (Tamaño/Posición/Rotación).
  const piezasControles = useEditorUi((s) => s.piezasControles)
  const objRaiz = useEditorUi((s) => s.objRaiz)
  const setObjRaiz = useEditorUi((s) => s.setObjRaiz)
  const objCrear = useEditorUi((s) => s.objCrear)
  // Solo de esta sesión del panel: el bloque de IA nace plegado cada vez.
  const [iaAbierta, setIaAbierta] = useState(false)
  const setObjCrear = useEditorUi((s) => s.setObjCrear)
  const objInv = useEditorUi((s) => s.objInv)
  const setObjInv = useEditorUi((s) => s.setObjInv)
  const setInventarioObjetosActivo = useEditorUi((s) => s.setInventarioObjetosActivo)
  // Carpeta abierta del catálogo; solo una a la vez (el panel es estrecho).
  const [catAbierto, setCatAbierto] = useState<'objetos' | 'especiales' | null>('objetos')
  const tema = getTema(temaId)

  const seleccionado = objetos.find((o) => o.id === objetoSel) ?? null
  // Objeto de la biblioteca (elegido en el catálogo): su editor ofrece además
  // rehacerlo con IA. Ya NO oculta los submenús: con el catálogo aquí dentro,
  // esconder las pestañas dejaba al usuario sin manera de volver.
  const editandoBiblioteca = !!seleccionado && esObjetoLibreria(seleccionado)

  // Ubicaciones con objetos: cada cuarto que tenga objetos + el mapa.
  const ubicaciones = useMemo<Ubicacion[]>(() => {
    const arr: Ubicacion[] = []
    for (const c of cuartos) {
      const objs = objetos.filter((o) => o.roomId === c.id)
      if (objs.length) arr.push({ id: c.id, icon: c.icon, nombre: nombreCuarto(c), objetos: objs })
    }
    // El mapa (los objetos de la biblioteca NO se listan aquí; se editan de a uno desde el inventario).
    const mapa = objetos.filter((o) => o.roomId === MAPA_ROOM)
    if (mapa.length) arr.push({ id: MAPA_ROOM, icon: '🗺️', nombre: t('editor.obj.mapa', 'Mapa'), objetos: mapa })
    return arr
  }, [cuartos, objetos, t, nombreCuarto])

  // Con el catálogo del inventario abierto, los objetos ya colocados se pueden
  // arrastrar en la escena aunque se esté editando un cuarto concreto: es lo que
  // hacía el inventario cuando vivía en el menú lateral.
  useEffect(() => {
    setInventarioObjetosActivo(objRaiz === 'inventario')
  }, [objRaiz, setInventarioObjetosActivo])
  useEffect(() => () => setInventarioObjetosActivo(false), [setInventarioObjetosActivo])

  // Crea un objeto de geometría básica en el destino elegido y lo abre para editar.
  const crearObjetoPiezas = async () => {
    const destino = await pedirDestinoObjeto()
    if (!destino) return
    const id = await addObjetoPiezas(plantillaObjetoPiezas(), '#f59e0b', destino)
    setObjetoSel(id)
  }

  // Selecciona el primer objeto al entrar (o si el seleccionado dejó de existir).
  // Solo en la rama Crear: en el inventario elegir uno saltaría al editor solo.
  useEffect(() => {
    if (objRaiz !== 'crear' || seleccionado || ubicaciones.length === 0) return
    const primero = ubicaciones[0].objetos[0]
    if (primero?.id != null) setObjetoSel(primero.id)
  }, [objRaiz, seleccionado, ubicaciones, setObjetoSel])

  // El taller es el propio editor a pantalla completa: los muebles se diseñan
  // por medidas (mm) y no pieza a pieza, así que no cabe en el panel angosto.
  const botonTaller = (
    <BotonTaller icono="taller" onClick={() => useTallerMuebles.getState().abrirNuevo()}>
      {t('editor.obj.taller', 'Taller de muebles')}
    </BotonTaller>
  )

  const botonCrear = (
    <BotonTaller icono="muro" onClick={crearObjetoPiezas}>
      {t('editor.obj.tallerPiezas', 'Taller con piezas 3D')}
    </BotonTaller>
  )

  // Generar un objeto o una pieza arquitectónica con IA y abrirlo para editar, en
  // el destino que elija el usuario (mapa o cuarto). Va plegado: es el bloque más
  // alto de los cuatro y así los talleres se leen como una lista de opciones.
  const generadorIA = iaHabilitada() && (
    <div className="space-y-1.5">
      <BotonTaller
        icono="brillo"
        onClick={() => setIaAbierta(!iaAbierta)}
        chevron={iaAbierta ? 'desplegado' : 'plegado'}
      >
        {t('editor.obj.construirIA', 'Construir con IA')}
      </BotonTaller>
      {iaAbierta && (
        <GenerarObjetoIA
          onCrear={async (piezas, grupo, desc) => {
            const destino = await pedirDestinoObjeto()
            if (!destino) return
            const id = await addObjetoPiezas(
              piezas,
              piezas[0]?.color ?? '#f59e0b',
              destino,
              grupo && grupo !== 'ninguno' ? grupo : undefined,
            )
            // Sin esto nacía sin nombre: lo que se pidió es el mejor nombre.
            await setObjetoNombre(id, desc)
            setObjetoSel(id)
          }}
          onCrearFoto={async (foto, desc) => {
            const destino = await pedirDestinoObjeto()
            if (!destino) return
            const id = await addObjeto(destino, TIPO_CUADRO_FOTO, '#8b5a2b', undefined, undefined, { foto })
            await setObjetoNombre(id, desc)
            setObjetoSel(id)
          }}
        />
      )}
    </div>
  )

  const subirGlb = (
    <SubirGlb
      onCrearGlb={async (glb) => {
        const destino = await pedirDestinoObjeto()
        if (!destino) return
        const id = await addObjetoGlb(glb, '#f59e0b', destino)
        setObjetoSel(id)
      }}
    />
  )

  /** Lo que ofrece «Función especial»: un grupo de acción o «Dale vida». */
  const funcionEspecial: FuncionEspecial = esVida(seleccionado?.animacion)
    ? 'vida'
    : seleccionado
      ? (grupoAccionDe(seleccionado.tipo, seleccionado.grupoAccion) ?? '')
      : ''

  /**
   * Las funciones son EXCLUYENTES: sentarse ancla al avatar en la posición
   * guardada del objeto y «Dale vida» lo mueve por su cuenta. Se limpia primero
   * y se asigna después, así que a medio camino nunca hay dos.
   *
   * «Dale vida» se escribe por `setObjetoAnimacion` a propósito: esa acción sella
   * el hambre y los mimos al estrenar el preset; sin ese sellado el objeto nace
   * hambriento y aburrido.
   */
  const cambiarFuncion = async (v: FuncionEspecial) => {
    const id = seleccionado?.id
    if (id == null) return
    if (funcionEspecial === 'vida' && v !== 'vida') {
      await setObjetoAnimacion(id, conPresetVida(seleccionado?.animacion, false))
    }
    if (v === 'vida') {
      if (seleccionado?.grupoAccion) await setObjetoGrupoAccion(id, null)
      await setObjetoAnimacion(id, conPresetVida(seleccionado?.animacion, true))
    } else {
      await setObjetoGrupoAccion(id, v ? (v as GrupoAccion) : null)
    }
  }

  const ubicActiva = seleccionado
    ? ubicaciones.find((u) => u.id === seleccionado.roomId) ?? ubicaciones[0]
    : ubicaciones[0]
  const escala = seleccionado?.escala ?? ESCALA_DEFAULT
  // Efecto ajustable del especial seleccionado (agua/luz/juego); null = sin slider.
  const fxGrupo = seleccionado ? grupoFx(seleccionado.tipo) : null

  const tabsRaiz: ItemPestana<ObjRaiz>[] = [
    { id: 'crear', clave: 'editor.obj.tabCrear', labelEs: 'Crear', icono: 'agregar' },
    { id: 'inventario', clave: 'nav.menu.inventarios', labelEs: 'Inventario', icono: 'inventario' },
  ]
  const tabsCrear: ItemPestana<ObjCrear>[] = [
    // El id sigue siendo 'crear' (lo guarda el store y lo usan las anclas de
    // tutorial); solo cambia el rótulo, que ahora agrupa los cuatro talleres.
    { id: 'crear', clave: 'editor.obj.tabTalleres', labelEs: 'Talleres', icono: 'taller' },
    { id: 'editar', clave: 'editor.obj.tabEditar', labelEs: 'Editar', icono: 'editar' },
  ]
  const tabsInv: ItemPestana<ObjInv>[] = [
    { id: 'mapa', clave: 'editor.obj.mapa', labelEs: 'Mapa', icono: 'mapa' },
    { id: 'catalogo', clave: 'editor.obj.catalogo', labelEs: 'Catálogo', icono: 'carpeta' },
  ]

  return (
    <div className="space-y-3">
      {/* Dos ramas: hacer objetos nuevos (y editarlos) o traerlos del inventario */}
      <PestanasCarpeta
        items={tabsRaiz}
        activo={objRaiz}
        onCambio={setObjRaiz}
        prefijoTut="editor.obj.raiz"
        variante="raiz"
      />
      <PestanasCarpeta
        items={objRaiz === 'crear' ? tabsCrear : tabsInv}
        activo={objRaiz === 'crear' ? objCrear : objInv}
        onCambio={(id) =>
          objRaiz === 'crear' ? setObjCrear(id as ObjCrear) : setObjInv(id as ObjInv)
        }
        prefijoTut={objRaiz === 'crear' ? 'editor.obj.sub' : 'editor.obj.inv'}
        variante="sub"
      />

      {objRaiz === 'crear' && objCrear === 'crear' && (
        <div className="space-y-2">
          {botonTaller}
          {botonCrear}
          {generadorIA}
          {subirGlb}
        </div>
      )}

      {objRaiz === 'inventario' && objInv === 'mapa' && (
        ubicaciones.length === 0 ? (
          <p className="text-xs text-white/40">
            {t('editor.obj.sinObjetos', 'Aún no hay objetos. Créalos en la pestaña Crear.')}
          </p>
        ) : (
        <>
        {/* Ubicación: cuartos con objetos + el mapa */}
        <div className="flex flex-wrap gap-1.5">
          {ubicaciones.map((u) => {
            const activa = ubicActiva.id === u.id
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  const p = u.objetos[0]
                  if (p?.id != null) setObjetoSel(p.id)
                }}
                title={u.nombre}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  activa
                    ? 'border-accent/50 bg-accent text-accent-ink'
                    : 'border-white/10 bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                <span className="text-base leading-none"><Icono emoji={u.icon} /></span>
                <span className="max-w-[7rem] truncate">{u.nombre}</span>
              </button>
            )
          })}
        </div>

        {/* Objetos de la ubicación activa: tocar uno lo selecciona y abre Editar */}
        <div className="grid grid-cols-4 gap-2">
          {ubicActiva.objetos.map((o) => {
            const sel = o.id === objetoSel
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  if (o.id != null) setObjetoSel(o.id)
                }}
                title={nombreObjeto(o, t)}
                className={`flex items-center justify-center rounded-lg border p-1.5 transition ${
                  sel
                    ? 'border-accent/60 bg-accent/10'
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <MiniaturaModelo
                  tipo={o.tipo}
                  color={o.color}
                  tema={tema}
                  piezas={o.piezas}
                  modeloGlb={o.modeloGlb}
                  foto={o.foto}
                  texto={o.texto}
                  idObjeto={o.id}
                  className="h-12 w-full object-contain"
                />
              </button>
            )
          })}
        </div>
        </>
        )
      )}

      {/* El catálogo entero, partido en dos carpetas: lo normal y lo que hace algo */}
      {objRaiz === 'inventario' && objInv === 'catalogo' && (
        <div data-tut="editor.obj.catalogo" className="flex flex-col gap-1.5">
          <Carpeta
            nivel={0}
            titulo={t('inv.subObjetos', 'Objetos')}
            icono="sofa"
            conteo={0}
            abierta={catAbierto === 'objetos'}
            onAlternar={() => setCatAbierto(catAbierto === 'objetos' ? null : 'objetos')}
          >
            <ObjetosCatalogo anidado />
          </Carpeta>
          <Carpeta
            nivel={0}
            titulo={t('inv.subEspeciales', 'Objetos especiales')}
            icono="auto"
            conteo={0}
            abierta={catAbierto === 'especiales'}
            onAlternar={() => setCatAbierto(catAbierto === 'especiales' ? null : 'especiales')}
          >
            <ObjetosCatalogo anidado soloCategorias={CATS_ESPECIALES} />
          </Carpeta>
          <BotonRestaurarObjetos />
        </div>
      )}

      {objRaiz === 'crear' && objCrear === 'editar' && !seleccionado && (
        <p className="text-xs text-white/40">
          {t('editor.obj.editarVacio', 'Elige un objeto en la pestaña Mapa, o crea uno nuevo.')}
        </p>
      )}

      {/* Vista previa 3D + propiedades del objeto seleccionado */}
      {seleccionado && objRaiz === 'crear' && objCrear === 'editar' && (
        <>
          <PreviewObjeto3D
            key={seleccionado.id}
            tipo={seleccionado.tipo}
            color={seleccionado.color}
            color2={seleccionado.color2}
            escala={escala}
            rotY={seleccionado.rotY ?? 0}
            rotX={seleccionado.rotX ?? 0}
            rotZ={seleccionado.rotZ ?? 0}
            alturaY={seleccionado.y ?? 0}
            temaId={temaId}
            piezas={seleccionado.piezas}
            modeloGlb={seleccionado.modeloGlb}
            foto={seleccionado.foto}
            texto={seleccionado.texto}
            anim={seleccionado.animacion}
            fx={seleccionado.fx}
            separado={seleccionado.separado}
            onPiezasChange={
              seleccionado.tipo === TIPO_PIEZAS && seleccionado.id != null
                ? (p) => setObjetoPiezas(seleccionado.id!, p)
                : undefined
            }
            onActivarPiezas={
              // Un .glb es UN objeto entero: no se descompone en piezas (evita el cubo).
              // Los especiales tampoco: perderían la foto/el reflejo.
              seleccionado.tipo !== TIPO_PIEZAS && seleccionado.tipo !== TIPO_GLB &&
              !esTipoEspecial(seleccionado.tipo) && seleccionado.id != null
                ? () =>
                    convertirObjetoAPiezas(
                      seleccionado.id!,
                      // Réplica fiel de la forma real (objetos del catálogo/recursos).
                      piezasDesdeObjeto(seleccionado.tipo, seleccionado.color, baseDe(temaId), seleccionado.separado) ??
                        plantillaObjetoPiezas(seleccionado.color),
                    )
                : undefined
            }
          />
          {seleccionado.tipo === TIPO_PIEZAS || seleccionado.tipo === TIPO_GLB ? (
            /* Objetos de piezas o con modelo .glb: nombre editable + eliminar. */
            <div className="flex items-stretch gap-1.5">
              <input
                value={seleccionado.nombre ?? ''}
                onChange={(e) =>
                  seleccionado.id != null && setObjetoNombre(seleccionado.id, e.target.value)
                }
                placeholder={t('editor.obj.nombrePh', 'Nombre del objeto')}
                className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-sm font-semibold text-white/85 placeholder:font-normal placeholder:text-white/25 focus:outline-none"
              />
              <button
                type="button"
                onClick={async () => {
                  if (seleccionado.id == null) return
                  await removeObjeto(seleccionado.id)
                  setObjetoSel(null)
                }}
                title={t('editor.obj.eliminar', 'Eliminar objeto')}
                className="grid w-9 place-items-center rounded-md border border-white/10 bg-white/5 text-sm transition hover:bg-red-500/25"
              >
                <Icono nombre="basura" />
              </button>
            </div>
          ) : (
            <p className="text-sm font-semibold text-white/85">{nombreObjeto(seleccionado, t)}</p>
          )}

          {/* Salió del taller: se reabre ahí para ajustarle las medidas en vez
              de tener que moverle las piezas a mano. */}
          {seleccionado.mueble && seleccionado.id != null && (
            <button
              type="button"
              onClick={() =>
                seleccionado.id != null &&
                seleccionado.mueble &&
                useTallerMuebles.getState().abrirDeObjeto(seleccionado.id, seleccionado.mueble)
              }
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-2.5 py-2 text-xs font-semibold text-accent transition hover:bg-accent/20"
            >
              <Icono nombre="taller" /> {t('editor.obj.tallerEditar', 'Editar en el taller')}
            </button>
          )}

          {/* Biblioteca: generar con IA o subir un .glb para ESTE objeto (queda en su carpeta). */}
          {editandoBiblioteca && (seleccionado.tipo === TIPO_PIEZAS || seleccionado.tipo === TIPO_GLB) && (
            <GenerarObjetoIA
              onCrear={(piezas, grupo) =>
                seleccionado.id != null && setObjetoPiezas(seleccionado.id, piezas, grupo)
              }
              onCrearGlb={(glb) =>
                seleccionado.id != null && setObjetoModeloGlb(seleccionado.id, glb)
              }
            />
          )}

          <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-3">
            {/* Anuncios: el texto que muestra el letrero (nombre de la casa, frase…). */}
            {esAnuncio(seleccionado.tipo) && (
              <PropiedadGrupo titulo={<><Icono nombre="editar" /> {t('editor.obj.texto', 'Texto')}</>}>
                <div className="space-y-1.5">
                  <textarea
                    rows={2}
                    value={seleccionado.texto ?? ''}
                    onChange={(e) =>
                      seleccionado.id != null && setObjetoTexto(seleccionado.id, e.target.value)
                    }
                    placeholder={t('editor.obj.textoPh', 'El nombre de tu MindHaOS o una frase…')}
                    className="w-full resize-none rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-sm text-white/85 placeholder:text-white/25 focus:outline-none"
                  />
                  <p className="text-[10px] leading-snug text-white/35">
                    {t('editor.obj.textoAyuda', 'Enter agrega otra línea. Vacío = texto de muestra.')}
                  </p>
                </div>
              </PropiedadGrupo>
            )}

            {/* Cuadro, espectacular y pantallas: la foto (o GIF, en pantallas) que se muestra dentro. */}
            {(seleccionado.tipo === TIPO_CUADRO_FOTO || seleccionado.tipo === TIPO_ESPECTACULAR || esPantalla(seleccionado)) && (
              <PropiedadGrupo titulo={<><Icono nombre="foto" /> {t('editor.obj.foto', 'Foto')}</>}>
                <div className="space-y-1.5">
                  <label className="block cursor-pointer rounded-md border border-accent/30 bg-accent/10 px-2 py-1.5 text-center text-[11px] font-semibold text-accent transition hover:bg-accent/20">
                    <Icono nombre="foto" />{' '}
                    {seleccionado.foto
                      ? t('editor.obj.cambiarFoto', 'Cambiar la foto')
                      : t('editor.obj.subirFoto', 'Subir una foto')}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0]
                        e.target.value = ''
                        if (!f || seleccionado.id == null) return
                        // En pantallas el GIF se guarda tal cual: recomprimirlo lo dejaría quieto.
                        const gif = esPantalla(seleccionado) && f.type === 'image/gif' && f.size <= GIF_MAX_BYTES
                        await setObjetoFoto(seleccionado.id, gif ? f : await comprimirFoto(f))
                      }}
                    />
                  </label>
                  {seleccionado.foto && (
                    <button
                      type="button"
                      onClick={() => seleccionado.id != null && setObjetoFoto(seleccionado.id, undefined)}
                      className="block w-full rounded-md border border-white/10 bg-white/5 px-2 py-1 text-center text-[11px] text-white/60 transition hover:bg-red-500/25"
                    >
                      <Icono nombre="basura" /> {t('editor.obj.quitarFoto', 'Quitar la foto')}
                    </button>
                  )}
                  <p className="text-[10px] leading-snug text-white/35">
                    {esPantalla(seleccionado)
                      ? t('editor.obj.fotoAyudaPantalla', 'Una imagen o un GIF animado (hasta 10 MB) llena la pantalla.')
                      : seleccionado.tipo === TIPO_ESPECTACULAR
                        ? t('editor.obj.fotoAyudaPanel', 'La foto llena el panel; el texto queda en una banda encima.')
                        : t('editor.obj.fotoAyuda', 'El marco adopta la proporción de tu foto.')}
                  </p>
                </div>
              </PropiedadGrupo>
            )}

            {/* Objetos de piezas con el engrane ⚙️ abierto: editor de piezas (forma). */}
            {seleccionado.tipo === TIPO_PIEZAS && piezasControles && (
              <PropiedadGrupo titulo={<><Icono nombre="muro" /> {t('editor.obj.forma', 'Forma')}</>}>
                <EditorPiezas
                  piezas={seleccionado.piezas ?? []}
                  onChange={(p) => seleccionado.id != null && setObjetoPiezas(seleccionado.id, p)}
                  onRestaurar={() => {
                    if (seleccionado.id == null) return
                    // Convertido: vuelve a su modelo original; creado de piezas: a la caja inicial.
                    if (seleccionado.tipoOriginal) restaurarObjetoPredeterminado(seleccionado.id)
                    else setObjetoPiezas(seleccionado.id, plantillaObjetoPiezas(seleccionado.color))
                  }}
                />
              </PropiedadGrupo>
            )}

            {/* El color no aplica a piezas (cada una tiene el suyo) ni a un .glb (trae su propio material). */}
            {seleccionado.tipo !== TIPO_PIEZAS && seleccionado.tipo !== TIPO_GLB && (
              <PropiedadGrupo titulo={t('editor.obj.color', 'Color')}>
                <ColorPicker
                  value={seleccionado.color}
                  onChange={(c) => seleccionado.id != null && setObjetoColor(seleccionado.id, c)}
                />
              </PropiedadGrupo>
            )}

            {/* Segundo color: solo lo pintan los muebles detallados (sin tema y sin sus partes sueltas). */}
            {(() => {
              const segundo = detallados && !baseDe(temaId) && !seleccionado.separado ? segundoColorDe(seleccionado.tipo) : null
              if (!segundo || seleccionado.id == null) return null
              const id = seleccionado.id
              const [clave, es] = PARTE_SEGUNDA[segundo.parte]
              return (
                <PropiedadGrupo titulo={t(clave, es)}>
                  <ColorPicker value={seleccionado.color2 ?? segundo.base} onChange={(c) => setObjetoColor2(id, c)} />
                  {seleccionado.color2 && (
                    <button
                      type="button"
                      onClick={() => setObjetoColor2(id, undefined)}
                      className="mt-1 text-[11px] text-white/50 underline hover:text-white/80"
                    >
                      {t('prop.restablecer', 'Restablecer')}
                    </button>
                  )}
                </PropiedadGrupo>
              )
            })()}


            {/* Tamaño/posición/rotación del objeto completo: siempre en objetos con forma
                fija (glb, catálogo, recursos); en piezas, solo con el engrane ⚙️ cerrado
                (abierto se edita cada pieza por separado, arriba). */}
            {(seleccionado.tipo !== TIPO_PIEZAS || !piezasControles) && (
              <div className="space-y-1.5">
                {/* Intensidad del efecto del especial: agua, luz o velocidad del juego. */}
                {fxGrupo && (
                  <SliderProp
                    label={
                      fxGrupo === 'agua'
                        ? t('editor.obj.fxAgua', 'Intensidad del agua')
                        : fxGrupo === 'luz'
                          ? t('editor.obj.fxLuz', 'Intensidad de la luz')
                          : t('editor.obj.fxJuego', 'Velocidad del juego')
                    }
                    value={seleccionado.fx ?? FX_DEFAULT}
                    min={FX_MIN}
                    max={FX_MAX}
                    step={0.05}
                    fmt={(v) => `${Math.round(v * 100)}%`}
                    onChange={(v) => seleccionado.id != null && setObjetoFx(seleccionado.id, v)}
                    onReset={() => seleccionado.id != null && setObjetoFx(seleccionado.id, FX_DEFAULT)}
                  />
                )}
                <SliderProp
                  label={t('editor.obj.tamano', 'Tamaño')}
                  value={escala}
                  min={ESCALA_MIN}
                  max={ESCALA_MAX}
                  step={0.05}
                  fmt={(v) => `${Math.round(v * 100)}%`}
                  onChange={(v) => seleccionado.id != null && setObjetoEscala(seleccionado.id, v)}
                  onReset={() => seleccionado.id != null && setObjetoEscala(seleccionado.id, ESCALA_DEFAULT)}
                />
                <SliderProp
                  label={t('editor.obj.altura', 'Altura')}
                  value={seleccionado.y ?? 0}
                  min={0}
                  max={4}
                  step={0.1}
                  fmt={(v) => v.toFixed(1)}
                  onChange={(v) => seleccionado.id != null && setObjetoAltura(seleccionado.id, v)}
                  onReset={() => seleccionado.id != null && setObjetoAltura(seleccionado.id, 0)}
                />
                <NivelApoyo o={seleccionado} />
                <SliderProp
                  label={t('editor.obj.girar', 'Girar (Y)')}
                  value={seleccionado.rotY ?? 0}
                  min={0}
                  max={359}
                  step={1}
                  fmt={(v) => `${Math.round(v)}°`}
                  onChange={(v) => seleccionado.id != null && setObjetoRotEje(seleccionado.id, 'y', v)}
                  onReset={() => seleccionado.id != null && setObjetoRotEje(seleccionado.id, 'y', 0)}
                  extra={
                    <>
                      <BotonGiro90
                        title={t('editor.obj.girIzq', 'Girar 90° a la izquierda')}
                        onClick={() =>
                          seleccionado.id != null && setObjetoRotEje(seleccionado.id, 'y', (seleccionado.rotY ?? 0) - 90)
                        }
                      >
                        ⟲
                      </BotonGiro90>
                      <BotonGiro90
                        title={t('editor.obj.girDer', 'Girar 90° a la derecha')}
                        onClick={() =>
                          seleccionado.id != null && setObjetoRotEje(seleccionado.id, 'y', (seleccionado.rotY ?? 0) + 90)
                        }
                      >
                        ⟳
                      </BotonGiro90>
                    </>
                  }
                />
                <SliderProp
                  label={t('editor.obj.inclinarX', 'Inclinar (X)')}
                  value={seleccionado.rotX ?? 0}
                  min={0}
                  max={359}
                  step={1}
                  fmt={(v) => `${Math.round(v)}°`}
                  onChange={(v) => seleccionado.id != null && setObjetoRotEje(seleccionado.id, 'x', v)}
                  onReset={() => seleccionado.id != null && setObjetoRotEje(seleccionado.id, 'x', 0)}
                />
                <SliderProp
                  label={t('editor.obj.inclinarZ', 'Inclinar (Z)')}
                  value={seleccionado.rotZ ?? 0}
                  min={0}
                  max={359}
                  step={1}
                  fmt={(v) => `${Math.round(v)}°`}
                  onChange={(v) => seleccionado.id != null && setObjetoRotEje(seleccionado.id, 'z', v)}
                  onReset={() => seleccionado.id != null && setObjetoRotEje(seleccionado.id, 'z', 0)}
                />
              </div>
            )}

            {/* Animación: aplica a cualquier tipo de objeto (el preset mueve el conjunto). */}
            <PropiedadGrupo titulo={<><Icono nombre="brillo" /> {t('editor.anim.titulo', 'Animación')}</>}>
              <EditorAnimacion
                anim={seleccionado.animacion}
                onChange={(a) => seleccionado.id != null && setObjetoAnimacion(seleccionado.id, a)}
                piezas={seleccionado.tipo === TIPO_PIEZAS ? seleccionado.piezas : undefined}
                onAplicarPose={
                  seleccionado.tipo === TIPO_PIEZAS && seleccionado.id != null
                    ? (p) => setObjetoPiezas(seleccionado.id!, p)
                    : undefined
                }
              />
              {/* Función especial (sentarse/acostarse/conducir/darle vida): la IA
                  clasifica las tres primeras al crear el objeto y aquí se corrigen
                  a mano; «Dale vida» siempre se elige aquí. Oculto en tipos con
                  mecanismo propio (especiales de plantilla y los 4 vehículos) y en
                  .glb (sin bounding box fiable). */}
              {seleccionado.tipo !== TIPO_GLB &&
                !esTipoEspecial(seleccionado.tipo) &&
                !esVehiculo(seleccionado.tipo) &&
                seleccionado.id != null && (
                  <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
                      {t('editor.obj.grupoAccion', 'Función especial')}
                    </p>
                    <select
                      value={funcionEspecial}
                      onChange={(e) => void cambiarFuncion(e.target.value as FuncionEspecial)}
                      className="w-full cursor-pointer rounded-md border border-white/10 bg-white/5 px-1.5 py-1 text-[11px] text-white/85 focus:outline-none [&>option]:bg-[var(--ui-panel)]"
                    >
                      <option value="">{t('editor.obj.grupoNinguno', '— (ninguno)')}</option>
                      <option value="asiento">{t('editor.obj.grupoAsiento', 'Sentarse')}</option>
                      <option value="acostarse">{t('editor.obj.grupoAcostarse', 'Acostarse')}</option>
                      <option value="vehiculo">{t('editor.obj.grupoVehiculo', 'Conducir')}</option>
                      <option value="vida">{t('editor.obj.grupoVida', 'Dale vida')}</option>
                    </select>
                    {funcionEspecial === 'vida' && (
                      <AjustesVida
                        anim={seleccionado.animacion}
                        onChange={(a) =>
                          seleccionado.id != null && setObjetoAnimacion(seleccionado.id, a)
                        }
                      />
                    )}
                  </div>
                )}
            </PropiedadGrupo>
          </div>
        </>
      )}
    </div>
  )
}

/** Botón diminuto de giro rápido 90° (integrado en la fila de rotación). */
function BotonGiro90({
  children,
  title,
  onClick,
}: {
  children: ReactNode
  title: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="grid h-5 w-5 place-items-center rounded text-sm text-white/50 transition hover:bg-white/10 hover:text-white/85"
    >
      {children}
    </button>
  )
}

/**
 * Bloque: generar con IA un objeto o una pieza arquitectónica a partir de una
 * descripción en texto (cada categoría usa un prompt especializado en
 * `generarModelo3D`) o subir un modelo `.glb` propio (se optimiza/decima al vuelo,
 * ver `optimizarGlb`). El resultado son piezas o un modelo, editables como
 * cualquier objeto.
 */
function GenerarObjetoIA({
  onCrear,
  onCrearFoto,
  onCrearGlb,
}: {
  onCrear: (piezas: Pieza3D[], grupo: GrupoAccion | 'ninguno' | null, desc: string) => void
  /** Pidieron una foto: la imagen generada va en un cuadro. Sin él, solo se avisa. */
  onCrearFoto?: (foto: Blob, desc: string) => void
  /** Con él, la subida de .glb va dentro (la biblioteca la quiere junta). */
  onCrearGlb?: (glb: Blob) => void
}) {
  const t = useT()
  const [desc, setDesc] = useState('')
  const [tipo, setTipo] = useState<'objeto' | 'arquitectura'>('objeto')
  const [estilo, setEstilo] = useState<EstiloModelo3D>('normal')
  const [generando, setGenerando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  /** Lo que la IA simplificó al crearlo y cómo pedirlo mejor (su NOTA). */
  const [nota, setNota] = useState<string | null>(null)

  const generar = async () => {
    if (!desc.trim() || generando) return
    setGenerando(true)
    setError(null)
    setNota(null)
    try {
      const r = await generarModelo3D(desc.trim(), tipo, estilo)
      onCrear(r.piezas, r.grupo, desc.trim())
      setNota(r.nota)
      setDesc('')
    } catch (err) {
      if (err instanceof PideImagen3D && onCrearFoto) {
        try {
          onCrearFoto(await generarImagen(err.prompt, 1024), desc.trim())
          setNota(err.message || null)
          setDesc('')
          return
        } catch (errImg) {
          err = errImg
        }
      }
      console.warn('[MPH] No se pudo generar el objeto 3D:', err)
      setError(
        mensajeError3D(err, t('editor.obj.formaError', 'No pude crear la forma. Revisa el modelo de IA e inténtalo de nuevo.')),
      )
    } finally {
      setGenerando(false)
    }
  }

  const categorias: { id: 'objeto' | 'arquitectura'; emoji: string; label: string }[] = [
    { id: 'objeto', emoji: '📦', label: t('editor.obj.tipoObjeto', 'Objeto') },
    { id: 'arquitectura', emoji: '🏛️', label: t('editor.obj.tipoArq', 'Arquitectura') },
  ]

  return (
    <div className="space-y-1.5 rounded-lg border border-white/10 bg-white/5 p-2">
      {/* Generar con IA (categoría, estilo, descripción): cuesta créditos. La
          subida manual de .glb de abajo es gratis. */}
      {iaHabilitada() && (
      <>
      {/* Categoría: afina el prompt (proporciones de mueble vs. escala arquitectónica). */}
      <div className="flex overflow-hidden rounded-md border border-white/10">
        {categorias.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setTipo(c.id)}
            className={`flex-1 px-2 py-1 text-[11px] font-semibold transition ${
              tipo === c.id ? 'bg-accent text-accent-ink' : 'bg-white/5 text-white/55 hover:bg-white/10'
            }`}
          >
            <Icono emoji={c.emoji} /> {c.label}
          </button>
        ))}
      </div>

      {/* Estilo: modula el prompt (nivel de detalle, formas, colores). */}
      <label className="flex items-center gap-1.5 text-[11px] text-white/45">
        {t('editor.obj.estilo', 'Estilo')}
        <select
          value={estilo}
          onChange={(e) => setEstilo(e.target.value as EstiloModelo3D)}
          className="min-w-0 flex-1 cursor-pointer rounded-md border border-white/10 bg-white/5 px-1.5 py-1 text-[11px] text-white/85 focus:outline-none [&>option]:bg-[var(--ui-panel)]"
        >
          <option value="normal">{t('editor.obj.estiloNormal', 'Normal')}</option>
          <option value="detallado">{t('editor.obj.estiloDetallado', 'Detallado')}</option>
          <option value="minimalista">{t('editor.obj.estiloMinimalista', 'Minimalista')}</option>
          <option value="redondeado">{t('editor.obj.estiloRedondeado', 'Redondeado')}</option>
          <option value="bloques">{t('editor.obj.estiloBloques', 'Bloques (voxel)')}</option>
        </select>
      </label>

      <div className="flex gap-1.5">
        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && generar()}
          placeholder={
            !iaActiva()
              ? t('editor.obj.formaSinIa', 'Describir la forma requiere IA (elige modelo en la barra)')
              : tipo === 'objeto'
                ? t('editor.obj.formaPhObj', 'Descríbelo: "silla de madera con cojín rojo"')
                : t('editor.obj.formaPhArq', 'Descríbelo: "columna griega con base"')
          }
          disabled={!iaActiva() || generando}
          className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-sm text-white/85 placeholder:text-white/25 focus:outline-none disabled:opacity-40"
        />
        <button
          type="button"
          onClick={generar}
          disabled={!iaActiva() || generando || !desc.trim()}
          className="rounded-md border border-accent/30 bg-accent/10 px-2.5 text-xs font-semibold text-accent transition hover:bg-accent/20 disabled:opacity-30"
          title={t('editor.obj.formaGenerar', 'Crear con IA')}
        >
          {generando ? <span className="animate-pulse">…</span> : <Icono nombre="brillo" />}
        </button>
        <Creditos op={OP_OBJETO_3D} />
      </div>
      </>
      )}
      {error && <p className="px-1 text-[10px] text-red-400/80">{error}</p>}
      {nota && <p className="px-1 text-[10px] text-white/55">{nota}</p>}

      {onCrearGlb && <SubirGlb onCrearGlb={onCrearGlb} compacto />}
    </div>
  )
}

/**
 * Una de las cuatro entradas de «Talleres»: todas con el mismo aspecto para que
 * se lean como una lista de opciones y no como botones sueltos.
 */
function BotonTaller({
  icono,
  onClick,
  chevron,
  children,
}: {
  icono: NombreIcono
  onClick: () => void
  /** Flecha de plegado a la derecha (solo el bloque de IA la usa). */
  chevron?: NombreIcono
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={chevron ? chevron === 'desplegado' : undefined}
      className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-2.5 py-2 text-xs font-semibold text-accent transition hover:bg-accent/20"
    >
      <Icono nombre={icono} /> {children}
      {chevron && <Icono nombre={chevron} />}
    </button>
  )
}

/**
 * Subir un modelo `.glb` propio: se optimiza/decima al vuelo (`optimizarGlb`) y
 * entra como cualquier otro objeto. Es gratis — no pasa por la IA —, por eso vive
 * fuera del bloque de «Construir con IA».
 */
function SubirGlb({
  onCrearGlb,
  compacto = false,
}: {
  onCrearGlb: (glb: Blob) => void
  /** Dentro del generador de la biblioteca, donde va como una línea más. */
  compacto?: boolean
}) {
  const t = useT()
  const [optimizando, setOptimizando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const clases = compacto
    ? `block rounded-md border border-white/10 bg-white/5 px-2 py-1 text-center text-[11px] text-white/60 transition ${
        optimizando ? 'cursor-wait opacity-60' : 'cursor-pointer hover:bg-white/15'
      }`
    : `flex w-full items-center justify-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-2.5 py-2 text-xs font-semibold text-accent transition ${
        optimizando ? 'cursor-wait opacity-60' : 'cursor-pointer hover:bg-accent/20'
      }`
  return (
    <>
      <label className={clases}>
        {optimizando ? (
          <span className="animate-pulse">{t('editor.obj.optimizando', 'Optimizando modelo…')}</span>
        ) : (
          <>
            <Icono nombre="cuarto-bodega" /> {t('editor.obj.subirGlb', 'Subir modelo .glb')}
          </>
        )}
        <input
          type="file"
          accept=".glb,.gltf,model/gltf-binary"
          className="hidden"
          disabled={optimizando}
          onChange={async (e) => {
            const f = e.target.files?.[0]
            e.target.value = ''
            if (!f) return
            setOptimizando(true)
            setError(null)
            try {
              const { optimizarGlb } = await import('../../house/optimizarGlb')
              onCrearGlb(await optimizarGlb(f))
            } catch (err) {
              console.warn('[MPH] No se pudo optimizar el .glb:', err)
              setError(t('editor.obj.glbError', 'No pude procesar ese modelo .glb. ¿Es un archivo válido?'))
            } finally {
              setOptimizando(false)
            }
          }}
        />
      </label>
      {error && <p className="px-1 text-[10px] text-red-400/80">{error}</p>}
    </>
  )
}
