# Shorts de la enciclopedia — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Producir en español los 3 shorts verticales (interés compuesto, cambiar una llanta, Revolución francesa) con el personaje de su pilar, la llamada a suscribirse y el cierre con logos.

**Architecture:** Composición Remotion `Short-<entrada>-<idioma>` dentro de `marketing/promo` (reutiliza Remotion, fuentes, marca, sonidos y la síntesis edge-tts). Guiones en JSON por entrada; un `preparar` escribe un manifiesto con tiempos de voz, imágenes, créditos y poses. Los personajes se capturan como PNG transparentes desde la página de las Guías (`?pose=`) con un parámetro nuevo `personaje=pilar-<id>`.

**Tech Stack:** Remotion 4.0.523, React 19, edge-tts + ffmpeg, Node `--test`, página de Guías (Vite, R3F) en 53390.

**Spec:** `docs/superpowers/specs/2026-12-01-shorts-enciclopedia-design.md`

## Global Constraints

- 1080×1920, 30 fps, 35–50 s por short.
- Solo cifras y hechos que estén en la entrada (`contenido/enciclopedia/<id>/es.json`).
- Voz: `VOCES.es.voz` de `scripts/video/voces.mjs`, ritmo +15 %; loudnorm −16 LUFS (como `voz.mjs`).
- Música propia: `marketing/guias/musica/chispa.mp3`, baja (≈0,12) con ducking bajo la voz.
- Crédito «autor · licencia» visible mientras se ve cada imagen; en interés compuesto, rótulo fijo «Educativo · no es asesoría financiera».
- Personajes por pilar (tabla del spec); para estos 3: economía = Pep@ oficinista, tecnología = Androide, humanidades (Historia y geografía) = Pep@ pirata.
- Penúltima línea: «Suscríbete para aprender algo nuevo en cada entrada.» + botón animado.
- Cierre ≈4 s: logo MindHaOS, «La entrada completa en la Biblioteca de MindHaOS», «Tu casa mental, gratis» y los iconos Web, Android (Google Play), Apple (App Store), Microsoft (Microsoft Store) de `marketing/guias/tarjeta.mjs`.
- Sin subtítulos quemados; sin publicar en redes; sin commits salvo pedido.
- Servidores: web de Guías 53390 y app de pruebas 53378; NUNCA 5173.

## Review Focus

1. Una cifra en un titular o visual que no esté en la entrada → `validar` lo rechaza (test en Task 2).
2. Una línea cuya voz dura más que lo planeado → la escena se alarga, nunca se corta la voz (test en Task 3).
3. Imagen sin crédito en `meta.json` → `preparar` falla en vez de renderizar sin crédito (test en Task 2).
4. Personaje que no carga (pose vacía/transparente) → la captura comprueba píxeles opacos (Task 1).
5. Total fuera de 35–50 s → `validar` avisa tras sintetizar (Task 3).

---

### Task 1: Personajes por pilar en la página de Guías y captura de poses

**Files:**
- Modify: `web/src/guias/pep.ts` (tabla `PERSONAJE_PILAR`), `web/src/guias/Alien3D.tsx` (`CABEZAS` para `androide` y `ninja`), `web/src/guia.tsx` (leer `?personaje=`)
- Create: `marketing/promo/shorts/poses.mjs`

**Interfaces:**
- Produces: `PERSONAJE_PILAR: Record<PilarId, { narrador?: 'mago'|'princesa'|'alien'|'osito'|'astronauta'|'androide'|'ninja'; atuendo?: string; ropaTema?: TemaId; color?: string }>`; la página `/guias/finanzas?pose=<pose>&personaje=pilar-<id>` pinta a ese personaje. PNG en `marketing/promo/public/shorts/personajes/<pilar>/<pose>.png` para las poses `explica, pulgar, rechaza, aprueba, miniatura, contento`.

- [ ] Step 1: Las 12 entradas de la tabla del spec en `PERSONAJE_PILAR`; `guia.tsx` pasa `personaje` a `Pose` como tema sustituto `pilar-<id>`; `NARRADOR_GUIA`, `ATUENDO_GUIA` y `ropaDeGuia` resuelven `pilar-<id>` a través de `PERSONAJE_PILAR` (pirata, vaquero y cyberpunk = `ATUENDO_POR_TEMA[tema]`).
- [ ] Step 2: `CABEZAS.androide` y `CABEZAS.ninja` (cabeza caja en y = 1,5; boca en el frente z ≈ 0,23) en `Alien3D`.
- [ ] Step 3: `poses.mjs <pilar…>` (copia de `memes.mjs`): navega, captura PNG transparente 600×800 y falla si la imagen tiene < 2 % de píxeles opacos.
- [ ] Step 4: Correr con `GUIAS_URL=http://localhost:53390` para economia, tecnologia y humanidades. Expected: 18 PNG; mirarlos (Read) y confirmar personaje correcto.
- [ ] Step 5: `npx tsc -b` en la raíz y `npm run build:web` sin errores.

### Task 2: Guiones, validación y manifiesto

