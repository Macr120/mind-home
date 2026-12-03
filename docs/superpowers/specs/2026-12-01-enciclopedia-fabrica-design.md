# Enciclopedia de fábrica: formato de la entrada (pilar + cuarto)

Fecha: 1 dic 2026 · Estado: borrador para aprobación

## 1. Intención

MindHaOS quiere ser una **casa mental**: software de productividad y creación (los
cuartos) más una **enciclopedia universal teórico-práctica** (la Biblioteca). La frase
que lo resume: *en la Biblioteca aprendes, en los cuartos lo pones en práctica*.

En paralelo se producirán **videos cortos** que enseñan entreteniendo y atraen gente a
la app. Son dos productos distintos a propósito:

- **La entrada** es el contenido: completa, rigurosa, sirve para estudiar y consultar.
- **El video** es una pieza entretenida *derivada* de una entrada: toma un dato, un mito
  o un error común, y lleva a la entrada. Nunca afirma algo que la entrada no respalde.

Este documento define la **entrada de fábrica**: qué contiene, cómo se guarda y
publica, cómo se ve en la app y en la web, y cómo se mide el avance de quien la estudia.

## 2. Metas, no-metas y anti-metas

**Metas**
- Entradas escritas por nosotros, **iguales para todos**, en los 8 idiomas de la app
  (es, en, pt, fr, de, ja, zh, hi), colgadas de un tema del índice de 12 pilares.
- Cada entrada explica su tema **de manera completa y rigurosa** y es **ágil de
  consultar** (respuesta directa arriba, índice interno, estructura escaneable).
- Cada entrada dice **dónde se practica** (cuarto) y ofrece «Hazlo aquí».
- Publicar una entrada nueva **sin desplegar la app ni pasar por las tiendas**.
- Página pública por entrada en `mindhaos.com/e/<id>`, indexable por buscadores: es el
  destino de los videos.
- **Progreso por entrada** (no niveles de dificultad), agregado por tema, rama y pilar.
- **Leer y comprobar es gratis; el progreso, el repaso y las notas son de pago** (§7.4).

**No-metas (por ahora)**
- Escribir las entradas en sí (este diseño es el formato y el sistema; el contenido
  viene después, por tandas).
- Producir los videos o su pipeline (reutilizará lo de las Guías; otro documento).
- Un panel de edición en la app o en la web.
- Generar entradas de fábrica con IA para el usuario final.
- Cambiar las entradas personales existentes (`EntradaBiblio`) más allá de poder
  enlazarlas a una entrada de fábrica.

**Anti-metas (sería un fracaso aunque funcione)**
- **Relleno**: introducciones, repeticiones, transiciones vacías, anécdotas que no
  explican. Tampoco **resúmenes**: la entrada no se recorta para ser corta.
- Afirmaciones sin respaldo: un dato o cifra no trivial sin fuente.
- Que la entrada parezca un anuncio de la app: la app aparece solo en «Hazlo aquí».
- Que una entrada nueva exija una actualización en la tienda.
- Contenido distinto por usuario (rompe el enlace video → entrada).

## 3. Restricciones

- **Ids del índice estables** (`rooms/biblioteca/pilares.ts`, reforma v157): la entrada
  cuelga de un `temaId`; el pilar se deriva de él y no se guarda aparte.
- 8 idiomas; el español es la fuente. Textos de UI con `t()` y sus dicts (regla del repo).
- Datos locales solo vía `repository.ts`; tablas nuevas en `db.ts` con versión nueva y en
  `TABLAS_SYNC`. Iconos con `<Icono>`.
- Hosting: Cloudflare Pages por wrangler (app y web) y R2 público en
  `media.mindhaos.com` (bucket `mindhaos-media`, llave en `.env.r2`, ya usado por los
  audios del Museo y los videos de las Guías).
- Tras desplegar, no pedir assets hasheados del dominio (envenena el borde): verificar en
  `<id>.pages.dev`. Los JSON de R2 no llevan hash: definir su caché (ver §6).
- Temas de salud, finanzas, electricidad y derecho: tono informativo, sin recomendaciones
  personales y con aviso (línea legal ya usada en Finanzas).

## 4. Enfoques considerados

**De quién es el contenido**
1. **De fábrica y compartido** ← *elegido por el usuario*. Único modo de tener una
   enciclopedia universal, una página pública común para los videos y rigor revisable.
