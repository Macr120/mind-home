# MindHaOS (antes Mind Planner Home, «MPH»; el código y los ids siguen diciendo MPH/mindhome)

App de una **casa isométrica 3D estilo Roblox** donde cada cuarto es una mini-app 2D
independiente pero interconectada (muchas apps en 1). Web (Vite + React) y móvil
con Capacitor (Android en `android/`, iOS en `ios/`).

## Organización por contexto

- **Estado del avance**: [`docs/AVANCE.md`](docs/AVANCE.md) — casa vs cada cuarto
- **Cómo trabajar sin ruido**: [`docs/COMO-TRABAJAR.md`](docs/COMO-TRABAJAR.md)
- **iOS (compilar, firmar, publicar)**: [`docs/IOS.md`](docs/IOS.md)
- **App Review de Apple (los seis envíos, el error 8 de StoreKit, Sign in with Apple nativo, cómo reenviar)**:
  [`docs/APP-REVIEW.md`](docs/APP-REVIEW.md) — leer ANTES de tocar la caja o reenviar
- **Escritorio (Electron, `.dmg`)**: [`docs/ESCRITORIO.md`](docs/ESCRITORIO.md)
- **Publicar en redes (altas en Google/TikTok/Meta y revisiones, paso a paso)**:
  [`docs/TRAMITES-REDES.md`](docs/TRAMITES-REDES.md) — el usuario lo hace acompañado,
  un paso a la vez; el código está en `docs/BACKEND.md` §6
- Etiquetas en prompts: `[CASA]`, `[DATOS]`, `[COCINA]`, …

## Stack
- **React 19 + TypeScript + Vite**
- **React Three Fiber + @react-three/drei** (Three.js) para la casa 3D
- **Zustand** para estado global (`src/core/state/houseStore.ts`)
- **Tailwind CSS v4** (plugin `@tailwindcss/vite`) para las apps 2D
- **Dexie (IndexedDB)** para datos locales — migrable a Supabase después

## Estructura
```
src/
  core/
    house/      escena 3D (House, Room3D, Character, RoomMarker, walls.ts)
    data/       db.ts (Dexie) + repository.ts (repos reactivos)
    state/      houseStore.ts (Zustand)
    ui/         HUD, RoomOverlay
    registry.ts contrato RoomModule + lista de cuartos/plantillas
  rooms/<id>/   UNA CARPETA POR CUARTO (la mini-app 2D)
```

## Reglas duras (no romper)
1. **Datos**: las apps de los cuartos NUNCA importan `db` directamente. Usan los
   repositorios de `src/core/data/repository.ts` (`useAll`, `add`, `update`, `remove`).
   Para datos nuevos: agrega la tabla en `db.ts` (sube `this.version(n)`) y crea un repo.
   `db.ts` es el único punto que toca IndexedDB (para migrar a Supabase se reescribe solo ese archivo).
2. **Geometría de paredes**: `src/core/house/walls.ts` es la ÚNICA fuente. La usan
   tanto el render (`Room3D`) como las colisiones (`Character`). No dupliques esa geometría.
3. **Contrato de cuarto**: cada `src/rooms/<id>/index.tsx` exporta por defecto un
   `RoomModule` y se registra en `src/core/registry.ts`.
4. **Idioma**: todo el texto de UI y los comentarios en **español**.
5. **Estilo**: tema oscuro (fondo `#0f1115`), Tailwind utility-first, sin librerías de
   UI externas. Las gráficas se hacen con divs/SVG (sin librería de charts).
6. **Variables de Configuraciones** (`idioma`, `estiloIconos`, `modoUI`, `temaUI` de
   `src/core/state/ajustesStore.ts` — el usuario las cambia en la pestaña Configuraciones).
   TODO cambio de UI debe respetarlas:
   - **Texto nuevo** → siempre `t('clave', 'Español')` (hook `useT` de `src/core/i18n/useT.ts`)
     y su traducción inglesa en `src/core/i18n/dict.ts` **en el mismo cambio**. Nunca texto
     visible hardcodeado (tampoco en `title`, `placeholder`, `alt` o `aria-label`).
   - **Icono nuevo** → siempre `<Icono nombre="...">` de `src/core/ui/iconos/` (o
     `<Icono emoji={dato}>` si el emoji viene de datos/BD); nunca un emoji crudo en JSX.
     Si no existe la entrada, añade el emoji a `EMOJIS` en `src/core/ui/iconos/catalogo.ts`
     Y su SVG a `SVGS` en `catalogo.svg.ts` (mismo nombre; el tipado obliga a ambos).
     No incrustes emojis dentro de los textos de `t()`.
   - **Excepciones que sí conservan emoji**: `<option>` de selects, `placeholder` de inputs,
     mensajes de celebración/notificación («¡Ganaste! 🎉»), frases de mascota
     (`core/chat/mascotas.ts`), etiquetas `<text>` dentro de SVG (croquis/diales) y
     cualquier emoji que el usuario guardó como dato.
   - Colores/tema: usa las clases `ui-*`/variables `--ui-*` (nunca hardcodear fondos).

