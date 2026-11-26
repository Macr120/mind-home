import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Elektriciteit in huis',
    obra: 'Meten, zagen en schilderen',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Stroomkringen en elektrische veiligheid',
      teoria: [
        'Een stroomkring is een gesloten weg waarlangs stroom loopt: een bron (het net of een batterij), geleiders (draden), een verbruiker (een lamp, een motor) en een schakelaar die de weg opent of sluit.',
        'In serie zitten apparaten achter elkaar, en valt er één uit, dan gaan ze allemaal uit. Parallel heeft elk zijn eigen weg: zo zijn de stopcontacten in huis aangesloten.',
        'Voordat je aan een installatie werkt, zet je de groep in de meterkast uit en controleer je met een spanningzoeker dat er geen spanning op staat. Een zekering of installatieautomaat schakelt zelf af bij te veel stroom; de aardlekschakelaar schakelt af als stroom naar aarde weglekt, bijvoorbeeld door een mens.',
      ],
      ejemplo: {
        enunciado: 'In een oude kerstverlichting brandt één lampje door en de hele snoer gaat uit. Waarom?',
        pasos: [{ texto: 'De lampjes staan in serie: ze delen één weg.' }, { texto: 'Als er één breekt, is de kring voor allemaal open.' }],
      },
      preguntas: [
        { p: 'Wat doe je eerst voordat je een stopcontact vervangt?', o: ['De groep uitzetten en controleren dat er geen spanning is', 'Wollen handschoenen aantrekken', 'Alleen het licht in de kamer uitdoen', 'De schroevendraaier nat maken'], c: 0 },
        { p: 'Hoe zijn de stopcontacten in een huis aangesloten?', o: ['Parallel', 'In serie', 'Zonder draden', 'In elkaar'], c: 0, x: 'Daarom kun je er één uittrekken zonder dat de rest uitgaat.' },
        { p: 'Welk apparaat beschermt mensen tegen een elektrische schok?', o: ['De aardlekschakelaar', 'De lamp', 'De stekker', 'Het verlengsnoer'], c: 0, x: 'Hij merkt stroom die naar aarde weglekt en schakelt binnen milliseconden af.' },
        { p: 'Waarvoor dient de aardedraad?', o: ['Om foutstroom naar de aarde af te voeren', 'Zodat het apparaat minder verbruikt', 'Om de spanning te verhogen', 'Ter versiering van de installatie'], c: 0 },
        { p: 'Welk materiaal is een goede geleider?', o: ['Koper', 'Plastic', 'Droog hout', 'Glas'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Spanning, stroom en de wet van Ohm',
      teoria: [
        'Spanning (V, in volt) is de duw die de elektronen beweegt; stroom (I, in ampère) is hoeveel er per seconde langskomen; weerstand (R, in ohm, Ω) is hoeveel het materiaal zich ertegen verzet.',
        'De wet van Ohm verbindt ze: $V = I · R$. Met twee ervan weet je de derde: $I = V / R$ en $R = V / I$.',
        'Een trucje is de driehoek: V boven, I en R onder. Bedek wat je zoekt en de rekensom blijft over.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Een weerstand van 10 Ω zit op een batterij van 9 V. Hoeveel stroom loopt er?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'In welke eenheid meet je weerstand?', o: ['Ohm (Ω)', 'Volt (V)', 'Ampère (A)', 'Watt (W)'], c: 0 },
        { p: 'Bij gelijke spanning en dubbele weerstand wordt de stroom…', o: ['Gehalveerd', 'Verdubbeld', 'Niet veranderd', 'Verviervoudigd'], c: 0 },
        { p: 'Met welk instrument meet je spanning, stroom en weerstand?', o: ['De multimeter', 'De schuifmaat', 'De waterpas', 'De winkelhaak'], c: 0 },
        { p: 'Wat meet de ampère?', o: ['De stroom', 'De spanning', 'Het vermogen', 'De energie'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Vermogen en verbruik',
      teoria: [
        'Vermogen (P, in watt) is hoeveel energie een apparaat per seconde gebruikt: $P = V · I$. Een ledlamp gebruikt zo’n 9 W; een strijkijzer meer dan 1000 W.',
        'Wat de energieleverancier rekent is energie, in kilowattuur: $kWh = W · uren / 1000$. Een apparaat van 1000 W dat een uur aanstaat, verbruikt 1 kWh.',
        'Weten hoeveel ampère een apparaat trekt ($I = P / V$) vertelt je of een kabel of verlengsnoer het aankan.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'Een oven van 1500 W staat 2 h aan. Hoeveel energie verbruikt hij?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Gedeeld door 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: 'Wat verbruikt meer energie?', o: ['Een strijkijzer van 1200 W, een uur lang', 'Een ledlamp van 9 W, een uur lang', 'Een lader van 5 W, een uur lang', 'Een router van 10 W, een uur lang'], c: 0 },
        { p: 'Wat meet de kilowattuur (kWh)?', o: ['Verbruikte energie', 'Momentaan vermogen', 'Spanning', 'Weerstand'], c: 0 },
        { p: 'Een gloeilamp van 60 W vervangen door een led van 9 W bespaart ongeveer…', o: ['85 % energie', '10 % energie', 'Niets', 'Het dubbele'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Als een apparaat meer ampère trekt dan de kabel aankan…', o: ['Wordt de kabel heet en kan er brand ontstaan', 'Werkt het apparaat beter', 'Daalt de rekening', 'Gebeurt er niets'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Goed meten: eenheden en inches',
      teoria: [
        'In de werkplaats bestaan het metrische stelsel (millimeters, centimeters) en het Engelse (inches, feet) naast elkaar. Eén inch is precies 25.4 mm en een foot is 12 inch.',
        'Boren, buizen en sleutels komen vaak in inchbreuken: 1/4", 3/8", 1/2". Om naar millimeters om te rekenen, vermenigvuldig je met 25.4.',
        'Twee keer meten, één keer zagen: teken af met een scherp potlood, meet steeds vanaf hetzelfde uiteinde en onthoud dat de zaag de dikte van zijn blad wegvreet.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'Hoeveel millimeter is een boor van 3/8"?',
        pasos: [{ texto: '$3/8 = 0.375$ inch.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Hoeveel inch zit er in een foot?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Welk instrument meet tot op een tiende millimeter?', o: ['De schuifmaat', 'Het rolmaat', 'De waterpas', 'De winkelhaak'], c: 0 },
        { p: 'Welke boor is het grootst?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Waarom zegt men „twee keer meten, één keer zagen”?', o: ['Omdat een verkeerde zaagsnede niet terug te draaien is', 'Omdat het rolmaat uitrekt', 'Omdat het sneller is', 'Omdat de elektrische norm het eist'], c: 0 },
        { p: 'Waarvoor dient een waterpas?', o: ['Om te controleren of iets horizontaal of verticaal staat', 'Om lengtes te meten', 'Om hoeken van 45° te meten', 'Om spanning te meten'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Gereedschap en veilig gebruik',
      teoria: [
        'Elk gereedschap heeft zijn taak: de schroevendraaier van het type en formaat van de schroef (plat, kruis/Phillips, Torx), de sleutel van precies de maat van de moer, de klauwhamer om spijkers in te slaan en eruit te trekken.',
        'Om te boren: houtboor (met centreerpunt), metaalboor (snelstaal, HSS) of steenboor (hardmetalen punt, met klop). Zet het werkstuk vast met een lijmklem, nooit met de hand.',
        'Bescherming: een veiligheidsbril zodra er iets kan wegspringen, gehoorbescherming bij lawaaiige machines, een stofmasker en geen handschoenen bij draaiende delen.',
      ],
      ejemplo: {
        enunciado: 'Je wilt een plank aan een betonnen muur hangen. Wat heb je nodig?',
        pasos: [{ texto: 'Een klopboormachine en een steenboor.' }, { texto: 'Pluggen in de diameter van de boor en passende schroeven; en een veiligheidsbril.' }],
      },
      preguntas: [
        { p: 'Welke boor gebruik je voor een betonnen muur?', o: ['Met hardmetalen punt, met klop', 'Een houtboor', 'Een HSS-boor zonder klop', 'Maakt niet uit'], c: 0 },
        { p: 'Waarom draag je GEEN handschoenen bij een kolomboormachine?', o: ['Omdat het draaiende deel ze kan grijpen', 'Omdat ze de boor vuil maken', 'Omdat je meetnauwkeurigheid verliest', 'Omdat handschoenen in elke werkplaats verboden zijn'], c: 0 },
        { p: 'Welke bescherming is verplicht bij een haakse slijper?', o: ['Een veiligheidsbril', 'Een pet', 'Stoffen schoenen', 'Geen'], c: 0 },
        { p: 'Waarvoor dient een plug?', o: ['Zodat de schroef houvast heeft in de muur', 'Om hout te zagen', 'Om hoeken te meten', 'Om draden te strippen'], c: 0 },
        { p: 'Hoe houd je een klein werkstuk vast om het te boren?', o: ['Met een klem of bankschroef', 'Met de hand', 'Met je voet', 'Niet vasthouden'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Materiaal berekenen: verf en oppervlakken',
      teoria: [
        'Hoeveel verf kopen? Bereken het muuroppervlak ($breedte · hoogte$), trek grote deuren en ramen af, vermenigvuldig met het aantal lagen en deel door het rendement op het blik (m² per liter).',
        'Bereid voor het schilderen voor: schoonmaken, scheuren vullen, schuren en nieuwe muren voorstrijken. Goede voorbereiding spaart verf.',
        'Koop altijd iets meer (zo’n 10 %) voor bijwerken en zodat alles uit dezelfde partij dezelfde tint heeft.',
      ],
      formula: 'liter = oppervlak · lagen / rendement',
      ejemplo: {
        enunciado: 'Een muur van 4 × 2.5 m, twee lagen, verf met een rendement van 10 m²/L.',
        pasos: [{ texto: 'Oppervlak: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ liter.' }],
      },
      preguntas: [
        { p: 'Wat doe je voordat je een nieuwe gipsmuur schildert?', o: ['Voorstrijken', 'Natmaken met water', 'Direct schilderen zonder voorbereiding', 'Schuren met metaalschuurpapier'], c: 0 },
        { p: 'Als je twee lagen zet in plaats van één, wordt de benodigde verf…', o: ['Verdubbeld', 'Gelijk', 'Gehalveerd', 'Verdrievoudigd'], c: 0 },
        { p: 'Wat betekent „rendement 10 m² per liter”?', o: ['Eén liter dekt 10 m² met één laag', 'Je hebt 10 liter per m² nodig', 'Ze droogt in 10 minuten', 'Ze houdt 10 jaar'], c: 0 },
        { p: 'Wat is het oppervlak van een muur van 3 m breed en 2.5 m hoog?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Waarom koop je wat meer verf dan nodig?', o: ['Voor bijwerken en zodat alles uit één partij is', 'Omdat verf verdampt in het blik', 'Omdat de winkel het eist', 'Om het met water te verdunnen'], c: 0 },
      ],
    },
  },
}
