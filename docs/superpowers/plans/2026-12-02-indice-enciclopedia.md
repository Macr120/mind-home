# Índice numerado de la enciclopedia — plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un `contenido/enciclopedia/indice.json` con el código fijo `pilar·rama·entrada` de cada entrada planeada, su validador con pruebas y el código en las entradas escritas y en los shorts; empezando por la lista de Economía.

**Architecture:** El índice congela el número de cada pilar y rama (orden actual de `pilares.ts`) y guarda las entradas como lista plana. Un módulo puro valida y asigna el siguiente código libre de una rama; su CLI agrega listas por tema y se engancha a `enciclopedia:validar`.

**Tech Stack:** Node 24 (ESM, importa `.ts` sin tipos), `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-02-indice-enciclopedia-design.md`

## Global Constraints

- Código `P.R.EE` (P 1–12, R 1–9, EE 01–99); se muestra `P·R·EE`. Nunca se renumera.
- Pilar y rama: número = posición actual en `src/rooms/biblioteca/pilares.ts`, congelado en el índice.
- Entrada nueva = siguiente número libre de su rama; la lista inicial de un pilar se numera en el orden de sus temas.
- Títulos solo en español. Ids en kebab-case, únicos en todo el índice.
- Interés compuesto = `8.1.11`.

## Review Focus

1. Un tema que no existe en `pilares.ts` o que es de otra rama que la del código → error.
2. Dos entradas con el mismo código o el mismo id → error.
3. Una entrada escrita cuyo `meta.codigo` no coincide con el índice → error; si su pilar aún no tiene lista → aviso.
4. Una rama que llega a 99 entradas → `siguienteCodigo` lanza error en vez de dar `100`.
5. Una rama nueva en `pilares.ts` que no está en el índice → error que pide congelar su número.

---

### Task 1: Módulo del índice y pruebas

**Files:** Create `scripts/enciclopedia/indice.mjs`, `scripts/enciclopedia/tests/indice.test.mjs`.

**Interfaces — Produces:**
- `arbolDe(PILARES) → { temas: Map<temaId, {rama, pilar}>, ramas: Map<ramaId, pilar>, pilares: string[] }`
- `congelar(PILARES) → { pilares: Record<id, n>, ramas: Record<id, {pilar, n}> }`
- `revisarIndice(indice, arbol, metas: {id, codigo?, temaId}[]) → { errores: string[], avisos: string[] }`
- `siguienteCodigo(indice, ramaId) → string`
- `agregar(indice, arbol, lista: Record<temaId, [id, titulo][]>) → indice` (asigna códigos en orden de temas)

- [ ] Pruebas: código mal formado, código repetido, id repetido, tema inexistente, rama del código distinta a la del tema, `meta.codigo` distinto (error) y entrada escrita de un pilar sin lista (aviso), rama sin número congelado, `siguienteCodigo` de rama vacía = `R.1.01`-estilo y de rama llena lanza, `agregar` numera en orden.
- [ ] Ver fallar → implementar → ver pasar (`node --test scripts/enciclopedia/tests/indice.test.mjs`).

### Task 2: Índice inicial, CLI y validación

**Files:** Create `contenido/enciclopedia/indice.json`, `contenido/enciclopedia/listas/economia.json`; modify `scripts/enciclopedia/indice.mjs` (CLI `--congelar`, `--agregar <lista>`), `scripts/enciclopedia/validar.mjs` (llama a `revisarIndice`), `contenido/enciclopedia/interes-compuesto/meta.json` (`"codigo": "8.1.11"`), `package.json` (`enciclopedia:test` incluye la prueba nueva si no la toma ya).

- [ ] `--congelar` escribe pilares y ramas (54 ramas) con `entradas: []`.
- [ ] Lista de Economía (19 temas, ~170 títulos) → `--agregar`. Expected: interés compuesto queda en `8.1.11`.
- [ ] `npm run enciclopedia:validar` → 0 errores, 2 avisos (llanta y Revolución sin lista de su pilar).

### Task 3: Código en los shorts

**Files:** modify `marketing/promo/shorts/preparar.mjs` (lee `meta.codigo`), `marketing/promo/src/shorts/datos.ts` (`codigo?: string`), `Short.tsx` (cabecera y portada muestran `8·1·11` si hay código, si no el `numero`).

- [ ] `fotogramas.mjs interes-compuesto --frames=60` muestra «8·1·11 · Interés compuesto»; `tsc --noEmit` en `marketing/promo` limpio.