2. Solo personal, generado con IA por usuario: escala, pero cada quien ve algo distinto
   y no hay revisión.
3. Esqueleto de fábrica completado por IA: abarata, pero publica sin revisión.

**Dónde vive y cómo se publica**
- A. Dentro del bundle de la app (como las lecciones de Aprender): offline desde el
  primer día, pero cada entrada nueva exige desplegar y, en Android/iOS, actualizar en
  la tienda.
- **B. Fuente en el repo, publicada como JSON a R2** ← *elegido por el usuario*. Se
  revisa en git, se publica sin desplegar ni tiendas, la app descarga y guarda para
  leer offline, la web genera las páginas públicas desde la misma fuente. Coste: la
  primera lectura necesita red y hay un paso de publicación.
- C. Tabla en Supabase con panel: edición sin git, pero exige construir un panel, pierde
  la revisión por git y cada lectura cuesta consultas.

**Medir dificultad o avance**: se descartaron los niveles (básico/intermedio/avanzado)
a pedido del usuario; se mide el **progreso** de cada persona.

## 5. La entrada

### 5.1 Principios de redacción (vinculantes)

- **Completa y rigurosa**: definición precisa; cómo funciona (el mecanismo, no solo el
  resultado); condiciones, límites y excepciones; ejemplos resueltos; datos con fuente.
- **Esencial**: nada que no explique. Sin «en esta entrada veremos», sin repetir con
  otras palabras, sin cierres de relleno.
- **Sin tope de extensión**. La longitud la decide el tema. Se divide en dos entradas
  solo cuando son dos temas distintos, nunca para acortar.
- **Consultable**: «Lo esencial» arriba responde la pregunta en 1–2 frases; debajo, el
  desarrollo completo con títulos claros, listas y tablas donde ordenen mejor.
- **Rigor verificable**: toda cifra o afirmación no trivial remite a una fuente de la
  lista `fuentes`; las fuentes son primarias o de referencia (organismos, manuales,
  artículos revisados), no blogs.

### 5.2 Plantillas por tipo de tema

Cada entrada declara una plantilla. Las partes **obligatorias** de cada una son las que
hacen que el tema quede completo; las opcionales existen solo si aportan.

| Plantilla | Para | Partes obligatorias | Opcionales |
|---|---|---|---|
| `concepto` | interés compuesto, pH, fotosíntesis | Qué es · Cómo funciona · Por qué importa | Fórmula · Ejemplo resuelto · Límites y excepciones · Ideas erróneas comunes |
| `procedimiento` | cambiar una llanta, RCP, presupuesto | Qué logras · Qué necesitas · Pasos · Errores comunes | Seguridad (obligatoria si hay riesgo físico, eléctrico, legal o de salud) · Variantes · Cómo saber que salió bien |
| `hecho` | Revolución francesa, guerra fría | Cuándo y dónde · Qué pasó · Causas · Consecuencias | Fechas clave (línea de tiempo) · Protagonistas · Debates historiográficos |
| `ficha` | persona, obra, especie, país, mineral | Datos clave (tabla) · Descripción · Por qué es importante | Galería (imágenes con licencia abierta) · Contexto |

Comunes a todas, en este orden: **Lo esencial** (arriba) · cuerpo de la plantilla ·
**Hazlo aquí** (si tiene cuarto) · **Comprueba** · **Para saber más** (ruta del pilar en
Aprender, relacionadas, fuentes) · aviso si aplica.

### 5.3 Modelo de datos

Una carpeta por entrada en el repo: `contenido/enciclopedia/<id>/`.

`meta.json` — igual en todos los idiomas:

```jsonc
{
  "id": "interes-compuesto",          // kebab, único, estable (va en la URL pública)
  "temaId": "eco-inversion",          // nodo de pilares.ts; el pilar se deriva
  "plantilla": "concepto",            // concepto | procedimiento | hecho | ficha
  "cuartos": [                        // el primero es el principal; vacío = sin «Hazlo aquí»
    { "plantillaId": "despacho", "seccion": "calculadoras", "dato": "interes-compuesto" }
  ],
  "relacionadas": ["inflacion", "presupuesto-50-30-20"],
  "aviso": "finanzas",                // salud | finanzas | electricidad | legal | (ausente)
  "fuentes": [{ "id": "f1", "titulo": "…", "url": "https://…", "autor": "…", "anio": 2021 }],
  "imagenes": [{ "archivo": "curva.png", "credito": "…", "licencia": "CC BY 4.0" }],
  "revisada": "2026-12-01",           // fecha de la última revisión de rigor
  "version": 1                        // sube con cada cambio de contenido
}
```

