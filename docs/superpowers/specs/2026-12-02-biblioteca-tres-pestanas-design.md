# Biblioteca en tres pestañas + entradas de las charlas unidas a la enciclopedia

Fecha: 2026-12-02. Repo: `C:\Users\macr1\mind-home` (MindHaOS). Cuarto: `src/rooms/biblioteca/`.

## Intención

El usuario quiere que el flujo de la Biblioteca se entienda mejor. Hoy tiene cinco pestañas
(Charlas, Enciclopedia, Estudio, Aprender, Resumen) que se pisan: Enciclopedia y Aprender
recorren los mismos 12 pilares por separado, y Estudio (temporizador) y Resumen (estadísticas)
hablan del mismo tiempo de estudio. Además, lo que el usuario aprende charlando con el Sabio
(entradas destiladas de las charlas) vive aparte de la enciclopedia de fábrica: cuelga del árbol
como hoja 📄, pero no se une a las entradas de fábrica ni aparece en el grafo.

## Metas

1. **Tres pestañas**: Charlas · Enciclopedia · Estudio.
   - **Enciclopedia** = Enciclopedia + Aprender, con un selector arriba **Leer · Practicar · Grafo**.
   - **Estudio** = Estudio + Resumen: el temporizador arriba y, debajo, las estadísticas de Resumen.
2. **Entradas de las charlas unidas a las de fábrica, de las dos maneras (opción C del usuario)**:
   - **Dentro de la entrada de fábrica**: sección «Tus charlas y notas» con las entradas del
     usuario relacionadas con ella (y sus «Mis notas», que ya existen con `deFabrica`).
   - **En el grafo**: las entradas del usuario como nodos propios, de otro estilo, unidos a las
     entradas de fábrica con las que se relacionan.
3. **La relación se hace a mano o con IA** (decisión del usuario):
   - **IA**: al destilar una charla, el Sabio recibe las entradas de fábrica candidatas y propone
     con cuáles se relaciona; también puede poner enlaces `[[id|texto]]` en el resumen.
   - **Manual**: en el formulario de la entrada, un selector de entradas de fábrica (buscar y
     marcar/quitar). Funciona sin IA.
   - **Charlar sobre esta entrada**: botón dentro de cada entrada de fábrica que abre una charla
     nueva ya unida a esa entrada; su destilado la incluye siempre en las relacionadas.

## No metas

- Las **Guías** (`mindhaos.com/guias`) quedan fuera por ahora (decisión del usuario).
- No se cambia el contenido de fábrica ni `grafo.json` publicado.
- No se publican entradas del usuario hacia fuera ni se comparten de otra forma que la actual.
- No se rehace el contenido de Aprender (lecciones, rondas, tutor): solo cambia dónde se entra.

## Anti-metas (sería un fracaso aunque funcione)

- Perder datos del usuario (entradas, charlas, sesiones, progreso) o pedir una migración que
  pueda fallar en BD viejas.
- Romper enlaces profundos existentes: `abrirApp('biblioteca', 'aprender', <pilar|tema|lección>)`,
  `abrirApp('biblioteca', 'resumen')`, `abrirApp('biblioteca', 'enciclopedia', 'nodo:…'|'entrada:…')`,
  `planesPep.ts`, `ProfundizarModal`, `EntradasQueUsan`, el tutorial de la Biblioteca.
- Que el Sabio invente ids: toda relación propuesta por IA se valida contra el índice.
- Cobrar más créditos: no hay operación de IA nueva.
- Un grafo ilegible: las entradas del usuario no deben tapar ni reacomodar el de fábrica.

## Cómo está hoy (lo relevante)

- `BibliotecaApp.tsx`: `type Tab = 'charlas' | 'enciclopedia' | 'estudio' | 'aprender' | 'resumen'`,
  `tabInicial('biblioteca', …)`; `irAAprender` (de Enciclopedia/Resumen salta a Aprender).
- `EnciclopediaTab.tsx` (≈1.000 líneas): árbol vivo (`semilla.ts`) con entradas del usuario
  (`EntradaBiblio`, hojas 📄) y de fábrica colgadas (`colgarFabrica`); vista del grafo
  (`verGrafo` → `fabrica/GrafoEnciclopedia.tsx`), vista de entrada de fábrica
  (`fabrica/VistaEntradaFabrica.tsx`, ya con «Mis notas» → `onAbrirNota`), repaso.
- `AprenderTab.tsx`: cuadrícula de 12 pilares → ruta lazy `aprender/campos/<pilar>.tsx`;
  `inicial` acepta pilar, tema o lección.
- `EstudioTab.tsx` (pomodoro) y `ResumenTab.tsx` (minutos/día, racha, por pilar, entradas por
  pilar, `PracticaPorPilar`).
