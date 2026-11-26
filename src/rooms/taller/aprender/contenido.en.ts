import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Electricity at home',
    obra: 'Measure, cut and paint',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Circuits and electrical safety',
      teoria: [
        'A circuit is a closed path the current flows around: a source (the mains or a battery), conductors (wires), a load (a bulb, a motor) and a switch that opens or closes the path.',
        'In series, devices sit one after another and if one fails they all go off. In parallel, each has its own path: that is how the sockets in a house are wired.',
        'Before touching an installation, switch off the power at the breaker panel and check with a tester that there is no voltage. A fuse or circuit breaker cuts off on its own if too much current flows; an RCD (residual-current device) cuts off if current leaks to earth, for example through a person.',
      ],
      ejemplo: {
        enunciado: 'One bulb in an old string of Christmas lights blows and the whole string goes dark. Why?',
        pasos: [{ texto: 'The bulbs are in series: they share a single path.' }, { texto: 'When one breaks, the circuit is open for all of them.' }],
      },
      preguntas: [
        { p: 'What comes first before replacing a socket?', o: ['Switch off the power at the panel and check there is no voltage', 'Put on wool gloves', 'Turn off only the room light', 'Wet the screwdriver'], c: 0 },
        { p: 'How are the sockets in a house connected?', o: ['In parallel', 'In series', 'Without wires', 'One inside the other'], c: 0, x: 'That is why you can unplug one without the others going off.' },
        { p: 'Which device protects people from an electric shock?', o: ['The RCD (residual-current device)', 'The bulb', 'The plug', 'The extension cord'], c: 0, x: 'It detects current leaking to earth and cuts off within milliseconds.' },
        { p: 'What is the earth (ground) wire for?', o: ['To send fault current safely to earth', 'To make the appliance use less', 'To raise the voltage', 'To decorate the installation'], c: 0 },
        { p: 'Which material is a good conductor?', o: ['Copper', 'Plastic', 'Dry wood', 'Glass'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: "Voltage, current and Ohm's law",
      teoria: [
        'Voltage (V, in volts) is the push that moves the electrons; current (I, in amps) is how many pass per second; resistance (R, in ohms, Ω) is how much the material opposes them.',
        "Ohm's law ties them together: $V = I · R$. With two of them you get the third: $I = V / R$ and $R = V / I$.",
        'A handy trick is the triangle: V on top, I and R below. Cover what you are looking for and the operation is what is left.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'A 10 Ω resistor is connected to a 9 V battery. How much current flows?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'What unit is resistance measured in?', o: ['Ohms (Ω)', 'Volts (V)', 'Amps (A)', 'Watts (W)'], c: 0 },
        { p: 'With the same voltage, if the resistance doubles, the current…', o: ['Halves', 'Doubles', 'Stays the same', 'Quadruples'], c: 0 },
        { p: 'Which instrument measures voltage, current and resistance?', o: ['The multimeter', 'The caliper', 'The spirit level', 'The square'], c: 0 },
        { p: 'What does the amp measure?', o: ['Current', 'Voltage', 'Power', 'Energy'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Power and consumption',
      teoria: [
        'Power (P, in watts) is how much energy a device uses each second: $P = V · I$. An LED bulb uses about 9 W; an iron, over 1000 W.',
        'What the power company bills is energy, in kilowatt-hours: $kWh = W · hours / 1000$. A 1000 W appliance on for an hour uses 1 kWh.',
        'Knowing the amps an appliance draws ($I = P / V$) tells you whether a cable or an extension can handle it.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'A 1500 W oven is used for 2 h. How much energy does it use?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Divided by 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: 'Which uses more energy?', o: ['A 1200 W iron for one hour', 'A 9 W LED bulb for one hour', 'A 5 W charger for one hour', 'A 10 W router for one hour'], c: 0 },
        { p: 'What does the kilowatt-hour (kWh) measure?', o: ['Energy used', 'Instant power', 'Voltage', 'Resistance'], c: 0 },
        { p: 'Swapping a 60 W bulb for a 9 W LED saves about…', o: ['85 % of the energy', '10 % of the energy', 'Nothing', 'Twice as much'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'If an appliance draws more amps than the cable can take…', o: ['The cable heats up and can start a fire', 'The appliance works better', 'The bill goes down', 'Nothing happens'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Measuring well: units and inches',
      teoria: [
        'In the workshop the metric system (millimetres, centimetres) lives alongside the imperial one (inches, feet). One inch is exactly 25.4 mm and a foot is 12 inches.',
        'Drill bits, pipes and spanners often come in fractions of an inch: 1/4", 3/8", 1/2". To convert to millimetres, multiply by 25.4.',
        'Measure twice, cut once: mark with a sharp pencil, measure from the same end and remember the saw eats the thickness of its blade.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'How many millimetres is a 3/8" drill bit?',
        pasos: [{ texto: '$3/8 = 0.375$ inches.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'How many inches are in a foot?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Which instrument measures to tenths of a millimetre?', o: ['The caliper (vernier)', 'The tape measure', 'The spirit level', 'The square'], c: 0 },
        { p: 'Which drill bit is the largest?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Why do people say “measure twice, cut once”?', o: ['Because a bad cut cannot be undone', 'Because the tape stretches', 'Because it is faster', 'Because the wiring code says so'], c: 0 },
        { p: 'What is a spirit level for?', o: ['Checking something is horizontal or vertical', 'Measuring lengths', 'Measuring 45° angles', 'Measuring voltage'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Tools and using them safely',
      teoria: [
        'Every tool has its job: a screwdriver matching the screw’s type and size (flat, Phillips cross, Torx), a spanner the exact size of the nut, a claw hammer to drive and pull nails.',
        'For drilling: a wood bit (with a centring point), a metal bit (high-speed steel, HSS) or a masonry bit (carbide tip, with hammer action). Hold the piece with a clamp, never by hand.',
        'Protection: safety glasses whenever something can fly off, ear protection with noisy machines, a mask with dust, and no gloves near spinning parts.',
      ],
      ejemplo: {
        enunciado: 'You are going to hang a shelf on a concrete wall. What do you need?',
        pasos: [{ texto: 'A hammer drill and a masonry bit.' }, { texto: 'Wall plugs the size of the bit and matching screws; and safety glasses.' }],
      },
      preguntas: [
        { p: 'Which bit do you use for a concrete wall?', o: ['A carbide-tipped bit, with hammer action', 'A wood bit', 'A high-speed steel (HSS) bit without hammer', 'Any, it makes no difference'], c: 0 },
        { p: 'Why are gloves NOT worn near a drill press?', o: ['The spinning piece can catch them', 'They dirty the bit', 'They spoil the measurements', 'Gloves are banned in every workshop'], c: 0 },
        { p: 'Which protection is a must when using an angle grinder?', o: ['Safety glasses', 'A cap', 'Canvas shoes', 'None'], c: 0 },
        { p: 'What is a wall plug for?', o: ['So the screw grips the wall', 'Cutting wood', 'Measuring angles', 'Stripping wires'], c: 0 },
        { p: 'How do you hold a small piece to drill it?', o: ['With a clamp or bench vice', 'By hand', 'With your foot', 'Without holding it'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Estimating materials: paint and surfaces',
      teoria: [
        'To know how much paint to buy: work out the wall area ($width · height$), subtract big doors and windows, multiply by the number of coats and divide by the coverage on the tin (m² per litre).',
        'Prepare before painting: clean, fill cracks, sand and apply primer on new walls. Good preparation saves paint.',
        'Always buy a bit extra (about 10 %) for touch-ups and so the whole batch is the same shade.',
      ],
      formula: 'litres = area · coats / coverage',
      ejemplo: {
        enunciado: 'A 4 × 2.5 m wall, two coats, paint that covers 10 m²/L.',
        pasos: [{ texto: 'Area: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ litres.' }],
      },
      preguntas: [
        { p: 'What do you do before painting a new plaster wall?', o: ['Apply primer', 'Soak it with water', 'Paint straight on without preparing', 'Sand it with metal sandpaper'], c: 0 },
        { p: 'If you give two coats instead of one, the paint you need…', o: ['Doubles', 'Is the same', 'Halves', 'Triples'], c: 0 },
        { p: 'What does “covers 10 m² per litre” mean?', o: ['One litre covers 10 m² with one coat', 'You need 10 litres per m²', 'It dries in 10 minutes', 'It lasts 10 years'], c: 0 },
        { p: 'What is the area of a wall 3 m wide and 2.5 m high?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Why buy a little more paint than needed?', o: ['For touch-ups and so it is all one batch', 'Because paint evaporates in the tin', 'Because the shop requires it', 'To thin it with water'], c: 0 },
      ],
    },
  },
}