`<idioma>.json` — uno por idioma (es obligatorio; los demás se publican cuando existen):

```jsonc
{
  "titulo": "Interés compuesto",
  "esencial": "Los intereses se suman al capital y generan a su vez intereses…",
  "partes": [                          // en el orden de la plantilla
    { "tipo": "queEs", "bloques": [ … ] },
    { "tipo": "comoFunciona", "bloques": [ … ] },
    { "tipo": "formula", "tex": "C_n = C_0(1+r)^n", "bloques": [ … ] },
    { "tipo": "ejemplo", "enunciado": "…", "pasos": [{ "texto": "…", "tex": "…" }] }
  ],
  "hazloAqui": { "boton": "Calcularlo en el Despacho", "texto": "Prueba con tu ahorro…" },
  "comprueba": [{ "p": "…", "o": ["…", "…", "…"], "c": 1, "x": "…" }],   // = PreguntaBanco
  "ganchos": [{ "tipo": "dato", "texto": "…" }, { "tipo": "mito", "texto": "…" }]
}
```

- **Bloques** (contenido de cada parte), conjunto cerrado: `p` (párrafo, admite
  `$…$` como `TextoConFormulas` y la marca de cita `[f1]`), `lista`, `pasos`, `tabla`
  (cabecera + filas), `nota` (advertencia), `imagen` (referencia a `meta.imagenes`),
  `linea` (línea de tiempo: `[{a, t}]`, mismo formato que `FechaBanco`).
- `comprueba`: de 3 a 5 preguntas con explicación `x`; mismo formato que
  `PreguntaBanco` de Aprender, para reutilizar `SesionPractica`.
- `ganchos`: tipos `dato | mito | error | pregunta`. **No se muestran al lector** (ni
  en la app ni en la web); son la materia prima de los guiones de los cortos.
- Cada tema del índice puede tener **varias** entradas (las entradas son el cuarto nivel
  del árbol, debajo de los temas).

### 5.4 Validación

Un script `scripts/enciclopedia/validar.mjs` (lo corre la publicación y el CI) rechaza:
`temaId` inexistente en `pilares.ts`; partes obligatorias de la plantilla ausentes;
`procedimiento` con riesgo sin `seguridad`; citas `[fX]` sin fuente; `comprueba` con
menos de 3 preguntas o `c` fuera de rango; `relacionadas` inexistentes; ids repetidos;
JSON de idioma con estructura distinta a la del español (mismas partes, mismo número de
preguntas, mismos ids de cita).

## 6. Publicación (opción B)

`scripts/enciclopedia/publicar.mjs [ids…]`:

1. Valida (§5.4).
2. Escribe en R2, bajo `media.mindhaos.com/enciclopedia/`:
   - `<idioma>/<id>.v<version>.json` — la entrada fusionada (meta + idioma), inmutable.
   - `indice.<idioma>.json` — lista ligera de todas las entradas publicadas:
     `{ id, temaId, plantilla, titulo, esencial, cuartos[0], version }`. Es lo único que
     cambia de contenido bajo la misma URL.
   - imágenes en `img/<id>/…`.
3. Caché: los `*.v<n>.json` e imágenes con `Cache-Control: public, max-age=31536000,
   immutable`; `indice.*.json` con `max-age=300`. Así una corrección sube `version` y
   nunca queda servido un JSON viejo.
4. Regenera y despliega las páginas públicas (§8) — o deja que lo haga el workflow.

Una entrada no publicada en un idioma no aparece en el índice de ese idioma; la app
cae al inglés y luego al español (mismo criterio que los dicts) y lo indica.

## 7. La app

### 7.1 Dónde aparece

- **Enciclopedia** (árbol de la Biblioteca): las entradas de fábrica cuelgan de su tema
  con un icono propio, junto a las personales del usuario. El árbol lee
  `indice.<idioma>.json` (cacheado; se refresca al abrir la Biblioteca).
- **Cada cuarto** muestra un estante «Guía» con las entradas cuyo `cuartos` lo incluye
  (es la misma enciclopedia por una puerta lateral). Dónde va exactamente en cada cuarto
  queda al constructor, con un componente común.
