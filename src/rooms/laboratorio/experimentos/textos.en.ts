import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Pendulum",
      "resumen": "A weight hanging from a string that swings back and forth. Its rhythm depends on the string length and gravity, hardly at all on the weight or how far you let it go.",
      "puntos": [
        "When released, gravity pulls it down and trades height for speed: at the bottom it moves fastest.",
        "The period (there and back) is 2π·√(length ÷ gravity): a string four times longer takes twice as long.",
        "With small angles the period barely changes: that's why pendulums were used to keep time."
      ],
      "prueba": [
        "Take it to the Moon: how much slower does it swing?",
        "Find the length that gives a 2-second period on Earth."
      ],
      "vida": "Pendulum clocks, swings, the metronome, a crane with its load."
    },
    "tiro": {
      "nombre": "Projectile motion",
      "resumen": "A ball thrown at an angle draws a parabola: it moves forward at a steady speed while gravity slows it on the way up and speeds it up on the way down.",
      "puntos": [
        "The speed splits in two: the horizontal part doesn't change and gravity keeps working on the vertical part.",
        "It rises until its vertical speed reaches zero and then falls as fast as it rose.",
        "Without air, the longest range is at 45°; angles that add up to 90° (30° and 60°) land in the same place."
      ],
      "prueba": [
        "Compare 30° with 60°: same range, different height.",
        "Throw it on Jupiter and on the Moon with the same strength."
      ],
      "vida": "A free kick, the stream from a hose, a long jump, fireworks."
    },
    "resorte": {
      "nombre": "Spring and mass",
      "resumen": "A weight hanging from a spring bobs up and down. Hooke's law says the spring pushes back harder the more you stretch it.",
      "puntos": [
        "Force = k × stretch: k measures how stiff the spring is.",
        "With the weight it stays stretched by mg ÷ k; pull it further and let go, and it oscillates around that point.",
        "The period is 2π·√(mass ÷ k): it doesn't depend on how far you pull it or on gravity."
      ],
      "prueba": [
        "Make the mass four times bigger: does the period double?",
        "Find a spring that takes exactly 1 second."
      ],
      "vida": "A car's suspension, a mattress, a spring scale, the trampoline."
    },
    "atomo": {
      "nombre": "The atom",
      "resumen": "A nucleus of protons and neutrons with electrons around it, arranged in shells. From hydrogen to calcium, the number of protons tells you which element it is.",
      "puntos": [
        "The atomic number (Z) is the number of protons; a neutral atom has the same number of electrons.",
        "Electrons fill shells: 2 in the first and 8 in the next ones (for these first elements).",
        "The ones in the outer shell decide how it reacts: with a full shell (noble gases) it hardly reacts."
      ],
      "prueba": [
        "Go from neon to sodium: what happens to the outer shell?",
        "Find the elements with just one electron in the outer shell."
      ],
      "vida": "The carbon of life, the oxygen you breathe, the sodium and chlorine in salt, the calcium in your bones."
    },
    "moleculas": {
      "nombre": "Molecules in 3D",
      "resumen": "Atoms joined by bonds make molecules with a precise shape. That shape explains many of their properties.",
      "puntos": [
        "Each bond is a shared pair of electrons; a double bond shares two pairs.",
        "Electron pairs repel each other and move as far apart as possible: that's where the angles come from.",
        "Water is bent because oxygen has two lone pairs that push the hydrogens."
      ],
      "prueba": [
        "Compare water with CO₂: both have three atoms, so why is one straight?",
        "Turn methane and find its four-sided pyramid shape."
      ],
      "vida": "Water, the gas in fizzy drinks (CO₂), natural gas (methane), ammonia cleaners, the ethylene that ripens fruit."
    },
    "gases": {
      "nombre": "Gas in a box",
      "resumen": "A gas is particles bumping into each other non-stop. Pressure is the force of those hits against the walls.",
      "puntos": [
        "More heat = faster particles = harder hits and more pressure.",
        "Less space = more hits per second against each wall: the pressure goes up.",
        "The ideal gas law sums it up: P·V = n·R·T."
      ],
      "prueba": [
        "Double the temperature: does the pressure double too?",
        "Cut the volume in half and watch what happens to the pressure."
      ],
      "vida": "A pumped-up tyre, a pressure cooker, a balloon in the sun, a spray can that gets cold as you use it."
    },
    "celula": {
      "nombre": "The cell",
      "resumen": "The unit of life, from the inside. Tap each part to see what it does; switch between animal and plant cell to compare.",
      "puntos": [
        "The nucleus keeps the DNA: the instructions to make everything the cell needs.",
        "Ribosomes, reticulum and Golgi apparatus are a factory: they make proteins, fold them, pack them and ship them.",
        "Mitochondria get energy from food; plants also have chloroplasts to catch sunlight."
      ],
      "prueba": [
        "Find the three things only the plant cell has.",
        "Follow a protein's path: from the nucleus to the membrane."
      ],
      "vida": "Your body has about 30 trillion cells; a spinach leaf, millions of chloroplasts."
    },
    "adn": {
      "nombre": "DNA",
      "resumen": "The double helix that stores genetic information: two twisted strands joined by base pairs.",
      "puntos": [
        "There are four bases: A, T, G and C. A always pairs with T and G with C.",
        "A–T joins with 2 hydrogen bonds and G–C with 3: more G and C make DNA tougher against heat.",
        "Each strand is the template for the other: that's how DNA is copied when a cell divides."
      ],
      "prueba": [
        "Raise G and C to 100 % and count the hydrogen bonds.",
        "Read the strand and write the complement yourself before looking."
      ],
      "vida": "Paternity tests, RNA vaccines, forensic science, bread and beer (yeasts)."
    },
    "poblacion": {
      "nombre": "Predator and prey",
      "resumen": "Rabbits and foxes in a meadow. Their numbers rise and fall in cycles: when there are many rabbits the foxes thrive, and then their food runs short.",
      "puntos": [
        "Rabbits breed on their own; foxes only grow if they hunt rabbits.",
        "Many rabbits → more foxes → fewer rabbits → foxes go hungry and drop → rabbits recover.",
        "The fox cycle runs a little behind the rabbit cycle (Lotka-Volterra model)."
      ],
      "prueba": [
        "Start right at the balance point: are there cycles?",
        "Raise the birth rate: who gains more, rabbits or foxes?"
      ],
      "vida": "Lynx and hares in Canada, pests and their predators on farms, the fish in a lake."
    },
    "superficies": {
      "nombre": "Functions in 3D",
      "resumen": "A function of two variables, z = f(x, y), is a landscape: every point on the ground gets a height.",
      "puntos": [
        "The paraboloid is a bowl with a minimum; the saddle goes up one way and down the other.",
        "Changing «a» stretches the landscape upwards; changing «b» squeezes or loosens it sideways.",
        "The colours show height: that's how relief and temperature maps are read."
      ],
      "prueba": [
        "Find the function with a point that is a minimum one way and a maximum the other.",
        "Raise «b» on the wave and count the peaks."
      ],
      "vida": "Topographic maps, satellite dishes, the roof of some stadiums (hyperbolic paraboloid), the bell curve."
    },
    "solidos": {
      "nombre": "Solids and volume",
      "resumen": "Cube, cylinder, cone, sphere and pyramid: how much fits inside (volume) and how much skin they have (area).",
      "puntos": [
        "The volume of a prism or cylinder is its base times its height.",
        "A cone or pyramid fits exactly three times into the cylinder or prism with the same base and height.",
        "Doubling the measurements makes the area ×4 and the volume ×8."
      ],
      "prueba": [
        "With the same radius and height, compare the cylinder with the cone.",
        "Double the side of the cube and see how much the volume grows."
      ],
      "vida": "A drink can, an ice-cream cone, a ball, the pyramids, how many litres a water tank holds."
    },
    "trigonometria": {
      "nombre": "Unit circle",
      "resumen": "A point turning on a circle of radius 1: its height is the sine and its width is the cosine. As it turns, it draws a wave.",
      "puntos": [
        "The angle is measured from the right, anticlockwise; 360° = 2π radians.",
        "Sine = height of the point, cosine = distance to the side; always sin² + cos² = 1.",
        "Unroll the height as it turns and you get the sine wave: the shape of sound and light."
      ],
      "prueba": [
        "Find the angles where the sine is 0.5.",
        "In which quadrants is the cosine negative?"
      ],
      "vida": "Sound waves, alternating current, tides, the position of a Ferris wheel seat."
    },
    "sistemaSolar": {
      "nombre": "Solar system",
      "resumen": "The eight planets going around the Sun with their real timing. Pick one to see how far away it is, how long its year lasts and how much you'd weigh there.",
      "puntos": [
        "The Sun's gravity keeps them in orbit: without it they'd shoot off in a straight line.",
        "The farther out, the slower: Mercury goes round in 88 days and Neptune takes 165 years.",
        "Kepler's third law: the year squared divided by the distance cubed is the same for all (in years and AU, almost 1)."
      ],
      "prueba": [
        "Raise the days per second and count how many laps Mercury makes while Earth makes one.",
        "Compare Jupiter's gravity with Earth's: how much would you weigh there?"
      ],
      "vida": "The calendar (one year = one trip around the Sun), the planets you see at dusk, NASA's missions to Mars."
    },
    "estaciones": {
      "nombre": "The seasons",
      "resumen": "Earth goes around the Sun with its axis tilted. That tilt, not the distance to the Sun, is what causes summer and winter.",
      "puntos": [
        "The axis always points to the same spot in the sky: mid-year the north faces the Sun, and at the end of the year, the south.",
        "With the Sun higher, its rays arrive more directly and the day lasts longer: it's summer.",
        "That's why when it's summer in the north it's winter in the south, and at the equator it hardly changes."
      ],
      "prueba": [
        "Set the tilt to 0°: are there still seasons?",
        "Find your latitude and compare the hours of daylight on 21 June (day 172) and 21 December (day 355)."
      ],
      "vida": "Long summer days, the midnight sun in Norway, hot December holidays in Argentina."
    },
    "fasesLuna": {
      "nombre": "Phases of the Moon",
      "resumen": "Half of the Moon is always lit by the Sun; depending on where it is in its orbit, from Earth we see more or less of that half.",
      "puntos": [
        "The Moon has no light of its own: it reflects the Sun's.",
        "At new moon it's between Earth and the Sun (we see its dark side); at full moon, on the other side.",
        "A full cycle lasts about 29.5 days: that's where the idea of a «month» comes from."
      ],
      "prueba": [
        "Find the day when the right half is lit (first quarter).",
        "Work out how many days there are between one full moon and the next."
      ],
      "vida": "Tides, lunar calendars (Ramadan, Chinese New Year), Easter, eclipses."
    },
    "placas": {
      "nombre": "Plate tectonics",
      "resumen": "Earth's crust is broken into plates that float on the mantle and move a few centimetres a year. Where they meet, mountains, volcanoes and earthquakes are born.",
      "puntos": [
        "Divergent: the plates pull apart and magma rises to make new ground.",
        "Convergent: they collide; the denser one sinks under the other and mountains and volcanoes rise.",
        "Transform: they slide past each other; stress builds up and is released all at once in an earthquake."
      ],
      "prueba": [
        "How many million years does it take to open a 3,000 km ocean at 5 cm a year?",
        "Compare the speed of the plates with that of your nails."
      ],
      "vida": "Earthquakes in Mexico and Japan, the Himalayas, the volcanoes of the Ring of Fire, Iceland split in two."
    },
    "refraccion": {
      "nombre": "Bending light",
      "resumen": "A ray of light goes from air into a transparent material and changes direction. Choose water, glass or diamond and the angle it enters at.",
      "puntos": [
        "Light travels more slowly in water or glass; slowing down at an angle bends the ray towards the perpendicular line (the normal).",
        "Snell's law: n₁·sin(entry) = n₂·sin(inside). The bigger n is, the more it bends.",
        "On the way out it happens in reverse; past the critical angle the light no longer leaves and bounces back entirely: total internal reflection."
      ],
      "prueba": [
        "Enter at 0°: does the ray bend?",
        "Compare the critical angle of water and diamond: why does a diamond sparkle so much?"
      ],
      "vida": "The spoon that looks broken in a glass, glasses and lenses, the optical fibre of the internet, rainbows."
    },
    "circuito": {
      "nombre": "Electric circuit",
      "resumen": "A battery and two identical bulbs, connected one after the other (in series) or each on its own path (in parallel). Watch the current and how bright they glow.",
      "puntos": [
        "The battery pushes the electrons; the resistance of each bulb holds them back. Ohm's law: current = voltage ÷ resistance.",
        "In series the current goes through both bulbs: the resistances add up and the bulbs glow dimmer.",
        "In parallel each bulb gets the full voltage: they glow brighter, but the battery delivers twice the current and runs down sooner."
      ],
      "prueba": [
        "Switch from series to parallel: how many times more power does each bulb get?",
        "Double the voltage: what happens to the current and the power?"
      ],
      "vida": "Homes are wired in parallel (switching off one light doesn't switch off the others); old Christmas lights were in series."
    },
    "ph": {
      "nombre": "Acids and bases (pH)",
      "resumen": "pH tells you how acidic or basic a liquid is, from 0 to 14. Universal indicator changes colour, and each step is ten times stronger than the next.",
      "puntos": [
        "Acids release H₃O⁺ ions into water; bases release OH⁻ ions that take them away.",
        "7 is neutral (pure water). Below is acidic; above, basic.",
        "The scale is logarithmic: pH 3 has ten times more H₃O⁺ than pH 4 and a hundred times more than pH 5."
      ],
      "prueba": [
        "How many times more acidic is lemon (pH 2) than coffee (pH 5)?",
        "Find what colour the indicator turns with soap."
      ],
      "vida": "Stomach acid, lemon juice, baking soda for heartburn, bleach for cleaning, the pH of a swimming pool."
    },
    "estados": {
      "nombre": "States of water",
      "resumen": "Heat or cool water and watch what its molecules do: in ice they vibrate in place, in liquid they slide past each other and in steam they fly off.",
      "puntos": [
        "Higher temperature means more motion: the molecules jiggle more and spread apart.",
        "At sea level ice melts at 0 °C and water boils at 100 °C.",
        "While it changes state the temperature doesn't rise: the heat is used to set the molecules free."
      ],
      "prueba": [
        "Find the exact temperature at which ice turns liquid.",
        "Compare how fast the molecules move at −50 °C and at 150 °C."
      ],
      "vida": "Ice cubes in a drink, the pressure cooker, steam in the shower; high up in the mountains water boils below 100 °C because there's less pressure."
    },
    "mendel": {
      "nombre": "Heredity (Mendel)",
      "resumen": "Cross two pea plants and see what colour their offspring's flowers will be, with a Punnett square.",
      "puntos": [
        "Each plant has two copies of the colour gene and passes one at random to each offspring.",
        "The purple copy (A) is dominant: one is enough for the flower to be purple. Only “aa” gives white flowers.",
        "That's why two purple Aa plants can have white offspring: one in four, on average."
      ],
      "prueba": [
        "Cross Aa × Aa: what proportion of purple and white flowers do you get?",
        "Find a cross in which no offspring can be white."
      ],
      "vida": "Eye colour, blood groups, inherited diseases, breeding plants and animals."
    },
    "seleccion": {
      "nombre": "Natural selection",
      "resumen": "Light and dark moths live on trunks of one colour. Birds catch more of the ones that stand out; generation after generation, the colour that dominates changes.",
      "puntos": [
        "Moths that blend in with the trunk survive more and have more young with their colour.",
        "Nobody decides the change: a small advantage repeated over many generations is enough.",
        "If the environment changes (soot darkens the trunks or the air gets cleaner), the winning colour changes too."
      ],
      "prueba": [
        "With sooty trunks, how many generations do dark moths take to pass 90 %?",
        "Lower the catching to 5 %: does the end result change or only how fast it gets there?"
      ],
      "vida": "The peppered moth in England during the Industrial Revolution, bacteria that resist antibiotics, insects resistant to pesticides."
    },
    "probabilidad": {
      "nombre": "Probability with dice",
      "resumen": "Roll dice hundreds of times and compare how often each total comes up with what theory says.",
      "puntos": [
        "With one die each face comes up one time in six; with two, 7 is the most common total because it can be made in more ways.",
        "With few rolls the results jump around; with many they get closer and closer to theory (the law of large numbers).",
        "With more dice the bars take the shape of a bell."
      ],
      "prueba": [
        "With two dice, how many ways are there to roll 7? And 12?",
        "Go from 20 to 2,000 rolls: what happens to the gap between the bars and the marks?"
      ],
      "vida": "Board games, opinion polls, insurance, the weather forecast."
    },
    "fractal": {
      "nombre": "Fractals",
      "resumen": "A tree built by repeating a single rule: each branch splits into two smaller branches. Every piece looks like the whole tree.",
      "puntos": [
        "A fractal repeats itself at smaller and smaller scales.",
        "Each level doubles the branches: with 9 levels there are already 511.",
        "If each new branch is half as long or more, the total length keeps growing as you add levels, even though the tree barely gets taller."
      ],
      "prueba": [
        "Change the angle and length until it looks like a real tree.",
        "At 50 % length, how much does each new level add to the total length?"
      ],
      "vida": "Trees, lungs, rivers seen from above, romanesco broccoli, lightning, coastlines."
    },
    "eclipses": {
      "nombre": "Eclipses",
      "resumen": "The Sun, the Earth and the Moon in a line. In a solar eclipse the Moon covers the Sun; in a lunar eclipse the Earth casts its shadow on the Moon.",
      "puntos": [
        "The Moon's orbit is tilted about 5°: it almost always passes above or below the shadow.",
        "There's only an eclipse when the new Moon (solar) or the full Moon (lunar) falls near a node, where the orbit crosses the Earth's plane.",
        "The Moon's shadow is small and only touches a strip of the Earth; the Earth's shadow covers the whole Moon and can be seen from half the planet."
      ],
      "prueba": [
        "Move the Moon away from the node until the solar eclipse is no longer total.",
        "Why does a lunar eclipse last much longer than a solar one?"
      ],
      "vida": "The total eclipse of 8 April 2024 across North America, the red Moon of a lunar eclipse. Never look at the Sun without a special filter."
    },
    "cicloAgua": {
      "nombre": "Water cycle",
      "resumen": "The Sun evaporates water from the sea, the vapour rises, cools and forms clouds; it rains on the mountain and the river carries it back to the sea.",
      "puntos": [
        "Warm air holds more vapour: about 7 % more for every degree.",
        "As air rises it cools; when it reaches the dew point the vapour condenses into droplets: a cloud is born.",
        "With more humidity the dew point gets closer to the temperature and clouds form lower down."
      ],
      "prueba": [
        "Set the humidity to 100 %: at what height do the clouds form?",
        "With the same humidity, compare the water in the air at 10 °C and at 35 °C."
      ],
      "vida": "Dew on the grass, a cold glass that sweats, morning fog, afternoon storms in the rainy season."
    }
  },
  "opciones": {
    "tierra": "Earth",
    "luna": "Moon",
    "marte": "Mars",
    "jupiter": "Jupiter",
    "animal": "Animal",
    "vegetal": "Plant",
    "paraboloide": "Paraboloid",
    "silla": "Saddle",
    "onda": "Wave",
    "campana": "Bell",
    "cubo": "Cube",
    "cilindro": "Cylinder",
    "cono": "Cone",
    "esfera": "Sphere",
    "piramide": "Pyramid",
    "lineal": "Linear",
    "angular": "Bent",
    "tetraedrica": "Tetrahedral",
    "piramidal": "Trigonal pyramid",
    "plana": "Planar",
    "mercurio": "Mercury",
    "venus": "Venus",
    "saturno": "Saturn",
    "urano": "Uranus",
    "neptuno": "Neptune",
    "primavera": "Spring",
    "verano": "Summer",
    "otono": "Autumn",
    "invierno": "Winter",
    "nueva": "New moon",
    "creciente": "Waxing crescent",
    "cuartoCreciente": "First quarter",
    "gibosaCreciente": "Waxing gibbous",
    "llena": "Full moon",
    "gibosaMenguante": "Waning gibbous",
    "cuartoMenguante": "Last quarter",
    "menguante": "Waning crescent",
    "divergente": "Divergent",
    "convergente": "Convergent",
    "transformante": "Transform",
    "formaDivergente": "Ocean ridge and new sea floor",
    "formaConvergente": "Mountains, volcanoes and trenches",
    "formaTransformante": "Faults and earthquakes",
    "ejDivergente": "Mid-Atlantic Ridge",
    "ejConvergente": "The Andes · the Himalayas",
    "ejTransformante": "San Andreas Fault",
    "agua": "Water",
    "vidrio": "Glass",
    "diamante": "Diamond",
    "serie": "In series",
    "paralelo": "In parallel",
    "acido": "Acidic",
    "neutro": "Neutral",
    "basico": "Basic",
    "phBateria": "Battery acid",
    "phLimon": "Lemon juice",
    "phVinagre": "Vinegar",
    "phCafe": "Coffee",
    "phLeche": "Milk",
    "phAgua": "Pure water",
    "phBicarbonato": "Baking soda in water",
    "phJabon": "Soapy water",
    "phAmoniaco": "Household ammonia",
    "phCloro": "Bleach",
    "solido": "Solid (ice)",
    "liquido": "Liquid",
    "gas": "Gas (steam)",
    "troncoClaro": "Light",
    "troncoHollin": "Sooty",
    "solar": "Solar",
    "lunar": "Lunar",
    "total": "Total eclipse",
    "parcial": "Partial eclipse",
    "ninguno": "No eclipse",
    "franja": "A narrow strip of the Earth",
    "mitadNoche": "The whole half of the Earth where it's night",
    "AA": "AA",
    "Aa": "Aa",
    "aa": "aa"
  },
  "elementos": [
    "Hydrogen",
    "Helium",
    "Lithium",
    "Beryllium",
    "Boron",
    "Carbon",
    "Nitrogen",
    "Oxygen",
    "Fluorine",
    "Neon",
    "Sodium",
    "Magnesium",
    "Aluminium",
    "Silicon",
    "Phosphorus",
    "Sulfur",
    "Chlorine",
    "Argon",
    "Potassium",
    "Calcium"
  ],
  "moleculas": {
    "agua": "Water",
    "co2": "Carbon dioxide",
    "metano": "Methane",
    "amoniaco": "Ammonia",
    "oxigeno": "Oxygen",
    "etileno": "Ethylene"
  },
  "organelos": {
    "membrana": [
      "Cell membrane",
      "The cell's skin: it decides what goes in and what comes out."
    ],
    "pared": [
      "Cell wall",
      "A rigid box of cellulose outside the membrane: it gives the plant shape and support."
    ],
    "citoplasma": [
      "Cytoplasm",
      "The jelly-like liquid where the organelles float and many reactions happen."
    ],
    "nucleo": [
      "Nucleus",
      "Keeps the DNA and runs the cell: the orders to make proteins come from here."
    ],
    "mitocondria": [
      "Mitochondrion",
      "The power station: it burns sugar with oxygen and makes ATP, the cell's «battery»."
    ],
    "ribosomas": [
      "Ribosomes",
      "They read the DNA's instructions (copied into RNA) and build proteins."
    ],
    "reticulo": [
      "Endoplasmic reticulum",
      "A network of corridors where proteins are folded and fats are made."
    ],
    "golgi": [
      "Golgi apparatus",
      "The post office: it packs proteins into vesicles and sends them where they're needed."
    ],
    "lisosoma": [
      "Lysosome",
      "Recycling: bags of enzymes that digest old parts or what comes in from outside."
    ],
    "vacuola": [
      "Vacuole",
      "A large water tank: it keeps the plant firm. If it empties, the plant wilts."
    ],
    "cloroplasto": [
      "Chloroplast",
      "Catches sunlight with chlorophyll and makes sugar from water and CO₂: photosynthesis."
    ]
  }
}