## Agregar un cuarto nuevo
1. Crear `src/rooms/<id>/MiApp.tsx` — componente React 2D con Tailwind, tema oscuro.
2. Crear `src/rooms/<id>/index.tsx` exportando un `RoomModule` (alias de `Plantilla`,
   contrato en `registry.ts`):
   - Campos: `id` (único, kebab/lowercase), `nombre`, `icon`, `color`, `categoria`
     (`'cuerpo' | 'mente' | 'complemento' | 'config'`), `App`.
   - `posicion` ya NO existe (era del modelo viejo de cuadrícula fija; ahora el usuario
     ubica la app al asignarla a un objeto de un cuarto).
3. Registrar en `src/core/registry.ts`: importar y añadir a `plantillas[]` + su
   descripción en `DESCRIPCIONES`.
4. Datos nuevos: tabla en `db.ts` (sube `this.version(n)`) + repo en `repository.ts`.
5. Recurso 3D del cuarto: entrada en `SIEMBRA` de `src/core/house/modelosRecursos.tsx` +
   tipo/componente en `especialesPlantillaMeta.ts` y `especialesPlantilla.tsx`
   (`Furniture.tsx` ya no existe).
6. Enganchar al resto del núcleo (ver `src/rooms/ideas/` como referencia reciente):
   FUENTES de actividad en `src/core/gamificacion/actividad.ts`, tablas a sincronizar en
   `src/core/data/sync/syncables.ts`, textos en `src/core/i18n/dict.ts`, y si aplica,
   tutorial/comandos de chat/asistente propio.

## Cuartos
| # | Cuarto | App | Estado |
|---|--------|-----|--------|
| 1 | Cocina | Nutrición | ✅ |
| 2 | Ejercicio | Rutinas | ✅ |
| 3 | Recámara | Descanso + Anecdotario | ✅ |
| 4 | Despacho | Finanzas | ✅ |
| 5 | Biblioteca | Aprendizaje | ✅ |
| 6 | Entretenimiento | Películas, series, libros, juegos de mesa | ✅ |
| 7 | Sala | Viajes | ✅ |
| 8 | Jardín | Mindfulness | ✅ |
| 9 | Garage/Taller | Vehículos | ✅ |
| 10 | Diario | **Noticias (briefing RSS diario)** — NO es el anecdotario | ✅ |
| B | Hobbies | Pasatiempos y proyectos | ✅ |
| C | Anecdotario | Fotos y recuerdos (separado de Recámara) | ✅ |
| D | Idiomas | Tutor IA, vocabulario SRS y temario por niveles | ✅ |
| F | Ideas | Diario de ideas y lluvias, mapas conceptuales y diagramas para decidir | ✅ |
| G | Agenda | Trabajo (bandeja de pendientes y tablero Kanban), Salud en tres submenús (tú: citas por especialidad, medicamentos, cuidados y ciclo · prójimos · mascotas) y Personas (contactos y cumpleaños) | ✅ |
| H | Sala de cómputo | Dos pestañas: **Calculadora** —con el formulario de fórmulas en carpetas (Matemáticas, Física y Química de fábrica) colgando como menú plegable, notaciones en vez de teclado científico, y ocho modos que le cambian la vista entera (normal · **gráfica**, con sus cuatro tipos 2D/polar/paramétrica/superficie 3D · bases 2-16 · matrices · sistemas de ecuaciones · unidades · propina · regla de tres)— y **Hojas de cálculo** con exportación a Excel y PDF | ✅ |
| I | Metas | El planificador de TODA la casa en tres menús: **Metas** (la lista, agrupada por la app que las lleva), **Planes** (los cronogramas que propone la IA) y **Cronograma** (el eje del tiempo). Desde una meta se abre su hoja, y desde ella su eje acotado. No registra datos propios: lee las metas (`rutinas` con `esMeta`) y los planes (`planesMeta`) de las demás apps | ✅ |
| J | Archivo (id `archivos`) | La nube Pro tipo Drive: carpetas y archivos de cualquier tipo con vista previa (imagen, video, audio, PDF, texto), 10/30/100 GB según el nivel. Los bytes viven en Cloudflare R2 (Edge Function `almacen`, `core/cuenta/almacen.ts`); las filas `archivosNube`/`carpetasArchivo` solo llevan metadatos y viajan por el sync. Con la forma de Google Drive: menú lateral (Mi Archivo, **Cuartos**, Recientes, Destacados, Papelera), cuadrícula o lista, selección múltiple, clic derecho, buscador y orden; arrastrar y soltar con el gesto de la casa (`core/ui/comun/arrastre.tsx`, vale en táctil) y carpetas enteras desde el sistema. Cada cuarto de la casa tiene su carpeta: arriba lo que su app ya guarda (`rooms/archivos/fuentes.ts`, solo lectura) y debajo tus archivos. Los medios del Studio suben SOLOS a la nube (`core/studio/nubeStudio.ts`) y se bajan al usarlos en otro dispositivo. Papelera de 30 días (`core/cuenta/papelera.ts`) y enlaces públicos `mindhaos.com/d/<token>` (función `archivo-publico`). Sin plan: 90 días de solo lectura y luego `almacen-purga`. Ver `docs/BACKEND.md` §4 | ✅ |

