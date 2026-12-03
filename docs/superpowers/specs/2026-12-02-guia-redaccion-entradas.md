# Guía de redacción de entradas de fábrica (para agentes y redactores)

Proyecto: `C:\Users\macr1\mind-home` (MindHaOS). Esta guía concreta el spec
`docs/superpowers/specs/2026-12-01-enciclopedia-fabrica-design.md`; léelo si dudas.

## Qué es una entrada

Una página de una **enciclopedia universal práctica** dentro de la app. Debe explicar su tema
**de manera completa y rigurosa**, sin relleno, y ser **ágil de consultar**: respuesta directa
arriba (`esencial`), partes con título, listas y tablas cuando ayudan. No se resume: se dice
todo lo necesario para entender y aplicar el tema; tampoco se infla con frases vacías.

## Archivos por entrada

`contenido/enciclopedia/<id>/meta.json` y `contenido/enciclopedia/<id>/es.json` (solo español
por ahora; las traducciones vienen después de la revisión del usuario). **Mira como modelo
`contenido/enciclopedia/interes-compuesto/`** (concepto), `cambiar-llanta/` (procedimiento) y
`revolucion-francesa/` (hecho). Los tipos exactos están en `src/core/enciclopedia/tipos.ts` y
las reglas en `scripts/enciclopedia/esquema.mjs`.

### meta.json
- `id`: el del índice (`contenido/enciclopedia/indice.json`), igual al nombre de la carpeta.
- `codigo`: el del índice (p. ej. `"8.1.03"`). **Cópialo del índice, no lo inventes.**
- `temaId`: el `tema` de esa fila del índice.
- `plantilla`: `concepto` (qué es y cómo funciona), `procedimiento` (cómo se hace), `hecho`
  (acontecimiento histórico) o `ficha` (cosa concreta: un lugar, un objeto). Elige la que pida
  el tema; varias entradas de finanzas personales son procedimientos («Registrar los gastos»).
- `cuartos`: dónde se practica en la app. Finanzas = `{"plantillaId": "despacho", "seccion": …}`
  con una de estas secciones reales del Despacho: `balance`, `gastos`, `ingresos`, `flujo`,
  `patrimonio`, `pasivos`, `simulacion`, `ahorro` (metas de ahorro e inversión), `financieras`
  (calculadoras financieras), `deuda` (plan de deudas), `mercados`, `acciones`, `criptos`.
  Si no encaja ninguna, `[]`.
- `relacionadas`: `[]` (los vínculos van como enlaces en el texto).
- `aviso`: `"finanzas"` en todo lo de dinero; `"legal"` si trata leyes o contratos.
- `fuentes`: 2–5 fuentes **reales y verificables** que respalden lo que dices, con `id` `f1`…,
  `titulo`, `autor`, y `url` (https) o `anio`. Prefiere organismos oficiales y de educación
  financiera (CONDUSEF y Banco de México; Consumer Financial Protection Bureau, Investor.gov de
  la SEC, FINRA; Banco de España/CNMV; OCDE; Banco Mundial), y libros de texto o manuales
  reconocidos. **Nunca inventes una fuente, un autor, un título ni una URL.** Si no estás
  seguro de una URL exacta, usa la portada del organismo o pon `anio` y omite la URL.
  Puedes consultar la web para confirmar datos y fuentes.
- `imagenes`: `[]` (las imágenes se agregan después, con el OK del usuario).
- `revisada`: `"2026-12-02"`, `version`: `1`.

### es.json
- `titulo`: el del índice. `esencial`: 1–2 frases que respondan directo.
- `partes`: las obligatorias de la plantilla, más las opcionales que aporten
  (`formula`, `ejemplo`, `limites`, `ideasErroneas`; `seguridad`, `variantes`, `comoSaber`…).
- Bloques: `p`, `lista`, `pasos`, `tabla`, `nota`, `grafica` (y `linea` para fechas).
  Fórmulas en `$…$` (KaTeX). Negrita `**…**`. Citas `[f1]` donde una afirmación lo necesite.
- **Gráfica interactiva** cuando ayude de verdad a entender (crecimiento, comparación,
  efecto de una tasa): bloque `grafica` de tipo `funcion` con `parametros` (deslizadores) o de
  tipo `datos`; mira la de interés compuesto. Las expresiones deben ser válidas para mathjs.
- `hazloAqui` (si hay `cuartos`): `{ "boton": "…", "texto": "…" }` que diga qué hacer en esa
  sección del Despacho.
- `comprueba`: **4 preguntas** de opción múltiple (`p`, `o` con 3 opciones, `c` índice correcto,
  `x` explicación) que comprueben entender, no memorizar.
- `ganchos`: 3 ideas para video corto (`dato`, `mito`, `error`, `pregunta`), solo con datos
  que estén en la entrada.

## Enlaces entre entradas (como Wikipedia)

Dentro del texto, `[[id]]` o `[[id|texto visible]]`. El id debe existir en
`contenido/enciclopedia/indice.json` (cualquier pilar). Pon **3–8 enlaces** útiles por entrada
hacia otras de la enciclopedia (de tu tema, de otros temas de Finanzas personales y de Economía,
Derecho, etc.), en la primera mención natural del concepto. No enlaces la entrada a sí misma.

## Rigor y alcance

- Español neutro de México y Latinoamérica, claro, en segunda persona («tú») donde se dan pasos.
- Lo que depende del país (leyes, impuestos, montos, productos) se explica en general y se
  marca «según el país», con México como ejemplo cuando ayude (y la fuente oficial).
- Cifras: solo las que respalda una fuente o un cálculo mostrado. Nada de rendimientos
  prometidos ni recomendaciones de productos concretos. Es educación, no asesoría.
- No repitas lo que ya explica otra entrada: enlázala.

## Comprobar

Para tus entradas: `node scripts/enciclopedia/validar.mjs <id1> <id2> …` desde la raíz del
repo; deben dar 0 errores. No toques archivos fuera de las carpetas de tus entradas.