- Buscador de la Enciclopedia: busca también en títulos y «lo esencial» del índice.

### 7.2 Vista de la entrada

```
💼 Economía › Finanzas personales › Inversión                  ● Comprobada
INTERÉS COMPUESTO
Lo esencial: los intereses se suman al capital y generan a su vez intereses…
[ Índice: Qué es · Cómo funciona · Fórmula · Ejemplo · Hazlo aquí · Comprueba ]
── Qué es ──────────── …
── Cómo funciona ───── …
── Fórmula ─────────── C_n = C_0(1+r)^n
── Ejemplo resuelto ── …
── Hazlo aquí ──────── [ Calcularlo en el Despacho → ]
── Comprueba ───────── 3 preguntas
── Para saber más ──── Ruta de Economía · Relacionadas · Fuentes [1] [2]
⚠ Información general, no es asesoría financiera.
[ ☆ Guardar en mi enciclopedia ]   [ ✎ Mis notas ]
```

- **Hazlo aquí**: `abrirAppOPlantilla(plantillaId, seccion, dato)`. Si el cuarto no está
  en la casa, ofrece crearlo (camino ya existente de `abrirAppOPlantilla`). Cada cuarto
  que reciba un `dato` de enciclopedia decide qué precarga; los que aún no lo entiendan
  abren su sección sin más.
- **Comprueba**: reutiliza `SesionPractica` con las preguntas de la entrada.
- **Guardar en mi enciclopedia**: marca la entrada (aparece en «Guardadas» del árbol).
- **Mis notas**: una `EntradaBiblio` personal enlazada (campo nuevo `deFabrica?: string`
  con el id). El resto de las entradas personales no cambia.
- Lectura offline: cada entrada abierta se guarda en caché local (Cache Storage o una
  tabla local sin sync); el índice también.

### 7.3 Progreso

Estados por entrada y persona:

| Estado | Cuándo |
|---|---|
| Vista | la abrió y llegó a ver el cuerpo |
| Comprobada | acertó su «Comprueba» (mismo umbral de aprobado que Aprender) |
| Dominada | la volvió a acertar en el repaso espaciado (caja Leitner de dominio) |
| Practicada (marca aparte) | usó «Hazlo aquí» |

- Se guarda en **`progresoLeccion`** con `ambito: 'enciclopedia'`, `leccionId: <id>`,
  `pilarId` y `temaPilar` derivados del `temaId`. Ya tiene Leitner, ya está en el sync y
  ya suma en `progresoPorPilar`. «Vista» y «Practicada» necesitan dos campos opcionales
  nuevos (`vistaEn?`, `practicadaEn?`, sin índice, sin migración de datos).
- Las entradas vencidas entran al repaso diario igual que las lecciones.
- Agregado: porcentaje de entradas comprobadas por tema, rama y pilar, visible en el
  árbol de la Enciclopedia y en Resumen.

### 7.4 Acceso gratis y de pago (decisión del usuario: opción 2)

| Gratis para todos (app y web) | Con pago |
|---|---|
| Leer todas las entradas completas, offline incluido | Progreso: estados Vista/Comprobada/Dominada/Practicada y sus porcentajes |
| «Comprueba»: responder y ver la explicación de cada pregunta | Repaso espaciado de las entradas |
| «Hazlo aquí» | «Mis notas» (entrada personal enlazada) |
| «Guardar en mi enciclopedia» *(decisión del diseñador)* | |

- **Criterio de «con pago»** *(decisión del diseñador, corregible)*: el mismo que ya
  abre lo social, `uidConPago()` de `core/cuenta/sesionStore.ts` (casa de pago único,
  plan vigente o cuenta ilimitada). No se inventa un criterio nuevo.
- Sin pago, al terminar «Comprueba» se muestra el resultado y un aviso «Guarda tu
  progreso» que abre el aviso de suscripción existente (`useCuotaAgotada.abrir(motivo)`
  con un motivo nuevo `enciclopedia`). «Mis notas» muestra el mismo aviso.
- Lo hecho sin pago **no se guarda** (no hay progreso retroactivo al pagar).
- En la casa demo todo está abierto, como el resto de las funciones de pago en la demo.

## 8. La web

- `mindhaos.com/e/<id>` y `/<idioma>/e/<id>`: página estática generada desde la misma
  fuente en el build de la web (como `scripts/guias-web.mjs` hace con las guías), con
  el texto completo en el HTML (SEO), `hreflang`, entrada en el sitemap y datos
  estructurados `Article`.