| K | Laboratorio | Experimentos científicos en 3D (`rooms/laboratorio/experimentos/`), en cinco pestañas: **Física** (péndulo, tiro parabólico, resorte y masa, refracción de la luz con Snell, circuito en serie y paralelo), **Química** (el átomo del H al Ca, moléculas en 3D, gases en una caja, pH con indicador, estados del agua), **Biología** (célula animal y vegetal con sus organelos, ADN, depredador y presa con Lotka-Volterra, Mendel con cuadro de Punnett, selección natural de polillas con su gráfica), **Matemáticas** (funciones z = f(x, y), sólidos y volumen, círculo trigonométrico, probabilidad con dados, fractal de árbol) y **Tierra y espacio** (sistema solar con periodos reales, estaciones por la inclinación del eje, fases de la Luna con su vista desde la Tierra, placas tectónicas, eclipses según la distancia al nodo, ciclo del agua con punto de rocío de Magnus). Cada uno con controles, números en vivo (`calcular()` puro en `experimentos.ts`) y ficha «Qué pasa · Prueba esto · Dónde lo ves». Textos largos en `textos.<xx>.ts` (16 idiomas). No guarda datos | ✅ |
| L | Museo | Colección universal de uso libre (dominio público o licencia abierta): 9 salas curadas con 96 obras —pintura por épocas, Asia, México y las Américas, escultura, clásicos de la literatura y música con audio—, fichas en 16 idiomas (`rooms/museo/coleccion/`, imágenes y audios verificados en Wikimedia Commons), buscador en vivo (Cleveland Museum of Art y The Met para arte, Wikisource para libros, Commons para música), visor con zoom a 1920 px (`VisorZoom.tsx`), lector de Wikisource dentro de la app con marcador (`Lector.tsx`, convierte el HTML remoto a React por lista cerrada de etiquetas) y «Mi colección» en la tabla `coleccionMuseo` (v155, viaja con el sync). Los audios son mp3 en R2 (`media.mindhaos.com/museo/audio/`) | ✅ |
| M | Taller | Máquinas en 3D para entender cómo funcionan (`rooms/taller/maquinas/`). **Máquinas**: las seis máquinas simples con su escena y controles (palanca de 3 clases, plano inclinado, poleas, rueda y eje, tornillo, cuña; cuentas ideales en `simples.ts`) y mecanismos y vehículos (engranajes, banda, biela-pistón, leva, bicicleta, moto), animados y explicados. **Crear**: constructor sobre un tablero de frente con motores, manivelas, engranajes, catarinas, poleas, ruedas, pistones, levas, hélices y barras; piezas en el mismo punto comparten eje (por capas), los engranajes de una capa engranan solos y las catarinas/poleas/ruedas se unen con cadena, banda o suelo. El simulador cinemático puro (`modelo.ts`) da rpm, sentido, fuerza y km/h, y detecta trenes trabados. **Retos**: diez metas de menos a más (`retos.ts`: máquina de partida + `comprobar()` en vivo sobre el simulador) que se abren en el constructor y, al lograrse, explican la idea. Textos largos en `textos.<xx>.ts` (16 idiomas); «Mis máquinas» y los retos superados en las tablas `maquinasTaller`/`retosTaller` (v154, viajan por el sync; los retos cuentan como actividad del cuarto) | ✅ |
| N | Mantenimiento | Mantenimiento de la casa en cuatro pestañas: **Resumen** (semáforo, por arreglar, preventivos y gasto del año), **Reparaciones** (trabajos técnicos por especialidad —plomería, electricidad, gas…— con prioridad, estado, técnico, costo e historial), **Preventivo** (lo que toca cada tantos meses, proyectado en el calendario como el garaje: `rooms/mantenimiento/calendario.ts`, ámbitos `maMa:`/`maAv:`; «Ya lo hice» lo pasa al historial y empuja la fecha; 14 sugerencias típicas) y **Técnicos** (libreta por especialidad). Tablas `trabajosCasa`/`mantenimientosCasa`/`tecnicosCasa` (v156, viajan por el sync). Reutiliza el kit visual y las fechas del garaje | ✅ |