**Files:**
- Create: `marketing/promo/shorts/<entrada>/es.json` ×3, `marketing/promo/shorts/validar.mjs`, `marketing/promo/shorts/preparar.mjs`, `marketing/promo/shorts/tests/validar.test.mjs`

**Interfaces:**
- Guion: `{ entrada, pilar, lineas: [{ id, voz, pose, visual: Visual, titular?, sfx? }] }`; `Visual = {t:'titular'|'contador'|'curva'|'imagen'|'estrella'|'rueda'|'linea'|'suscribete'|'cierre', …}`.
- Produces: `cifrasFuera(guion, textoEntrada): string[]` y `creditoFaltante(guion, meta): string[]` en `validar.mjs`; `preparar.mjs` escribe `marketing/promo/src/generado/shorts.json` = `{ [entrada]: { es: { guion, voz: {id: {ruta, seg}}, imagenes: {archivo: {ruta, credito}}, personaje: {pose: ruta}, musica } } }` y copia las imágenes a `public/shorts/<entrada>/img/`.

- [ ] Step 1: Tests: `cifrasFuera` devuelve `['1 000 000']` para un titular «1 000 000» que no está en la entrada y `[]` para «19 671»; `creditoFaltante` devuelve `['x.jpg']` si `meta.imagenes` no la trae.
- [ ] Step 2: `node --test marketing/promo/shorts/tests` → FAIL (no existe).
- [ ] Step 3: Implementar (las cifras se normalizan quitando espacios, comas y puntos de miles).
- [ ] Step 4: Tests → PASS.
- [ ] Step 5: Escribir los 3 guiones con las líneas del spec (texto exacto) y validar: 0 errores.

### Task 3: Voz y plan de tiempos

**Files:**
- Create: `marketing/promo/edge.mjs` (extrae `sintetizar`/`duracion` de `voz.mjs`, que pasa a importarlo), `marketing/promo/shorts/voz.mjs`, `marketing/promo/src/shorts/plan.ts`, `marketing/promo/shorts/tests/plan.test.mjs`

**Interfaces:**
- Produces: `planShort(lineas: {id; seg}[], fps=30): { escenas: {id; desde; frames}[]; total }` — cada escena = `ceil((seg + 0.25) * fps)`, mínimo 1,2 s; el cierre dura al menos 4 s. Voz en `public/shorts/<entrada>/es/<id>.mp3` + `tiempos.json`, sin resintetizar lo que no cambió (firmas).

- [ ] Step 1: Tests de `planShort`: una línea de 3,0 s da 98 frames; una de 0,5 s da 36; el cierre con 2 s da 120; `total` = suma.
- [ ] Step 2: FAIL → implementar → PASS.
- [ ] Step 3: `node marketing/promo/voz.mjs es --solo=gancho` sigue funcionando (sin cambios de firma: «sin cambios»).
- [ ] Step 4: `node marketing/promo/shorts/voz.mjs interes-compuesto cambiar-llanta revolucion-francesa`; revisar que ningún audio dure < 0,5 s (audio roto de edge-tts) y que cada total quede entre 35 y 50 s.

### Task 4: Composición Remotion y visuales

**Files:**
- Create: `marketing/promo/src/shorts/Short.tsx`, `Visuales.tsx`, `Personaje.tsx`, `Cierre.tsx`
- Modify: `marketing/promo/src/Root.tsx` (registrar `Short-<entrada>-es` desde el manifiesto)

**Interfaces:**
- Consumes: `shorts.json` (Task 2), `planShort` (Task 3), PNG de Task 1, `ICONOS` copiados de `tarjeta.mjs`.

- [ ] Step 1: `Short`: fondo degradado oscuro con el acento del pilar, visual arriba (60 %), personaje abajo a la izquierda (≈45 % del alto) que entra con resorte y cambia de pose por línea con un rebote, titular grande con golpe (`golpe.mp3`), whoosh en cortes, música con ducking, voz por línea.
- [ ] Step 2: Visuales: `contador` (número que sube), `curva` (recta simple vs curva compuesta dibujándose, mismas fórmulas de la entrada), `imagen` (Ken Burns + crédito abajo), `estrella` (5 birlos numerados en orden de estrella 1-3-5-2-4), `rueda` (rueda girando en el aire con ✗), `linea` (1789 → 1792 con corona y república), `suscribete` (botón rojo con clic y campana), `cierre` (logo, textos y 4 iconos).
- [ ] Step 3: `npx tsc --noEmit` en `marketing/promo` sin errores; `npx remotion still` de 3 frames por short (gancho, mitad, cierre) y mirarlos.

### Task 5: Render y entrega

- [ ] Step 1: `shorts/render.mjs <entrada>` → `out/shorts/<entrada>/es.mp4` (h264 + aac).
- [ ] Step 2: Verificar con ffprobe: 1080×1920, 30 fps, 35–50 s, audio presente; extraer 6 fotogramas y mirarlos.
- [ ] Step 3: Copiar a `OneDrive\Escritorio\Shorts\<entrada>\es.mp4` y enviar los 3 al usuario.
