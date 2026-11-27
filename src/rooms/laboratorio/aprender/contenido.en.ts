import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Matter',
    movimiento: 'Motion and energy',
    vida: 'Life',
    quimica: 'Chemical reactions',
    ondas: 'Heat, waves and light',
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
        { p: 'Where is almost all of an atom’s mass?', o: ['In the nucleus', 'In the electrons', 'In the empty space', 'Spread out evenly'], c: 0 },
        { p: 'What charge does the neutron have?', o: ['None', 'Positive', 'Negative', 'Double positive'], c: 0 },
        { p: 'Carbon has Z = 6. If the atom is neutral, how many electrons does it have?', o: ['6', '12', '3', '0'], c: 0, x: 'A neutral atom has as many electrons as protons.' },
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
        { p: 'Which element is O in the periodic table?', o: ['Oxygen', 'Gold', 'Osmium', 'Ozone'], c: 0 },
        { p: 'In water ($H₂O$) the atoms…', o: ['Share electrons (covalent bond)', 'Give up electrons completely', 'Are not bonded', 'Form a metallic bond'], c: 0 },
        { p: 'Who arranged the first modern periodic table?', o: ['Mendeleev', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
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
        { p: 'Which structure controls what enters and leaves the cell?', o: ['The membrane', 'The nucleus', 'The ribosome', 'The mitochondrion'], c: 0 },
        { p: 'What do plant cells have that animal cells do not?', o: ['A cell wall and chloroplasts', 'A nucleus', 'A membrane', 'Mitochondria'], c: 0 },
        { p: 'Where does a eukaryotic cell keep its DNA?', o: ['In the nucleus', 'In the cell wall', 'In the ribosomes', 'Outside the cell'], c: 0 },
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
        { p: 'How many different bases make up DNA’s «alphabet»?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'What is a mutation?', o: ['A change in DNA', 'A type of cell', 'A protein', 'An organ'], c: 0 },
        { p: 'A dominant allele…', o: ['Shows with a single copy', 'Needs two copies to show', 'Never shows', 'Only appears in grandparents'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Reactions and chemical equations',
      teoria: [
        'In a chemical reaction some substances (reactants) turn into others (products) with different properties: bonds break and new ones form. The signs are a colour change, gas bubbles, heat, light or a solid that appears (a precipitate).',
        'The law of conservation of mass (Lavoisier) says atoms are neither created nor destroyed, only rearranged. That is why a chemical equation is balanced: the same number of atoms of each element on each side, as in $2H₂ + O₂ → 2H₂O$.',
        'Common types: synthesis ($A + B → AB$), decomposition ($AB → A + B$), combustion (with oxygen, releasing energy) and substitution. Exothermic reactions release heat; endothermic ones absorb it.',
      ],
      formula: 'mass of reactants = mass of products',
      ejemplo: {
        enunciado: 'Balance the combustion of methane: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Carbon: 1 on each side, done.' }, { texto: 'Hydrogen: 4 on the left; put a 2 in front of the water: $2H₂O$.' }, { texto: 'Oxygen: now there are 4 on the right; put a 2 in front of $O₂$: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'What does the law of conservation of mass say?', o: ['The mass of the reactants equals that of the products', 'Mass increases when heated', 'Atoms are destroyed when they react', 'Gases have no mass'], c: 0 },
        { p: 'Which of these is a chemical change?', o: ['Burning paper', 'Melting ice', 'Breaking a glass', 'Dissolving sugar in water'], c: 0, x: 'Burning forms new substances: carbon dioxide, water and ash.' },
        { p: 'In $2H₂ + O₂ → 2H₂O$, how many hydrogen atoms are on each side?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'A reaction that releases heat is…', o: ['Exothermic', 'Endothermic', 'Neutral', 'Reversible'], c: 0 },
        { p: '$AB → A + B$ is a… reaction', o: ['Decomposition', 'Synthesis', 'Combustion', 'Neutralization'], c: 0 },
        { p: 'What does every combustion need?', o: ['Oxygen', 'Water', 'Light', 'Iron'], c: 0 },
        { p: 'Which sign shows a chemical reaction happened?', o: ['A gas appears that was not there', 'Water freezes', 'An object moves', 'Sugar dissolves'], c: 0 },
        { p: 'Who stated the law of conservation of mass?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendeleev'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'The mole and molar mass',
      teoria: [
        'Atoms are so small that they are counted in packs: a mole is $6.022 × 10²³$ particles (Avogadro’s number), just as a dozen is 12.',
        'Molar mass (M) is what one mole weighs, in g/mol, and it is found by adding the atomic masses from the table: H = 1, C = 12, O = 16; so $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'To go from grams to moles, divide by the molar mass: $n = m / M$. This is how you work out how much reactant a chemical «recipe» needs.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: 'How many moles are there in 88 g of $CO₂$?',
        pasos: [{ texto: 'Molar mass: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'How many particles are there in one mole?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'What is the molar mass of water ($H₂O$)?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (hydrogen) + 16 (oxygen) = 18.' },
        { p: 'What is the molar mass of $CO₂$?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Which formula turns grams into moles?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'What is the approximate atomic mass of carbon?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'One mole of any substance contains…', o: ['The same number of particles', 'The same mass', 'Always the same volume', 'One gram'], c: 0 },
        { p: 'How much does one mole of oxygen gas ($O₂$) weigh?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: 'What is the number 6.022 × 10²³ called?', o: ['Avogadro’s number', 'Planck’s constant', 'The golden ratio', 'The atomic number'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Acids, bases and pH',
      teoria: [
        'Acids (lemon, vinegar, stomach acid) release $H⁺$ ions in water and taste sour; bases (soap, baking soda, bleach) take them up, feel slippery and taste bitter.',
        'pH measures acidity from 0 to 14: below 7 is acidic, 7 is neutral (pure water) and above 7 is basic. The scale is logarithmic: each unit lower is 10 times more acidic.',
        'An acid and a base neutralize each other and give salt and water: $HCl + NaOH → NaCl + H₂O$. Indicators, such as litmus paper or red cabbage water, change colour with pH.',
      ],
      formula: 'times more acidic = 10^(pH difference)',
      ejemplo: {
        enunciado: 'How many times more acidic is a solution of pH 3 than one of pH 6?',
        pasos: [{ texto: 'Difference: $6 − 3 = 3$ units.' }, { texto: '$10³ = 1000$ times more acidic.' }],
      },
      preguntas: [
        { p: 'What pH does a neutral substance have?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'A substance with pH 2 is…', o: ['Very acidic', 'Neutral', 'Very basic', 'Slightly basic'], c: 0 },
        { p: 'Which of these is a base?', o: ['Baking soda', 'Lemon juice', 'Vinegar', 'Cola'], c: 0 },
        { p: 'pH 4 is how many times more acidic than pH 5?', o: ['10', '1', '2', '100'], c: 0, x: 'Each pH unit is a factor of 10.' },
        { p: 'Acid plus base produces…', o: ['Salt and water', 'Only gas', 'A metal', 'Sugar'], c: 0 },
        { p: 'Which ions do acids release in water?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'What is litmus paper for?', o: ['To tell whether something is acidic or basic', 'To measure temperature', 'To filter water', 'To weigh substances'], c: 0 },
        { p: 'Roughly what pH does stomach acid have?', o: ['1 to 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Temperature and heat',
      teoria: [
        'Temperature measures how much the particles of a body are jiggling; heat is the energy that flows from a hot body to a cold one until both are the same (thermal equilibrium). It is measured in joules (J) or calories.',
        'Heat travels in three ways: conduction (by contact, like a spoon in soup), convection (currents in liquids and gases, like boiling water) and radiation (without touching, like the heat of the Sun).',
        'Heating something takes $Q = m · c · ΔT$, where c is the specific heat. Water’s is very high (4.18 J/g·°C): it is slow to heat up and to cool down, which is why it softens the climate of coasts.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: 'How much energy does it take to heat 200 g of water from 20 °C to 70 °C?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'What does temperature measure?', o: ['How much the particles are jiggling', 'The total energy of a body', 'The weight of a body', 'The volume of a gas'], c: 0 },
        { p: 'Which way does heat flow?', o: ['From the hot body to the cold one', 'From cold to hot', 'Always upwards', 'It does not flow'], c: 0 },
        { p: 'How does the Sun’s heat reach the Earth?', o: ['By radiation', 'By conduction', 'By convection', 'Through the air'], c: 0, x: 'Between the Sun and the Earth there is a vacuum: only radiation can cross it.' },
        { p: 'A metal spoon heats up in soup by…', o: ['Conduction', 'Radiation', 'Convection', 'Evaporation'], c: 0 },
        { p: 'The currents in boiling water are an example of…', o: ['Convection', 'Conduction', 'Radiation', 'Melting'], c: 0 },
        { p: 'In which SI unit is energy measured?', o: ['Joule', 'Degree Celsius', 'Watt', 'Newton'], c: 0 },
        { p: 'Why is water slow to heat up?', o: ['Because it has a very high specific heat', 'Because it is transparent', 'Because it weighs little', 'Because it does not conduct heat'], c: 0 },
        { p: 'Two bodies in contact end up at the same temperature. What is it called?', o: ['Thermal equilibrium', 'Boiling point', 'Latent heat', 'Radiation'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Waves and sound',
      teoria: [
        'A wave carries energy from one place to another without carrying matter. Its wavelength (λ) is the distance between two crests; its frequency (f), how many pass per second, in hertz (Hz); and its speed obeys $v = f · λ$.',
        'Sound is a mechanical wave: it needs a medium (air, water, a solid) and does not travel through a vacuum. In air it travels at about 340 m/s, and faster in water and in solids.',
        'Frequency gives the pitch: low if it is low, high if it is high. The human ear hears from about 20 to 20,000 Hz; below that is infrasound and above it ultrasound, used by bats and in ultrasound scans.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'What is the wavelength of a 680 Hz sound in air?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'What does a wave carry?', o: ['Energy, without carrying matter', 'Matter from one place to another', 'Only light', 'Only sound'], c: 0 },
        { p: 'In which unit is frequency measured?', o: ['Hertz (Hz)', 'Metres', 'Decibels', 'Joules'], c: 0 },
        { p: 'Why can’t sound be heard in space?', o: ['Because in a vacuum there is no medium to vibrate', 'Because it is very cold', 'Because light blocks it', 'Because it travels too fast'], c: 0 },
        { p: 'At roughly what speed does sound travel in air?', o: ['340 m/s', '3 m/s', '300,000 km/s', '34,000 m/s'], c: 0 },
        { p: 'A high-pitched sound has…', o: ['A high frequency', 'A low frequency', 'Zero amplitude', 'An infinite wavelength'], c: 0 },
        { p: 'What do bats use to find their way?', o: ['Ultrasound', 'Infrasound', 'Infrared light', 'Radio waves'], c: 0 },
        { p: 'What is the approximate range of human hearing?', o: ['From 20 to 20,000 Hz', 'From 1 to 10 Hz', 'From 20,000 to 100,000 Hz', 'Only 440 Hz'], c: 0 },
        { p: 'If frequency goes up and speed stays the same, the wavelength…', o: ['Decreases', 'Increases', 'Stays the same', 'Becomes zero'], c: 0, x: 'In $v = f · λ$, if v is fixed, f and λ go opposite ways.' },
      ],
    },
    'lab-luz': {
      titulo: 'Light',
      teoria: [
        'Light is an electromagnetic wave: it needs no medium and in a vacuum travels at about 300,000 km/s, the fastest thing there is. Sunlight takes about 8 minutes to reach the Earth.',
        'When it hits a surface it is reflected (in a mirror the angle out equals the angle in); when it passes from one medium to another it is refracted and changes direction, which is why a pencil looks broken in water. Lenses work by refraction.',
        'White light mixes all colours: a prism or raindrops split it into the rainbow. We see an object as red because it reflects red and absorbs the other colours. Beyond the visible lie infrared and ultraviolet.',
      ],
      ejemplo: {
        enunciado: 'Why does a black T-shirt get hotter in the sun than a white one?',
        pasos: [{ texto: 'The black one absorbs almost all the colours of light, and that energy turns into heat.' }, { texto: 'The white one reflects almost all the light, so it absorbs less energy.' }],
      },
      preguntas: [
        { p: 'At roughly what speed does light travel in a vacuum?', o: ['300,000 km/s', '340 m/s', '300 km/s', '3000 km/h'], c: 0 },
        { p: 'How long does sunlight take to reach the Earth?', o: ['About 8 minutes', 'An instant', 'A day', 'A year'], c: 0 },
        { p: 'Why does a pencil look broken in a glass of water?', o: ['Because of refraction', 'Because of reflection', 'Because of the echo', 'Because the water bends it'], c: 0 },
        { p: 'In a flat mirror, the angle of reflection is…', o: ['Equal to the angle of incidence', 'Double the angle of incidence', 'Always 90°', 'Zero'], c: 0 },
        { p: 'What splits white light into colours?', o: ['A prism', 'A flat mirror', 'A sheet of paper', 'A magnet'], c: 0 },
        { p: 'An object looks red because…', o: ['It reflects red and absorbs the other colours', 'It absorbs red', 'It always gives off red light', 'It is hot'], c: 0 },
        { p: 'Which invisible radiation causes sunburn?', o: ['Ultraviolet', 'Infrared', 'Green light', 'Sound'], c: 0 },
        { p: 'Does light need a medium to travel?', o: ['No, it also travels through a vacuum', 'Yes, it needs air', 'Yes, it needs water', 'It only travels through solids'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Everything you touch is matter. Here you see what it is made of (atoms), how the elements are arranged and how it changes state: it is the basis of all chemistry.',
      errores: [
        'Confusing mass with volume: density links them, $ρ = m / V$.',
        'Thinking neutrons decide the element: the number of protons (Z) does.',
        'Thinking noble gases react easily: their outer shell is full.',
      ],
      consejo: 'Keep a periodic table in view while you study and find every element that comes up.',
    },
    movimiento: {
      intro: 'Speed, force and energy explain everything from a braking car to a falling ball. There are few formulas, but you need to know which one to use.',
      errores: [
        'Mixing units (km/h with m/s, grams with kilograms): convert everything to SI units before calculating.',
        'Forgetting that in $Ec = ½ · m · v²$ speed is squared: twice as fast is four times the energy.',
        'Confusing mass (kg) with weight (N): weight is $m · g$.',
      ],
      consejo: 'Before calculating, write down the data with their units and what you are looking for; then pick the formula that links them.',
    },
    vida: {
      intro: 'From the cell to DNA: how a living thing works inside and how traits pass from parents to children.',
      errores: [
        'Thinking plants do not respire: they have mitochondria too.',
        'Thinking a dominant trait is the most common one in a population.',
        'Mixing up gene, allele and chromosome: a chromosome carries many genes, and each gene can have several alleles.',
      ],
      consejo: 'Draw a Punnett square on paper for every cross: seeing it avoids almost every mistake.',
    },
    quimica: {
      intro: 'In a reaction atoms rearrange to form new substances. Here you learn to balance equations, count atoms in moles and measure acidity with pH.',
      errores: [
        'Balancing by changing subscripts ($H₂O$ into $H₂O₂$): only the numbers in front change.',
        'Forgetting that pH is logarithmic: from pH 3 to pH 5 is not double, it is 100 times.',
        'Using the atomic mass of one element instead of the molar mass of the whole compound.',
      ],
      consejo: 'When balancing, start with the element that appears in the fewest substances and leave oxygen and hydrogen for last.',
    },
    ondas: {
      intro: 'Heat, sound and light are energy on the move. Here you see how heat passes from one body to another, how waves travel and why we see colours.',
      errores: [
        'Confusing heat with temperature: heat is energy that flows; temperature is how agitated the particles are.',
        'Thinking sound travels through a vacuum: it needs a medium; light does not.',
        'Forgetting that in $v = f · λ$, if speed stays the same, more frequency means a shorter wavelength.',
      ],
      consejo: 'Look for each idea at home: the spoon in the soup, the echo in a hallway, the rainbow in a glass of water in the sun.',
    },
  },
}
