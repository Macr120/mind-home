# Biblioteca en tres pestañas + entradas de charlas unidas — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** La Biblioteca pasa a Charlas · Enciclopedia (Leer · Practicar · Grafo) · Estudio (temporizador + estadísticas), y las entradas del usuario se unen a entradas de fábrica (por IA o a mano) y aparecen dentro de ellas y en el grafo.

**Architecture:** La lógica nueva y pura (qué entradas une una entrada del usuario, candidatas para la IA, fusión de lo propuesto con lo manual, colocación en el grafo) va en `src/core/enciclopedia/mias.ts`, probada con `node --test`. Los campos nuevos van en las interfaces Dexie sin índice (sin versión nueva). La UI reutiliza los componentes actuales: `BibliotecaApp` monta tres pestañas y `EnciclopediaTab` recibe un modo.

**Tech Stack:** React 19 + TypeScript + Vite, Dexie, Tailwind v4, `node --test` (los tests importan `.ts` directo, como `scripts/enciclopedia/tests/enlaces.test.mjs`).

**Spec:** `docs/superpowers/specs/2026-12-02-biblioteca-tres-pestanas-design.md`

## Global Constraints

- Sin migración Dexie: campos nuevos sin índice (como `deFabrica`).
- Sin operación de IA nueva ni créditos extra; la unión por IA va dentro de `destilarConversacion`.
- Entradas viejas: nada automático (sin relleno).
- Todo texto visible con `t('clave', 'Español')` y su traducción en los 8 dicts (es, en, pt, fr, de, ja, zh, hi) en el mismo cambio; iconos con `<Icono>`.
- Los dicts tienen líneas de OTRA sesión sin commit (`editor.obj.color2.*`, `ajustes.realismo.*`, `preview.ordenarMuebles`): añadir solo claves propias, no tocar esas.
- Probar UI SOLO en el perfil de pruebas con `mh.demo=1` y un servidor que no sea el 5173.
- **Sin commits** (CLAUDE.md global: solo si el usuario lo pide). Donde el flujo diría «commit», se corre la verificación y se sigue.
- Verificación final: `npx tsc -b`, `npx eslint src/rooms/biblioteca src/core/enciclopedia`, `npm run traducir:verificar`, `npm run enciclopedia:test`, `npm run build`.

## Review Focus

1. Destinos viejos `abrirApp('biblioteca','aprender',<pilar|tema|lección>)` y `'resumen'`, y una última pestaña guardada `aprender`/`resumen`: deben caer en Enciclopedia·Practicar (con el dato) y Estudio — test de `destinoBiblioteca` en Task 1.
2. La IA devuelve ids inexistentes, repetidos, o `[[id]]` falsos en el resumen: se descartan sin romper el destilado — tests de `unidasDe` y `fusionarUnidas` en Task 1.
3. Re-destilar una charla cuyo usuario quitó una unión a mano: la unión quitada no vuelve — test de `fusionarUnidas` en Task 1.
4. Una entrada del usuario cuyo tema es propio (creado por una charla) varios niveles bajo una rama de fábrica: candidatas y ancla del grafo salen de esa rama — tests de `anclaFabrica` y `candidatasDestilado` en Task 1.
5. Varias entradas del usuario atadas al mismo vecino en el grafo: no se enciman ni mueven los nodos de fábrica — test de `colocarMias` en Task 1.

---

### Task 1: Lógica pura de las entradas del usuario

**Files:**
- Create: `src/core/enciclopedia/mias.ts`
- Test: `scripts/enciclopedia/tests/mias.test.mjs`

