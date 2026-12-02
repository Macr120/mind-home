import type {
  AreaAgenda,
  ContactoAgenda,
  Cuidado,
  EventoAgenda,
  Mascota,
  Medicamento,
} from '../../core/data/db'
import { syncListoParaEjemplos, useEjemplos } from '../../core/data/ejemplos'
import {
  contactosAgendaRepo,
  cuidadosRepo,
  eventosAgendaRepo,
  mascotasRepo,
  medicamentosRepo,
} from '../../core/data/repository'
import { esDemo, esVisita } from '../../core/edicion'
import { fechaLocalISO, isoMasDias } from '../../core/fechaLocal'
import { porIdioma, type PorIdioma } from '../_shared/ejemplos/tipos'
import {
  borrarContacto,
  borrarCuidadoPersona,
  borrarEvento,
  borrarMascota,
  borrarMedicamento,
  guardarContacto,
  guardarCuidado,
  guardarCuidadoPersona,
  guardarEvento,
  guardarMascota,
  guardarMedicamento,
} from './crear'
import { nuevoId } from './ids'

/**
 * Ejemplo de fábrica de cada sección de la agenda.
 *
 * Se carga y se borra ENTERO desde la propia sección, y pasa por las mismas
 * altas y bajas que el usuario (`guardarEvento`, `borrarContacto`…): así el
 * ejemplo proyecta sus bloques al calendario igual que lo haría a mano, y al
 * borrarlo se los lleva consigo en vez de dejarlos huérfanos.
 *
 * Las fechas son RELATIVAS a hoy: un ejemplo fechado en el pasado no se ve en
 * el calendario y no enseña nada. El contenido va en los dos idiomas (es dato
 * del usuario en cuanto se crea, no interfaz: por eso no está en `dict.ts`).
 */

type Clave =
  | 'contrato'
  | 'textos'
  | 'hosting'
  | 'junta'
  | 'oficina'
  | 'cliente'
  | 'limpieza'
  | 'clinica'
  | 'doctora'
  | 'vitamina'
  | 'dosis'
  | 'ana'
  | 'amigos'
  | 'luis'
  | 'trabajo'
  | 'cafe'
  | 'cafeteria'
  | 'perro'
  | 'raza'
  | 'vacuna'
  | 'desparasitar'
  | 'veterinaria'
  | 'cotizacion'
  | 'dominio'
  | 'notaDominio'
  | 'maqueta'
  | 'antibiotico'
  | 'capsula'
  | 'analisis'
  | 'laboratorio'
  | 'gotas'
  | 'dosisGotas'
  | 'bano'
  | 'carmen'
  | 'familia'
  | 'direccion'
  | 'notasCarmen'
  | 'cena'
  | 'chequeo'
  | 'visual'
  | 'rosa'
  | 'presion'
  | 'cardiologo'

