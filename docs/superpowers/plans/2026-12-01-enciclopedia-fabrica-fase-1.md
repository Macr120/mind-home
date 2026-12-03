# Enciclopedia de fábrica — Fase 1 (sistema y app) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Entradas de fábrica (escritas en el repo, publicadas como JSON a R2) visibles en la Enciclopedia de la Biblioteca, con vista completa, «Comprueba», «Hazlo aquí», progreso de pago, Guardar y Mis notas.

**Architecture:** La fuente vive en `contenido/enciclopedia/<id>/` (meta + un JSON por idioma). Un script valida y publica a R2 (`media.mindhaos.com/enciclopedia/`) un índice ligero por idioma y cada entrada versionada e inmutable. La app baja el índice y las entradas bajo demanda, las guarda en Cache Storage para leer offline y las cuelga del árbol vivo de la Biblioteca (`semilla.ts`). El progreso reutiliza `progresoLeccion` con `ambito: 'enciclopedia'`.

**Tech Stack:** React 19 + TS + Vite, Dexie (vía `repository.ts`), Node 24 (`node --test`, quita tipos de `.ts` sin compilar), rclone contra R2 (mismo patrón que `scripts/redes/nube.mjs`).

**Spec:** `docs/superpowers/specs/2026-12-01-enciclopedia-fabrica-design.md` (leerlo antes de empezar; este plan argumenta desde él).

## Global Constraints

- Idiomas: `es, en, pt, fr, de, ja, zh, hi`. El español es obligatorio en cada entrada; caída de idioma = actual → `en` → `es`.
- Ids del índice (`rooms/biblioteca/pilares.ts`) estables; el pilar se deriva del `temaId`, nunca se guarda en la fuente.
- Plantillas: `concepto | procedimiento | hecho | ficha`; partes obligatorias exactamente las de la tabla §5.2 del spec.
- Bloques permitidos: `p | lista | pasos | tabla | nota | imagen | linea`. Citas `[fN]` deben existir en `meta.fuentes`.
- `comprueba`: 3–5 preguntas con forma `PreguntaBanco` (`p, o, c, x`).
- `ganchos` NUNCA se pintan en la app.
- R2: `<idioma>/<id>.v<version>.json` e imágenes con `Cache-Control: public, max-age=31536000, immutable`; `indice.<idioma>.json` con `max-age=300`.
- Base URL producción `https://media.mindhaos.com/enciclopedia`; en DEV `/_enciclopedia` (carpeta `public/_enciclopedia`, en `.gitignore`).
- Pago = `uidConPago(useSesion.getState()) !== null || esDemo()`. Sin pago no se escribe NADA en `progresoLeccion`/`practicasAprender`.
- UI: todo texto con `t('clave','Español')` y su traducción en los 7 `dict.<xx>.ts` (en, pt, fr, de, ja, zh, hi) en la misma tarea; iconos con `<Icono>`; clases `ui-*`; nada de `window.confirm`.
- Las apps no importan `db`: solo repos de `core/data/repository.ts`.
- Verificar con `npx tsc -b`, `npx eslint <archivos>`, `npm run traducir:verificar`, `npm run build`. Sin Prettier. No commit salvo que el usuario lo pida (regla global): los pasos «Commit» quedan como «dejar listo para commit».

## Review Focus

1. **Sin red y sin caché** (primera vez offline): la Enciclopedia sigue funcionando con las entradas personales; las de fábrica no aparecen y no hay error ni spinner eterno. → test `indiceVacioSinRed` (Task 3).
2. **Idioma sin traducir**: entrada publicada solo en `es`/`en` vista en `ja` → se muestra en inglés con aviso «Disponible en inglés». → test `idiomasDeCaida` (Task 3).
3. **Tema borrado por el usuario** (`ajustesSemilla.borrado`): la entrada de fábrica cuelga suelta de su campo, como las personales; si se borró el campo, va a General. → test `colgarFabrica` (Task 4).
4. **Corrección publicada** (version sube): el índice trae `version` nueva y la app baja `id.v<n+1>.json`, nunca sirve la vieja aunque esté en caché. → test `urlEntrada` (Task 3).
5. **Sin pago** termina «Comprueba» o pulsa «Hazlo aquí»: ve resultado/abre el cuarto, pero no se escribe progreso y aparece el aviso con motivo `enciclopedia`. → test `debeGuardarProgreso` (Task 6).