- Charlas: `ChatCharla.tsx`; al responder, `arbol.ts → clasificarYDestilar` ubica la charla y
  `destilarCharla` crea/actualiza la `EntradaBiblio` con `conversacionId` vía
  `destilarConversacion` (`sabio.ts`).
- `EntradaBiblio` (`core/data/db.ts:725`): `pilarId`, `temaId?`, `titulo`, `resumen`,
  `puntosClave`, `imagen?`, `conversacionId?`, `deFabrica?` (sin índice), …
- Enlaces `[[id|texto]]`: `core/enciclopedia/enlaces.ts` (`enlacesDe`) y su render en `fabrica/`.
- Índice de fábrica del idioma activo: `useIndiceFabrica()` (`core/enciclopedia/cliente.ts`),
  filas `{ id, temaId, plantilla, titulo, esencial, cuarto?, version }`.
- `grafo.json`: nodos de fábrica con posiciones precalculadas; `GrafoEnciclopedia` dibuja
  General / Pilar / Rama.

## Enfoques considerados

Para la unión de las entradas de las charlas con las de fábrica:

1. **Unión explícita al guardar (IA propone, el usuario corrige o lo hace a mano)** — ELEGIDO.
   Preciso y bajo control del usuario; sin IA sigue funcionando a mano; el costo de IA va dentro
   del destilado que ya se cobra.
2. Unión automática por tema: gratis, pero ruidosa (una charla de tarjetas aparecería en las 50
   entradas de Finanzas personales).
3. Parecido de texto en el teléfono: sin IA, pero falla seguido y es malo en ja/zh/hi.

Respaldo de la 1: una entrada del usuario sin relacionadas se cuelga, en el grafo, de su tema.

## Diseño

### Pestañas

- `Tab = 'charlas' | 'enciclopedia' | 'estudio'`. Etiquetas y `data-tut` `biblioteca.tab.<id>`
  como hoy.
- **Enciclopedia**: selector segmentado **Leer · Practicar · Grafo** arriba del contenido.
  - Leer = la vista actual de `EnciclopediaTab` (árbol, búsqueda, entradas).
  - Practicar = `AprenderTab` tal cual.
  - Grafo = `GrafoEnciclopedia` (hoy se entra con `verGrafo`; pasa a ser el modo).
  - Abrir una entrada (de fábrica o del usuario) desde cualquier modo muestra la entrada; al
    cerrarla se vuelve al modo de donde vino.
  - `irAAprender(dato)` ahora cambia a Enciclopedia · Practicar con ese dato.
- **Estudio**: `EstudioTab` arriba y debajo el contenido de `ResumenTab` (sin repetir lo que el
  temporizador ya muestra; los botones de práctica por pilar llevan a Enciclopedia · Practicar).
- **Compatibilidad** de destinos viejos (en `BibliotecaApp`, al resolver la intención y en
  `tabInicial`): `'aprender'` → Enciclopedia · Practicar (con su `dato`); `'resumen'` → Estudio.
  Lo guardado de la última pestaña con un id viejo cae en el equivalente.
- Tutorial (`tutorial.ts`, `tutorial.meta.ts`) y `planesPep.ts`: se actualizan los pasos que
  pulsan `biblioteca.tab.resumen` / `biblioteca.tab.aprender` a los nuevos destinos.

### Relaciones de una entrada del usuario

- Campo nuevo `EntradaBiblio.enlazaA?: string[]` (ids de entradas de fábrica; no `relacionadas`, que ya es un campo de `EntradaFabrica`) y `enlazaQuitadas?: string[]` (las quitadas a mano), sin índice:
  no pide versión nueva de Dexie (igual que `deFabrica`). Debe viajar con la sincronización como
  el resto de campos de la entrada (comprobar que el sync no filtra campos desconocidos).
- Campo nuevo `ConversacionBiblio.deEntrada?: string` (id de fábrica) para las charlas abiertas
  con «Charlar sobre esta entrada». Sin índice.
- **IA (destilado)**: `destilarConversacion` recibe una lista de candidatas: las entradas de
  fábrica del índice del idioma activo cuyo `temaId` es el de la charla o está en la misma rama,
  hasta ~40 filas `id — título`. Devuelve además `relacionadas: string[]` (máx. 5). Se descartan
  los ids que no estén en el índice; si la charla tiene `deEntrada`, ese id va siempre.
  El resumen puede traer `[[id|texto]]`; los ids inválidos se quedan como texto plano.
  - Al re-destilar (la charla creció), las relacionadas que el usuario quitó o añadió a mano se
    respetan: se guardan aparte lo propuesto y lo decidido por el usuario, o se fusiona sin
    volver a meter lo quitado (detalle para el constructor; requisito: lo manual manda).