El kit común de Aprender (`core/aprendizaje` +
`rooms/_shared/aprendizaje/PestanaAprender.tsx`, con banco de preguntas y fechas en
`banco.ts`); su progreso va en las tablas genéricas del kit por `ambito`, sin tablas propias.
Cada unidad lleva guía (intro, errores típicos, consejo) y cada cuarto su tutorial «Lo
esencial» (`_shared/aprendizaje/tutorialAprender.ts`). Usan el mismo kit **Cómputo**
(matemáticas), **Arte** (pestaña Aprender: dibujo, color, fotografía e historia del arte),
**Idiomas** (pestaña Lengua: gramática, literatura y argumentación; `rooms/idiomas/lengua/`,
ámbito `idiomas`, aparte del Leitner por palabra) e **Ideas** (pestaña Filosofía;
`rooms/ideas/filosofia/`, ámbito `ideas`).
La Biblioteca suma la práctica de todos por pilar (`PRACTICA_POR_PILAR`/`PRACTICA_POR_TEMA`
en `core/aprendizaje/progreso.ts`); el vocabulario Leitner de Idiomas suma al pilar Lengua, contado en palabras.
**Los 12 pilares** (`rooms/biblioteca/pilares.ts`, reforma del 1 dic 2026, migración v157): Filosofía
y religión · Psicología · Matemáticas · Ciencias naturales · Tierra y universo · Salud, alimentación y
deporte · Tecnología, ingeniería y oficios · **Economía, trabajo y derecho** (nuevo) · Sociedad y
política · Historia y geografía · Lengua, literatura e idiomas (absorbió el pilar `idiomas`) · Artes,
diseño y ocio. Los ids NUNCA cambian; si una rama muda de pilar, migrar `pilarId` en `db.ts`.
Viven en Biblioteca · Enciclopedia · Practicar (`rooms/biblioteca/AprenderTab.tsx`; la Biblioteca tiene tres pestañas: Charlas, Enciclopedia con Leer · Practicar · Grafo, y Estudio con las estadísticas debajo del reloj):
una cuadrícula de pilares con ruta y, al tocar uno, su ruta, cargada de `rooms/biblioteca/aprender/campos/<pilar>.tsx`
(Economía aún no tiene ruta y no sale en la cuadrícula).
**Enciclopedia de fábrica** (spec `docs/superpowers/specs/2026-12-01-enciclopedia-fabrica-design.md`):
entradas escritas por nosotros, iguales para todos, en `contenido/enciclopedia/<id>/` (`meta.json` +
`<idioma>.json`, plantillas concepto/procedimiento/hecho/ficha). `npm run enciclopedia:validar` las
revisa, `npm run enciclopedia:test` prueba validador y lógica pura, y `npm run enciclopedia:publicar
-- --r2` las sube a `media.mindhaos.com/enciclopedia/` (índice por idioma + `<id>.v<version>.json`
inmutable; subir `version` al corregir). En DEV: `-- --salida .enciclopedia-dev` (la sirve
`vite.enciclopediaDev.ts`). La app (`core/enciclopedia/`, `rooms/biblioteca/fabrica/`) las cuelga del
árbol de la Enciclopedia; el progreso va en `progresoLeccion` con `ambito: 'enciclopedia'` y solo se
guarda con pago o en la demo; «Guardar» en la tabla `guardadasEnciclopedia` (v158), «Mis notas» =
`EntradaBiblio.deFabrica`. Los `ganchos` (ideas para video) NUNCA se pintan.
**Índice numerado** (spec `docs/superpowers/specs/2026-12-02-indice-enciclopedia-design.md`):
`contenido/enciclopedia/indice.json` lista TODAS las entradas planeadas con su código fijo por
posición `pilar.rama.entrada` (se muestra «8·1·11»); los números de pilar y rama están congelados
ahí, así que reordenar `pilares.ts` no los mueve. Nunca se renumera: una entrada nueva toma el
siguiente número libre de su rama (`node scripts/enciclopedia/indice.mjs --agregar <lista.json>`,
listas por pilar en `contenido/enciclopedia/listas/`; una rama nueva de `pilares.ts` se congela con
`--congelar`). Cada entrada escrita lleva `codigo` en su `meta.json` y `enciclopedia:validar` lo
cruza con el índice.
**Enlaces y grafo** (spec `docs/superpowers/specs/2026-12-02-enlaces-y-grafo-enciclopedia-design.md`):
en el texto de una entrada, `[[id]]` o `[[id|texto]]` enlaza otra entrada del índice (escrita = abre;
planeada = gris «próximamente»); lógica pura en `core/enciclopedia/enlaces.ts`. `publicar.mjs` genera
`grafo.json` (nodos del índice, temas, aristas de los enlaces del español y posiciones del grafo
general ya calculadas con `core/grafo/layout.ts`). La app lo lee con `useGrafoFabrica`: «Lo que enlaza
aquí» al final de cada entrada y el modo Grafo de la pestaña Enciclopedia; las entradas del usuario se unen a las de fábrica (`EntradaBiblio.enlazaA`, por IA al destilar o a mano; lógica en `core/enciclopedia/mias.ts`), salen en «Tus charlas y notas» de cada entrada y punteadas en el grafo
(`fabrica/GrafoEnciclopedia.tsx`, vistas General · Pilar · Rama).
Imágenes (Anexo A del spec): solo PD, CC0 1.0, CC BY y CC BY-SA, con crédito visible; se traen con
`node scripts/enciclopedia/traer-imagen.mjs <entrada> "File:… en Commons" <local.jpg>` (comprueba la
licencia, baja la versión de 1600 px y apunta autor/licencia/fuente en `meta.imagenes`). Descargar
pide el OK del usuario. Gráficas: bloque `grafica` (`funcion` con deslizadores sobre el `PlanoSvg` de
Cómputo, o `datos` en SVG propio); fórmulas y rangos iguales en todos los idiomas (lo valida mathjs).
Salud, Psicología, Tierra y Sociales son de la Biblioteca (`aprender/<campo>/`, ámbito `biblioteca`);
las demás son las de Cómputo, Laboratorio, Museo, Taller, Arte, Idiomas (lengua) e Ideas
(filosofía) tal cual y con SU ámbito, así que el progreso es uno solo.
Las rutas de ciencias naturales del Laboratorio, de historia del Museo y de oficios del Taller ya solo se
estudian desde Biblioteca · Aprender (sus datos siguen en `rooms/laboratorio/aprender/`, `rooms/museo/aprender/` y
`rooms/taller/aprender/`, ámbitos `laboratorio`, `museo` y `taller`).