---

### Task 1: Formato y validador

**Files:**
- Create: `src/core/enciclopedia/tipos.ts` (solo tipos)
- Create: `scripts/enciclopedia/esquema.mjs` (partes por plantilla, bloques, idiomas)
- Create: `scripts/enciclopedia/validar.mjs` (CLI + `validarEntrada`)
- Test: `scripts/enciclopedia/tests/validar.test.mjs` (fixtures en `scripts/enciclopedia/tests/fixtures/`)
- Modify: `package.json` → scripts `"enciclopedia:validar": "node scripts/enciclopedia/validar.mjs"`, `"enciclopedia:test": "node --test scripts/enciclopedia/tests/"`

**Interfaces:**
- Produces (`tipos.ts`): `Plantilla`, `TipoParte`, `Bloque` (unión discriminada por `t`: `{t:'p',texto}`, `{t:'lista',items}`, `{t:'pasos',items:{texto,tex?}[]}`, `{t:'tabla',cabecera,filas}`, `{t:'nota',texto}`, `{t:'imagen',archivo}`, `{t:'linea',fechas:FechaBanco[]}`), `Parte {tipo:TipoParte; bloques:Bloque[]; tex?: string; enunciado?: string; pasos?: {texto?:string;tex?:string}[]}`, `MetaEntrada` (campos del spec §5.3), `TextoEntrada` (§5.3; `comprueba: PreguntaBanco[]`), `EntradaFabrica = MetaEntrada & TextoEntrada & { idioma: string }`, `FilaIndice {id, temaId, plantilla, titulo, esencial, cuarto?: CuartoEntrada, version}`, `CuartoEntrada {plantillaId; seccion?; dato?}`, `Aviso = 'salud'|'finanzas'|'electricidad'|'legal'`.
- Produces (`esquema.mjs`): `PARTES_OBLIGATORIAS: Record<Plantilla, TipoParte[]>`, `PARTES_OPCIONALES`, `IDIOMAS = ['es','en','pt','fr','de','ja','zh','hi']`.
  - concepto: obligatorias `queEs, comoFunciona, porQueImporta`; opcionales `formula, ejemplo, limites, ideasErroneas`.
  - procedimiento: `queLogras, queNecesitas, pasos, errores`; opcionales `seguridad, variantes, comoSaber`.
  - hecho: `cuandoDonde, quePaso, causas, consecuencias`; opcionales `fechasClave, protagonistas, debates`.
  - ficha: `datosClave, descripcion, porQueImporta`; opcionales `galeria, contexto`.
- Produces (`validar.mjs`): `validarEntrada(dir: string, ids: Set<string>, temas: Set<string>): string[]` (lista de errores en español, vacía = válida) y CLI `node scripts/enciclopedia/validar.mjs [ids…]` que sale con código 1 si hay errores. Los temas válidos se leen importando `src/rooms/biblioteca/pilares.ts` (Node quita los tipos).

- [ ] **Step 1: Write the failing tests** — en `validar.test.mjs`, un caso por regla del spec §5.4, cada uno con un fixture mínimo:
  - `aceptaEntradaValida` → `[]`
  - `rechazaTemaInexistente` (`temaId: 'zz-nada'`) → contiene `temaId`
  - `rechazaParteObligatoriaFaltante` (concepto sin `comoFunciona`) → contiene `comoFunciona`
  - `exigeSeguridadSiHayAviso` (procedimiento con `aviso: 'electricidad'` sin `seguridad`) → contiene `seguridad`
  - `rechazaCitaSinFuente` (`[f9]` en un párrafo) → contiene `f9`
  - `rechazaCompruebaCorta` (2 preguntas) y `rechazaCorrectaFueraDeRango` (`c: 3` con 3 opciones)
  - `rechazaRelacionadaInexistente`, `rechazaBloqueDesconocido` (`t: 'video'`)
  - `rechazaIdiomaConFormaDistinta` (en.json con otra lista de partes o distinto número de preguntas o citas que es.json)
  - `exigeEspanol` (carpeta sin es.json)