**Interfaces:**
- Consumes: `enlacesDe(valor: unknown): string[]` de `src/core/enciclopedia/enlaces.ts`; `NivelIndice` (`'campo' | 'rama' | 'tema'`) de `core/data/db.ts` (solo tipo).
- Produces:
  - `unidasDe(e: { enlazaA?: string[]; deFabrica?: string; resumen: string; puntosClave: string[] }, validos: ReadonlySet<string>): string[]` — unión, sin repetir y en este orden, de `deFabrica`, `enlazaA` y los `[[id]]` de resumen y puntos; solo ids en `validos`.
  - `fusionarUnidas(propuestas: readonly string[], previa: { enlazaA?: string[]; enlazaQuitadas?: string[] } | undefined, deEntrada: string | undefined, validos: ReadonlySet<string>): string[]` — `previa.enlazaA` ∪ `propuestas` ∪ `deEntrada`, menos `enlazaQuitadas` (salvo `deEntrada`, que va siempre), filtrado por `validos`, máx. 5 de las propuestas nuevas.
  - `anclaFabrica(temaId: string | undefined, nodos: ReadonlyMap<string, { padreId: string | null; fabrica: boolean; nivel: NivelIndice }>): { id: string; nivel: NivelIndice } | null` — primer nodo de fábrica subiendo por `padreId` desde `temaId` (incluido él mismo).
  - `candidatasDestilado(ancla: { id: string; nivel: NivelIndice } | null, filas: readonly { id: string; temaId: string; titulo: string }[], ramaDeTema: ReadonlyMap<string, string>, tope = 80): { id: string; titulo: string }[]` — tema: primero las filas de ese tema y luego las de su rama; rama: las de la rama; campo o null: `[]`; corta en `tope`.
  - `destinoBiblioteca(seccion: string | undefined): { tab: 'charlas' | 'enciclopedia' | 'estudio'; modo?: 'leer' | 'practicar' | 'grafo' }` — `aprender` → enciclopedia/practicar; `resumen` → estudio; `enciclopedia` → enciclopedia/leer; `charlas`/`estudio` iguales; desconocido o vacío → charlas.
  - `colocarMias(mias: readonly { id: string; vecinos: readonly string[] }[], pos: ReadonlyMap<string, { x: number; y: number }>, radio = 18): Map<string, { x: number; y: number }>` — cada una en el promedio de sus vecinos con posición, desplazada en anillo (ángulo = 2π·k/n entre las que comparten el mismo primer vecino); sin vecinos con posición, se omite. No incluye ni altera las posiciones de entrada.

- [ ] **Step 1: Escribir los tests** en `scripts/enciclopedia/tests/mias.test.mjs` (estilo de `enlaces.test.mjs`):

```js
const V = new Set(['interes-compuesto', 'inflacion', 'tarjeta-de-credito'])
test('unidasDe junta deFabrica, enlazaA y [[id]] sin repetir y filtra inválidos', () => {
  assert.deepEqual(unidasDe({ deFabrica: 'inflacion', enlazaA: ['interes-compuesto', 'inventado'],
    resumen: 'Ver [[tarjeta-de-credito|la tarjeta]] y [[falso]].', puntosClave: ['[[inflacion]]'] }, V),
    ['inflacion', 'interes-compuesto', 'tarjeta-de-credito'])
})
test('fusionarUnidas: lo quitado a mano no vuelve; deEntrada siempre', () => {
  assert.deepEqual(fusionarUnidas(['inflacion', 'interes-compuesto', 'x'],
    { enlazaA: ['tarjeta-de-credito'], enlazaQuitadas: ['inflacion', 'interes-compuesto'] }, 'interes-compuesto', V),
    ['tarjeta-de-credito', 'interes-compuesto'])
})
test('fusionarUnidas sin previa ni propuestas válidas da []', () => {
  assert.deepEqual(fusionarUnidas(['nada'], undefined, undefined, V), [])
})
test('anclaFabrica sube por padreId hasta el primer nodo de fábrica', () => {
  const nodos = new Map([
    ['propio-2', { padreId: 'propio-1', fabrica: false, nivel: 'tema' }],
    ['propio-1', { padreId: 'eco-finanzas', fabrica: false, nivel: 'tema' }],
    ['eco-finanzas', { padreId: 'economia', fabrica: true, nivel: 'rama' }],
    ['economia', { padreId: null, fabrica: true, nivel: 'campo' }],
  ])
  assert.deepEqual(anclaFabrica('propio-2', nodos), { id: 'eco-finanzas', nivel: 'rama' })
  assert.equal(anclaFabrica(undefined, nodos), null)
  assert.equal(anclaFabrica('no-existe', nodos), null)
})
test('candidatasDestilado: tema primero, luego su rama; campo = []; tope', () => {
  const filas = [{ id: 'a', temaId: 't2', titulo: 'A' }, { id: 'b', temaId: 't1', titulo: 'B' }, { id: 'c', temaId: 'otro', titulo: 'C' }]
  const rama = new Map([['t1', 'r'], ['t2', 'r'], ['otro', 'r2']])
  assert.deepEqual(candidatasDestilado({ id: 't1', nivel: 'tema' }, filas, rama).map((x) => x.id), ['b', 'a'])
  assert.deepEqual(candidatasDestilado({ id: 'r', nivel: 'rama' }, filas, rama).map((x) => x.id), ['a', 'b'])
  assert.deepEqual(candidatasDestilado({ id: 'economia', nivel: 'campo' }, filas, rama), [])
  assert.equal(candidatasDestilado({ id: 'r', nivel: 'rama' }, filas, rama, 1).length, 1)
})
test('destinoBiblioteca traduce las pestañas viejas', () => {
  assert.deepEqual(destinoBiblioteca('aprender'), { tab: 'enciclopedia', modo: 'practicar' })
  assert.deepEqual(destinoBiblioteca('resumen'), { tab: 'estudio' })
  assert.deepEqual(destinoBiblioteca('enciclopedia'), { tab: 'enciclopedia', modo: 'leer' })
  assert.deepEqual(destinoBiblioteca(undefined), { tab: 'charlas' })
  assert.deepEqual(destinoBiblioteca('raro'), { tab: 'charlas' })
})
test('colocarMias: promedio de vecinos, sin encimarse, sin tocar fábrica', () => {
  const pos = new Map([['a', { x: 0, y: 0 }], ['b', { x: 100, y: 0 }]])
  const r = colocarMias([{ id: 'm1', vecinos: ['a'] }, { id: 'm2', vecinos: ['a'] }, { id: 'm3', vecinos: ['a', 'b'] }, { id: 'm4', vecinos: ['z'] }], pos)
  assert.equal(r.has('m4'), false)
  assert.equal(r.has('a'), false)
  assert.notDeepEqual(r.get('m1'), r.get('m2'))
  assert.ok(Math.abs(Math.hypot(r.get('m1').x, r.get('m1').y) - 18) < 0.01)
  assert.ok(Math.abs(r.get('m3').x - 50) <= 18)
})
```