**Infraestructura** (plantillas `tipo: 'infraestructura'`: se construyen directo en el
mapa 3D, no ocupan un cuarto): Caminos (pistas, rieles, montañas rusas), Canchas (fútbol,
tenis, básquet), Huerto (parcelas y cultivos), Granja (cría de animales) y Paintball
(batallas 1v1/2v2/campal vs. asistentes). Todas ✅.

**El calendario NO es un cuarto**: vive en el reloj del HUD (`core/ui/Calendario.tsx`, a pantalla
completa) con las vistas Día/Semana/Mes/Año más **Misiones** (el botón rojo: la checklist
de HOY de todas las apps juntas, `core/ui/hoy/ObjetivosCasa.tsx`). Las metas y sus planes
NO están ahí: viven en el cuarto **Metas**. Sus tutoriales («Calendario», «Metas» y «Enlaces»)
viven en `core/tutorial/calendario.ts` y su año demo en `src/demo/anioCalendario.ts`.

**Misiones vs Metas**: el botón del encabezado de cada cuarto («Misiones», `core/ui/hoy/ListaHoy.tsx`)
abre un panel titulado «Misiones» con dos bloques: arriba las metas de esa app (plegables,
`hoy/MetasDeApp.tsx`) y abajo la checklist del día, que a su vez va partida en «Misiones del
día» y «Pasos de tus metas» según `esDeMeta` (`core/hoy.ts`, el único sitio del criterio: un
paso deriva de una meta si es suyo o si su bloque lleva `deMetaId`). La misma partición usan
las Misiones de toda la casa del calendario (`hoy/ObjetivosCasa.tsx`), ahí con las tarjetas por
app dentro de cada bloque; lo cumplido («Hechos»/«Logros») no se parte. Tocar
una meta abre encima el planificador de la app (`CronogramaApp` → `Cronograma` con `ambito`,
el mismo del cuarto Metas pero acotado): entra por la hoja del plan de esa meta —o por su
hoja si aún no tiene plan— y desde ahí se va al cronograma y se vuelve, se crean metas, se
piden planes y se retocan las fechas. El nombre en pantalla es «Misiones»: en el código las
claves y los archivos siguen diciendo `objetivos`.