const TEXTOS: PorIdioma<Record<Clave, string>> = {
  es: {
    contrato: 'Firmar el contrato',
    textos: 'Escribir los textos',
    hosting: 'Cotizar el hosting',
    junta: 'Junta de arranque',
    oficina: 'Oficina',
    cliente: 'Marta (cliente)',
    limpieza: 'Limpieza dental',
    clinica: 'Clínica del centro',
    doctora: 'Dra. Ruiz',
    vitamina: 'Vitamina D',
    dosis: '1 pastilla',
    ana: 'Ana Torres',
    amigos: 'Amigos',
    luis: 'Luis Pérez',
    trabajo: 'Trabajo',
    cafe: 'Café con Ana',
    cafeteria: 'La cafetería de siempre',
    perro: 'Kira',
    raza: 'Labrador',
    vacuna: 'Vacuna anual',
    desparasitar: 'Desparasitación',
    veterinaria: 'Veterinaria del parque',
    cotizacion: 'Pedir cotización a la mudanza',
    dominio: 'Renovar el dominio',
    notaDominio: 'Ojo: la renovación automática está apagada.',
    maqueta: 'Entregar la maqueta',
    antibiotico: 'Antibiótico',
    capsula: '1 cápsula',
    analisis: 'Análisis de sangre',
    laboratorio: 'Laboratorio de la esquina',
    gotas: 'Gotas para el oído',
    dosisGotas: '3 gotas',
    bano: 'Baño',
    carmen: 'Carmen Ruiz',
    familia: 'Familia',
    direccion: 'Av. de los Olivos 42',
    notasCarmen: 'No le gusta el cilantro. Le encantan las plantas.',
    cena: 'Cena de cumpleaños',
    chequeo: 'Chequeo anual',
    visual: 'Revisión visual',
    rosa: 'Rosa Méndez',
    presion: 'Toma de presión',
    cardiologo: 'Cita con el cardiólogo',
  },
  en: {
    contrato: 'Sign the contract',
    textos: 'Write the copy',
    hosting: 'Get a hosting quote',
    junta: 'Kick-off meeting',
    oficina: 'The office',
    cliente: 'Marta (client)',
    limpieza: 'Dental cleaning',
    clinica: 'Clinic downtown',
    doctora: 'Dr. Ruiz',
    vitamina: 'Vitamin D',
    dosis: '1 pill',
    ana: 'Ana Torres',
    amigos: 'Friends',
    luis: 'Luis Pérez',
    trabajo: 'Work',
    cafe: 'Coffee with Ana',
    cafeteria: 'The usual coffee shop',
    perro: 'Kira',
    raza: 'Labrador',
    vacuna: 'Yearly shot',
    desparasitar: 'Deworming',
    veterinaria: 'The vet by the park',
    cotizacion: 'Ask the movers for a quote',
    dominio: 'Renew the domain',
    notaDominio: 'Heads up: auto-renewal is off.',
    maqueta: 'Hand in the mockup',
    antibiotico: 'Antibiotic',
    capsula: '1 capsule',
    analisis: 'Blood test',
    laboratorio: 'The lab around the corner',
    gotas: 'Ear drops',
    dosisGotas: '3 drops',
    bano: 'Bath',
    carmen: 'Carmen Ruiz',
    familia: 'Family',
    direccion: '42 Olive Avenue',
    notasCarmen: 'Hates cilantro. Loves plants.',
    cena: 'Birthday dinner',
    chequeo: 'Annual check-up',
    visual: 'Eye exam',
    rosa: 'Rosa Méndez',
    presion: 'Blood pressure check',
    cardiologo: 'Cardiologist appointment',
  },
  pt: {
    contrato: 'Assinar o contrato',
    textos: 'Escrever os textos',
    hosting: 'Cotar a hospedagem',
    junta: 'Reunião de início',
    oficina: 'O escritório',
    cliente: 'Marta (cliente)',
    limpieza: 'Limpeza dental',
    clinica: 'Clínica do centro',
    doctora: 'Dra. Ruiz',
    vitamina: 'Vitamina D',
    dosis: '1 comprimido',
    ana: 'Ana Torres',
    amigos: 'Amigos',
    luis: 'Luis Pérez',
    trabajo: 'Trabalho',
    cafe: 'Café com Ana',
    cafeteria: 'O café de sempre',
    perro: 'Kira',
    raza: 'Labrador',
    vacuna: 'Vacina anual',
    desparasitar: 'Vermifugação',
    veterinaria: 'Veterinária do parque',
    cotizacion: 'Pedir orçamento da mudança',
    dominio: 'Renovar o domínio',
    notaDominio: 'Atenção: a renovação automática está desativada.',
    maqueta: 'Entregar o protótipo',
    antibiotico: 'Antibiótico',
    capsula: '1 cápsula',
    analisis: 'Exame de sangue',
    laboratorio: 'Laboratório da esquina',
    gotas: 'Gotas para o ouvido',
    dosisGotas: '3 gotas',
    bano: 'Banho',
    carmen: 'Carmen Ruiz',
    familia: 'Família',
    direccion: 'Av. das Oliveiras, 42',
    notasCarmen: 'Não gosta de coentro. Adora plantas.',
    cena: 'Jantar de aniversário',
    chequeo: 'Check-up anual',
    visual: 'Exame de vista',
    rosa: 'Rosa Méndez',
    presion: 'Medir a pressão',
    cardiologo: 'Consulta com o cardiologista',
  },
  fr: {
    contrato: 'Signer le contrat',
    textos: 'Rédiger les textes',
    hosting: "Demander un devis pour l'hébergement",
    junta: 'Réunion de lancement',
    oficina: 'Le bureau',
    cliente: 'Marta (cliente)',
    limpieza: 'Nettoyage dentaire',
    clinica: 'Clinique du centre-ville',
    doctora: 'Dr Ruiz',
    vitamina: 'Vitamine D',
    dosis: '1 comprimé',
    ana: 'Ana Torres',
    amigos: 'Amis',
    luis: 'Luis Pérez',
    trabajo: 'Travail',
    cafe: 'Café avec Ana',
    cafeteria: 'Le café habituel',
    perro: 'Kira',
    raza: 'Labrador',
    vacuna: 'Vaccin annuel',
    desparasitar: 'Vermifuge',
    veterinaria: 'Vétérinaire du parc',
    cotizacion: 'Demander un devis de déménagement',
    dominio: 'Renouveler le nom de domaine',
    notaDominio: 'Attention : le renouvellement automatique est désactivé.',
    maqueta: 'Livrer la maquette',
    antibiotico: 'Antibiotique',
    capsula: '1 gélule',
    analisis: 'Analyse de sang',
    laboratorio: 'Laboratoire du coin',
    gotas: 'Gouttes auriculaires',
    dosisGotas: '3 gouttes',
    bano: 'Bain',
    carmen: 'Carmen Ruiz',
    familia: 'Famille',
    direccion: 'Avenue des Oliviers 42',
    notasCarmen: "N'aime pas la coriandre. Adore les plantes.",
    cena: "Dîner d'anniversaire",
    chequeo: 'Bilan de santé annuel',
    visual: 'Examen de la vue',
    rosa: 'Rosa Méndez',
    presion: 'Prise de tension',
    cardiologo: 'Rendez-vous chez le cardiologue',
  },
  de: {
    contrato: 'Vertrag unterschreiben',
    textos: 'Texte schreiben',
    hosting: 'Hosting-Angebot einholen',
    junta: 'Auftaktbesprechung',
    oficina: 'Das Büro',
    cliente: 'Marta (Kundin)',
    limpieza: 'Zahnreinigung',
    clinica: 'Klinik in der Innenstadt',
    doctora: 'Dr. Ruiz',
    vitamina: 'Vitamin D',
    dosis: '1 Tablette',
    ana: 'Ana Torres',
    amigos: 'Freunde',
    luis: 'Luis Pérez',
    trabajo: 'Arbeit',
    cafe: 'Kaffee mit Ana',
    cafeteria: 'Das gewohnte Café',
    perro: 'Kira',
    raza: 'Labrador',
    vacuna: 'Jährliche Impfung',
    desparasitar: 'Entwurmung',
    veterinaria: 'Tierarztpraxis am Park',
    cotizacion: 'Angebot für den Umzug einholen',
    dominio: 'Domain verlängern',
    notaDominio: 'Achtung: Die automatische Verlängerung ist deaktiviert.',
    maqueta: 'Mockup liefern',
    antibiotico: 'Antibiotikum',
    capsula: '1 Kapsel',
    analisis: 'Blutuntersuchung',
    laboratorio: 'Labor um die Ecke',
    gotas: 'Ohrentropfen',
    dosisGotas: '3 Tropfen',
    bano: 'Baden',
    carmen: 'Carmen Ruiz',
    familia: 'Familie',
    direccion: 'Olivenallee 42',
    notasCarmen: 'Mag keinen Koriander. Liebt Pflanzen.',
    cena: 'Geburtstagsessen',
    chequeo: 'Jährlicher Check-up',
    visual: 'Sehtest',
    rosa: 'Rosa Méndez',
    presion: 'Blutdruck messen',
    cardiologo: 'Termin beim Kardiologen',
  },
  ja: {
    contrato: '契約書にサインする',
    textos: '原稿を書く',
    hosting: 'ホスティングの見積もりを取る',
    junta: 'キックオフミーティング',
    oficina: 'オフィス',
    cliente: 'マルタ(クライアント)',
    limpieza: '歯のクリーニング',
    clinica: '中心街のクリニック',
    doctora: 'ルイス先生',
    vitamina: 'ビタミンD',
    dosis: '1錠',
    ana: 'アナ・トーレス',
    amigos: '友人',
    luis: 'ルイス・ペレス',
    trabajo: '仕事',
    cafe: 'アナとコーヒー',
    cafeteria: 'いつものカフェ',
    perro: 'キラ',
    raza: 'ラブラドール',
    vacuna: '年に一度のワクチン',
    desparasitar: '駆虫',
    veterinaria: '公園そばの動物病院',
    cotizacion: '引っ越し業者に見積もりを頼む',
    dominio: 'ドメインを更新する',
    notaDominio: '注意:自動更新はオフになっています。',
    maqueta: 'モックアップを納品する',
    antibiotico: '抗生物質',
    capsula: 'カプセル1錠',
    analisis: '血液検査',
    laboratorio: '角の検査ラボ',
    gotas: '耳の点耳薬',
    dosisGotas: '3滴',
    bano: 'シャンプー',
    carmen: 'カルメン・ルイス',
    familia: '家族',
    direccion: 'オリボス通り42番地',
    notasCarmen: 'パクチーが苦手です。植物が大好きです。',
    cena: '誕生日ディナー',
    chequeo: '年1回の健康診断',
    visual: '視力検査',
    rosa: 'ロサ・メンデス',
    presion: '血圧測定',
    cardiologo: '循環器内科の受診',
  },
  zh: {
    contrato: '签合同',
    textos: '写文案',
    hosting: '询价虚拟主机',
    junta: '启动会议',
    oficina: '办公室',
    cliente: '玛尔塔(客户)',
    limpieza: '洗牙',
    clinica: '市中心诊所',
    doctora: '鲁伊斯医生',
    vitamina: '维生素D',
    dosis: '1片',
    ana: '安娜·托雷斯',
    amigos: '朋友',
    luis: '路易斯·佩雷斯',
    trabajo: '工作',
    cafe: '和安娜喝咖啡',
    cafeteria: '老地方那家咖啡馆',
    perro: '基拉',
    raza: '拉布拉多',
    vacuna: '年度疫苗',
    desparasitar: '驱虫',
    veterinaria: '公园旁的宠物医院',
    cotizacion: '向搬家公司询价',
    dominio: '续费域名',
    notaDominio: '注意:自动续费已关闭。',
    maqueta: '交付原型图',
    antibiotico: '抗生素',
    capsula: '1粒胶囊',
    analisis: '验血',
    laboratorio: '街角的化验所',
    gotas: '滴耳液',
    dosisGotas: '3滴',
    bano: '洗澡',
    carmen: '卡门·鲁伊斯',
    familia: '家人',
    direccion: '橄榄树大道42号',
    notasCarmen: '不喜欢香菜,很喜欢植物。',
    cena: '生日晚餐',
    chequeo: '年度体检',
    visual: '视力检查',
    rosa: '罗莎·门德斯',
    presion: '量血压',
    cardiologo: '看心内科',
  },
  hi: {
    contrato: 'कॉन्ट्रैक्ट पर हस्ताक्षर करना',
    textos: 'टेक्स्ट लिखना',
    hosting: 'होस्टिंग का कोटेशन लेना',
    junta: 'किक-ऑफ़ मीटिंग',
    oficina: 'ऑफ़िस',
    cliente: 'मार्टा (क्लाइंट)',
    limpieza: 'डेंटल क्लीनिंग',
    clinica: 'शहर के बीच वाला क्लिनिक',
    doctora: 'डॉ. रुइज़',
    vitamina: 'विटामिन डी',
    dosis: '1 गोली',
    ana: 'आना तोरेस',
    amigos: 'दोस्त',
    luis: 'लुइस पेरेज़',
    trabajo: 'काम',
    cafe: 'आना के साथ कॉफ़ी',
    cafeteria: 'हमेशा वाली कैफ़े',
    perro: 'किरा',
    raza: 'लैब्राडोर',
    vacuna: 'सालाना वैक्सीन',
    desparasitar: 'डीवर्मिंग',
    veterinaria: 'पार्क वाला वेटरनरी क्लिनिक',
    cotizacion: 'मूवर्स से कोटेशन माँगना',
    dominio: 'डोमेन रिन्यू करना',
    notaDominio: 'ध्यान दें: ऑटो-रिन्यूअल बंद है।',
    maqueta: 'मॉकअप सौंपना',
    antibiotico: 'एंटीबायोटिक',
    capsula: '1 कैप्सूल',
    analisis: 'ब्लड टेस्ट',
    laboratorio: 'कोने वाली लैब',
    gotas: 'कान की बूँदें',
    dosisGotas: '3 बूँदें',
    bano: 'नहलाना',
    carmen: 'कारमेन रुइज़',
    familia: 'परिवार',
    direccion: 'एवेनिदा दे लॉस ओलिवोस 42',
    notasCarmen: 'धनिया पसंद नहीं है। पौधों से बहुत प्यार है।',
    cena: 'बर्थडे डिनर',
    chequeo: 'सालाना जाँच',
    visual: 'आँखों की जाँच',
    rosa: 'रोसा मेंडेज़',
    presion: 'ब्लड प्रेशर जाँच',
    cardiologo: 'कार्डियोलॉजिस्ट से मिलना',
  },
}

