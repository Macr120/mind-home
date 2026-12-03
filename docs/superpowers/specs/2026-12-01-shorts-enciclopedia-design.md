# Shorts de la enciclopedia — diseño

Fecha: 1 dic 2026. Deriva de `2026-12-01-enciclopedia-fabrica-design.md` (§1: el video es
una pieza entretenida *derivada* de una entrada y nunca afirma algo que la entrada no respalde).

## Intención

Un short por entrada de fábrica que enganche en segundos, enseñe UNA cosa bien y lleve a la
entrada completa en la Biblioteca de MindHaOS. Primeros tres: interés compuesto, cambiar una
llanta y Revolución francesa. Objetivo: atraer gente a la app, educar y entretener.

- **Metas:** 35–50 s, vertical 9:16 (Shorts, TikTok, Reels), ritmo alto, un solo mensaje.
- **No-metas:** resumir la entrada entera; subtítulos quemados; publicar sin aprobación por lote.
- **Anti-metas:** afirmar algo que la entrada no dice; parecer anuncio; tono amateur.

## Enfoques considerados

- **A. Animación pura (elegido por el usuario).** Motion graphics en Remotion: texto en
  movimiento, imágenes de la entrada con zoom lento, gráficas y diagramas animados.
- B. Grabado en la casa demo (Pep@ en el cuarto). Descartado: lento, una escena por tema.
- C. Mezcla (3 s de casa + animación). Descartado por el usuario a favor de A.

## Cómo se hace

- **Dónde:** dentro de `marketing/promo` (Remotion 4.0.523 ya instalado, fuentes, marca,
  sonidos y voz edge-tts). Guiones en `marketing/promo/shorts/<entrada>/<idioma>.json`;
  composiciones `Short-<entrada>-<idioma>`; salida en `out/shorts/<entrada>/<idioma>.mp4`.
- **Guion:** una lista de líneas; cada línea trae su texto de voz, un titular corto opcional
  y su visual (`titular`, `contador`, `curva`, `imagen`, `estrella`, `linea-tiempo`, `cierre`).
  La duración de cada escena = la de su voz (+ pausa breve).
- **Gancho:** cada short parte de uno de los `ganchos` de su entrada; solo usa datos que
  están en la entrada (las cifras se copian de ella).
- **Voz:** la masculina de siempre (`scripts/video/voces.mjs`), ritmo +15 %.
- **Música:** propia del Studio (de las ya usadas en las Guías), baja y con ducking.
- **Efectos:** whoosh en cortes, thud en titulares (`marketing/guias/efectos/`).
- **Imágenes:** las de la entrada; mientras se ve una, su crédito «autor · licencia» va
  pequeño abajo. En finanzas, rótulo fijo «Educativo · no es asesoría financiera».
- **Un personaje por pilar (pedido del usuario)** que presenta todos los shorts de ese
  pilar. Son los personajes de la app (Pep@ con atuendo y los cuerpos prediseñados), así
  quien llega del video los reconoce dentro. Se capturan como PNG transparentes en varias
  poses (habla, señala, sorpresa, aprueba, rechaza) con la página de las Guías (`?pose=`,
  `memes.mjs`) y en Remotion entran, rebotan y cambian de pose al ritmo de la voz.

  | Pilar | Personaje |
  |---|---|
  | Filosofía y religión | Ninja |
  | Psicología | Princesa (vestido verde) |
  | Matemáticas | Alien verde |
  | Naturales | Osito |
  | Tierra y universo | Astronauta |
  | Salud, alimentación y deporte | Pep@ deportista |
  | Tecnología, ingeniería y oficios | Androide |
  | Economía, trabajo y derecho | Pep@ oficinista |
  | Sociedad y política | Pep@ vaquero |
  | Historia y geografía | Pep@ pirata |
  | Lengua, literatura e idiomas | Mago |
  | Artes, diseño y ocio | Pep@ cyberpunk |

- **Llamada a suscribirse (pedido del usuario):** penúltima línea, la dice el personaje:
  «Suscríbete para aprender algo nuevo en cada entrada.» con el botón de suscribirse animado.