**Personalización de la casa** (colores, avatar, objetos, perfil): modo **✏️ Editar mapa** → panel derecho (`EditPanel`).

**Taller de muebles** (Editor → Objetos → Talleres → «Taller de muebles»): el editor a
pantalla completa para diseñar muebles modulares por medidas en **milímetros**. Son
**cuatro** modelos paramétricos, no un catálogo de muebles: módulo de madera (hace armario,
librero, cajonera, clóset y zapatera según lo que lleve dentro), estructura metálica,
mesa/escritorio y silla, cada uno de planta rectangular o circular (`Mueble.forma`: lo plano
pasa a disco y los apoyos al cuadrado inscrito), con tableros y postes de tubo,
**diagrama de cortes** optimizado y **presupuesto** con precios que edita el usuario. El
núcleo puro vive en `core/muebles/` y la UI en `core/ui/muebles/`; el overlay se monta en
la raíz de `App.tsx`. La receta (`Mueble`) es lo único que se guarda: el 3D, el despiece y
la cotización se regeneran siempre desde ella, y el `Cuerpo` en mm es la única geometría
(`piezas3d.ts` es el único sitio que pasa de milímetros a unidades de la escena).

**Respaldo de datos** (exportar/restaurar/borrar): Editor → pestaña Configuraciones →
sección «Respaldo de datos» (`EditorRespaldoSection`). Antes vivía en el cuarto Bodega,
eliminado en jul 2026.

## Calidad "premium"
Cada cuarto debe acercarse a apps premium del mercado. Antes de construir/pulir un cuarto,
analiza qué features tiene la competencia e impleméntalas (ej. Finanzas: presupuestos,
gráficas, categorías con iconos, metas de ahorro).

## Verificación
```bash
npm run dev      # http://localhost:5173
npx tsc -b       # tipos (¡OJO! --noEmit NO valida nada aquí: tsconfig usa references)
npm run build    # build de producción
```
Los tres deben pasar sin errores antes de dar por hecho un cambio.

## Notas
- El proyecto iOS vive en `ios/` (Capacitor, requiere Mac): abrir con `npx cap open ios`,
  Debug usa el `dist` ya copiado y Release recompila la web solo (fase «Compilar la web»,
  espejo del `construirWeb` de Android). Iconos/splash: `npm run ios:iconos`. Permisos
  traducidos en `ios/App/App/<id>.lproj/InfoPlist.strings` (los 16 idiomas, como los
  widgets de Android). Los tres widgets viven en el target `MPHWidgets/` (WidgetKit);
  sus textos salen de Android con `npm run ios:textos-widgets`.
- Ver `README.md` para detalles y tabla completa.