/** ¿Esta sección ya tiene su ejemplo cargado? */
export const hayEjemplo = (
  area: AreaAgenda,
  eventos: EventoAgenda[],
  contactos: ContactoAgenda[],
  medicinas: Medicamento[],
  mascotas: Mascota[] = [],
  cuidados: Cuidado[] = [],
): boolean =>
  eventos.some((e) => e.ejemplo && e.area === area) ||
  (area === 'salud' &&
    (medicinas.some((m) => m.ejemplo) ||
      mascotas.some((m) => m.ejemplo) ||
      cuidados.some((c) => c.ejemplo) ||
      contactos.some((c) => c.ejemplo && c.alCuidado))) ||
  // El prójimo de ejemplo es de Salud aunque también salga en la libreta.
  (area === 'personas' && contactos.some((c) => c.ejemplo && !c.alCuidado))

/** Id de la sección en `core/data/ejemplos.ts` (la que recuerda si ya se decidió). */
export const seccionEjemplo = (area: AreaAgenda) => `agenda.${area}`

const enCurso = new Map<AreaAgenda, Promise<void>>()

/**
 * La primera vez que se abre una sección vacía, pone su ejemplo; si ya había
 * algo, la sección queda decidida y no se toca nunca más. Lee las tablas en vez
 * de las listas de la pantalla: esas llegan vacías mientras cargan.
 */