- [ ] **Step 2:** `npm run enciclopedia:test` → FAIL (módulo no existe).
- [ ] **Step 3:** Implementar `tipos.ts`, `esquema.mjs` y `validar.mjs`. «Riesgo» de procedimiento = tiene `aviso`.
- [ ] **Step 4:** `npm run enciclopedia:test` → todos PASS; `npx tsc -b` sin errores.
- [ ] **Step 5:** Dejar listo para commit.

### Task 2: Tres entradas de prueba (es + en)

**Files:**
- Create: `contenido/enciclopedia/interes-compuesto/{meta.json,es.json,en.json}` (concepto, `temaId: 'eco-inversion'`, cuarto `{plantillaId:'despacho'}`, aviso `finanzas`)
- Create: `contenido/enciclopedia/cambiar-llanta/…` (procedimiento, `tec-vehiculos`, cuarto `{plantillaId:'garage'}`, con `seguridad`)
- Create: `contenido/enciclopedia/revolucion-francesa/…` (hecho, `hum-moderna`, sin cuarto, con `fechasClave`)

**Interfaces:** Consumes Task 1 (formato y `npm run enciclopedia:validar`).

- [ ] **Step 1:** Escribir el español siguiendo §5.1 del spec al pie de la letra: completo y riguroso (definición, mecanismo, límites, ejemplo resuelto), sin relleno ni tope de extensión, «esencial» en 1–2 frases, toda cifra no trivial con `[fN]` a fuentes primarias o de referencia (organismos, manuales, artículos revisados). 3–5 preguntas con explicación. 2–4 `ganchos` por entrada.
- [ ] **Step 2:** Traducir a inglés con la misma forma.
- [ ] **Step 3:** `npm run enciclopedia:validar` → 0 errores.
- [ ] **Step 4:** Pasarle al usuario las tres entradas en español para revisión de contenido antes de seguir publicándolas (es su criterio de rigor). Dejar listo para commit.

### Task 3: Publicador y cliente de lectura

**Files:**
- Create: `scripts/enciclopedia/publicar.mjs`
- Create: `src/core/enciclopedia/puro.ts` (sin imports de runtime; solo `import type`)
- Create: `src/core/enciclopedia/cliente.ts`
- Test: `scripts/enciclopedia/tests/publicar.test.mjs`, `scripts/enciclopedia/tests/puro.test.mjs` (importa `../../../src/core/enciclopedia/puro.ts`)
- Modify: `.gitignore` (+ `public/_enciclopedia/`), `package.json` (`"enciclopedia:publicar": "node scripts/enciclopedia/publicar.mjs"`)

