# Enlaces entre entradas y grafo de la enciclopedia — diseño (corto)

Fecha: 2 dic 2026. Amplía `2026-12-01-enciclopedia-fabrica-design.md` y
`2026-12-02-indice-enciclopedia-design.md`.

## Intención

Que la enciclopedia funcione como Wikipedia: las entradas se enlazan entre sí dentro del texto
y se puede ver el mapa de cómo se conecta el conocimiento, en general, por pilar y por rama.

- **Metas:** enlaces en el texto; «Lo que enlaza aquí» automático; grafo con tres vistas;
  las entradas planeadas (del índice) aparecen **en gris, «próximamente»** (decisión del usuario).
- **No-metas:** grafo en la página pública (fase 2); traducir los títulos planeados.
- **Anti-metas:** un enlace que lleve a una página rota; que el grafo general congele la app.

## Enfoques

- **A. Enlaces en el texto + grafo propio sobre el acomodo por fuerzas que ya existe (elegido).**
  `core/grafo/layout.ts` (`layoutFuerzas`, puro y determinista) ya lo usa el grafo de memoria.
- B. Reusar la pantalla `GrafoMemoria` tal cual: está atada a los tipos de memoria del chat.
- C. Librería de grafos: el proyecto prohíbe librerías de gráficas (SVG propio).

## Cómo se hace

- **Sintaxis:** `[[id]]` o `[[id|texto visible]]` dentro de cualquier texto de bloque. El id es
  el del índice (`indice.json`). Se pinta subrayado; si la entrada está escrita, abre la entrada;
  si no, va en gris con la pista «próximamente» y no navega.
- **Validador:** cada enlace apunta a un id del índice; una entrada no se enlaza a sí misma.
- **Publicación:** `publicar.mjs` genera `grafo.json` (uno, sin idioma): nodos del índice
  `{id, codigo, tema, titulo (es), escrita}`, temas `{id, rama, pilar}` y aristas sacadas de los
  `[[…]]` de las entradas escritas (en español, que es la fuente). Lleva además las posiciones
  del grafo general ya calculadas (con ~2.100 nodos se calculan al publicar, no en el teléfono).
- **Entrada:** al final, «Lo que enlaza aquí» (de las aristas de `grafo.json`), además de
  «Relacionadas».
- **Grafo** (pestaña Enciclopedia, botón «Grafo»): vistas General · Pilar · Rama.
  Nodo = entrada, del color de su pilar, tamaño por número de enlaces; escrita = llena,
  planeada = gris tenue. Para que se agrupe aunque haya pocos enlaces, cada entrada se une
  con una línea tenue a su tema (nodo chico). Arrastrar mueve, rueda y pellizco acercan,
  tocar abre (escrita) o muestra «próximamente» (planeada). Pilar y rama se calculan en vivo.
- **Títulos planeados en otros idiomas:** se muestran en español hasta que se traduzca la lista.
- **Textos de UI nuevos** con `t()` en los 8 idiomas.

## Lo que queda a quien lo construya

Colores por pilar (los del pilar en la app), tamaños y la disposición del panel del grafo.
