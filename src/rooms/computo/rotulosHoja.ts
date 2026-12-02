import type { PorIdioma } from '../../core/i18n/porIdioma'

/**
 * Rótulos de las hojas de arranque (`plantillasHoja.ts`), en el idioma de la
 * siembra. `type` y no `interface`: `retraducido` pide un Record<string, string>.
 */
export type RotulosHoja = {
  concepto: string
  previsto: string
  real: string
  diferencia: string
  vuelo: string
  alojamiento: string
  transporte: string
  comida: string
  entradas: string
  extras: string
  total: string
  graficaPresupuesto: string
  evaluacion: string
  nota: string
  peso: string
  aporta: string
  parcial1: string
  parcial2: string
  tareas: string
  final: string
  promedio: string
  pesoTotal: string
  graficaNotas: string
  fecha: string
  medida: string
  apunte: string
  maximo: string
  minimo: string
  graficaMediciones: string
  /** Nombres de las tres hojas (la misma cadena que `computo.hojas.plantilla.*` de los dicts). */
  nombrePresupuesto: string
  nombreNotas: string
  nombreMediciones: string
}

type Fila = [
  string, string, string, string, string, string, string, string, string, string, string, string,
  string, string, string, string, string, string, string, string, string, string, string,
  string, string, string, string, string, string,
  string, string, string,
]

const CLAVES: (keyof RotulosHoja)[] = [
  'concepto', 'previsto', 'real', 'diferencia', 'vuelo', 'alojamiento', 'transporte', 'comida', 'entradas', 'extras', 'total', 'graficaPresupuesto',
  'evaluacion', 'nota', 'peso', 'aporta', 'parcial1', 'parcial2', 'tareas', 'final', 'promedio', 'pesoTotal', 'graficaNotas',
  'fecha', 'medida', 'apunte', 'maximo', 'minimo', 'graficaMediciones',
  'nombrePresupuesto', 'nombreNotas', 'nombreMediciones',
]

const r = (f: Fila): RotulosHoja =>
  Object.fromEntries(CLAVES.map((c, i) => [c, f[i]])) as unknown as RotulosHoja

export const ROTULOS_HOJA: PorIdioma<RotulosHoja> = {
  es: r([
    'Concepto', 'Previsto', 'Real', 'Diferencia', 'Vuelo', 'Alojamiento', 'Transporte', 'Comida', 'Entradas', 'Extras', 'Total', 'Previsto y real',
    'Evaluación', 'Nota', 'Peso', 'Aporta', 'Parcial 1', 'Parcial 2', 'Tareas', 'Final', 'Promedio', 'Peso total', 'Notas',
    'Fecha', 'Peso (kg)', 'Nota', 'Máximo', 'Mínimo', 'Evolución del peso',
    'Presupuesto', 'Promedio ponderado', 'Registro de mediciones',
  ]),
  en: r([
    'Item', 'Planned', 'Actual', 'Difference', 'Flight', 'Lodging', 'Transport', 'Food', 'Tickets', 'Extras', 'Total', 'Planned vs. actual',
    'Assessment', 'Grade', 'Weight', 'Contributes', 'Midterm 1', 'Midterm 2', 'Homework', 'Final exam', 'Average', 'Total weight', 'Grades',
    'Date', 'Weight (kg)', 'Note', 'Maximum', 'Minimum', 'Weight over time',
    'Budget', 'Weighted average', 'Measurement log',
  ]),
  pt: r([
    'Item', 'Previsto', 'Real', 'Diferença', 'Voo', 'Hospedagem', 'Transporte', 'Comida', 'Ingressos', 'Extras', 'Total', 'Previsto e real',
    'Avaliação', 'Nota', 'Peso', 'Contribui', 'Prova 1', 'Prova 2', 'Tarefas', 'Final', 'Média', 'Peso total', 'Notas',
    'Data', 'Peso (kg)', 'Observação', 'Máximo', 'Mínimo', 'Evolução do peso',
    'Orçamento', 'Média ponderada', 'Registro de medições',
  ]),
  fr: r([
    'Poste', 'Prévu', 'Réel', 'Écart', 'Vol', 'Hébergement', 'Transport', 'Repas', 'Entrées', 'Divers', 'Total', 'Prévu et réel',
    'Évaluation', 'Note', 'Coefficient', 'Apport', 'Partiel 1', 'Partiel 2', 'Devoirs', 'Examen final', 'Moyenne', 'Total des coefficients', 'Notes',
    'Date', 'Poids (kg)', 'Remarque', 'Maximum', 'Minimum', 'Évolution du poids',
    'Budget', 'Moyenne pondérée', 'Journal de mesures',
  ]),
  de: r([
    'Posten', 'Geplant', 'Tatsächlich', 'Differenz', 'Flug', 'Unterkunft', 'Transport', 'Essen', 'Eintritte', 'Extras', 'Summe', 'Geplant und tatsächlich',
    'Prüfung', 'Note', 'Gewichtung', 'Anteil', 'Klausur 1', 'Klausur 2', 'Hausaufgaben', 'Abschlussprüfung', 'Durchschnitt', 'Gewichtung gesamt', 'Noten',
    'Datum', 'Gewicht (kg)', 'Notiz', 'Maximum', 'Minimum', 'Gewichtsverlauf',
    'Budget', 'Gewichteter Durchschnitt', 'Messprotokoll',
  ]),
  ja: r([
    '項目', '予定', '実績', '差額', '航空券', '宿泊', '交通', '食事', '入場料', 'その他', '合計', '予定と実績',
    '評価項目', '点数', '比重', '寄与', '中間試験1', '中間試験2', '課題', '期末試験', '平均', '比重の合計', '成績',
    '日付', '体重 (kg)', 'メモ', '最大', '最小', '体重の推移',
    '予算', '加重平均', '測定記録',
  ]),
  zh: r([
    '项目', '预算', '实际', '差额', '机票', '住宿', '交通', '餐饮', '门票', '其他', '合计', '预算与实际',
    '考核', '分数', '权重', '贡献', '期中考试1', '期中考试2', '作业', '期末考试', '平均', '权重合计', '成绩',
    '日期', '体重 (kg)', '备注', '最大值', '最小值', '体重变化',
    '预算', '加权平均', '测量记录',
  ]),
  hi: r([
    'मद', 'अनुमानित', 'वास्तविक', 'अंतर', 'उड़ान', 'ठहरना', 'परिवहन', 'भोजन', 'टिकट', 'अन्य', 'कुल', 'अनुमानित और वास्तविक',
    'मूल्यांकन', 'अंक', 'भार', 'योगदान', 'मध्यावधि 1', 'मध्यावधि 2', 'गृहकार्य', 'अंतिम परीक्षा', 'औसत', 'कुल भार', 'अंक तालिका',
    'तारीख', 'वज़न (kg)', 'टिप्पणी', 'अधिकतम', 'न्यूनतम', 'वज़न में बदलाव',
    'बजट', 'भारित औसत', 'मापन लॉग',
  ]),
}
