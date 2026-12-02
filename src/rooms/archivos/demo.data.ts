/**
 * Contenido de la nube de ejemplo de la demo (cuarto Archivo), en los 16 idiomas.
 * Lo usa solo `demo.ts`, que se carga con import dinámico: no entra al bundle.
 *
 * - `carpetas`/`nombres`: lo que se ve en el explorador (sin fecha ni extensión:
 *   las pone el builder, con la fecha relativa al día de la demo).
 * - `textos`: el contenido de los .txt (una línea por elemento).
 * - `pdf`: cada PDF es una página; la 1.ª línea es el título, la 2.ª el subtítulo.
 *   `{monto:N}` sale en la moneda de la demo (`conMontos`) y `{lab}` es el
 *   laboratorio de la agenda de Pep@ (`ag.labSur` de `textosDemo.ts`).
 */
import type { PorIdioma } from '../../core/i18n/porIdioma'

export type CarpetaDemo = 'trabajo' | 'casa' | 'recibos' | 'salud' | 'proyectos' | 'fotos' | 'japon'
export type NombreDemo =
  | 'pendientes'
  | 'metas'
  | 'turnos'
  | 'proyecto'
  | 'contrato'
  | 'presupuesto'
  | 'pasaporte'
  | 'luz'
  | 'internet'
  | 'analisis'
  | 'cardiologo'
  | 'jardin'
  | 'melodia'
  | 'fuji'
  | 'bambu'
  | 'osaka'
  | 'nara'
  | 'ramen'
  | 'luzDuplicado'
  | 'borrosa'
export type TextoDemo = 'pendientes' | 'cardiologo' | 'jardin'
export type PdfDemo = 'metas' | 'turnos' | 'proyecto' | 'contrato' | 'presupuesto' | 'pasaporte' | 'luz' | 'internet' | 'analisis'

export interface TextosArchivoDemo {
  carpetas: Record<CarpetaDemo, string>
  nombres: Record<NombreDemo, string>
  textos: Record<TextoDemo, string[]>
  pdf: Record<PdfDemo, string[]>
}

