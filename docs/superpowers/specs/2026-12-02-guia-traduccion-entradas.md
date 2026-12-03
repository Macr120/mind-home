# Guía de traducción de entradas de fábrica (para agentes)

Proyecto: `C:\Users\macr1\mind-home` (MindHaOS). Cada entrada vive en
`contenido/enciclopedia/<id>/` con `meta.json` (común) y un `<idioma>.json` por idioma.
El original es **`es.json`**; tradúcelo a `<idioma>.json` en la misma carpeta.
Modelo de una traducción ya hecha: `contenido/enciclopedia/interes-compuesto/en.json`.

## Qué se traduce y qué no

- **Misma estructura exacta que `es.json`**: mismas partes (`tipo`) en el mismo orden, mismos
  bloques en el mismo orden, mismo número de preguntas, mismas claves JSON. Solo cambian los textos.
- Se traducen: `titulo`, `esencial`, textos de bloques (`p`, `lista`, `pasos`, `tabla` —encabezados
  y celdas—, `nota`, `linea`), `alt` y `pie` de imágenes, títulos/etiquetas/notas de gráficas,
  `hazloAqui.boton` y `hazloAqui.texto`, preguntas, opciones y explicaciones de `comprueba`, y el
  `texto` de los `ganchos` (su `tipo` NO se traduce).
- **No se toca**: `archivo` de imágenes, ids, `t`, `tipo`, `c` (índice correcto), y en las gráficas
  todo lo que sea cálculo: expresiones mathjs, nombres de variables y parámetros, rangos, mínimos,
  máximos, pasos, valores iniciales y datos. Las etiquetas visibles (nombres de series, ejes,
  deslizadores, leyendas) sí se traducen.
- **Enlaces** `[[id|texto]]`: el `id` queda igual; traduce solo el texto visible. Si en es.json
  es `[[id]]` sin texto, déjalo `[[id|<término traducido>]]`. No añadas ni quites enlaces.
- **Citas** `[f1]`, `[f2]`…: se conservan exactamente, en el mismo lugar lógico de la frase.
- **Fórmulas** `$…$` (KaTeX): igual; traduce solo palabras dentro de `\text{…}`.
- Negritas `**…**` y cursivas se conservan sobre la expresión equivalente.

## Cómo se traduce

- Traducción **fiel y natural**, con el registro de una enciclopedia divulgativa clara (en el idioma
  de destino, segunda persona informal donde el original da pasos: «you», «você», «tu», «du»;
  en japonés, chino e hindi, el registro neutro-cortés habitual en divulgación).
- **No localices el contenido**: las leyes, instituciones y ejemplos de México (CONDUSEF, Banxico,
  Afore, Infonavit, CETES, UDIS, SAT…) se quedan; deja el nombre propio y, la primera vez,
  una aclaración breve si hace falta («CONDUSEF, Mexico's financial consumer protection agency»).
  «Según el país» se conserva como tal. Las cantidades siguen en pesos cuando así están.
- **Números**: usa la notación del idioma de destino en el texto (en/ja/zh/hi: `1.5%`, `20,000`;
  pt/fr/de: `1,5 %`, `20.000` o `20 000` según la norma del idioma). No cambies valores.
- Términos financieros: usa el término estándar del idioma (en: APR/annual percentage rate para
  CAT solo como explicación, «down payment», «deductible», «coinsurance»; pt: «entrada», «franquia»
  o «coparticipação» según el caso; etc.).
- `titulo` traducido como lo titularía una enciclopedia en ese idioma.

## Comprobar

Al terminar cada entrada: `node scripts/enciclopedia/validar.mjs <id>` desde la raíz del repo.
Debe dar **0 errores** (comprueba que partes, citas, preguntas y gráficas coinciden con es.json).
Escribe los archivos en UTF-8 sin BOM, JSON con 2 espacios de sangría. No toques ningún otro
archivo (ni `es.json`, ni `meta.json`, ni otros idiomas).