export function ponerEjemploPrimeraVez(area: AreaAgenda): Promise<void> {
  const previa = enCurso.get(area)
  if (previa) return previa
  const tarea = (async () => {
    const seccion = seccionEjemplo(area)
    const { decididas, decidir } = useEjemplos.getState()
    if (decididas.includes(seccion) || esDemo() || esVisita()) return
    // Sin el primer sync, una sección vacía puede ser solo una sección sin bajar.
    if (!(await syncListoParaEjemplos())) return
    const [eventos, contactos, medicinas, mascotas, cuidados] = await Promise.all([
      eventosAgendaRepo.list(),
      contactosAgendaRepo.list(),
      medicamentosRepo.list(),
      mascotasRepo.list(),
      cuidadosRepo.list(),
    ])
    const propios =
      eventos.some((e) => e.area === area && !e.ejemplo) ||
      (area === 'salud' &&
        (medicinas.some((m) => !m.ejemplo) ||
          mascotas.some((m) => !m.ejemplo) ||
          cuidados.some((c) => !c.ejemplo) ||
          contactos.some((c) => c.alCuidado && !c.ejemplo))) ||
      (area === 'personas' && contactos.some((c) => !c.ejemplo))
    decidir(seccion)
    if (!propios && !hayEjemplo(area, eventos, contactos, medicinas, mascotas, cuidados)) await cargarEjemplo(area)
  })().finally(() => enCurso.delete(area))
  enCurso.set(area, tarea)
  return tarea
}

