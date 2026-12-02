/**
 * Cargadores por idioma del año demo de cocina: el español y el inglés
 * viajan en `demo.recetas.data.ts`; cada rama extra vive en `demo.recetas.data.i18n.<idioma>.ts`
 * y solo se descarga la del idioma activo (ver `builders.ts::textos`).
 *
 * Lo montan `partir-demo-i18n.mjs` / `traducir-a-mano.mjs meter` — no lo
 * edites a mano.
 */
export default {
  pt: () => import('./demo.recetas.data.i18n.pt'),
  fr: () => import('./demo.recetas.data.i18n.fr'),
  de: () => import('./demo.recetas.data.i18n.de'),
  ja: () => import('./demo.recetas.data.i18n.ja'),
  zh: () => import('./demo.recetas.data.i18n.zh'),
  hi: () => import('./demo.recetas.data.i18n.hi'),
}
