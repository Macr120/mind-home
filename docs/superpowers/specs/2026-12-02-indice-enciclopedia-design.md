# Índice completo de la enciclopedia — diseño (corto)

Fecha: 2 dic 2026. Amplía `2026-12-01-enciclopedia-fabrica-design.md`.

## Intención

Planear de una vez **todas las entradas** de la enciclopedia universal y darle a cada una un
**número fijo por posición**, para que la serie (app, shorts, página pública) tenga un orden
y un nombre estable antes de escribirse cada entrada.

- **Metas:** lista de títulos de entradas para los 196 temas de las 54 ramas (8–12 por tema según el tema,
  ~1.900 en total; árbol ampliado el 2 dic: +6 ramas y +65 temas); código por posición; las 3 entradas escritas ya llevan el suyo; los
  shorts muestran el código.
- **No-metas:** escribir las entradas; mostrar en la app las entradas que aún no existen;
  traducir los títulos planeados (solo español por ahora).
- **Anti-metas:** que un código cambie después de asignado; temas rellenos con entradas de
  relleno para llegar a un número.

## Enfoques

- **A. Código por posición `pilar·rama·entrada` (elegido por el usuario).** Ej.: interés
  compuesto = **8·1·11** (pilar 8 Economía, rama 1 Finanzas personales, entrada 11).
- B. Número corrido 1…N en el orden del índice: insertar en medio descuadra.
- C. Número por orden de publicación: no dice dónde vive la entrada.

## Cómo se hace

- **Números de pilar y rama:** el orden actual de `src/rooms/biblioteca/pilares.ts`
  (pilar 1 Filosofía … 12 Artes; ramas 1…n dentro de cada pilar), **congelado** en el índice:
  si un día cambia el orden de `pilares.ts`, los códigos no se mueven.
- **Entrada:** dos cifras dentro de la rama (01–99), asignadas en el orden de sus temas.
  Una entrada nueva toma el siguiente número libre de su rama; nunca se renumera.
- **Archivo:** `contenido/enciclopedia/indice.json` — `pilares` y `ramas` con su número
  congelado, y `entradas: [{ codigo: "8.1.11", id, tema, titulo }]` en español.
  Se muestra como «8·1·11».
- **Validador** (`scripts/enciclopedia/indice.mjs`, con sus pruebas): códigos únicos y bien
  formados; el pilar y la rama del código coinciden con los del tema; ids únicos; cada
  entrada escrita (`contenido/enciclopedia/<id>/meta.json`) existe en el índice con el
  mismo código (`meta.codigo`).
- **Shorts:** la cabecera dice «8·1·11 · Interés compuesto» en lugar del número de serie.
- **Orden de trabajo:** un pilar a la vez, empezando por Economía (8); el usuario revisa la
  lista de cada pilar antes del siguiente.

## Lo que queda a quien lo construya

La redacción de cada título (corto, claro, una idea por entrada, sin solaparse con otros temas).
