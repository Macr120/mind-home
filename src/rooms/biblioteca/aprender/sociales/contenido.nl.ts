import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Samenleving en cultuur',
    economia: 'Economie',
    politica: 'Politiek en burgerschap',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Leven in een samenleving',
      teoria: [
        'De sociologie bestudeert hoe mensen zich organiseren in groepen en samenlevingen. Vanaf onze geboorte leren we de normen, waarden en gewoonten van onze omgeving: dat heet socialisatie, en de eerste socialisatieagenten zijn het gezin, de school, vrienden en de media.',
        'Iedereen bekleedt posities of statussen (dochter, leerling, werknemer) en bij elke positie hoort een rol: gedrag dat van je verwacht wordt. Instituties, zoals het gezin, de school, de staat, de markt of religies, zijn vaste manieren om het samenleven te organiseren.',
        'Samenlevingen zijn gelaagd: middelen, macht en aanzien zijn niet gelijk verdeeld, en zo ontstaan sociale klassen of lagen. Sociale mobiliteit is de mogelijkheid om van positie te veranderen; sociologen onderzoeken wat die bevordert of afremt, zoals onderwijs of de gezinsachtergrond.',
      ],
      ejemplo: {
        enunciado: 'Een kind leert iemand een hand te geven omdat het dat thuis en op school ziet. Welk proces is dit?',
        pasos: [{ texto: 'Het leert een norm uit zijn omgeving via het gezin en de school.' }, { texto: 'Dit is socialisatie: zo worden gewoonten van generatie op generatie doorgegeven.' }],
      },
      preguntas: [
        { p: 'Wat bestudeert de sociologie?', o: ['Hoe mensen zich organiseren in groepen en samenlevingen', 'De sterren', 'Gesteenten', 'Het menselijk lichaam'], c: 0 },
        { p: 'Wat is socialisatie?', o: ['De normen en waarden van je omgeving leren', 'Sociale media gebruiken', 'Naar feestjes gaan', 'Naar een ander land verhuizen'], c: 0 },
        { p: 'Wat is meestal de eerste socialisatieagent?', o: ['Het gezin', 'De regering', 'Het bedrijf', 'Het leger'], c: 0 },
        { p: 'Wat is een sociale rol?', o: ['Het gedrag dat bij een positie verwacht wordt', 'Alleen een rol in een toneelstuk', 'Een soort belasting', 'Een sociaal netwerk'], c: 0 },
        { p: 'Welke hiervan is een sociale institutie?', o: ['De school', 'Een wolk', 'Een rivier', 'Een vulkaan'], c: 0 },
        { p: 'Wat is sociale stratificatie?', o: ['De ongelijke verdeling van middelen, macht en aanzien in lagen', 'De indeling van de bodem in lagen', 'De indeling van een gebouw', 'Een soort verkiezing'], c: 0 },
        { p: 'Wat is sociale mobiliteit?', o: ['De mogelijkheid om van sociale positie te veranderen', 'Verhuizen', 'Het verkeer in een stad', 'Naar het buitenland reizen'], c: 0 },
        { p: 'Welke factor bevordert sociale mobiliteit meestal?', o: ['Onderwijs', 'Het klimaat', 'Lichaamslengte', 'Je sterrenbeeld'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Cultuur en diversiteit',
      teoria: [
        'In de sociale wetenschappen is cultuur alles wat een groep leert en deelt: taal, overtuigingen, gewoonten, eten, kunst, technieken en waarden. Cultuur erf je niet via je genen; ze wordt doorgegeven en verandert met de tijd en door contact tussen volken.',
        'De antropologie bestudeert de verscheidenheid van menselijke culturen. Haar klassieke methode is veldwerk: maandenlang met een gemeenschap samenleven en participerend observeren. Bronisław Malinowski maakte die methode begin twintigste eeuw bekend op de Trobriand-eilanden.',
        'Etnocentrisme is andere culturen beoordelen met de maatstaven van je eigen cultuur, alsof die de «normale» is. Cultureel relativisme stelt voor om elk gebruik in zijn eigen context te begrijpen. Identiteiten komen tot uiting in symbolen en rituelen: vlaggen, feesten en overgangsrituelen zoals een bruiloft of een diploma-uitreiking.',
      ],
      ejemplo: {
        enunciado: 'Een reiziger zegt dat het eten in een ander land «raar» is omdat het niet lijkt op dat van hem. Welke houding laat hij zien?',
        pasos: [{ texto: 'Hij beoordeelt een andere cultuur met zijn eigen cultuur als maatstaf voor wat normaal is.' }, { texto: 'Dat is etnocentrisme; cultureel relativisme zou hem uitnodigen dat eten in zijn context te begrijpen.' }],
      },
      preguntas: [
        { p: 'Wat is cultuur in de sociale wetenschappen?', o: ['Alles wat een groep leert en deelt', 'Alleen de kunst in musea', 'Wat je via je genen erft', 'Alleen klassieke muziek'], c: 0 },
        { p: 'Hoe wordt cultuur doorgegeven?', o: ['Ze wordt geleerd en doorgegeven', 'Ze wordt via de genen geërfd', 'Ze wordt gekocht', 'Ze wordt niet doorgegeven'], c: 0 },
        { p: 'Wat bestudeert de antropologie?', o: ['De verscheidenheid van menselijke culturen', 'Mineralen', 'Het klimaat', 'De planeten'], c: 0 },
        { p: 'Wat houdt veldwerk in?', o: ['Met een gemeenschap samenleven en participerend observeren', 'Een akker bewerken', 'Alleen telefonische enquêtes afnemen', 'Boeken lezen in een bibliotheek'], c: 0 },
        { p: 'Wat is etnocentrisme?', o: ['Andere culturen beoordelen met de maatstaven van je eigen cultuur', 'Andere culturen grondig bestuderen', 'Meerdere talen spreken', 'In het centrum van een stad wonen'], c: 0 },
        { p: 'Wat stelt cultureel relativisme voor?', o: ['Elk gebruik in zijn eigen context begrijpen', 'Dat één cultuur superieur is', 'Dat alle culturen in alles gelijk zijn', 'Gewoonten verbieden'], c: 0 },
        { p: 'Een bruiloft of een diploma-uitreiking zijn voorbeelden van…', o: ['Overgangsrituelen', 'Economische instituties', 'Wetten', 'Volkstellingen'], c: 0 },
        { p: 'Wie maakte veldwerk bekend op de Trobriand-eilanden?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Plato'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Bevolking, migratie en steden',
      teoria: [
        'De demografie bestudeert de bevolking met cijfers. Het geboortecijfer telt het aantal geboorten per 1000 inwoners in een jaar (‰), het sterftecijfer het aantal sterfgevallen. Het verschil is de natuurlijke aanwas; tel je de migratie erbij op, dan krijg je de werkelijke groei.',
        'De wereldbevolking ging in 2022 over de 8 miljard mensen. Veel landen hebben de «demografische transitie» doorgemaakt: eerst daalt de sterfte dankzij geneeskunde en hygiëne, groeit de bevolking snel, en daarna daalt ook het geboortecijfer. Nu vergrijzen verschillende landen en worden er weinig kinderen geboren.',
        'Migratie brengt mensen in beweging voor werk, studie of familie, of om te vluchten voor conflicten en rampen. Sinds 2007 woont meer dan de helft van de wereldbevolking in steden. De bevolkingsdichtheid (inwoners per km²) helpt om heel verschillende gebieden te vergelijken.',
      ],
      formula: 'geboortecijfer (‰) = geboorten / bevolking · 1000 · dichtheid = inwoners / km²',
      ejemplo: {
        enunciado: 'Een stad met 200 000 inwoners telt in een jaar 3000 geboorten en 1600 sterfgevallen. Wat is de natuurlijke aanwas?',
        pasos: [{ texto: 'Geboortecijfer: $3000 / 200 000 · 1000 = 15$ ‰. Sterftecijfer: $1600 / 200 000 · 1000 = 8$ ‰.' }, { texto: 'Natuurlijke aanwas: $15 − 8 = 7$ ‰, oftewel $0,7$ %.' }],
      },
      preguntas: [
        { p: 'Wat bestudeert de demografie?', o: ['De bevolking', 'Vulkanen', 'Wetten', 'Prijzen'], c: 0 },
        { p: 'Hoe wordt het geboortecijfer uitgedrukt?', o: ['Geboorten per 1000 inwoners', 'Geboorten per land', 'Inwoners per km²', 'Percentage ouderen'], c: 0 },
        { p: 'Wat is de natuurlijke aanwas?', o: ['Geboortecijfer min sterftecijfer', 'Geboortecijfer plus migratie', 'Het totale aantal inwoners', 'De oppervlakte van een land'], c: 0 },
        { p: 'Wanneer ging de wereldbevolking over de 8 miljard?', o: ['In 2022', 'In 1900', 'In 1950', 'Dat is nog niet gebeurd'], c: 0 },
        { p: 'Wat daalt als eerste tijdens de demografische transitie?', o: ['De sterfte', 'Het geboortecijfer', 'De migratie', 'De oppervlakte'], c: 0 },
        { p: 'Hoe bereken je de bevolkingsdichtheid?', o: ['Inwoners gedeeld door km²', 'Km² gedeeld door inwoners', 'Geboorten gedeeld door sterfgevallen', 'Inwoners per gezin'], c: 0 },
        { p: 'Sinds wanneer woont meer dan de helft van de wereldbevolking in steden?', o: ['Sinds ongeveer 2007', 'Sinds de middeleeuwen', 'Sinds 1800', 'Dat is nooit gebeurd'], c: 0 },
        { p: 'Wat is een veelvoorkomende reden voor migratie?', o: ['Werk zoeken', 'Van sterrenbeeld veranderen', 'Leren zwemmen', 'Een eclips zien'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Vraag, aanbod en keuzes',
      teoria: [
        'De economie bestudeert hoe we schaarse middelen gebruiken om behoeften te bevredigen. Omdat je niet alles kunt hebben, betekent kiezen ook opgeven: de opofferingskosten zijn de waarde van het beste alternatief dat je laat schieten. Een uur studeren kost het uur spelen dat je niet had.',
        'Op een markt is de vraag hoeveel consumenten bij elke prijs willen kopen: hoe duurder, hoe minder er gekocht wordt. Het aanbod is hoeveel producenten willen verkopen: hoe duurder, hoe meer er aangeboden wordt. Waar die twee elkaar snijden, ligt de evenwichtsprijs.',
        'Ligt de prijs boven het evenwicht, dan blijft er product over (aanbodoverschot); ligt hij eronder, dan is er te weinig (schaarste). Een wettelijke maximumprijs onder het evenwicht veroorzaakt schaarste. Als de vraag naar iets stijgt, bijvoorbeeld door een trend, gaat de prijs meestal omhoog.',
      ],
      formula: 'evenwicht: Qd = Qs',
      ejemplo: {
        enunciado: 'De vraag is Qd = 100 − 2·P en het aanbod Qs = 20 + 2·P. Wat is de evenwichtsprijs?',
        pasos: [{ texto: 'Stel ze gelijk: $100 − 2·P = 20 + 2·P$, dus $80 = 4·P$.' }, { texto: '$P = 20$, en er worden $Q = 20 + 2 · 20 = 60$ eenheden verhandeld.' }],
      },
      preguntas: [
        { p: 'Wat zijn opofferingskosten?', o: ['De waarde van het beste alternatief dat je laat schieten', 'De prijs van een product in de aanbieding', 'Een belasting', 'Het minimumloon'], c: 0 },
        { p: 'Als de prijs van een product stijgt, wat doet de gevraagde hoeveelheid dan meestal?', o: ['Ze daalt', 'Ze stijgt', 'Ze verandert niet', 'Ze verdwijnt helemaal'], c: 0 },
        { p: 'Als de prijs stijgt, wat doet de aangeboden hoeveelheid dan meestal?', o: ['Ze stijgt', 'Ze daalt', 'Ze verandert niet', 'Ze wordt nul'], c: 0 },
        { p: 'Wat is de evenwichtsprijs?', o: ['De prijs waarbij de gevraagde hoeveelheid gelijk is aan de aangeboden hoeveelheid', 'De hoogst mogelijke prijs', 'De prijs die de overheid altijd vastlegt', 'De kostprijs'], c: 0 },
        { p: 'Als de prijs onder het evenwicht ligt, is er…', o: ['Schaarste', 'Een aanbodoverschot', 'Evenwicht', 'Zeker inflatie'], c: 0 },
        { p: 'Wat veroorzaakt een maximumprijs onder het evenwicht?', o: ['Schaarste', 'Een overschot aan product', 'Meer aanbod', 'Niets'], c: 0 },
        { p: 'Als een product in de mode raakt en de vraag stijgt, dan gaat de prijs meestal…', o: ['Omhoog', 'Omlaag', 'Altijd gelijk blijven', 'Naar nul'], c: 0 },
        { p: 'Wat bestudeert de economie?', o: ['Hoe je schaarse middelen gebruikt om behoeften te bevredigen', 'Alleen het geld van banken', 'Alleen de beurs', 'Gesteenten en mineralen'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'Bbp, inflatie en werkgelegenheid',
      teoria: [
        'De macro-economie kijkt naar de economie van een heel land. Het bruto binnenlands product (bbp) is de waarde van alle finale goederen en diensten die in een jaar worden geproduceerd; gedeeld door de bevolking geeft het het bbp per hoofd, handig om landen te vergelijken, al meet het niet hoe de welvaart verdeeld is of hoe het met het welzijn staat.',
        'Inflatie is een algemene stijging van de prijzen: met hetzelfde geld koop je minder. Ze wordt gemeten met de prijsindex van een mandje producten. Een lage en stabiele inflatie geldt als gezond; een heel hoge inflatie maakt mensen armer, vooral wie van een vast inkomen leeft.',
        'De werkloosheid telt de mensen die werk zoeken en het niet vinden. Overheden voeren begrotingsbeleid (belastingen en overheidsuitgaven) en centrale banken monetair beleid (rentetarieven): een hogere rente maakt lenen duurder en remt meestal de inflatie af.',
      ],
      formula: 'inflatie (%) = (nieuwe prijs − oude prijs) / oude prijs · 100',
      ejemplo: {
        enunciado: 'Een mandje kostte 500 en een jaar later kost het 530. Hoe hoog was de inflatie?',
        pasos: [{ texto: 'Het steeg met $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: 'Wat meet het bbp?', o: ['De waarde van de finale goederen en diensten die in een jaar worden geproduceerd', 'Het aantal inwoners', 'De schulden van huishoudens', 'De olieprijs'], c: 0 },
        { p: 'Wat is het bbp per hoofd?', o: ['Het bbp gedeeld door de bevolking', 'Het bbp van een stad', 'Het minimumloon', 'De belasting per persoon'], c: 0 },
        { p: 'Wat meet het bbp per hoofd niet goed?', o: ['Hoe de welvaart verdeeld is', 'De totale productie', 'De omvang van de economie', 'De waarde van wat er geproduceerd wordt'], c: 0 },
        { p: 'Wat is inflatie?', o: ['Een algemene stijging van de prijzen', 'Een daling van de lonen', 'Een groei van de bevolking', 'Een soort belasting'], c: 0 },
        { p: 'Wie wordt het hardst getroffen door hoge inflatie?', o: ['Wie van een vast inkomen leeft', 'Niemand', 'Alleen de banken', 'Alleen toeristen'], c: 0 },
        { p: 'Wat is begrotingsbeleid?', o: ['Belastingen en overheidsuitgaven', 'Beslissingen van de politie', 'Verkeersregels', 'Grenscontroles'], c: 0 },
        { p: 'Wat doet een centrale bank meestal om de inflatie af te remmen?', o: ['De rente verhogen', 'Meer geld drukken', 'Alle belastingen verlagen', 'Winkels sluiten'], c: 0 },
        { p: 'Wie telt als werkloos?', o: ['Wie werk zoekt en het niet vindt', 'Iedereen zonder loon', 'Studenten', 'Gepensioneerden'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Handel en globalisering',
      teoria: [
        'Landen drijven handel omdat niemand alles goed kan produceren. Adam Smith pleitte voor specialisatie en David Ricardo verklaarde het comparatieve voordeel: het loont om te produceren waarin jouw opofferingskosten het laagst zijn en de rest te ruilen, ook als een ander overal beter in is.',
        'Export is wat een land aan het buitenland verkoopt en import wat het koopt. Invoerrechten zijn belastingen op import: ze maken buitenlandse producten duurder en beschermen binnenlandse producenten, maar verhogen de prijzen voor consumenten. De handelsbalans vergelijkt export en import.',
        'Globalisering is de groeiende verwevenheid van de economieën van de wereld. Een telefoon wordt in het ene land ontworpen, de onderdelen worden in andere landen gemaakt en hij wordt in weer een ander land in elkaar gezet: dat is een mondiale waardeketen. Ze brengt goedkopere producten en groei, maar ook afhankelijkheid tussen landen en uitdagingen voor sommige sectoren.',
      ],
      ejemplo: {
        enunciado: 'Een land heft 20 % invoerrechten op geïmporteerde auto’s. Welke gevolgen verwacht je?',
        pasos: [{ texto: 'Buitenlandse auto’s worden duurder, wat binnenlandse fabrikanten bevoordeelt.' }, { texto: 'Consumenten betalen meer en hebben minder goedkope opties om uit te kiezen.' }],
      },
      preguntas: [
        { p: 'Waarom drijven landen handel?', o: ['Omdat niemand alles goed kan produceren', 'Omdat de VN het verplicht', 'Alleen voor het toerisme', 'Ze drijven geen handel'], c: 0 },
        { p: 'Wie verklaarde het comparatieve voordeel?', o: ['David Ricardo', 'Karl Marx', 'Aristoteles', 'Newton'], c: 0 },
        { p: 'Wat is export?', o: ['Wat een land aan het buitenland verkoopt', 'Wat een land in het buitenland koopt', 'Binnenlandse belastingen', 'Toeristen die aankomen'], c: 0 },
        { p: 'Wat zijn invoerrechten?', o: ['Een belasting op import', 'Een subsidie op export', 'Een soort munteenheid', 'Een vredesverdrag'], c: 0 },
        { p: 'Wie worden meestal benadeeld door invoerrechten?', o: ['Consumenten, die meer betalen', 'Binnenlandse producenten', 'Niemand', 'Alleen de overheid'], c: 0 },
        { p: 'Wat is de handelsbalans?', o: ['De vergelijking tussen export en import', 'Een weegschaal op de markt', 'Het huishoudbudget', 'Het aantal bedrijven'], c: 0 },
        { p: 'Wat is een mondiale waardeketen?', o: ['De productie van een goed verdeeld over meerdere landen', 'Een winkelketen', 'Een sieraad', 'Een internationale bank'], c: 0 },
        { p: 'Waar pleitte Adam Smith voor?', o: ['Specialisatie en ruil', 'Dat elk land alles zelf produceert', 'Een verbod op handel', 'Het afschaffen van geld'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'De staat en de regering',
      teoria: [
        'Een staat heeft een grondgebied, een bevolking en een regering met soevereine macht: hij kan wetten maken, belasting heffen en recht spreken. Max Weber omschreef de staat als het monopolie op het legitieme gebruik van geweld binnen zijn grondgebied.',
        'Er bestaan verschillende regeringsvormen. In een democratie komt de macht van de burgers, die hun vertegenwoordigers kiezen in vrije en regelmatige verkiezingen; in een autocratie ligt de macht bij één persoon of groep zonder echte controle. Een monarchie kan absoluut of parlementair zijn, en een republiek heeft een gekozen staatshoofd.',
        'Montesquieu stelde voor de machten te scheiden, zodat ze elkaar controleren: de wetgevende macht maakt de wetten, de uitvoerende macht voert ze uit en bestuurt, en de rechterlijke macht beoordeelt of ze worden nageleefd. De grondwet is de hoogste wet die de staat inricht en de rechten erkent.',
      ],
      ejemplo: {
        enunciado: 'Een rechter verklaart een wet ongeldig omdat die in strijd is met de grondwet. Welk principe is hier aan het werk?',
        pasos: [{ texto: 'De rechterlijke macht controleert wat de wetgevende macht heeft gedaan.' }, { texto: 'Dat is de scheiding der machten, met de grondwet als hoogste wet.' }],
      },
      preguntas: [
        { p: 'Welke elementen heeft een staat?', o: ['Grondgebied, bevolking en een soevereine regering', 'Alleen een vlag', 'Alleen een leger', 'Alleen een hoofdstad'], c: 0 },
        { p: 'Hoe omschreef Weber de staat?', o: ['Als het monopolie op het legitieme gebruik van geweld', 'Aan de hand van zijn rijkdom', 'Aan de hand van zijn taal', 'Aan de hand van zijn religie'], c: 0 },
        { p: 'Waar komt in een democratie de macht vandaan?', o: ['Van de burgers', 'Van één familie', 'Van het leger', 'Van de banken'], c: 0 },
        { p: 'Wie stelde de scheiding der machten voor?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'Wat doet de wetgevende macht?', o: ['Ze maakt de wetten', 'Ze berecht misdrijven', 'Ze heeft als enige het bevel over het leger', 'Ze int verkeersboetes'], c: 0 },
        { p: 'Wat doet de rechterlijke macht?', o: ['Ze beoordeelt of de wetten worden nageleefd', 'Ze maakt de wetten', 'Ze bestuurt van dag tot dag', 'Ze organiseert altijd de verkiezingen'], c: 0 },
        { p: 'Wat is de grondwet?', o: ['De hoogste wet die de staat inricht', 'Een schoolreglement', 'Een arbeidscontract', 'Het volkslied'], c: 0 },
        { p: 'Wat kenmerkt een republiek?', o: ['Het staatshoofd wordt gekozen', 'Ze heeft altijd een koning', 'Ze heeft geen wetten', 'Ze heeft geen regering'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Mensenrechten en burgerschap',
      teoria: [
        'Mensenrechten zijn de rechten die iedereen heeft, simpelweg omdat hij of zij mens is, ongeacht afkomst, geslacht, religie of mening. Ze zijn universeel, onvervreemdbaar (ze kunnen niet worden afgenomen of verkocht) en ondeelbaar. De Universele Verklaring van de Rechten van de Mens werd in 1948 door de VN aangenomen.',
        'Ze worden meestal ingedeeld in burgerlijke en politieke rechten (leven, vrijheid van meningsuiting, stemrecht, een eerlijk proces) en economische, sociale en culturele rechten (onderwijs, gezondheid, werk, huisvesting). Sinds kort spreekt men ook van collectieve rechten, zoals het recht op een gezond milieu.',
        'Burgerschap is het lidmaatschap van een politieke gemeenschap, met rechten en plichten: stemmen, belasting betalen, de wet naleven, meedoen. Rechten worden beschermd door rechtbanken, ombudsmannen en internationale organisaties, en ze worden uitgebreid dankzij de betrokkenheid van de samenleving.',
      ],
      ejemplo: {
        enunciado: 'Iemand wordt opgepakt en veroordeeld zonder proces en zonder advocaat. Welk recht wordt geschonden?',
        pasos: [{ texto: 'Iedere verdachte heeft het recht zich te verdedigen voor een onafhankelijke rechter.' }, { texto: 'Het recht op een eerlijk proces wordt geschonden, een burgerrecht dat in de Universele Verklaring is erkend.' }],
      },
      preguntas: [
        { p: 'Wie heeft mensenrechten?', o: ['Ieder mens, simpelweg omdat hij of zij mens is', 'Alleen de burgers van een land', 'Alleen volwassenen', 'Alleen wie belasting betaalt'], c: 0 },
        { p: 'Wanneer werd de Universele Verklaring van de Rechten van de Mens aangenomen?', o: ['In 1948', 'In 1789', 'In 1918', 'In 2000'], c: 0 },
        { p: 'Wat betekent het dat rechten onvervreemdbaar zijn?', o: ['Dat ze niet kunnen worden afgenomen of verkocht', 'Dat ze alleen voor buitenlanders zijn', 'Dat ze elk jaar veranderen', 'Dat je ze kunt kopen'], c: 0 },
        { p: 'Welke hiervan is een burgerlijk en politiek recht?', o: ['De vrijheid van meningsuiting', 'Huisvesting', 'Gezondheid', 'Betaalde vakantie'], c: 0 },
        { p: 'Welke hiervan is een economisch, sociaal of cultureel recht?', o: ['Onderwijs', 'Stemrecht', 'Een eerlijk proces', 'De vrijheid van vergadering'], c: 0 },
        { p: 'Wat is burgerschap?', o: ['Lid zijn van een politieke gemeenschap met rechten en plichten', 'In een stad wonen', 'Een paspoort hebben om te reizen', 'Het openbaar vervoer betalen'], c: 0 },
        { p: 'Wat is een plicht van burgers?', o: ['De wet naleven', 'Een auto hebben', 'Naar het buitenland reizen', 'Sociale media gebruiken'], c: 0 },
        { p: 'Wie beschermt de rechten als ze worden geschonden?', o: ['Rechtbanken, ombudsmannen en internationale organisaties', 'Niemand', 'Alleen de media', 'Bedrijven'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Internationale betrekkingen',
      teoria: [
        'Internationale betrekkingen gaan over hoe staten en andere actoren met elkaar omgaan: internationale organisaties, bedrijven en maatschappelijke organisaties. De Vrede van Westfalen van 1648 wordt meestal gezien als het begin van het systeem van soevereine staten die elkaar als gelijken erkennen.',
        'Diplomatie lost geschillen op door te onderhandelen, via ambassades en verdragen. Na de Tweede Wereldoorlog werd in 1945 de Verenigde Naties (VN) opgericht om de vrede te bewaren en samenwerking te bevorderen; de Veiligheidsraad heeft vijf permanente leden met vetorecht.',
        'Er zijn ook regionale en thematische organisaties: de Europese Unie, de Afrikaanse Unie, de Wereldhandelsorganisatie of de Wereldgezondheidsorganisatie. De grote uitdagingen, zoals klimaat, pandemieën en migratie, houden niet op bij een grens en vragen om samenwerking, zoals het Klimaatakkoord van Parijs.',
      ],
      ejemplo: {
        enunciado: 'Twee landen hebben ruzie over een grens en laten een internationaal hof beslissen. Voor welke weg kiezen ze?',
        pasos: [{ texto: 'Ze zien af van geweld en zoeken een oplossing volgens het internationaal recht.' }, { texto: 'Dat is een vreedzame weg, zoals die van het Internationaal Gerechtshof van de VN.' }],
      },
      preguntas: [
        { p: 'Welk verdrag geldt als het begin van het systeem van soevereine staten?', o: ['De Vrede van Westfalen', 'Het Klimaatakkoord van Parijs', 'De Magna Carta', 'Het Verdrag van Maastricht'], c: 0 },
        { p: 'Wanneer werden de VN opgericht?', o: ['In 1945', 'In 1918', 'In 1648', 'In 1989'], c: 0 },
        { p: 'Waarom werden de VN opgericht?', o: ['Om de vrede te bewaren en samenwerking te bevorderen', 'Om alle landen te besturen', 'Om de Olympische Spelen te organiseren', 'Om een wereldmunt uit te geven'], c: 0 },
        { p: 'Hoeveel permanente leden heeft de Veiligheidsraad?', o: ['Vijf', 'Tien', 'Eén', 'Alle landen'], c: 0 },
        { p: 'Wat is diplomatie?', o: ['Geschillen oplossen door te onderhandelen', 'De oorlog verklaren', 'Grenzen sluiten', 'Invoerrechten verhogen'], c: 0 },
        { p: 'Welke organisatie houdt zich bezig met de wereldhandel?', o: ['De Wereldhandelsorganisatie', 'De Wereldgezondheidsorganisatie', 'UNESCO', 'De FIFA'], c: 0 },
        { p: 'Waarom vragen mondiale uitdagingen om samenwerking?', o: ['Omdat ze niet ophouden bij één grens', 'Omdat het in de mode is', 'Omdat ze klein zijn', 'Dat doen ze niet'], c: 0 },
        { p: 'Waar gaat het Klimaatakkoord van Parijs over?', o: ['Over klimaatverandering', 'Over de wijnhandel', 'Over de Franse Revolutie', 'Over voetbal'], c: 0 },
      ],
      fechas: [
        { t: 'Vrede van Westfalen', a: 1648 },
        { t: 'Grondwet van de Verenigde Staten', a: 1787 },
        { t: 'Verklaring van de Rechten van de Mens en de Burger', a: 1789 },
        { t: 'Oprichting van de VN', a: 1945 },
        { t: 'Universele Verklaring van de Rechten van de Mens', a: 1948 },
        { t: 'Verdrag van Maastricht (Europese Unie)', a: 1992 },
        { t: 'Oprichting van de Wereldhandelsorganisatie', a: 1995 },
        { t: 'Klimaatakkoord van Parijs', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Hoe we ons als samenleving organiseren, wat cultuur is en hoe bevolking, migratie en steden veranderen.',
      errores: [
        'Denken dat cultuur via de genen wordt geërfd: je leert haar.',
        'Andere gewoonten «raar» vinden zonder hun context te begrijpen.',
        'Natuurlijke aanwas (geboorten min sterfgevallen) verwarren met de totale groei, waarin ook migratie meetelt.',
      ],
      consejo: 'Denk aan drie rollen die je nu hebt en wat er in elk daarvan van je verwacht wordt.',
    },
    economia: {
      intro: 'Hoe we kiezen met schaarse middelen, hoe prijzen ontstaan en wat het bbp, inflatie en handel tussen landen meten.',
      errores: [
        'De opofferingskosten vergeten: iets kiezen betekent altijd iets anders opgeven.',
        'De stijging van ÉÉN prijs verwarren met inflatie, die een algemene stijging is.',
        'Het bbp per hoofd zien als maat voor ieders welzijn: het zegt niets over de verdeling.',
      ],
      consejo: 'Om het evenwicht te vinden, stel je vraag en aanbod gelijk en los je P op.',
    },
    politica: {
      intro: 'Wat de staat is, hoe de macht verdeeld wordt, welke rechten we hebben en hoe landen met elkaar omgaan.',
      errores: [
        'Staat en regering door elkaar halen: de regering wisselt, de staat blijft.',
        'Denken dat mensenrechten alleen voor de burgers van een land gelden: ze zijn van ieder mens.',
        'Denken dat de VN een wereldregering is: ze coördineert soevereine staten.',
      ],
      consejo: 'Zoek de grondwet van je land op en kijk hoe die de drie machten verdeelt.',
    },
  },
}
