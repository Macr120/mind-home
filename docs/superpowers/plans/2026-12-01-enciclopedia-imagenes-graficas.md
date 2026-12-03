# Enciclopedia · imágenes libres y gráficas interactivas — plan corto

> Ejecución directa en esta sesión (método elegido por el usuario). Spec: Anexo A de
> `docs/superpowers/specs/2026-12-01-enciclopedia-fabrica-design.md`.

### B1 · Formato y validador
- `src/core/enciclopedia/tipos.ts`: `ImagenEntrada { archivo, autor, licencia, fuente }`; bloque `imagen` con `alt`, `pie?`; bloque `grafica` (`GraficaFuncion` | `GraficaDatos`).
- `scripts/enciclopedia/validar.mjs` + `esquema.mjs` (`LICENCIAS` regex `^(PD|CC0 1\.0|CC BY(-SA)? \d\.\d)$`, `'grafica'` en `BLOQUES`).
- Tests nuevos en `validar.test.mjs`: `rechazaLicenciaNoLibre`, `exigeAltYFuente`, `rechazaFormulaInvalida` (expr que no evalúa o da no finito en el rango), `rechazaValorFueraDeRango`, `rechazaGraficaDistintaEntreIdiomas`, `aceptaGraficaValida`.

### B2 · Componentes
- `src/rooms/biblioteca/fabrica/Graficas.tsx`: `GraficaFuncionVista` (deslizadores + `PlanoSvg`, varias series con colores, encuadre fijo por extremos) y `GraficaDatosVista` (SVG de barras/líneas con lectura al pasar).
- `Bloques.tsx`: imagen con `alt` y pie «Autor · Licencia · Fuente»; caso `grafica`.
- Verificar en el perfil de pruebas (demo) que la gráfica dibuja y responde a los deslizadores.

### B3 · Contenido
- Interés compuesto (es+en): gráfica `funcion` simple vs compuesto con tasa y capital.
- Buscar en Commons candidatas para llanta y Revolución francesa; pedir OK al usuario con nombre, fuente, licencia y tamaño; descargar, reducir con sharp (≤1600 px) y añadir a meta + bloques es/en.

### B4 · Cierre
- `enciclopedia:test`, `enciclopedia:validar`, `tsc -b`, eslint, `traducir:verificar`, `build`; claves de UI nuevas en los 7 dicts; CLAUDE.md.