- [ ] **Step 2: Correr y ver que falla**
Run: `node --test scripts/enciclopedia/tests/mias.test.mjs`
Expected: FAIL (no existe `src/core/enciclopedia/mias.ts`).

- [ ] **Step 3: Implementar las seis funciones** en `src/core/enciclopedia/mias.ts` con las firmas de Interfaces. Archivo puro: sin React, Dexie ni `import.meta`.

- [ ] **Step 4: Correr y ver que pasa**
Run: `npm run enciclopedia:test`
Expected: PASS de todos (los existentes y los 7 nuevos).

---

### Task 2: Campos nuevos y destilado con uniones

**Files:**
- Modify: `src/core/data/db.ts` (`EntradaBiblio` ≈725, `ConversacionBiblio` ≈692)
- Modify: `src/rooms/biblioteca/sabio.ts` (`destilarConversacion` ≈213, `EntradaDestilada`)
- Modify: `src/rooms/biblioteca/arbol.ts` (`destilarCharla` ≈160)

**Interfaces:**
- Consumes: Task 1 `anclaFabrica`, `candidatasDestilado`, `fusionarUnidas`; `cargarIndice(idioma)` de `core/enciclopedia/cliente.ts`; `cargarIndice()` (índice vivo) de `semilla.ts` ya usado en sabio; `PILARES` para `ramaDeTema`.
- Produces:
  - `EntradaBiblio.enlazaA?: string[]` (ids de fábrica unidas) y `EntradaBiblio.enlazaQuitadas?: string[]` (las que el usuario quitó a mano). Sin índice.
  - `ConversacionBiblio.deEntrada?: string` (id de fábrica de «Charlar sobre esta entrada»). Sin índice.
  - `destilarConversacion(mensajes, pilarActual, ancla?, candidatas?: { id: string; titulo: string }[])` → `EntradaDestilada` con `unidas: string[]` (ids crudos que la IA devolvió en `"unidas"`; el filtrado lo hace `fusionarUnidas`).

- [ ] **Step 1:** Añadir los tres campos con su comentario JSDoc («Sin índice: no migra»).
- [ ] **Step 2:** En `destilarConversacion`, si hay `candidatas`, sumar al system las líneas `id — título` y pedir en el JSON `"unidas":["<ids de la lista con los que trata la charla, máx. 5>"]` y permitir `[[id|texto]]` en el resumen solo con ids de la lista. Leer `obj.unidas` como array de strings (vacío si falta).
- [ ] **Step 3:** En `destilarCharla`: índice de fábrica del idioma activo (`cargarIndice(localeActual())`, `[]` si falla); `anclaFabrica(conv.temaId, <mapa del índice vivo por id>)`; `candidatasDestilado(...)`; pasar candidatas; guardar `enlazaA: fusionarUnidas(d.unidas, previa, conv.deEntrada, new Set(ids del índice))`.
- [ ] **Step 4: Verificar**
Run: `npx tsc -b`
Expected: sin errores.

