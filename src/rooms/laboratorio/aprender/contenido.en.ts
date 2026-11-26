import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Matter',
    movimiento: 'Motion and energy',
    vida: 'Life',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'States of matter and density',
      teoria: [
        'Anything that takes up space and has mass is matter. Its most common states are solid (fixed shape and volume), liquid (fixed volume, takes the shape of its container) and gas (neither fixed). Plasma is a fourth state, the one stars are made of.',
        'Changes of state depend on temperature and pressure: melting (solid to liquid), evaporation (liquid to gas), condensation (gas to liquid), freezing and sublimation (solid straight to gas).',
        'Density tells you how much mass fits in a volume: $ρ = m / V$. Water has 1 g/cm³; anything less dense than water floats.',
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'A 54 g block takes up 20 cm³. What is its density?',
        pasos: [{ texto: 'Divide mass by volume: $54 / 20$.' }, { texto: '$ρ = 2.7$ g/cm³: it is aluminium, and it sinks in water.' }],
      },
      preguntas: [
        { p: 'What is it called when a solid turns into a gas without becoming liquid?', o: ['Sublimation', 'Melting', 'Condensation', 'Evaporation'], c: 0, x: 'Dry ice (solid CO₂) sublimates at room temperature.' },
        { p: 'Which state has a fixed volume but takes the shape of its container?', o: ['Liquid', 'Solid', 'Gas', 'Plasma'], c: 0 },
        { p: 'An object with a density of 0.8 g/cm³ placed in water…', o: ['Floats', 'Sinks', 'Stays halfway down', 'Dissolves'], c: 0, x: 'It floats because it is less dense than water (1 g/cm³).' },
        { p: 'What is the change from gas to liquid called?', o: ['Condensation', 'Sublimation', 'Melting', 'Freezing'], c: 0, x: 'It is what makes drops on a cold glass.' },
        { p: 'At what temperature does water boil at sea level?', o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 is in Fahrenheit, not Celsius.' },
      ],
    },
    'lab-atomo': {
      titulo: 'The atom',
      teoria: [
        'An atom has a tiny nucleus with protons (positive charge) and neutrons (no charge), surrounded by a cloud of much lighter electrons (negative charge).',
        'The number of protons is the atomic number (Z) and decides which element it is: every atom with 6 protons is carbon. With a different number of neutrons it is an isotope of the same element; if it gains or loses electrons it is an ion.',
        'The mass number (A) is protons plus neutrons: $neutrons = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'Carbon-14 has Z = 6. How many neutrons does it have?',
        pasos: [{ texto: 'The mass number is 14.' }, { texto: '$N = 14 − 6 = 8$ neutrons.' }],
      },
      preguntas: [
        { p: 'Which particle decides what element an atom is?', o: ['The proton', 'The neutron', 'The electron', 'The photon'], c: 0, x: 'Their count is the atomic number Z.' },
        { p: 'What charge does an electron have?', o: ['Negative', 'Positive', 'None', 'It depends on the element'], c: 0 },
        { p: 'Two atoms with the same protons but different neutrons are…', o: ['Isotopes', 'Ions', 'Molecules', 'Different elements'], c: 0 },
        { p: 'An atom with A = 23 and Z = 11 has… neutrons', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. It is sodium.' },
        { p: 'An atom that has lost an electron ends up…', o: ['Positively charged (a cation)', 'Negatively charged (an anion)', 'Neutral', 'Turned into another element'], c: 0 },
      ],
    },
    'lab-tabla': {
      titulo: 'The periodic table and bonds',
      teoria: [
        'The periodic table orders the elements by atomic number. Rows are periods and columns are groups: elements in the same group behave alike because they have the same electrons in their outer shell.',
        'Metals are on the left (shiny, conductive), non-metals on the right, and the last column holds the noble gases, which barely react.',
        'Atoms bond to complete their outer shell: in an ionic bond one gives electrons to another (salt: NaCl); in a covalent bond they share them (water: H₂O); in a metallic bond they form a sea of electrons.',
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: 'What kind of bond is in a water molecule, H₂O?',
        pasos: [{ texto: 'Hydrogen and oxygen are non-metals: neither gives electrons away, they share.' }, { texto: 'It is a covalent bond.' }],
      },
      preguntas: [
        { p: 'What do elements in the same group have in common?', o: ['Their outer-shell electrons', 'The same mass', 'The same number of neutrons', 'The same year of discovery'], c: 0 },
        { p: 'Which one is a noble gas?', o: ['Neon', 'Oxygen', 'Nitrogen', 'Chlorine'], c: 0 },
        { p: 'What is the symbol for iron?', o: ['Fe', 'Ir', 'In', 'I'], c: 0, x: 'It comes from the Latin ferrum.' },
        { p: 'In table salt (NaCl) the bond is…', o: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen bonding'], c: 0, x: 'Sodium gives one electron to chlorine.' },
        { p: 'Where are the metals on the periodic table?', o: ['Mostly on the left and in the middle', 'Only in the last column', 'Only top right', 'Scattered with no order'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Speed and acceleration',
      teoria: [
        'Average speed is the distance travelled divided by the time taken: $v = d / t$. In SI units it is measured in metres per second (m/s); 1 m/s is 3.6 km/h.',
        'Acceleration is how much the speed changes each second: $a = Δv / t$, in m/s². Braking is accelerating too, just with a negative sign.',
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'A runner does 100 m in 12.5 s. What is their average speed?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, which is $8 · 3.6 = 28.8$ km/h.' }],
      },
      preguntas: [
        { p: 'How many km/h is 10 m/s?', o: ['36 km/h', '10 km/h', '100 km/h', '3.6 km/h'], c: 0, x: 'Multiply by 3.6.' },
        { p: 'A car goes from 0 to 20 m/s in 4 s. Its acceleration?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: 'What unit is acceleration measured in?', o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: 'If the speed does not change, the acceleration is…', o: ['Zero', 'Equal to the speed', 'Negative', 'Infinite'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: "Forces and Newton's laws",
      teoria: [
        'First law (inertia): a body stays at rest or moves in a straight line at constant speed unless something pushes it.',
        'Second law: net force is mass times acceleration, $F = m · a$, measured in newtons (N). With the same force, heavier things accelerate less.',
        "Third law: every action has an equal and opposite reaction. Weight is the force with which the Earth pulls you: $W = m · g$, with $g ≈ 9.8$ m/s².",
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: 'What force is needed to accelerate 50 kg at 2 m/s²?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'When you jump from a boat onto the dock, the boat moves away. Which law is it?', o: ['The third (action and reaction)', 'The first (inertia)', 'The second (F = m · a)', 'The law of gravitation'], c: 0 },
        { p: 'When the bus brakes and you lurch forward, it is because of…', o: ['Inertia', 'The seat pushing back', 'Gravity', 'Air friction'], c: 0 },
        { p: 'How much does a 10 kg mass weigh on Earth, in newtons?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'W = 10 · 9.8 = 98 N.' },
        { p: 'With the same force, if you double the mass, the acceleration…', o: ['Halves', 'Doubles', 'Stays the same', 'Quadruples'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: 'Energy and its conservation',
      teoria: [
        'Energy is the ability to do work and is measured in joules (J). Kinetic energy is the energy of motion, $Ec = ½ · m · v²$; gravitational potential energy is the energy of height, $Ep = m · g · h$.',
        'Energy is neither created nor destroyed: it changes form. A falling ball trades potential for kinetic energy; when it stops, part of it turns into heat through friction.',
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: 'How much kinetic energy does a 2 kg ball at 3 m/s have?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: 'If the speed doubles, the kinetic energy…', o: ['Quadruples', 'Doubles', 'Stays the same', 'Halves'], c: 0, x: 'It goes with the square of the speed: 2² = 4.' },
        { p: 'At the top of its bounce, a ball has mostly… energy', o: ['Potential', 'Kinetic', 'Chemical', 'Nuclear'], c: 0 },
        { p: 'What unit is energy measured in?', o: ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], c: 0, x: 'The watt is energy per second: power.' },
        { p: 'A solar panel turns…', o: ['Light energy into electrical energy', 'Electrical energy into light', 'Chemical energy into heat', 'Kinetic energy into potential energy'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'The cell',
      teoria: [
        'The cell is the smallest unit of life. Prokaryotes (bacteria) have no nucleus; eukaryotes (animals, plants, fungi) keep their DNA inside a nucleus.',
        'Key parts: the membrane controls what goes in and out; mitochondria make energy through cellular respiration; ribosomes build proteins. Plant cells also have a cell wall and chloroplasts, where photosynthesis happens.',
      ],
      formula: '6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: 'Which organelle sets a leaf cell apart from a muscle cell?',
        pasos: [{ texto: 'The leaf does photosynthesis and the muscle does not.' }, { texto: 'Chloroplasts (and the cell wall too).' }],
      },
      preguntas: [
        { p: 'Which organelle produces most of the cell’s energy?', o: ['The mitochondrion', 'The ribosome', 'The nucleus', 'The vacuole'], c: 0 },
        { p: 'Which cells do NOT have a nucleus?', o: ['Prokaryotes (bacteria)', 'Plant cells', 'Fungal cells', 'Neurons'], c: 0 },
        { p: 'Where does photosynthesis happen?', o: ['In the chloroplasts', 'In the mitochondria', 'In the nucleus', 'In the membrane'], c: 0 },
        { p: 'What do ribosomes make?', o: ['Proteins', 'Sugars', 'DNA', 'Fats'], c: 0 },
        { p: 'Which gas do plants release during photosynthesis?', o: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Methane'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'DNA, genes and heredity',
      teoria: [
        'DNA is a double helix whose “letters” are four bases: adenine (A), thymine (T), cytosine (C) and guanine (G). A always pairs with T, and C with G.',
        'A gene is a stretch of DNA with the recipe for a protein. Everyone inherits two copies (alleles) of each gene, one from each parent; a dominant allele shows even with one copy, a recessive one only with two.',
        'Mutations change DNA; natural selection favours the ones that help survival and reproduction, and that is how species evolve.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'Which strand complements ATGC?',
        pasos: [{ texto: 'A with T, T with A, G with C, C with G.' }, { texto: 'The complement is TACG.' }],
      },
      preguntas: [
        { p: 'Which base pairs with adenine (A)?', o: ['Thymine (T)', 'Guanine (G)', 'Cytosine (C)', 'Adenine (A)'], c: 0 },
        { p: 'What is a gene?', o: ['A stretch of DNA with the recipe for a protein', 'A type of cell', 'An organelle', 'An inherited disease'], c: 0 },
        { p: 'If both parents are Aa, what is the chance of an aa child?', o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'Of the four combinations (AA, Aa, aA, aa) only one is aa.' },
        { p: 'Who proposed evolution by natural selection?', o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: 'Mendel discovered the laws of heredity.' },
        { p: 'What shape is the DNA molecule?', o: ['A double helix', 'A sphere', 'A single straight chain', 'A ring'], c: 0 },
      ],
    },
  },
}