**Interfaces:**
- Produces (`publicar.mjs`): `fusionar(meta: MetaEntrada, texto: TextoEntrada, idioma: string): EntradaFabrica`, `filaIndice(e: EntradaFabrica): FilaIndice`, `construirSalida(raizContenido: string): Map<string /*ruta relativa*/, string /*json*/>`. CLI: `--salida <dir>` escribe en disco (DEV usa `public/_enciclopedia`); `--r2` sube con rclone (config `R2_*` de `.env.r2`, función `rclone` como en `scripts/redes/nube.mjs`) al bucket `mindhaos-media` bajo `enciclopedia/`, con `--header-upload "Cache-Control: …"` según Global Constraints (dos pasadas: inmutables y luego índices). Siempre valida primero y aborta si hay errores. Las imágenes de `meta.imagenes` viven en `contenido/enciclopedia/<id>/img/<archivo>` y se publican tal cual en `img/<id>/<archivo>` (inmutables); el validador (Task 1) exige que cada `meta.imagenes[].archivo` exista y que cada bloque `imagen` apunte a uno declarado.
- Produces (`puro.ts`): `idiomasDeCaida(idioma: string): string[]` (`'ja'` → `['ja','en','es']`, `'en'` → `['en','es']`, `'es'` → `['es']`); `urlEntrada(base: string, idioma: string, id: string, version: number): string` → `${base}/${idioma}/${id}.v${version}.json`; `urlIndice(base, idioma)` → `${base}/indice.${idioma}.json`; `fusionarIndices(porIdioma: Record<string, FilaIndice[]>, idioma: string): (FilaIndice & { idiomaReal: string })[]` (una fila por id, del primer idioma de la caída que la tenga).
- Produces (`cliente.ts`): `BASE_ENCICLOPEDIA` (`import.meta.env.DEV ? '/_enciclopedia' : 'https://media.mindhaos.com/enciclopedia'`); `cargarIndice(idioma: string): Promise<(FilaIndice & {idiomaReal:string})[]>` (red con caída a Cache Storage `mh-enciclopedia`; sin nada → `[]`, nunca lanza); `cargarEntrada(fila: FilaIndice & {idiomaReal:string}): Promise<EntradaFabrica | null>` (caché primero, porque la URL es inmutable); hooks `useIndiceFabrica(): (FilaIndice & {idiomaReal:string})[] | undefined` (recarga al cambiar idioma, vía `useT`/`idiomaActual()` de `core/i18n/useT`) y `useEntradaFabrica(id: string)`.

- [ ] **Step 1: Write the failing tests**
  - `publicar.test.mjs`: `construirSalida` sobre `contenido/` genera `es/interes-compuesto.v1.json`, `en/interes-compuesto.v1.json`, `indice.es.json` con 3 filas y sin `ganchos` en el índice; la entrada fusionada sí conserva `ganchos` (los usamos para guiones) — `filaIndice` no.
  - `puro.test.mjs`: `idiomasDeCaida` (3 casos de arriba); `urlEntrada` con versión 1 y 2 da URLs distintas; `fusionarIndices({es:[a,b], en:[a]}, 'ja')` → `a` con `idiomaReal 'en'`, `b` con `'es'`; `indiceVacioSinRed`: `fusionarIndices({}, 'es')` → `[]`.
- [ ] **Step 2:** `npm run enciclopedia:test` → FAIL.
- [ ] **Step 3:** Implementar. `cargarIndice` pide los índices de `idiomasDeCaida(idioma)` en paralelo y los funde.
- [ ] **Step 4:** `npm run enciclopedia:test` → PASS. `npm run enciclopedia:publicar -- --salida public/_enciclopedia` crea los archivos. `npx tsc -b` OK.
- [ ] **Step 5:** Dejar listo para commit. (Subir a R2 con `--r2` es una publicación real: solo con el OK del usuario, en la Task 8.)

### Task 4: Entradas de fábrica en el árbol de la Enciclopedia

**Files:**
- Modify: `src/core/enciclopedia/puro.ts` (+ `colgarFabrica`)
- Modify: `src/rooms/biblioteca/EnciclopediaTab.tsx` (pintar hojas de fábrica bajo su nodo, búsqueda, foco `fabrica:<id>`)
- Modify: `src/rooms/biblioteca/BibliotecaApp.tsx:43-48` (foco `fabrica:<id>` desde la intención)
- Test: `scripts/enciclopedia/tests/puro.test.mjs`

**Interfaces:**
- Consumes: `useIndiceFabrica()` (Task 3); `Indice`/`NodoIndice` de `rooms/biblioteca/semilla.ts`.
- Produces: `colgarFabrica(porId: ReadonlyMap<string, { pilarId: string }>, filas: FilaIndice[], pilarDeTema: (temaId: string) => string | undefined): Map<string /*nodoId*/, FilaIndice[]>` — cada fila va a su `temaId` si está en `porId`; si no, a su campo (`pilarDeTema`) si está en `porId`; si no, a `'general'`. (`pilarDeTema` lo arma la app desde `PILARES`.)
- Produces: dato de intención `fabrica:<id>` → la Enciclopedia abre esa entrada.