- Mismo contenido que en la app. «Hazlo aquí» se vuelve **«Practícalo en MindHaOS»**:
  enlace a `app.mindhaos.com/?app=<plantillaId>&seccion=…&dato=…&e=<id>`.
- «Comprueba» funciona en la web sin cuenta (no guarda progreso; invita a guardarlo en
  la app).
- Los `ganchos` no se publican.

## 9. Fases (decisión del diseñador, corregible)

1. **Sistema y app**: formato, validador, publicación a R2, entradas en el árbol de la
   Biblioteca, vista de entrada, Comprueba, progreso, Guardar y Mis notas. Con 3
   entradas de prueba (una `concepto`, una `procedimiento`, una `hecho`) en es y en.
2. **Web pública** `/e/<id>` con «Practícalo en MindHaOS».
3. **Estante «Guía» en los cuartos** y precarga del `dato` en los cuartos que lo
   aprovechen (empezando por Despacho, Cocina, Garage y Mantenimiento).

Cada fase se puede desplegar sola.

## 10. Lo que queda al constructor

- Nombres de componentes y archivos dentro de `rooms/biblioteca/` y `web/src/`.
- Caché offline concreta (Cache Storage vs. tabla local), siempre fuera del sync.
- Diseño visual fino de la vista de entrada y del estante «Guía» (con el kit `_shared/ui`
  y respetando idioma, iconos, modo y tema de la UI).
- Si «Guardar» es una tabla nueva sincronizada o un campo en `progresoLeccion`.
- Cómo y cuándo corre la publicación (script local, workflow de GitHub o ambos), con la
  llave de `.env.r2` y sin pisar la publicación de guías.
- Entradas de ejemplo para probar el sistema (2–3, una por plantilla distinta, en es+en).

## Anexo A · Imágenes libres y gráficas interactivas (aprobado el 1 dic 2026)

**Intención:** que las entradas muestren lo que el texto describe (diagramas, fotos del
objeto o del procedimiento, mapas, retratos, obras) y que los conceptos con números se
puedan *mover*, sin relleno decorativo.

**Imágenes** (decisión del usuario: opción 2)
- Licencias permitidas, lista cerrada: dominio público (`PD`), `CC0 1.0`, `CC BY x.y`,
  `CC BY-SA x.y`. Siempre con crédito visible: «Autor · Licencia · Fuente» con enlace.
- Fuentes: Wikimedia Commons y organismos públicos (NASA, NOAA…). Se descargan al repo
  (`contenido/enciclopedia/<id>/img/`, máx. 1600 px de lado) y se publican en R2; no se
  enlazan en caliente. Descargar cada archivo requiere el OK del usuario (nombre, fuente, tamaño).
- `meta.imagenes[]`: `{ archivo, autor, licencia, fuente }` (sustituye a `credito`).
- Bloque `{ t: 'imagen', archivo, alt, pie? }`: `alt` obligatorio y traducido.
- El validador rechaza licencias fuera de la lista, falta de `fuente`/`autor`/`alt`.

**Gráficas** (bloque `{ t: 'grafica', … }`, sin librerías: SVG y el plano de Cómputo)
- `tipo: 'funcion'`: `x { var, nombre, desde, hasta }`, `y { nombre }`,
  `series [{ expr, nombre }]` (1–3 curvas para comparar), `parametros [{ var, nombre, min,
  max, paso, valor, formato? ('%'|'numero') }]` con deslizadores. Reutiliza `PlanoSvg` /
  `usePlano` / `motor.tabular` de Cómputo. Encuadre fijo calculado con los parámetros en
  sus extremos, para que la curva crezca dentro del marco al mover los deslizadores.
- `tipo: 'datos'`: `forma ('barras'|'lineas')`, `x { nombre }`, `y { nombre }`,
  `series [{ nombre, puntos [[x, y], …] }]`; SVG propio con el valor al pasar el dedo.
- `pie?`: texto con citas `[fN]` (las cifras de `datos` deben citar su fuente).
- Entre idiomas solo cambian los nombres y el pie: fórmulas, rangos, parámetros y puntos
  deben ser idénticos (lo comprueba el validador, que además evalúa cada fórmula con mathjs
  en todo el rango y exige valores finitos).