---

### Task 3: Unión manual en el formulario

**Files:**
- Modify: `src/rooms/biblioteca/EntradaForm.tsx`

**Interfaces:**
- Consumes: `useIndiceFabrica()`; campos `enlazaA`/`enlazaQuitadas` de Task 2.
- Produces: el formulario guarda `enlazaA` (lista final) y `enlazaQuitadas` (= `previas.enlazaA` que el usuario quitó ∪ `enlazaQuitadas` previas, menos las que volvió a añadir).

- [ ] **Step 1:** Campo «Relacionada con…» (`biblioteca.ent.unidas`): etiquetas con el título de cada id (✕ para quitar, `aria-label` traducido) y un buscador (`biblioteca.ent.buscarUnir`, placeholder) que filtra el índice del idioma activo por título (máx. 8 resultados; tocar uno lo añade). Sin IA funciona igual.
- [ ] **Step 2: Verificar** `npx tsc -b` sin errores.

---

### Task 4: «Tus charlas y notas» y «Charlar sobre esta entrada»

**Files:**
- Modify: `src/rooms/biblioteca/fabrica/VistaEntradaFabrica.tsx`
- Modify: `src/rooms/biblioteca/EnciclopediaTab.tsx` (props que pasan los callbacks)
- Modify: `src/rooms/biblioteca/BibliotecaApp.tsx` (abrir charla nueva con ancla y `deEntrada`)
- Modify: `src/rooms/biblioteca/CharlasTab.tsx`, `ChatCharla.tsx` (recibir `deEntrada` y guardarlo al crear la conversación)

**Interfaces:**
- Consumes: Task 1 `unidasDe`; `entradasBiblioRepo.useAll()`; `iaActiva()`.
- Produces: `VistaEntradaFabrica` gana `onCharlar: (e: { id: string; titulo: string; temaId: string }) => void`; `BibliotecaApp` expone `charlarSobre(e)` que cambia a Charlas, abre `'nueva'` con `anclaInicial` = tema de la entrada (`pilarDeTema`), `borradorInicial` con el título (clave `biblioteca.fab.charlarBorrador`, `{n}`) y `deEntrada` = id.

- [ ] **Step 1:** Sección «Tus charlas y notas» (`biblioteca.fab.mias`) junto a «Lo que enlaza aquí»: las `EntradaBiblio` cuyo `unidasDe(e, idsDelIndice)` incluye el id; cada fila abre la entrada del usuario (`onAbrirNota`). Si no hay ninguna, solo el botón.
- [ ] **Step 2:** Botón «Charlar sobre esta entrada» (`biblioteca.fab.charlar`); sin IA activa muestra el aviso `biblioteca.sinIA` existente en vez de abrir.
- [ ] **Step 3:** El resumen de una entrada del usuario pinta `[[id|texto]]` como enlaces (reusar el render de enlaces de `fabrica/Bloques.tsx`) que abren la entrada de fábrica.
- [ ] **Step 4: Verificar** `npx tsc -b` sin errores.

---

### Task 5: Entradas del usuario en el grafo

**Files:**
- Modify: `src/rooms/biblioteca/fabrica/GrafoEnciclopedia.tsx`

**Interfaces:**
- Consumes: Task 1 `unidasDe`, `anclaFabrica`, `colocarMias`; `entradasBiblioRepo.useAll()`; índice vivo (`useIndice()` de `semilla.ts`).
- Produces: nodos `mia:<id>` en el `Dibujo` (campo nuevo `mias: { id: string; titulo: string; pilar: string; entradaId: number }[]`) y el prop `onAbrirMia: (entradaId: number) => void`.