/** Carga el ejemplo de una sección. Las fechas cuelgan de hoy. */
export async function cargarEjemplo(area: AreaAgenda): Promise<void> {
  const T = porIdioma(TEXTOS)
  const hoy = fechaLocalISO()
  const enDias = (n: number) => isoMasDias(hoy, n)

  if (area === 'trabajo') {
    const base = { area: 'trabajo' as const, ejemplo: true }
    // Uno por columna del tablero: por hacer, en curso y hecho.
    await guardarEvento(null, { ...base, titulo: T.hosting, prioridad: 3 })
    await guardarEvento(null, { ...base, titulo: T.textos, prioridad: 1, enCurso: true })
    await guardarEvento(null, { ...base, titulo: T.contrato, prioridad: 2, hecho: true, hechoEn: hoy })
    await guardarEvento(null, { ...base, titulo: T.cotizacion, prioridad: 1 })
    // El que estrena las notas de la tarjeta.
    await guardarEvento(null, { ...base, titulo: T.dominio, prioridad: 2, notas: T.notaDominio })
    await guardarEvento(null, {
      ...base,
      titulo: T.junta,
      fecha: enDias(2),
      hora: '10:00',
      horaFin: '11:00',
      lugar: T.oficina,
      con: T.cliente,
    })
    // Uno ya entregado la semana pasada: estrena la columna «Hecho» con algo
    // que sí tuvo fecha.
    await guardarEvento(null, {
      ...base,
      titulo: T.maqueta,
      fecha: enDias(-4),
      hora: '13:00',
      hecho: true,
      hechoEn: enDias(-4),
    })
    return
  }

  if (area === 'salud') {
    await guardarEvento(null, {
      area: 'salud',
      ejemplo: true,
      titulo: T.limpieza,
      fecha: enDias(5),
      hora: '17:00',
      lugar: T.clinica,
      con: T.doctora,
    })
    // Una cita ya pasada para que el archivador tenga historial que plegar.
    await guardarEvento(null, {
      area: 'salud',
      ejemplo: true,
      titulo: T.analisis,
      fecha: enDias(-9),
      hora: '08:30',
      lugar: T.laboratorio,
      hecho: true,
      hechoEn: enDias(-9),
    })
    await guardarMedicamento(null, {
      nombre: T.vitamina,
      dosis: T.dosis,
      horas: ['09:00'],
      dias: [],
      fechaInicio: hoy,
      activo: true,
      ejemplo: true,
    })
    // El otro tipo de tratamiento: dos tomas al día y con fecha de fin.
    await guardarMedicamento(null, {
      nombre: T.antibiotico,
      dosis: T.capsula,
      horas: ['08:00', '20:00'],
      dias: [],
      fechaInicio: hoy,
      fechaFin: enDias(6),
      activo: true,
      ejemplo: true,
    })
    // Una mascota con lo que de verdad se olvida: la vacuna que toca una vez al
    // año, la desparasitación trimestral y la cita que ya está apalabrada.
    const mascotaId = nuevoId('ms')
    await guardarMascota({ mascId: mascotaId } as Mascota, {
      nombre: T.perro,
      especie: 'perro',
      raza: T.raza,
      nacimiento: `${Number(hoy.slice(0, 4)) - 3}${hoy.slice(4)}`,
      peso: 24,
      ejemplo: true,
    })
    await guardarCuidado(
      null,
      {
        mascotaId,
        tipo: 'vacuna',
        titulo: T.vacuna,
        fecha: enDias(12),
        hora: '10:00',
        cadaMeses: 12,
        activo: true,
        ejemplo: true,
      },
      T.perro,
    )
    await guardarCuidado(
      null,
      {
        mascotaId,
        tipo: 'desparasitacion',
        titulo: T.desparasitar,
        fecha: enDias(4),
        hora: '09:00',
        cadaMeses: 3,
        activo: true,
        ejemplo: true,
      },
      T.perro,
    )
    // Uno que ya se hizo: enseña la «última vez» y de dónde sale la próxima.
    await guardarCuidado(
      null,
      {
        mascotaId,
        tipo: 'bano',
        titulo: T.bano,
        fecha: enDias(9),
        hora: '12:00',
        cadaMeses: 1,
        ultima: enDias(-21),
        activo: true,
        ejemplo: true,
      },
      T.perro,
    )
    await guardarEvento(null, {
      area: 'salud',
      ejemplo: true,
      titulo: T.vacuna,
      fecha: enDias(12),
      hora: '10:00',
      lugar: T.veterinaria,
      mascotaId,
    })
    // Un tratamiento a nombre de la mascota: es lo que pinta su chip en la lista
    // y lo que deja ver para qué sirve el «¿para quién es?» del formulario.
    await guardarMedicamento(null, {
      nombre: T.gotas,
      dosis: T.dosisGotas,
      mascotaId,
      horas: ['08:00', '21:00'],
      dias: [],
      fechaInicio: hoy,
      fechaFin: enDias(4),
      activo: true,
      ejemplo: true,
    })
    // Salud › Tú › Cuidados: uno anual y otro cada dos años.
    await guardarCuidadoPersona(
      null,
      { tipo: 'chequeo', titulo: T.chequeo, fecha: enDias(20), hora: '09:00', cadaMeses: 12, activo: true, ejemplo: true },
      null,
    )
    await guardarCuidadoPersona(
      null,
      {
        tipo: 'visual',
        titulo: T.visual,
        fecha: enDias(40),
        hora: '11:00',
        cadaMeses: 24,
        ultima: enDias(-690),
        activo: true,
        ejemplo: true,
      },
      null,
    )
    // Salud › Prójimos: una persona a tu cuidado con su cuidado y su cita.
    const projimoId = nuevoId('ct')
    await guardarContacto({ contactoId: projimoId } as ContactoAgenda, {
      nombre: T.rosa,
      relacion: T.familia,
      alCuidado: true,
      ejemplo: true,
    })
    await guardarCuidadoPersona(
      null,
      {
        contactoId: projimoId,
        tipo: 'chequeo',
        titulo: T.presion,
        fecha: enDias(7),
        hora: '10:00',
        cadaMeses: 1,
        activo: true,
        ejemplo: true,
      },
      T.rosa,
    )
    await guardarEvento(null, {
      area: 'salud',
      ejemplo: true,
      titulo: T.cardiologo,
      fecha: enDias(15),
      hora: '12:00',
      lugar: T.clinica,
      contactoId: projimoId,
    })
    return
  }

  // Personas: tres fichas (una por carpeta de relación) y dos planes con la misma
  // persona, uno por venir y otro ya pasado, para estrenar su historial.
  const contactoId = nuevoId('ct')
  // El cumpleaños se deja a la vuelta de la esquina para que se vea en el
  // calendario; el año es el de nacimiento y de ahí sale la edad que cumple.
  await guardarContacto({ contactoId } as ContactoAgenda, {
    nombre: T.ana,
    relacion: T.amigos,
    telefono: '555 123 4567',
    cumple: `1994${enDias(6).slice(4)}`,
    ejemplo: true,
  })
  await guardarContacto(null, { nombre: T.luis, relacion: T.trabajo, correo: 'luis@ejemplo.com', ejemplo: true })
  // La ficha completa: teléfono, correo, cumpleaños con su hora, dirección y notas.
  await guardarContacto(null, {
    nombre: T.carmen,
    relacion: T.familia,
    telefono: '555 987 6543',
    correo: 'carmen@ejemplo.com',
    cumple: `1961${enDias(20).slice(4)}`,
    horaCumple: '08:00',
    direccion: T.direccion,
    notas: T.notasCarmen,
    ejemplo: true,
  })
  await guardarEvento(null, {
    area: 'personas',
    ejemplo: true,
    titulo: T.cafe,
    fecha: enDias(3),
    hora: '18:00',
    lugar: T.cafeteria,
    contactoId,
  })
  await guardarEvento(null, {
    area: 'personas',
    ejemplo: true,
    titulo: T.cena,
    fecha: enDias(-12),
    hora: '21:00',
    contactoId,
    hecho: true,
    hechoEn: enDias(-12),
  })
}

/** Borra el ejemplo de una sección con lo que haya proyectado al calendario. */
export async function borrarEjemplo(
  area: AreaAgenda,
  eventos: EventoAgenda[],
  contactos: ContactoAgenda[],
  medicinas: Medicamento[],
  mascotas: Mascota[] = [],
  cuidados: Cuidado[] = [],
): Promise<void> {
  for (const e of eventos.filter((x) => x.ejemplo && x.area === area)) await borrarEvento(e)
  if (area === 'salud') {
    for (const m of medicinas.filter((x) => x.ejemplo)) await borrarMedicamento(m)
    // La mascota se lleva sus cuidados (y con ellos sus bloques del calendario).
    for (const m of mascotas.filter((x) => x.ejemplo)) await borrarMascota(m)
    for (const c of cuidados.filter((x) => x.ejemplo)) await borrarCuidadoPersona(c)
    for (const c of contactos.filter((x) => x.ejemplo && x.alCuidado)) await borrarContacto(c)
  }
  if (area === 'personas') for (const c of contactos.filter((x) => x.ejemplo && !x.alCuidado)) await borrarContacto(c)
}