- [ ] **Step 1: Write the failing test** `colgarFabrica`: tema existente → bajo el tema; tema borrado (ausente de `porId`) con campo vivo → bajo el campo; campo también ausente → `'general'`.
- [ ] **Step 2:** `npm run enciclopedia:test` → FAIL.
- [ ] **Step 3:** Implementar `colgarFabrica`; en `EnciclopediaTab`, bajo cada nodo, las filas de fábrica antes que las personales, con `<Icono nombre="registros" />` y su `esencial` como subtítulo; contarlas en las insignias de entradas junto a las personales (`contarEntradas` no cambia: sumar aparte en la vista). El buscador incluye `titulo` y `esencial`. Claves nuevas: `biblioteca.fab.deFabrica` «De la enciclopedia», `biblioteca.fab.disponibleEn` «Disponible en {idioma}».
- [ ] **Step 4:** Test PASS; `npx tsc -b`, eslint de los archivos tocados, `npm run traducir:verificar` OK.
- [ ] **Step 5:** Dejar listo para commit.

### Task 5: Vista de la entrada

**Files:**
- Create: `src/rooms/biblioteca/fabrica/VistaEntradaFabrica.tsx`
- Create: `src/rooms/biblioteca/fabrica/Bloques.tsx` (pinta `Bloque[]` y las partes especiales `formula`/`ejemplo`)
- Modify: `src/rooms/biblioteca/EnciclopediaTab.tsx` (abrir la vista al tocar una hoja de fábrica)

**Interfaces:**
- Consumes: `useEntradaFabrica(id)` (Task 3); `TextoConFormulas` de `rooms/_shared/aprendizaje`; `getPilar`; `ruta(ix, temaId)` de `semilla.ts`; `abrirAppOPlantilla` de `core/abrirApp`; `onAprender(dato)` que ya recibe `EnciclopediaTab`.
- Produces: `VistaEntradaFabrica({ id, onCerrar, onAprender }: { id: string; onCerrar: () => void; onAprender?: (dato: string) => void })` y el callback interno `alPracticar()` que Task 6 conecta.

- [ ] **Step 1:** Implementar en el orden del spec §7.2: migas (`ruta`), título, «Lo esencial», índice con anclas a cada parte, partes en orden, «Hazlo aquí» (si `cuartos[0]`: botón con `hazloAqui.boton` → `abrirAppOPlantilla(plantillaId, seccion, dato)`), «Comprueba» (botón; la sesión la monta Task 6), «Para saber más» (`onAprender(pilarId)`, relacionadas como enlaces a `fabrica:<id>`, fuentes numeradas con `[fN]` → ancla), aviso según `meta.aviso`, botones Guardar/Mis notas (Task 7). Citas `[fN]` en párrafos → superíndice enlazado. Bloque `imagen` → `${BASE_ENCICLOPEDIA}/img/<id>/<archivo>` con su crédito y licencia de `meta.imagenes` al pie. Títulos de parte por clave `biblioteca.fab.parte.<tipo>` (24 claves, español = nombres de §5.2 del spec). Avisos: `biblioteca.fab.aviso.<aviso>` (salud «Información general; no sustituye la consulta médica.», finanzas «Información general; no es asesoría financiera.», electricidad «Si no estás seguro, corta la corriente y llama a un electricista.», legal «Información general; no es asesoría legal.»). `ganchos` no se pinta.
- [ ] **Step 2:** Verificar en el perfil de pruebas (`preview_start mind-home-pruebas`, `mh.demo=1`, `npm run enciclopedia:publicar -- --salida public/_enciclopedia`): abrir Biblioteca › Enciclopedia › Economía › … › Interés compuesto; leer con `get_page_text` que aparecen todas las partes, las fuentes y el aviso, y que no aparece ningún texto de `ganchos`. Repetir en `en`.
- [ ] **Step 3:** `npx tsc -b`, eslint, `traducir:verificar` OK. Dejar listo para commit.