- [ ] **Step 1:** Vecinos de cada entrada del usuario (excluye `pilarId === 'general'`): `unidasDe(...)` visibles en la vista; si no hay, el ancla (`tema:<id>` / `rama:<id>` según `anclaFabrica`; sin tema, `pilar:<pilarId>`). Posiciones con `colocarMias` DESPUÉS del layout (no entran a `layoutFuerzas`). Aristas punteadas a sus vecinos.
- [ ] **Step 2:** Estilo propio (círculo con borde punteado del color del pilar, sin relleno) y título al tocar como los de fábrica; tocar abre la entrada del usuario.
- [ ] **Step 3:** Interruptor «Mis entradas» (`biblioteca.grafo.mias`), encendido por defecto.
- [ ] **Step 4: Verificar** `npx tsc -b` sin errores.

---

### Task 6: Tres pestañas

**Files:**
- Modify: `src/rooms/biblioteca/BibliotecaApp.tsx`
- Modify: `src/rooms/biblioteca/EnciclopediaTab.tsx` (prop `modo` + `onModo`; el grafo deja de ser `verGrafo`)
- Modify: `src/rooms/biblioteca/EstudioTab.tsx` / `ResumenTab.tsx` (Resumen se monta debajo del temporizador)
- Modify: `src/rooms/biblioteca/tutorial.ts`, `tutorial.meta.ts`, `src/demo/planesPep.ts`

**Interfaces:**
- Consumes: Task 1 `destinoBiblioteca`; `AprenderTab({ inicial })`; `GrafoEnciclopedia`; `tabInicial`.
- Produces: `type Tab = 'charlas' | 'enciclopedia' | 'estudio'`, `type ModoEnc = 'leer' | 'practicar' | 'grafo'`; `irAAprender(dato)` = enciclopedia + practicar + dato.

- [ ] **Step 1:** `BibliotecaApp`: tres pestañas; resolver la intención de `abrirApp` y la pestaña inicial con `destinoBiblioteca` (un `tabInicial` viejo `aprender`/`resumen` cae en su equivalente). Selector segmentado Leer · Practicar · Grafo (`biblioteca.enc.leer` / `.practicar` / `.grafo`, `data-tut` `biblioteca.modo.<modo>`) encima del contenido de Enciclopedia.
- [ ] **Step 2:** Abrir una entrada desde Practicar o Grafo la muestra; al cerrarla vuelve al modo de origen.
- [ ] **Step 3:** Estudio = `EstudioTab` y debajo `ResumenTab` (botones de práctica → `irAAprender`); quitar de Resumen lo que repite el temporizador.
- [ ] **Step 4:** Tutorial: los pasos que pulsan `biblioteca.tab.aprender` pasan a `biblioteca.tab.enciclopedia` + `biblioteca.modo.practicar`; el flujo de Resumen abre Estudio y hace scroll a las estadísticas (sus textos se conservan). `planesPep.ts` sin cambios si solo usa `enciclopedia`/`estudio`.
- [ ] **Step 5:** Quitar `biblioteca.tab.aprender`/`biblioteca.tab.resumen` de los dicts solo si `grep` no encuentra otro uso.
- [ ] **Step 6: Verificar** `npx tsc -b` y `npx eslint src/rooms/biblioteca` sin errores.

---

### Task 7: Traducciones y verificación completa

**Files:**
- Modify: `src/core/i18n/dict.ts` y `dict.{en,pt,fr,de,ja,zh,hi}.ts` (CRLF; solo claves nuevas de Tasks 3–6)

- [ ] **Step 1:** Añadir las claves nuevas en los 8 dicts (lista: `biblioteca.ent.unidas`, `biblioteca.ent.buscarUnir`, `biblioteca.ent.quitarUnida`, `biblioteca.fab.mias`, `biblioteca.fab.charlar`, `biblioteca.fab.charlarBorrador`, `biblioteca.grafo.mias`, `biblioteca.enc.leer`, `biblioteca.enc.practicar`, `biblioteca.enc.grafo`), con script Python escrito con Write (no heredoc).
- [ ] **Step 2: Verificar todo**
Run: `npx tsc -b; npx eslint src/rooms/biblioteca src/core/enciclopedia; npm run traducir:verificar; npm run enciclopedia:test; npm run build`
Expected: los cinco sin errores.
- [ ] **Step 3: Probar en la demo** (perfil de pruebas, puerto ≠ 5173; Chrome headless por CDP si el pane está oculto): tres pestañas; `abrirApp('biblioteca','aprender','salud')` abre Practicar en Salud; `abrirApp('biblioteca','resumen')` abre Estudio; crear a mano una entrada unida a `interes-compuesto` → aparece en «Tus charlas y notas» de esa entrada y como nodo punteado en el grafo; el interruptor la oculta. Capturas como prueba.
