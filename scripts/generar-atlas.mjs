// Regenera src/rooms/sala/atlas/datosAtlas.ts con los indicadores del Banco Mundial (CC BY 4.0).
// Uso: node scripts/generar-atlas.mjs   (conviene correrlo una vez al año)
import fs from 'node:fs'
const ORDEN = ['SP.POP.TOTL','AG.SRF.TOTL.K2','EN.POP.DNST','SP.POP.GROW','SP.URB.TOTL.IN.ZS','SP.POP.0014.TO.ZS','SP.POP.65UP.TO.ZS','SP.DYN.LE00.IN','SP.DYN.TFRT.IN','NY.GDP.MKTP.CD','NY.GDP.PCAP.CD','FP.CPI.TOTL.ZG','SL.UEM.TOTL.ZS','IT.NET.USER.ZS','EG.ELC.ACCS.ZS','AG.LND.FRST.ZS','EN.GHG.CO2.PC.CE.AR5']
const API = 'https://api.worldbank.org/v2'
const bajar = async (ruta) => (await (await fetch(API + ruta)).json())[1] || []
const paises = (await bajar('/country?format=json&per_page=400')).filter(p => p.region.id !== 'NA')
const datos = {}
for (const i of ORDEN) datos[i] = Object.fromEntries((await bajar(`/country/all/indicator/${i}?format=json&per_page=20000&mrnev=1`)).filter(x => x.value != null).map(x => [x.countryiso3code, [x.value, +x.date]]))
const red = (v) => { if (Math.abs(v) >= 1000) return Math.round(v); const p = Math.abs(v) >= 100 ? 1 : Math.abs(v) >= 10 ? 10 : 100; return Math.round(v * p) / p }
const AÑO_MIN = 2015 // datos más viejos no se muestran: engañan más de lo que informan
const filas = paises.sort((a,b)=>a.id.localeCompare(b.id)).map(p => {
  const v = ORDEN.map(i => { const d = datos[i][p.id]; return d && d[1] >= AÑO_MIN ? red(d[0]) : null })
  const a = ORDEN.map(i => { const d = datos[i][p.id]; return d && d[1] >= AÑO_MIN ? d[1] : null })
  return `  ${p.id}: { iso2: ${JSON.stringify(p.iso2Code)}, region: ${JSON.stringify(p.region.id)}, ingreso: ${JSON.stringify(p.incomeLevel.id)}, capital: ${JSON.stringify(p.capitalCity)}, v: [${v.map(x=>x??'null').join(',')}], a: [${a.map(x=>x??'null').join(',')}] },`
})
const out = `// Archivo GENERADO con la API del Banco Mundial (World Development Indicators, CC BY 4.0).
// Fecha de descarga: ${new Date().toISOString().slice(0,10)}. No editar a mano.
// Cada país lleva, en el orden de CODIGOS_WB, el valor más reciente (v) y su año (a);
// null = sin dato desde ${AÑO_MIN}.

export const CODIGOS_WB = ${JSON.stringify(ORDEN)} as const

export const FECHA_DATOS = '${new Date().toISOString().slice(0,10)}'

export interface FichaPaisAtlas {
  /** ISO 3166-1 alfa-2 (para el nombre traducido con Intl.DisplayNames). */
  iso2: string
  /** Región del Banco Mundial (EAS, ECS, LCN, MEA, NAC, SAS, SSF). */
  region: string
  /** Nivel de ingreso del Banco Mundial (HIC, UMC, LMC, LIC). */
  ingreso: string
  capital: string
  v: (number | null)[]
  a: (number | null)[]
}

export const DATOS_ATLAS: Record<string, FichaPaisAtlas> = {
${filas.join('\n')}
}
`
fs.writeFileSync(new URL('../src/rooms/sala/atlas/datosAtlas.ts', import.meta.url), out)
console.log(filas.length, 'países', out.length, 'bytes')