- **Cierre (≈4 s, pedido del usuario):** logo de MindHaOS en grande, «La entrada completa
  en la Biblioteca de MindHaOS · Tu casa mental, gratis» y los logos de Web, Android
  (Google Play), Apple (App Store) y Microsoft (Microsoft Store), los mismos iconos de
  `marketing/guias/tarjeta.mjs`. Hasta que exista `mindhaos.com/e/<id>` (fase 2) el destino
  es la app.
- **Idiomas:** español primero; inglés cuando el usuario apruebe el español.
- **Entrega:** copia al Escritorio (`OneDrive\Escritorio\Shorts\<entrada>\`). Publicar en
  redes solo con aprobación por lote.

## Guiones (español)

### 1. Interés compuesto — Pep@ oficinista — gancho «dato» (regla del 72)
1. Este dinero se duplica solo… sin que hagas nada. *(titular «×2»)*
2. Pon diez mil al siete por ciento anual y no toques los intereses. *(contador 10 000)*
3. Con interés simple ganas siempre lo mismo: setecientos al año. A los diez años, diecisiete mil. *(recta)*
4. Con interés compuesto, los intereses se suman al capital y también ganan intereses. A los diez años: diecinueve mil seiscientos setenta y uno. *(curva)*
5. Esa diferencia la generaron tus propios intereses. *(contador 2 671)*
6. Truco: la regla del 72. Divide setenta y dos entre la tasa y sabrás en cuántos años se duplica. Al siete por ciento, unos diez años. *(72 ÷ 7 ≈ 10)*
7. Ojo: funciona igual en tu contra. Si solo pagas el mínimo de la tarjeta, la deuda también se compone. *(curva roja)*
8. Suscríbete para aprender algo nuevo en cada entrada. *(botón suscribirse)*
9. La fórmula, una gráfica para jugar con la tasa y sus límites, en la Biblioteca de MindHaOS. *(cierre con logos)*

### 2. Cambiar una llanta — Androide — gancho «error» (aflojar antes de levantar)
1. El error número uno al cambiar una llanta: levantar el auto primero. *(✗)*
2. Con la rueda en el aire, gira cuando haces fuerza y las tuercas no se aflojan. *(rueda girando)*
3. Lo correcto: afloja cada tuerca media vuelta con la llanta todavía en el suelo. *(✓, foto kit)*
4. Luego sube el auto con el gato, en el punto que marca el manual, y quita la rueda. *(foto cambio de rueda)*
5. Monta la refacción y aprieta en estrella, no en círculo: cada tuerca y luego la opuesta. *(diagrama estrella animado)*
6. Baja el auto y da el apriete final con la llanta ya en el suelo.
7. Y si es galleta, respeta su límite de velocidad: es temporal. *(foto galleta)*
8. Suscríbete para aprender algo nuevo en cada entrada. *(botón suscribirse)*
9. Seguridad, lo que necesitas y los errores comunes, en la Biblioteca de MindHaOS. *(cierre con logos)*

### 3. Revolución francesa — Pep@ pirata — gancho «error» (no empezó con la república)
1. Error común: creer que la Revolución francesa acabó con el rey en 1789. *(✗)*
2. En 1789 cayó la Bastilla, se abolieron los privilegios y se proclamaron los derechos del hombre… *(pintura Bastilla)*
3. …pero Francia seguía siendo una monarquía. La Constitución de 1791 solo limitó el poder de Luis XVI. *(corona)*
4. El rey intentó huir, estalló la guerra y en septiembre de 1792 se proclamó la República. *(línea de tiempo)*
5. Tres años después de la Bastilla. *(1789 → 1792)*
6. Y lo que vino fue más extremo: la ejecución del rey y el Terror. *(Declaración / oscurece)*
7. Suscríbete para aprender algo nuevo en cada entrada. *(botón suscribirse)*
8. Causas, fechas clave, consecuencias y el debate entre historiadores, en la Biblioteca de MindHaOS. *(cierre con logos)*

## Lo que queda al constructor

Paleta, tipografía y transiciones (siguiendo la marca de `marketing/promo`), la animación
exacta de cada visual y la canción concreta.
