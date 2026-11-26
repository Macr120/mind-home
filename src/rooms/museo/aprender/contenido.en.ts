import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: 'The ancient world',
    moderna: 'Modern and contemporary age',
    patrimonio: 'Heritage and memory',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'The first civilizations',
      teoria: [
        'About 11,000 years ago, in the Fertile Crescent (between the Tigris and Euphrates, the Nile and the Levant), people began to farm and raise animals: villages were born and, with surpluses, cities.',
        'In Mesopotamia the Sumerians invented cuneiform writing around 3200 BC, on clay tablets. Babylon left one of the first law codes, that of Hammurabi.',
        'In Egypt, the Nile and its floods sustained a kingdom ruled by pharaohs, with hieroglyphic writing and pyramids as royal tombs.',
      ],
      ejemplo: {
        enunciado: 'Why were the first civilizations born next to great rivers?',
        pasos: [{ texto: 'Rivers give water for irrigation and fertile soil with every flood.' }, { texto: 'More food means more people, cities and trades other than farming.' }],
      },
      preguntas: [
        { p: 'Which people invented cuneiform writing?', o: ['The Sumerians', 'The Egyptians', 'The Greeks', 'The Phoenicians'], c: 0 },
        { p: 'Between which rivers was Mesopotamia?', o: ['Tigris and Euphrates', 'Nile and Jordan', 'Indus and Ganges', 'Danube and Rhine'], c: 0, x: 'Mesopotamia means “between rivers”.' },
        { p: 'What was the Code of Hammurabi?', o: ['One of the first collections of written laws', 'An Egyptian calendar', 'A Greek epic poem', 'A map of Babylon'], c: 0 },
        { p: 'What were the pyramids of Giza built for?', o: ['As tombs for pharaohs', 'As Greek temples', 'As granaries', 'As Roman observatories'], c: 0 },
        { p: 'Which change made the first cities possible?', o: ['Agriculture', 'The printing press', 'The water wheel', 'Paper money'], c: 0 },
      ],
      fechas: [
        { t: 'First farming villages in the Fertile Crescent', a: -9000 },
        { t: 'Cuneiform writing in Sumer', a: -3200 },
        { t: 'Great Pyramid of Giza', a: -2560 },
        { t: 'Code of Hammurabi', a: -1754 },
        { t: 'Reign of Tutankhamun', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'Ancient Greece',
      teoria: [
        'Greece was not one country but many independent city-states (poleis), such as Athens and Sparta, which shared a language, gods and the Olympic Games.',
        'Athens created democracy: male citizens voted on laws in an assembly (women, slaves and foreigners were left out). Socrates, Plato and Aristotle, the founders of Western philosophy, thought there.',
        'Alexander the Great, king of Macedon, conquered from Greece to India and spread Greek culture across the East: the Hellenistic age.',
      ],
      ejemplo: {
        enunciado: 'How is Athenian democracy like today’s, and how is it not?',
        pasos: [{ texto: 'Alike: laws are voted on.' }, { texto: 'Not alike: they voted directly, and only a minority of the population could.' }],
      },
      preguntas: [
        { p: 'What was a polis?', o: ['An independent city-state', 'A temple', 'A kind of ship', 'An army'], c: 0 },
        { p: 'Which Greek city is the cradle of democracy?', o: ['Athens', 'Sparta', 'Troy', 'Corinth'], c: 0 },
        { p: 'Who was Alexander the Great’s teacher?', o: ['Aristotle', 'Socrates', 'Homer', 'Pythagoras'], c: 0 },
        { p: 'Who could NOT vote in classical Athens?', o: ['Women, slaves and foreigners', 'Only slaves', 'Soldiers', 'People over 40'], c: 0 },
        { p: 'Who is credited with the Iliad and the Odyssey?', o: ['Homer', 'Plato', 'Herodotus', 'Sophocles'], c: 0 },
      ],
      fechas: [
        { t: 'First Olympic Games', a: -776 },
        { t: 'Democratic reforms of Cleisthenes in Athens', a: -508 },
        { t: 'Battle of Marathon', a: -490 },
        { t: 'Death of Socrates', a: -399 },
        { t: 'Death of Alexander the Great', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Rome',
      teoria: [
        'According to legend, Romulus founded Rome in 753 BC. It was a kingdom, then a republic (governed by consuls and the Senate) and, from Augustus on, an empire.',
        'Rome ruled the whole Mediterranean and left Latin (mother of Spanish, French, Italian…), Roman law, roads, aqueducts and cities all over Europe.',
        'In 395 the empire split in two. The Western one fell in 476; the Eastern one (Byzantium) lasted until 1453.',
      ],
      ejemplo: {
        enunciado: 'Why do we call Spanish a Romance language?',
        pasos: [{ texto: 'It comes from the Latin the Romans spoke in Hispania.' }, { texto: '“Romance” means “in the Roman way”.' }],
      },
      preguntas: [
        { p: 'Who was the first Roman emperor?', o: ['Augustus', 'Julius Caesar', 'Nero', 'Constantine'], c: 0, x: 'Julius Caesar was dictator, but never emperor.' },
        { p: 'What language did the Romans speak?', o: ['Latin', 'Greek', 'Italian', 'Etruscan'], c: 0 },
        { p: 'Which city did Vesuvius bury in AD 79?', o: ['Pompeii', 'Rome', 'Carthage', 'Athens'], c: 0 },
        { p: 'Which body held great power in the Roman Republic?', o: ['The Senate', 'The pharaoh', 'The Spartan assembly', 'The English Parliament'], c: 0 },
        { p: 'Which part of the empire survived until 1453?', o: ['The Eastern part (Byzantium)', 'The Western part', 'Hispania', 'Neither'], c: 0 },
      ],
      fechas: [
        { t: 'Legendary founding of Rome', a: -753 },
        { t: 'The Roman Republic is born', a: -509 },
        { t: 'Assassination of Julius Caesar', a: -44 },
        { t: 'Vesuvius buries Pompeii', a: 79 },
        { t: 'Fall of the Western Roman Empire', a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'The civilizations of the Americas',
      teoria: [
        'In Mesoamerica the Olmecs were one of the first complex cultures. After them came Teotihuacan, the Maya —with their own writing, a very precise calendar and the use of zero— and, in the 14th century, the Mexica, who founded Tenochtitlan on an islet in Lake Texcoco.',
        'In the Andes, the Inca built the largest empire in the Americas, joined by thousands of kilometres of roads, with Cusco as its capital and cities like Machu Picchu.',
        'The arrival of Europeans from 1492 brought conquest, epidemics that devastated the population and an exchange of plants, animals and cultures between continents.',
      ],
      ejemplo: {
        enunciado: 'Which products from the Americas changed the world’s food?',
        pasos: [{ texto: 'Maize, potatoes, tomatoes, cacao and chilli.' }, { texto: 'They travelled to Europe, Africa and Asia in the so-called Columbian exchange.' }],
      },
      preguntas: [
        { p: 'Which culture used zero and a very precise calendar?', o: ['The Maya', 'The Inca', 'The Olmec', 'The Guaraní'], c: 0 },
        { p: 'Where did the Mexica found Tenochtitlan?', o: ['On an islet in Lake Texcoco', 'On the Yucatán peninsula', 'In the Andes', 'On the Pacific coast'], c: 0 },
        { p: 'What was the capital of the Inca Empire?', o: ['Cusco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: 'Which of these foods comes from the Americas?', o: ['Cacao', 'Wheat', 'Rice', 'Sugar cane'], c: 0 },
        { p: 'What held the Inca Empire together?', o: ['A network of roads', 'A great navigable river', 'A stone wall', 'A railway'], c: 0 },
      ],
      fechas: [
        { t: 'The Olmecs flourish', a: -1200 },
        { t: 'The Maya Classic period begins', a: 250 },
        { t: 'Founding of Tenochtitlan', a: 1325 },
        { t: 'Construction of Machu Picchu', a: 1450 },
        { t: 'Fall of Tenochtitlan', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Renaissance and great voyages',
      teoria: [
        'In the 15th and 16th centuries, first in Italy and then across Europe, people looked back to Greece and Rome: humanism put human beings at the centre. Leonardo da Vinci, Michelangelo and Raphael are its great artists.',
        'Gutenberg’s printing press (around 1450) made books cheaper and sped up the spread of ideas, including those of Luther, who began the Protestant Reformation in 1517.',
        'Portugal and Castile looked for sea routes to Asia: Columbus reached the Americas in 1492 and the Magellan–Elcano expedition made the first voyage around the world.',
      ],
      ejemplo: {
        enunciado: 'Why did the printing press help the Reformation?',
        pasos: [{ texto: 'Luther’s ideas were printed by the thousand in a few weeks.' }, { texto: 'Before, copying a book by hand took months.' }],
      },
      preguntas: [
        { p: 'Who painted the Mona Lisa?', o: ['Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Botticelli'], c: 0 },
        { p: 'Which invention of Gutenberg changed how knowledge spread?', o: ['Movable-type printing', 'The telescope', 'The compass', 'The mechanical clock'], c: 0 },
        { p: 'Who began the Protestant Reformation?', o: ['Martin Luther', 'John Calvin', 'Erasmus', 'Henry VIII'], c: 0 },
        { p: 'Which expedition made the first voyage around the world?', o: ['Magellan and Elcano’s', 'Columbus’s', 'Vasco da Gama’s', 'Marco Polo’s'], c: 0 },
        { p: 'What did humanism put at the centre?', o: ['Human beings', 'The Church', 'The king', 'Wild nature'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg prints with movable type', a: 1450 },
        { t: 'Fall of Constantinople', a: 1453 },
        { t: 'Columbus reaches the Americas', a: 1492 },
        { t: 'Luther publishes his 95 theses', a: 1517 },
        { t: 'The first voyage around the world ends', a: 1522 },
        { t: 'Copernicus publishes that the Earth orbits the Sun', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: 'The age of revolutions',
      teoria: [
        'The Enlightenment (18th century) championed reason, freedom and the separation of powers against absolute monarchy. Its ideas inspired the independence of the United States (1776) and the French Revolution (1789), with its motto “liberty, equality, fraternity”.',
        'Between 1810 and 1825 almost all of Spanish America became independent from Spain.',
        'At the same time, the Industrial Revolution began in Britain: the steam engine, factories and the railway changed work and cities.',
      ],
      ejemplo: {
        enunciado: 'What do US independence and the French Revolution have in common?',
        pasos: [{ texto: 'Both rest on the ideas of the Enlightenment.' }, { texto: 'They reject a king’s absolute power and proclaim the rights of citizens.' }],
      },
      preguntas: [
        { p: 'Which event is taken as the start of the French Revolution?', o: ['The storming of the Bastille', 'Napoleon’s coronation', 'The Battle of Waterloo', 'The death of Louis XIV'], c: 0 },
        { p: 'Where did the Industrial Revolution begin?', o: ['In Britain', 'In France', 'In the United States', 'In Germany'], c: 0 },
        { p: 'Who proposed the separation of powers?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napoleon'], c: 0 },
        { p: 'Which 18th-century movement defended reason against tradition?', o: ['The Enlightenment', 'The Renaissance', 'Romanticism', 'The Counter-Reformation'], c: 0 },
        { p: 'Which invention powered the first factories?', o: ['The steam engine', 'The electric motor', 'The petrol engine', 'Nuclear power'], c: 0 },
      ],
      fechas: [
        { t: 'Watt patents his steam engine', a: 1769 },
        { t: 'Independence of the United States', a: 1776 },
        { t: 'Storming of the Bastille', a: 1789 },
        { t: 'Cry of Dolores: Mexico’s independence begins', a: 1810 },
        { t: 'Brazil abolishes slavery', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'The 20th century',
      teoria: [
        'Two world wars (1914–1918 and 1939–1945) marked the century. The second, with the Holocaust and the atomic bombs, led to the founding of the UN in 1945.',
        'Then came the Cold War between the United States and the Soviet Union: an arms race and a space race, which took humans to the Moon in 1969. It ended with the fall of the Berlin Wall (1989) and the end of the USSR (1991).',
        'It was also the century of decolonization in Africa and Asia, women’s suffrage, civil rights and the birth of the internet.',
      ],
      ejemplo: {
        enunciado: 'Why was the Cold War called “cold”?',
        pasos: [{ texto: 'The two superpowers never fought each other directly.' }, { texto: 'They competed with weapons, spying, propaganda and wars in other countries.' }],
      },
      preguntas: [
        { p: 'Which organization was founded in 1945 to prevent another world war?', o: ['The UN', 'NATO', 'The European Union', 'The League of Nations'], c: 0, x: 'The League of Nations was the 1919 one, and it failed.' },
        { p: 'Who was the first human to walk on the Moon?', o: ['Neil Armstrong', 'Yuri Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin was the first to go to space (1961).' },
        { p: 'What did the fall of the Berlin Wall symbolize?', o: ['The end of the Cold War', 'The start of World War II', 'The founding of the UN', 'The Moon landing'], c: 0 },
        { p: 'Which event triggered World War I?', o: ['The assassination of Archduke Franz Ferdinand', 'The invasion of Poland', 'The attack on Pearl Harbor', 'The Russian Revolution'], c: 0, x: 'The invasion of Poland started the Second.' },
        { p: 'Between which powers was the Cold War?', o: ['The United States and the Soviet Union', 'Germany and France', 'China and Japan', 'The United Kingdom and Spain'], c: 0 },
      ],
      fechas: [
        { t: 'The Mexican Revolution begins', a: 1910 },
        { t: 'World War I begins', a: 1914 },
        { t: 'Russian Revolution', a: 1917 },
        { t: 'World War II begins', a: 1939 },
        { t: 'Moon landing', a: 1969 },
        { t: 'Fall of the Berlin Wall', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'How history is made',
      teoria: [
        'History is rebuilt from sources. Primary sources come from the time itself (a letter, a coin, a photo, a diary); secondary sources are what was written later based on them (a textbook, a documentary).',
        'Every source has an author with interests: ask who made it, when, for whom and what it leaves out. Comparing several sources is the core of the craft.',
        'Archaeology studies material remains and dates them with methods like carbon-14; museums preserve them and explain them to the public.',
      ],
      ejemplo: {
        enunciado: 'An 1810 newspaper reporting the Cry of Dolores: what kind of source is it?',
        pasos: [{ texto: 'It is from the same time as the event.' }, { texto: 'It is a primary source, though it must be read with its bias in mind.' }],
      },
      preguntas: [
        { p: 'Which is a primary source on the French Revolution?', o: ['A letter written in Paris in 1789', 'A current textbook', 'A 2010 film', 'A Wikipedia article'], c: 0 },
        { p: 'What is carbon-14 used for?', o: ['Dating organic remains', 'Cleaning paintings', 'Translating inscriptions', 'Measuring a building’s height'], c: 0 },
        { p: 'Comparing sources means…', o: ['Checking where they agree and where they don’t', 'Keeping the oldest one', 'Copying the longest one', 'Throwing out the ones you dislike'], c: 0 },
        { p: 'Which discipline studies the past through material remains?', o: ['Archaeology', 'Astrology', 'Geology', 'Philology'], c: 0 },
        { p: 'A documentary about the Maya made in 2020 is a… source', o: ['Secondary', 'Primary', 'Archaeological', 'Oral'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Myths and gods',
      teoria: [
        'Myths are stories that explain the origin of the world, of the gods and of a people’s customs. They do not claim to be history: they pass on values and a way of seeing the world.',
        'Each culture had its pantheon: Zeus and the Olympians in Greece (Jupiter in Rome), Ra and Osiris in Egypt, Odin and Thor among the Norse, Quetzalcoatl and Huitzilopochtli in Mesoamerica.',
        'Many myths share patterns: the flood, the hero who goes down to the underworld, creation out of chaos.',
      ],
      ejemplo: {
        enunciado: 'What does the myth of Prometheus explain?',
        pasos: [{ texto: 'Prometheus steals fire from the gods to give it to humans.' }, { texto: 'It explains the origin of technology and the punishment for defying the gods.' }],
      },
      preguntas: [
        { p: 'Who was king of the Greek gods?', o: ['Zeus', 'Apollo', 'Poseidon', 'Hades'], c: 0 },
        { p: 'What did the Romans call Zeus?', o: ['Jupiter', 'Mars', 'Neptune', 'Saturn'], c: 0 },
        { p: 'Which Mesoamerican god was the “feathered serpent”?', o: ['Quetzalcoatl', 'Tlaloc', 'Huitzilopochtli', 'Itzamna'], c: 0, x: 'The Maya called him Kukulkan.' },
        { p: 'Which Norse god carries a hammer?', o: ['Thor', 'Odin', 'Loki', 'Freyr'], c: 0 },
        { p: 'What were myths for?', o: ['Explaining the world and passing on values', 'Recording exact dates', 'Collecting taxes', 'Writing laws'], c: 0 },
      ],
    },
  },
}