### Task 6: Comprueba, progreso y repaso

**Files:**
- Modify: `src/rooms/_shared/aprendizaje/banco.ts` (exportar `ejerciciosDePreguntas`)
- Modify: `src/core/data/db.ts` (`ProgresoLeccion` + `vistaEn?: string; practicadaEn?: string`, sin índice → sin versión nueva)
- Create: `src/core/enciclopedia/progreso.ts`
- Modify: `src/core/enciclopedia/puro.ts` (+ `debeGuardarProgreso`, `estadoEntrada`, `porcentajeComprobadas`)
- Modify: `src/core/state/avisosPlanStore.ts:37` (`MotivoCuota` + `'enciclopedia'`), `src/core/ui/AvisosPlan.tsx:330` (`plan.suscribete.enciclopedia` «Suscríbete para guardar tu progreso»)
- Modify: `src/rooms/biblioteca/fabrica/VistaEntradaFabrica.tsx`, `EnciclopediaTab.tsx` (porcentaje por nodo, botón «Repaso de hoy»). `ResumenTab.tsx` NO se toca: `progresoPorPilar` ya suma cualquier `ambito`, así que las entradas comprobadas cuentan en «Práctica por campo» sin cambios.
- Test: `scripts/enciclopedia/tests/puro.test.mjs`

**Interfaces:**
- Produces (`banco.ts`): `ejerciciosDePreguntas(preguntas: PreguntaBanco[], semilla: number, leccionId: string, temaPilar: string): EjercicioRonda[]` (reusa `deBanco` y `barajar`; todas las preguntas, orden barajado).
- Produces (`puro.ts`): `debeGuardarProgreso(pago: boolean, demo: boolean): boolean`; `estadoEntrada(p?: {vistaEn?: string; completadaEn?: string; caja: number}, esDominada: (caja:number)=>boolean): 'nueva'|'vista'|'comprobada'|'dominada'`; `porcentajeComprobadas(ids: string[], estados: Map<string, string>): number` (0–100 entero; comprobada o dominada cuentan).
- Produces (`progreso.ts`): `AMBITO_ENCICLOPEDIA = 'enciclopedia'`; `hayPago(): boolean` (`uidConPago(useSesion.getState()) !== null`); `marcarVista(e: EntradaFabrica, pilarId: string)`, `marcarPracticada(e, pilarId)` (crean la fila si no existe: `caja: 0`, `proximaISO: '9999-12-31'`, contadores 0; no hacen nada si `!debeGuardarProgreso(hayPago(), esDemo())`); `useProgresoEnciclopedia(): Map<string, ProgresoLeccion> | undefined`; `vencidasEnciclopedia(): Promise<string[]>` (ids con `proximaISO <= hoy`).