export const TEXTOS_ARCHIVO_DEMO: PorIdioma<TextosArchivoDemo> = {
  es: {
    carpetas: { trabajo: 'Trabajo', casa: 'Casa y trámites', recibos: 'Recibos {anio}', salud: 'Salud', proyectos: 'Proyectos', fotos: 'Fotos', japon: 'Viaje a Japón' },
    nombres: {
      pendientes: 'Pendientes de la semana',
      metas: 'Metas del trimestre',
      turnos: 'Turnos de la cafetería',
      proyecto: 'Proyecto semestral',
      contrato: 'Contrato de renta',
      presupuesto: 'Presupuesto de la cocina',
      pasaporte: 'Pasaporte (copia)',
      luz: 'Recibo de luz',
      internet: 'Recibo de internet',
      analisis: 'Análisis de sangre',
      cardiologo: 'Indicaciones del cardiólogo',
      jardin: 'Ideas para el jardín',
      melodia: 'Melodía para piano',
      fuji: 'Monte Fuji',
      bambu: 'Bosque de bambú',
      osaka: 'Osaka de noche',
      nara: 'Ciervos de Nara',
      ramen: 'Ramen casero',
      luzDuplicado: 'Recibo de luz (duplicado)',
      borrosa: 'Foto borrosa',
    },
    textos: {
      pendientes: ['Pendientes de la semana', '', '[ ] Pagar el recibo de luz', '[ ] Llamar al casero por la llave del portón', '[x] Recoger los análisis de sangre', '[ ] Entregar el guion del proyecto el viernes', '[ ] Comprar tierra para el huerto', '', 'Lo demás, a su carpeta.'],
      cardiologo: ['Indicaciones del cardiólogo', '', '- Enalapril: una pastilla cada mañana, sin saltarse ninguna.', '- Caminar o correr suave 30 minutos, cinco días a la semana.', '- Menos sal y más agua.', '- Medir la tensión dos veces por semana y apuntarla.', '- Próxima revisión en tres meses.'],
      jardin: ['Ideas para el jardín', '', '- Una esquina de hierbas: albahaca, menta y romero.', '- Luces cálidas sobre la banca.', '- Un rincón sin pantallas para leer por la tarde.', '- Compostar los restos de la cocina.', '- Tomates en macetas junto al muro del sol.'],
    },
    pdf: {
      metas: ['Metas del trimestre', 'Lo que importa estos tres meses', '1. Correr 10 km sin parar', '2. Ahorrar para el viaje a Corea', '3. Entregar el proyecto semestral', '4. Leer un libro al mes'],
      turnos: ['Turnos de la cafetería', 'Horario del mes', 'Lunes y miércoles · 7:00–13:00', 'Viernes · 15:00–21:00', 'Sábado · 8:00–14:00', 'Cambios de turno: avisar con 48 horas'],
      proyecto: ['Proyecto semestral', 'Física · guion de la presentación', '1. ¿Por qué oscila un péndulo?', '2. El experimento y las medidas', '3. Resultados y gráficas', '4. Conclusiones y preguntas'],
      contrato: ['Contrato de renta', 'Departamento · vigencia de un año', 'Renta mensual: {monto:9500}', 'Depósito: un mes de renta', 'Pago: los primeros cinco días del mes', 'Renovación: avisar con 30 días'],
      presupuesto: ['Presupuesto de la cocina', 'Remodelación', 'Muebles bajos y alacena: {monto:18000}', 'Cubierta de cuarzo: {monto:9500}', 'Fregadero y grifo: {monto:3200}', 'Mano de obra: {monto:7000}'],
      pasaporte: ['Pasaporte (copia)', 'Para viajes y trámites', 'Vigente hasta 2031', 'El original está en la caja fuerte', 'Renovarlo seis meses antes de que venza'],
      luz: ['Recibo de luz', 'Periodo bimestral', 'Consumo: 210 kWh', 'Total: {monto:640}', 'Pagado con domiciliación'],
      internet: ['Recibo de internet', 'Plan hogar', 'Velocidad: 200 Mb', 'Total del mes: {monto:499}', 'Fecha límite: día 10'],
      analisis: ['Análisis de sangre', '{lab}', 'Glucosa: 88 mg/dL · normal', 'Colesterol total: 182 mg/dL · normal', 'Hemoglobina: 14.2 g/dL · normal', 'Vitamina D: 24 ng/mL · baja'],
    },
  },
  en: {
    carpetas: { trabajo: 'Work', casa: 'Home & paperwork', recibos: 'Bills {anio}', salud: 'Health', proyectos: 'Projects', fotos: 'Photos', japon: 'Trip to Japan' },
    nombres: {
      pendientes: 'To-dos this week',
      metas: 'Goals for the quarter',
      turnos: 'Café shifts',
      proyecto: 'Semester project',
      contrato: 'Rental agreement',
      presupuesto: 'Kitchen budget',
      pasaporte: 'Passport (copy)',
      luz: 'Electricity bill',
      internet: 'Internet bill',
      analisis: 'Blood test results',
      cardiologo: 'Cardiologist instructions',
      jardin: 'Garden ideas',
      melodia: 'Piano melody',
      fuji: 'Mount Fuji',
      bambu: 'Bamboo forest',
      osaka: 'Osaka at night',
      nara: 'Deer in Nara',
      ramen: 'Homemade ramen',
      luzDuplicado: 'Electricity bill (duplicate)',
      borrosa: 'Blurry photo',
    },
    textos: {
      pendientes: ['To-dos this week', '', '[ ] Pay the electricity bill', '[ ] Call the landlord about the gate key', '[x] Pick up the blood test results', '[ ] Hand in the project script on Friday', '[ ] Buy soil for the vegetable patch', '', 'Everything else goes in its folder.'],
      cardiologo: ['Cardiologist instructions', '', '- Enalapril: one pill every morning, never skip one.', '- Walk or jog gently 30 minutes, five days a week.', '- Less salt, more water.', '- Check blood pressure twice a week and write it down.', '- Next check-up in three months.'],
      jardin: ['Garden ideas', '', '- An herb corner: basil, mint and rosemary.', '- Warm string lights over the bench.', '- A screen-free nook for reading in the afternoon.', '- Compost the kitchen scraps.', '- Tomatoes in pots by the sunny wall.'],
    },
    pdf: {
      metas: ['Goals for the quarter', 'What matters these three months', '1. Run 10 km without stopping', '2. Save for the trip to Korea', '3. Hand in the semester project', '4. Read one book a month'],
      turnos: ['Café shifts', "This month's schedule", 'Monday and Wednesday · 7:00–13:00', 'Friday · 15:00–21:00', 'Saturday · 8:00–14:00', 'Shift swaps: give 48 hours notice'],
      proyecto: ['Semester project', 'Physics · presentation outline', '1. Why does a pendulum swing?', '2. The experiment and the measurements', '3. Results and graphs', '4. Conclusions and questions'],
      contrato: ['Rental agreement', 'Apartment · one-year term', 'Monthly rent: {monto:9500}', 'Deposit: one month of rent', 'Payment: within the first five days of the month', 'Renewal: 30 days notice'],
      presupuesto: ['Kitchen budget', 'Remodel', 'Base cabinets and pantry: {monto:18000}', 'Quartz countertop: {monto:9500}', 'Sink and faucet: {monto:3200}', 'Labor: {monto:7000}'],
      pasaporte: ['Passport (copy)', 'For travel and paperwork', 'Valid until 2031', 'The original is in the safe', 'Renew it six months before it expires'],
      luz: ['Electricity bill', 'Two-month period', 'Usage: 210 kWh', 'Total: {monto:640}', 'Paid by direct debit'],
      internet: ['Internet bill', 'Home plan', 'Speed: 200 Mb', 'Monthly total: {monto:499}', 'Due date: the 10th'],
      analisis: ['Blood test results', '{lab}', 'Glucose: 88 mg/dL · normal', 'Total cholesterol: 182 mg/dL · normal', 'Hemoglobin: 14.2 g/dL · normal', 'Vitamin D: 24 ng/mL · low'],
    },
  },
  pt: {
    carpetas: { trabajo: 'Trabalho', casa: 'Casa e documentos', recibos: 'Contas {anio}', salud: 'Saúde', proyectos: 'Projetos', fotos: 'Fotos', japon: 'Viagem ao Japão' },
    nombres: {
      pendientes: 'Pendências da semana',
      metas: 'Metas do trimestre',
      turnos: 'Turnos do café',
      proyecto: 'Projeto semestral',
      contrato: 'Contrato de aluguel',
      presupuesto: 'Orçamento da cozinha',
      pasaporte: 'Passaporte (cópia)',
      luz: 'Conta de luz',
      internet: 'Conta de internet',
      analisis: 'Exame de sangue',
      cardiologo: 'Orientações do cardiologista',
      jardin: 'Ideias para o jardim',
      melodia: 'Melodia para piano',
      fuji: 'Monte Fuji',
      bambu: 'Floresta de bambu',
      osaka: 'Osaka à noite',
      nara: 'Cervos de Nara',
      ramen: 'Ramen caseiro',
      luzDuplicado: 'Conta de luz (duplicada)',
      borrosa: 'Foto desfocada',
    },
    textos: {
      pendientes: ['Pendências da semana', '', '[ ] Pagar a conta de luz', '[ ] Ligar para o proprietário sobre a chave do portão', '[x] Buscar o exame de sangue', '[ ] Entregar o roteiro do projeto na sexta', '[ ] Comprar terra para a horta', '', 'O resto vai para a sua pasta.'],
      cardiologo: ['Orientações do cardiologista', '', '- Enalapril: um comprimido toda manhã, sem pular nenhum.', '- Caminhar ou correr leve 30 minutos, cinco dias por semana.', '- Menos sal e mais água.', '- Medir a pressão duas vezes por semana e anotar.', '- Próxima consulta em três meses.'],
      jardin: ['Ideias para o jardim', '', '- Um canto de ervas: manjericão, hortelã e alecrim.', '- Luzes quentes sobre o banco.', '- Um cantinho sem telas para ler à tarde.', '- Compostar os restos da cozinha.', '- Tomates em vasos junto ao muro do sol.'],
    },
    pdf: {
      metas: ['Metas do trimestre', 'O que importa nestes três meses', '1. Correr 10 km sem parar', '2. Economizar para a viagem à Coreia', '3. Entregar o projeto semestral', '4. Ler um livro por mês'],
      turnos: ['Turnos do café', 'Horário do mês', 'Segunda e quarta · 7:00–13:00', 'Sexta · 15:00–21:00', 'Sábado · 8:00–14:00', 'Trocas de turno: avisar com 48 horas'],
      proyecto: ['Projeto semestral', 'Física · roteiro da apresentação', '1. Por que um pêndulo oscila?', '2. O experimento e as medidas', '3. Resultados e gráficos', '4. Conclusões e perguntas'],
      contrato: ['Contrato de aluguel', 'Apartamento · vigência de um ano', 'Aluguel mensal: {monto:9500}', 'Caução: um mês de aluguel', 'Pagamento: nos primeiros cinco dias do mês', 'Renovação: avisar com 30 dias'],
      presupuesto: ['Orçamento da cozinha', 'Reforma', 'Armários e despensa: {monto:18000}', 'Bancada de quartzo: {monto:9500}', 'Pia e torneira: {monto:3200}', 'Mão de obra: {monto:7000}'],
      pasaporte: ['Passaporte (cópia)', 'Para viagens e documentos', 'Válido até 2031', 'O original está no cofre', 'Renovar seis meses antes de vencer'],
      luz: ['Conta de luz', 'Período bimestral', 'Consumo: 210 kWh', 'Total: {monto:640}', 'Pago em débito automático'],
      internet: ['Conta de internet', 'Plano residencial', 'Velocidade: 200 Mb', 'Total do mês: {monto:499}', 'Vencimento: dia 10'],
      analisis: ['Exame de sangue', '{lab}', 'Glicose: 88 mg/dL · normal', 'Colesterol total: 182 mg/dL · normal', 'Hemoglobina: 14,2 g/dL · normal', 'Vitamina D: 24 ng/mL · baixa'],
    },
  },
  fr: {
    carpetas: { trabajo: 'Travail', casa: 'Maison et démarches', recibos: 'Factures {anio}', salud: 'Santé', proyectos: 'Projets', fotos: 'Photos', japon: 'Voyage au Japon' },
    nombres: {
      pendientes: 'À faire cette semaine',
      metas: 'Objectifs du trimestre',
      turnos: 'Horaires du café',
      proyecto: 'Projet semestriel',
      contrato: 'Bail de location',
      presupuesto: 'Devis de la cuisine',
      pasaporte: 'Passeport (copie)',
      luz: "Facture d'électricité",
      internet: 'Facture internet',
      analisis: 'Analyse de sang',
      cardiologo: 'Consignes du cardiologue',
      jardin: 'Idées pour le jardin',
      melodia: 'Mélodie pour piano',
      fuji: 'Mont Fuji',
      bambu: 'Forêt de bambous',
      osaka: 'Osaka de nuit',
      nara: 'Les cerfs de Nara',
      ramen: 'Ramen maison',
      luzDuplicado: "Facture d'électricité (doublon)",
      borrosa: 'Photo floue',
    },
    textos: {
      pendientes: ['À faire cette semaine', '', "[ ] Payer la facture d'électricité", '[ ] Appeler le propriétaire pour la clé du portail', "[x] Récupérer l'analyse de sang", '[ ] Rendre le plan du projet vendredi', '[ ] Acheter du terreau pour le potager', '', 'Le reste va dans son dossier.'],
      cardiologo: ['Consignes du cardiologue', '', '- Énalapril : un comprimé chaque matin, sans en sauter.', '- Marcher ou courir doucement 30 minutes, cinq jours par semaine.', "- Moins de sel, plus d'eau.", '- Prendre la tension deux fois par semaine et la noter.', '- Prochain contrôle dans trois mois.'],
      jardin: ['Idées pour le jardin', '', "- Un coin d'herbes : basilic, menthe et romarin.", '- Des guirlandes chaudes au-dessus du banc.', "- Un coin sans écrans pour lire l'après-midi.", '- Composter les restes de cuisine.', '- Des tomates en pots contre le mur ensoleillé.'],
    },
    pdf: {
      metas: ['Objectifs du trimestre', 'Ce qui compte ces trois mois', "1. Courir 10 km sans m'arrêter", '2. Épargner pour le voyage en Corée', '3. Rendre le projet semestriel', '4. Lire un livre par mois'],
      turnos: ['Horaires du café', 'Planning du mois', 'Lundi et mercredi · 7:00–13:00', 'Vendredi · 15:00–21:00', 'Samedi · 8:00–14:00', 'Échanges : prévenir 48 heures avant'],
      proyecto: ['Projet semestriel', 'Physique · plan de la présentation', '1. Pourquoi un pendule oscille-t-il ?', "2. L'expérience et les mesures", '3. Résultats et graphiques', '4. Conclusions et questions'],
      contrato: ['Bail de location', "Appartement · durée d'un an", 'Loyer mensuel : {monto:9500}', 'Dépôt de garantie : un mois de loyer', 'Paiement : les cinq premiers jours du mois', 'Renouvellement : préavis de 30 jours'],
      presupuesto: ['Devis de la cuisine', 'Rénovation', 'Meubles bas et garde-manger : {monto:18000}', 'Plan de travail en quartz : {monto:9500}', 'Évier et robinet : {monto:3200}', "Main-d'œuvre : {monto:7000}"],
      pasaporte: ['Passeport (copie)', 'Pour les voyages et les démarches', "Valable jusqu'en 2031", "L'original est dans le coffre", "Le renouveler six mois avant l'expiration"],
      luz: ["Facture d'électricité", 'Période de deux mois', 'Consommation : 210 kWh', 'Total : {monto:640}', 'Payée par prélèvement'],
      internet: ['Facture internet', 'Forfait maison', 'Débit : 200 Mb', 'Total du mois : {monto:499}', 'Échéance : le 10'],
      analisis: ['Analyse de sang', '{lab}', 'Glycémie : 88 mg/dL · normal', 'Cholestérol total : 182 mg/dL · normal', 'Hémoglobine : 14,2 g/dL · normal', 'Vitamine D : 24 ng/mL · bas'],
    },
  },
  de: {
    carpetas: { trabajo: 'Arbeit', casa: 'Wohnung & Formalitäten', recibos: 'Rechnungen {anio}', salud: 'Gesundheit', proyectos: 'Projekte', fotos: 'Fotos', japon: 'Japanreise' },
    nombres: {
      pendientes: 'To-dos der Woche',
      metas: 'Quartalsziele',
      turnos: 'Schichten im Café',
      proyecto: 'Semesterprojekt',
      contrato: 'Mietvertrag',
      presupuesto: 'Kostenvoranschlag Küche',
      pasaporte: 'Reisepass (Kopie)',
      luz: 'Stromrechnung',
      internet: 'Internetrechnung',
      analisis: 'Blutwerte',
      cardiologo: 'Hinweise vom Kardiologen',
      jardin: 'Ideen für den Garten',
      melodia: 'Klaviermelodie',
      fuji: 'Fuji',
      bambu: 'Bambuswald',
      osaka: 'Osaka bei Nacht',
      nara: 'Hirsche in Nara',
      ramen: 'Selbstgemachte Ramen',
      luzDuplicado: 'Stromrechnung (Duplikat)',
      borrosa: 'Verwackeltes Foto',
    },
    textos: {
      pendientes: ['To-dos der Woche', '', '[ ] Stromrechnung bezahlen', '[ ] Vermieter wegen des Torschlüssels anrufen', '[x] Blutwerte abholen', '[ ] Freitag das Skript fürs Projekt abgeben', '[ ] Erde für das Gemüsebeet kaufen', '', 'Alles andere kommt in seinen Ordner.'],
      cardiologo: ['Hinweise vom Kardiologen', '', '- Enalapril: jeden Morgen eine Tablette, keine auslassen.', '- 30 Minuten gehen oder locker laufen, fünf Tage pro Woche.', '- Weniger Salz, mehr Wasser.', '- Zweimal pro Woche den Blutdruck messen und notieren.', '- Nächste Kontrolle in drei Monaten.'],
      jardin: ['Ideen für den Garten', '', '- Eine Kräuterecke: Basilikum, Minze und Rosmarin.', '- Warme Lichterketten über der Bank.', '- Eine bildschirmfreie Ecke zum Lesen am Nachmittag.', '- Küchenabfälle kompostieren.', '- Tomaten in Töpfen an der Sonnenwand.'],
    },
    pdf: {
      metas: ['Quartalsziele', 'Was in diesen drei Monaten zählt', '1. 10 km am Stück laufen', '2. Für die Koreareise sparen', '3. Das Semesterprojekt abgeben', '4. Ein Buch pro Monat lesen'],
      turnos: ['Schichten im Café', 'Plan für diesen Monat', 'Montag und Mittwoch · 7:00–13:00', 'Freitag · 15:00–21:00', 'Samstag · 8:00–14:00', 'Schichttausch: 48 Stunden vorher melden'],
      proyecto: ['Semesterprojekt', 'Physik · Ablauf der Präsentation', '1. Warum schwingt ein Pendel?', '2. Versuch und Messungen', '3. Ergebnisse und Diagramme', '4. Fazit und Fragen'],
      contrato: ['Mietvertrag', 'Wohnung · Laufzeit ein Jahr', 'Monatsmiete: {monto:9500}', 'Kaution: eine Monatsmiete', 'Zahlung: in den ersten fünf Tagen des Monats', 'Verlängerung: 30 Tage vorher ankündigen'],
      presupuesto: ['Kostenvoranschlag Küche', 'Renovierung', 'Unterschränke und Vorratsschrank: {monto:18000}', 'Arbeitsplatte aus Quarz: {monto:9500}', 'Spüle und Armatur: {monto:3200}', 'Arbeitskosten: {monto:7000}'],
      pasaporte: ['Reisepass (Kopie)', 'Für Reisen und Behördengänge', 'Gültig bis 2031', 'Das Original liegt im Tresor', 'Sechs Monate vor Ablauf erneuern'],
      luz: ['Stromrechnung', 'Zeitraum von zwei Monaten', 'Verbrauch: 210 kWh', 'Gesamt: {monto:640}', 'Per Lastschrift bezahlt'],
      internet: ['Internetrechnung', 'Heimtarif', 'Geschwindigkeit: 200 Mb', 'Monatsbetrag: {monto:499}', 'Fällig: am 10.'],
      analisis: ['Blutwerte', '{lab}', 'Glukose: 88 mg/dL · normal', 'Gesamtcholesterin: 182 mg/dL · normal', 'Hämoglobin: 14,2 g/dL · normal', 'Vitamin D: 24 ng/mL · niedrig'],
    },
  },
  hi: {
    carpetas: { trabajo: 'काम', casa: 'घर और कागज़ात', recibos: 'बिल {anio}', salud: 'सेहत', proyectos: 'प्रोजेक्ट', fotos: 'फ़ोटो', japon: 'जापान यात्रा' },
    nombres: {
      pendientes: 'इस हफ़्ते के काम',
      metas: 'तिमाही के लक्ष्य',
      turnos: 'कैफ़े की शिफ़्टें',
      proyecto: 'सेमेस्टर प्रोजेक्ट',
      contrato: 'किराया अनुबंध',
      presupuesto: 'रसोई का बजट',
      pasaporte: 'पासपोर्ट (कॉपी)',
      luz: 'बिजली का बिल',
      internet: 'इंटरनेट का बिल',
      analisis: 'ख़ून की जाँच',
      cardiologo: 'हृदय रोग विशेषज्ञ के निर्देश',
      jardin: 'बग़ीचे के लिए विचार',
      melodia: 'पियानो की धुन',
      fuji: 'फ़ूजी पर्वत',
      bambu: 'बाँस का जंगल',
      osaka: 'रात में ओसाका',
      nara: 'नारा के हिरण',
      ramen: 'घर का बना रामेन',
      luzDuplicado: 'बिजली का बिल (डुप्लिकेट)',
      borrosa: 'धुंधली फ़ोटो',
    },
    textos: {
      pendientes: ['इस हफ़्ते के काम', '', '[ ] बिजली का बिल भरना', '[ ] गेट की चाबी के लिए मकान मालिक को फ़ोन करना', '[x] ख़ून की जाँच की रिपोर्ट लेना', '[ ] शुक्रवार को प्रोजेक्ट की स्क्रिप्ट जमा करना', '[ ] सब्ज़ी की क्यारी के लिए मिट्टी ख़रीदना', '', 'बाक़ी सब अपने-अपने फ़ोल्डर में।'],
      cardiologo: ['हृदय रोग विशेषज्ञ के निर्देश', '', '- एनालाप्रिल: हर सुबह एक गोली, कोई भी न छूटे।', '- हफ़्ते में पाँच दिन 30 मिनट टहलना या हल्की दौड़।', '- नमक कम, पानी ज़्यादा।', '- हफ़्ते में दो बार ब्लड प्रेशर नापकर लिखना।', '- अगली जाँच तीन महीने बाद।'],
      jardin: ['बग़ीचे के लिए विचार', '', '- जड़ी-बूटियों का कोना: तुलसी, पुदीना और रोज़मेरी।', '- बेंच के ऊपर गर्म रोशनी की लड़ियाँ।', '- दोपहर में पढ़ने के लिए बिना स्क्रीन वाला कोना।', '- रसोई के कचरे से खाद बनाना।', '- धूप वाली दीवार के पास गमलों में टमाटर।'],
    },
    pdf: {
      metas: ['तिमाही के लक्ष्य', 'इन तीन महीनों में क्या ज़रूरी है', '1. बिना रुके 10 किमी दौड़ना', '2. कोरिया यात्रा के लिए बचत करना', '3. सेमेस्टर प्रोजेक्ट जमा करना', '4. हर महीने एक किताब पढ़ना'],
      turnos: ['कैफ़े की शिफ़्टें', 'इस महीने का शेड्यूल', 'सोमवार और बुधवार · 7:00–13:00', 'शुक्रवार · 15:00–21:00', 'शनिवार · 8:00–14:00', 'शिफ़्ट बदलनी हो तो 48 घंटे पहले बताएँ'],
      proyecto: ['सेमेस्टर प्रोजेक्ट', 'भौतिकी · प्रस्तुति की रूपरेखा', '1. लोलक क्यों झूलता है?', '2. प्रयोग और माप', '3. नतीजे और ग्राफ़', '4. निष्कर्ष और सवाल'],
      contrato: ['किराया अनुबंध', 'फ़्लैट · एक साल के लिए', 'मासिक किराया: {monto:9500}', 'जमा राशि: एक महीने का किराया', 'भुगतान: महीने के पहले पाँच दिनों में', 'नवीनीकरण: 30 दिन पहले सूचना'],
      presupuesto: ['रसोई का बजट', 'मरम्मत', 'नीचे की अलमारियाँ और भंडार: {monto:18000}', 'क्वार्ट्ज़ का काउंटर: {monto:9500}', 'सिंक और नल: {monto:3200}', 'मज़दूरी: {monto:7000}'],
      pasaporte: ['पासपोर्ट (कॉपी)', 'यात्रा और कागज़ी काम के लिए', '2031 तक मान्य', 'असली तिजोरी में रखा है', 'समाप्ति से छह महीने पहले नवीनीकरण करें'],
      luz: ['बिजली का बिल', 'दो महीने की अवधि', 'खपत: 210 kWh', 'कुल: {monto:640}', 'ऑटो-डेबिट से भुगतान'],
      internet: ['इंटरनेट का बिल', 'होम प्लान', 'स्पीड: 200 Mb', 'महीने का कुल: {monto:499}', 'अंतिम तिथि: 10 तारीख़'],
      analisis: ['ख़ून की जाँच', '{lab}', 'ग्लूकोज़: 88 mg/dL · सामान्य', 'कुल कोलेस्ट्रॉल: 182 mg/dL · सामान्य', 'हीमोग्लोबिन: 14.2 g/dL · सामान्य', 'विटामिन D: 24 ng/mL · कम'],
    },
  },
  ja: {
    carpetas: { trabajo: '仕事', casa: '家と手続き', recibos: '請求書 {anio}', salud: '健康', proyectos: 'プロジェクト', fotos: '写真', japon: '日本旅行' },
    nombres: {
      pendientes: '今週のやること',
      metas: '四半期の目標',
      turnos: 'カフェのシフト',
      proyecto: '学期末プロジェクト',
      contrato: '賃貸契約書',
      presupuesto: 'キッチンの見積もり',
      pasaporte: 'パスポート（コピー）',
      luz: '電気料金の請求書',
      internet: 'インターネットの請求書',
      analisis: '血液検査の結果',
      cardiologo: '循環器内科の指示',
      jardin: '庭のアイデア',
      melodia: 'ピアノのメロディー',
      fuji: '富士山',
      bambu: '竹林',
      osaka: '夜の大阪',
      nara: '奈良の鹿',
      ramen: '手作りラーメン',
      luzDuplicado: '電気料金の請求書（重複）',
      borrosa: 'ブレた写真',
    },
    textos: {
      pendientes: ['今週のやること', '', '[ ] 電気代を払う', '[ ] 門の鍵のことで大家さんに電話する', '[x] 血液検査の結果を受け取る', '[ ] 金曜日にプロジェクトの原稿を提出する', '[ ] 菜園用の土を買う', '', 'それ以外は、それぞれのフォルダへ。'],
      cardiologo: ['循環器内科の指示', '', '- エナラプリル：毎朝1錠、飲み忘れないこと。', '- 週5日、30分のウォーキングか軽いジョギング。', '- 塩分は控えめに、水は多めに。', '- 週2回血圧を測って記録する。', '- 次の診察は3か月後。'],
      jardin: ['庭のアイデア', '', '- ハーブのコーナー：バジル、ミント、ローズマリー。', '- ベンチの上に暖かい色のライト。', '- 午後に本を読む、画面のない一角。', '- 台所の生ごみを堆肥にする。', '- 日当たりのいい壁際に鉢植えのトマト。'],
    },
    pdf: {
      metas: ['四半期の目標', 'この3か月で大切なこと', '1. 10kmを止まらずに走る', '2. 韓国旅行のために貯金する', '3. 学期末プロジェクトを提出する', '4. 月に1冊本を読む'],
      turnos: ['カフェのシフト', '今月のスケジュール', '月曜・水曜 · 7:00–13:00', '金曜 · 15:00–21:00', '土曜 · 8:00–14:00', 'シフト交代は48時間前までに連絡'],
      proyecto: ['学期末プロジェクト', '物理 · 発表の構成', '1. 振り子はなぜ揺れるのか', '2. 実験と測定', '3. 結果とグラフ', '4. まとめと質問'],
      contrato: ['賃貸契約書', 'アパート · 契約期間1年', '月額家賃：{monto:9500}', '敷金：家賃1か月分', '支払い：毎月1日〜5日', '更新：30日前までに連絡'],
      presupuesto: ['キッチンの見積もり', 'リフォーム', '下部収納とパントリー：{monto:18000}', 'クォーツの天板：{monto:9500}', 'シンクと水栓：{monto:3200}', '工賃：{monto:7000}'],
      pasaporte: ['パスポート（コピー）', '旅行と手続き用', '2031年まで有効', '原本は金庫の中', '期限の6か月前に更新する'],
      luz: ['電気料金の請求書', '2か月分', '使用量：210 kWh', '合計：{monto:640}', '口座振替で支払い済み'],
      internet: ['インターネットの請求書', 'ホームプラン', '速度：200 Mb', '今月の合計：{monto:499}', '支払期限：10日'],
      analisis: ['血液検査の結果', '{lab}', '血糖値：88 mg/dL · 正常', '総コレステロール：182 mg/dL · 正常', 'ヘモグロビン：14.2 g/dL · 正常', 'ビタミンD：24 ng/mL · 低め'],
    },
  },
  zh: {
    carpetas: { trabajo: '工作', casa: '家务与手续', recibos: '账单 {anio}', salud: '健康', proyectos: '项目', fotos: '照片', japon: '日本之旅' },
    nombres: {
      pendientes: '本周待办',
      metas: '季度目标',
      turnos: '咖啡馆排班',
      proyecto: '学期项目',
      contrato: '租房合同',
      presupuesto: '厨房报价单',
      pasaporte: '护照（复印件）',
      luz: '电费账单',
      internet: '网费账单',
      analisis: '血液检查结果',
      cardiologo: '心内科医嘱',
      jardin: '花园的点子',
      melodia: '钢琴旋律',
      fuji: '富士山',
      bambu: '竹林',
      osaka: '夜晚的大阪',
      nara: '奈良的小鹿',
      ramen: '自制拉面',
      luzDuplicado: '电费账单（重复）',
      borrosa: '模糊的照片',
    },
    textos: {
      pendientes: ['本周待办', '', '[ ] 交电费', '[ ] 给房东打电话说大门钥匙的事', '[x] 取血液检查结果', '[ ] 周五交项目讲稿', '[ ] 给菜园买土', '', '其余的，各归各的文件夹。'],
      cardiologo: ['心内科医嘱', '', '- 依那普利：每天早上一片，不要漏服。', '- 每周五天，步行或慢跑 30 分钟。', '- 少盐，多喝水。', '- 每周量两次血压并记下来。', '- 三个月后复查。'],
      jardin: ['花园的点子', '', '- 一角香草：罗勒、薄荷和迷迭香。', '- 长椅上方挂暖色灯串。', '- 一个没有屏幕的角落，午后看书。', '- 把厨余做成堆肥。', '- 向阳的墙边种盆栽番茄。'],
    },
    pdf: {
      metas: ['季度目标', '这三个月最重要的事', '1. 不停歇跑完 10 公里', '2. 为韩国之旅存钱', '3. 交学期项目', '4. 每月读一本书'],
      turnos: ['咖啡馆排班', '本月排班表', '周一和周三 · 7:00–13:00', '周五 · 15:00–21:00', '周六 · 8:00–14:00', '换班：提前 48 小时说'],
      proyecto: ['学期项目', '物理 · 展示提纲', '1. 单摆为什么会摆动？', '2. 实验与测量', '3. 结果与图表', '4. 结论与问题'],
      contrato: ['租房合同', '公寓 · 租期一年', '月租：{monto:9500}', '押金：一个月房租', '付款：每月前五天', '续租：提前 30 天通知'],
      presupuesto: ['厨房报价单', '翻新', '地柜和储物柜：{monto:18000}', '石英台面：{monto:9500}', '水槽和龙头：{monto:3200}', '人工费：{monto:7000}'],
      pasaporte: ['护照（复印件）', '用于旅行和办事', '有效期至 2031 年', '原件在保险箱里', '到期前六个月续办'],
      luz: ['电费账单', '两个月周期', '用电量：210 千瓦时', '合计：{monto:640}', '已自动扣款'],
      internet: ['网费账单', '家庭套餐', '速度：200 Mb', '本月合计：{monto:499}', '截止日期：10 号'],
      analisis: ['血液检查结果', '{lab}', '血糖：88 mg/dL · 正常', '总胆固醇：182 mg/dL · 正常', '血红蛋白：14.2 g/dL · 正常', '维生素 D：24 ng/mL · 偏低'],
    },
  },
}
