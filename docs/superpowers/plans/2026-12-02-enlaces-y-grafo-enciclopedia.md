# Enlaces y grafo de la enciclopedia — plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enlaces `[[id|texto]]` entre entradas (grises si la destino está planeada), «Lo que enlaza aquí» y un grafo General · Pilar · Rama en la pestaña Enciclopedia.

**Architecture:** Un módulo puro `src/core/enciclopedia/enlaces.ts` (sin imports) parte el texto y saca los enlaces; lo usan el validador, el publicador y la app. `publicar.mjs` emite `grafo.json` con nodos del índice, temas, aristas y posiciones del grafo general (calculadas con `core/grafo/layout.ts`). La app lo carga como el índice y pinta un SVG propio con cámara.

**Tech Stack:** React 19 + TS, Node 24 (`node --test`, importa `.ts`), `layoutFuerzas`.

**Spec:** `docs/superpowers/specs/2026-12-02-enlaces-y-grafo-enciclopedia-design.md`

## Global Constraints

- Sintaxis `[[id]]` / `[[id|texto]]`; el id existe en `contenido/enciclopedia/indice.json`; nunca a sí misma.
- Planeada = gris + «próximamente», no navega. Escrita = abre la entrada.
- `grafo.json` sin idioma; títulos planeados en español; aristas sacadas del español.
- Textos nuevos con `t()` en los 8 idiomas; sin emojis crudos en JSX; sin librerías de gráficas.

## Review Focus

1. Un `[[` sin cerrar o con id raro se pinta como texto, no rompe el renderizado.
2. Un enlace dentro de `**negrita**` o junto a `$fórmula$` sigue funcionando.
3. `grafo.json` que no carga (sin red) → el grafo muestra un aviso, la entrada sigue abriendo.
4. Grafo general con ~2.100 nodos: posiciones precalculadas, no `layoutFuerzas` en vivo.
5. Enlace a una entrada escrita en otro idioma pero no en el del usuario → abre con la caída de idioma existente.

---

### Task 1: Módulo de enlaces + validador
Files: create `src/core/enciclopedia/enlaces.ts`, `scripts/enciclopedia/tests/enlaces.test.mjs`; modify `scripts/enciclopedia/validar.mjs`.
Produces: `trozosConEnlaces(texto) → (string | {id, texto})[]`, `enlacesDe(valor: unknown) → string[]` (únicos, recorre todas las cadenas), `quienEnlaza(aristas: [string,string][], id) → string[]`.
- [ ] Pruebas: texto sin enlaces; `[[a]]` y `[[a|b c]]`; `[[` sin cerrar queda texto; enlaces en objetos anidados únicos; `quienEnlaza`. Validador: enlace a id fuera del índice y a sí misma → error.
- [ ] Fallar → implementar → pasar (`npm run enciclopedia:test`).

### Task 2: `grafo.json` en la publicación
Files: modify `scripts/enciclopedia/publicar.mjs`, `scripts/enciclopedia/tests/publicar.test.mjs`.
Produces: `grafo.json` = `{ nodos: [{id, codigo, tema, titulo, escrita}], temas: [{id, rama, pilar}], aristas: [a,b][], posiciones: Record<id, [x, y]> }` (posiciones de entradas y temas en el grafo general: aristas = enlaces + entrada→tema).
- [ ] Prueba: `grafo.json` trae las 159+ entradas del índice, las 3 escritas con `escrita: true`, y posiciones para cada nodo y tema.

### Task 3: Enlaces y «Lo que enlaza aquí» en la app
Files: modify `src/rooms/biblioteca/fabrica/Bloques.tsx` (enlaces vía contexto), `VistaEntradaFabrica.tsx`, `src/core/enciclopedia/cliente.ts` (`useGrafoFabrica`), `tipos.ts` (`GrafoFabrica`), dicts.
- [ ] Enlace escrito abre con `onAbrir`; planeado gris con `title` «próximamente»; «Lo que enlaza aquí» con las entradas que la enlazan.

### Task 4: Pantalla del grafo
Files: create `src/rooms/biblioteca/fabrica/GrafoEnciclopedia.tsx`; modify `EnciclopediaTab.tsx` (botón «Grafo»), dicts.
- [ ] Vistas General (posiciones del json) · Pilar · Rama (`layoutFuerzas` en vivo, elección de pilar/rama); colores por pilar; tamaño por grado; planeadas grises; pan/zoom; tocar abre o avisa.

### Task 5: Contenido y verificación
- [ ] Enlaces reales en las 3 entradas (es y en) a entradas del índice; `npm run enciclopedia:publicar -- --salida .enciclopedia-dev`; ver en la demo (perfil de pruebas, `mh.demo=1`) enlaces, «Lo que enlaza aquí» y las tres vistas; `npx tsc -b`, eslint, `traducir:verificar`, build.