- [ ] **Step 1: Write the failing tests** — `debeGuardarProgreso(false,false)` → false, `(true,false)` y `(false,true)` → true; `estadoEntrada(undefined)` → `'nueva'`, `{vistaEn}` → `'vista'`, `{completadaEn, caja:1}` → `'comprobada'`, caja de dominio → `'dominada'`; `porcentajeComprobadas(['a','b','c','d'], {a:'comprobada', b:'dominada', c:'vista'})` → 50.
- [ ] **Step 2:** `npm run enciclopedia:test` → FAIL.
- [ ] **Step 3:** Implementar. En la vista: al montar el cuerpo → `marcarVista`; «Hazlo aquí» → `marcarPracticada` antes de abrir; «Comprueba» monta `SesionPractica` con `ambito: 'enciclopedia'`, `pilarId` del tema, `leccionId: id`, `Tex={TexPlano}`, `Entrada={EntradaSimple}`, `verificar` con `corregirSimple`, y `onGuardar`: si `debeGuardarProgreso` → `registrarRonda(r)`, si no → `useCuotaAgotada.getState().abrir('enciclopedia')`. Insignia de estado arriba a la derecha (claves `biblioteca.fab.estado.<estado>`, «Vista», «Comprobada», «Dominada», más «Practicada»). En el árbol: porcentaje por nodo con `porcentajeComprobadas` solo si hay pago o demo. «Repaso de hoy»: si `vencidasEnciclopedia()` no está vacío, una ronda con las preguntas de esas entradas (cargadas con `cargarEntrada`), `leccionId: 'repaso'`.
- [ ] **Step 4:** Tests PASS. En el perfil de pruebas: con `mh.demo=1` terminar Comprueba de una entrada → aparece fila en `progresoLeccion` con `ambito 'enciclopedia'` (leer con IndexedDB, sin mutar a mano); sin demo y sin cuenta → no aparece fila y se abre el aviso con «Suscríbete para guardar tu progreso».
- [ ] **Step 5:** `npx tsc -b`, eslint, `traducir:verificar`. Dejar listo para commit.

### Task 7: Guardar y Mis notas

**Files:**
- Modify: `src/core/data/db.ts` (v158: tabla `guardadasEnciclopedia: '++id, &entradaId, creadoEn, &uid'`; `EntradaBiblio.deFabrica?: string` sin índice)
- Modify: `src/core/data/sync/syncables.ts` (+ `guardadasEnciclopedia` en `TABLAS_SYNC`), `src/core/data/repository.ts` (+ `guardadasEnciclopediaRepo`)
- Modify: `src/rooms/biblioteca/fabrica/VistaEntradaFabrica.tsx`, `EnciclopediaTab.tsx` (rama «Guardadas» arriba del árbol cuando haya alguna)

**Interfaces:**
- Consumes: `EntradaForm` existente (`inicial: { titulo, resumen, puntosClave, pilarId, temaId? }`) para crear la nota.
- Produces: `GuardadaEnciclopedia { id?: number; entradaId: string; creadoEn: string }`.

- [ ] **Step 1:** Implementar. Guardar (gratis): alterna la fila por `entradaId`. Mis notas (pago): si ya hay una `EntradaBiblio` con `deFabrica === id`, abrirla; si no, `EntradaForm` prellenado con `titulo` de la entrada, `pilarId`/`temaId` derivados y `deFabrica: id`; sin pago → `useCuotaAgotada.getState().abrir('enciclopedia')`. Claves `biblioteca.fab.guardar` «Guardar en mi enciclopedia», `biblioteca.fab.guardada` «Guardada», `biblioteca.fab.notas` «Mis notas», `biblioteca.fab.guardadas` «Guardadas».
- [ ] **Step 2:** En el perfil de pruebas: guardar/quitar una entrada; con demo, crear una nota y comprobar que la entrada personal muestra el vínculo y que la entrada de fábrica la abre.
- [ ] **Step 3:** `npx tsc -b`, eslint, `traducir:verificar`, `npm run build`. Dejar listo para commit.

### Task 8: Cierre de la fase

- [ ] **Step 1:** `npm run enciclopedia:test`, `npm run enciclopedia:validar`, `npx tsc -b`, `npm run traducir:verificar`, `npm run build` → todo verde.
- [ ] **Step 2:** Actualizar `CLAUDE.md` (sección de la Biblioteca: entradas de fábrica, `contenido/enciclopedia/`, scripts `enciclopedia:*`, `ambito: 'enciclopedia'`).
- [ ] **Step 3:** Pedir al usuario: OK para commit, OK para `npm run enciclopedia:publicar -- --r2` (publicación real en R2) y OK para desplegar la app (receta de `mind-home-dominio-hosting`: build, comprobar backend en `dist/assets`, `wrangler pages deploy dist --project-name mindplannerhome-app`, verificar en `<id>.pages.dev` antes del dominio).