- **Manual**: `EntradaForm` gana el campo «Relacionada con…»: etiquetas quitables y un buscador
  sobre el índice de fábrica del idioma activo (solo entradas escritas). Sin IA funciona igual.
- **Charlar sobre esta entrada**: botón en `VistaEntradaFabrica`. Abre Charlas con una charla
  nueva anclada al tema de la entrada y `deEntrada` = su id, con un borrador inicial que menciona
  el título. Sin IA activa, el botón muestra el aviso actual de «Configura tu IA».

### En la entrada de fábrica

- Sección **«Tus charlas y notas»** al final (antes de «Lo que enlaza aquí» o junto a ella):
  las `EntradaBiblio` con `relacionadas` que incluyen el id o con `deFabrica` = id. Cada una
  abre la entrada del usuario. Si no hay ninguna, la sección muestra el botón
  «Charlar sobre esta entrada».
- Las entradas del usuario se muestran con su render actual; los `[[id|texto]]` de su resumen se
  pintan como enlaces (mismo componente que en fábrica; planeadas en gris).

### En el grafo

- Las entradas del usuario son nodos de otro estilo (borde punteado o color del usuario) con
  aristas a sus relacionadas y a los `[[id]]` de su resumen; si no tienen ninguna, una arista a
  su tema.
- No tienen posición en `grafo.json`: se colocan en el cliente cerca de sus vecinos (promedio de
  posiciones de sus relacionadas o del tema, con un desplazamiento en anillo para no encimarse),
  sin mover los nodos de fábrica.
- Aparecen en las vistas General / Pilar / Rama donde su vecino es visible. Un interruptor
  «Mis entradas» las muestra u oculta (por defecto, visibles).
- Tocar un nodo del usuario abre su entrada.

### Textos

Claves nuevas `biblioteca.*` en los 8 dicts (es, en, pt, fr, de, ja, zh, hi): selector
Leer/Practicar/Grafo, «Tus charlas y notas», «Charlar sobre esta entrada», «Relacionada con…»,
buscador, «Mis entradas». Las claves de pestañas que desaparecen (`biblioteca.tab.aprender`,
`biblioteca.tab.resumen`) se quitan si nadie más las usa.

## Restricciones

- Cambios mínimos; reutilizar los componentes existentes (no reescribir `EnciclopediaTab`).
- Sin migración Dexie (campos sin índice).
- Probar SOLO en el perfil de pruebas con `mh.demo=1` y un servidor que no sea el 5173.
- Verificar: `npx tsc -b`, eslint, `npm run traducir:verificar`, `npm run build`,
  `npm run enciclopedia:test`, y la UI en la demo (Chrome headless por CDP si el pane está oculto).
- Sin commit ni despliegue salvo que el usuario lo pida.

## Entradas que ya existen (decisión del usuario)

Nada automático: las `EntradaBiblio` actuales no se rellenan. Se unen solo las charlas nuevas, las
que se vuelvan a destilar y las que el usuario una a mano. Sin tarea de relleno ni migración.

## Decisiones tomadas tras la revisión (llamadas mías, el usuario puede corregir)

- **Temas que no son de fábrica** (las charlas crean nodos propios en `temasArbol`): se sube por
  `padreId` hasta el primer antepasado que sea de fábrica (tema, rama o pilar de `pilares.ts`).
  - Candidatas para la IA: las entradas escritas de ese tema; si el antepasado es una rama, las
    de toda la rama (Finanzas personales = 50, cabe); tope 80 filas `id — título`, prefiriendo las
    del tema más cercano. Si el antepasado es solo el pilar, no se mandan candidatas (queda la
    unión manual).
  - En el grafo, sin relacionadas, el nodo del usuario se ata a ese antepasado.
  - Entradas sin `temaId` se atan a su pilar; las de `pilarId: 'general'` no salen en el grafo.
- **«Mis notas» (`deFabrica`)** cuentan como relación implícita con su entrada: salen en «Tus
  charlas y notas» y en el grafo como nodo del usuario atado a esa entrada (el interruptor
  «Mis entradas» las oculta junto con las demás).
- **Repaso de hoy** (`RepasoEnciclopedia`) se queda donde está (modo Leer); `AprenderTab` no se toca.
- **Tutorial de Resumen**: sigue como flujo aparte, pero abre Estudio y baja a las estadísticas;
  se conservan sus textos traducidos y solo cambian los selectores y el paso de la pestaña.

## Lo que queda al constructor

- Cómo partir `EnciclopediaTab` para el selector (un contenedor nuevo o un prop de modo).
- Cómo fusionar las relacionadas propuestas y las manuales al re-destilar, cumpliendo «lo manual
  manda».
- El estilo exacto del nodo del usuario y del interruptor.
- Qué partes de Resumen se recortan por repetir datos del temporizador.
