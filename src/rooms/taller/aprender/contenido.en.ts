import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Electricity at home',
    obra: 'Measure, cut and paint',
    mantenimiento: 'Water, wood and concrete',
    energia: 'Energy and networks at home',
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
        { p: 'In a series circuit, if one bulb burns out…', o: ['They all go out', 'The others shine brighter', 'Nothing happens', 'Another one turns on'], c: 0 },
        { p: 'What does the switch do in a circuit?', o: ['Opens or closes the path of the current', 'Raises the voltage', 'Stores energy', 'Cools the wires'], c: 0 },
        { p: 'What do you use to check there is no voltage before working?', o: ['A voltage tester', 'Your hand', 'A hammer', 'A spirit level'], c: 0 },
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
        { p: 'Which screwdriver fits a cross-head screw?', o: ['Phillips (cross)', 'Flat', 'Torx', 'Allen'], c: 0 },
        { p: 'Which drill bit is used for metal?', o: ['High-speed steel (HSS)', 'Carbide-tipped', 'A wood spade bit', 'None: metal cannot be drilled'], c: 0 },
        { p: 'Why use a spanner that exactly fits the nut?', o: ['So you do not round off the nut’s corners', 'To tighten faster', 'Because it is cheaper', 'To keep it clean'], c: 0 },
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
    'tal-plomeria': {
      titulo: 'Basic plumbing',
      teoria: [
        'Two networks reach a house: drinking water, under pressure (copper, CPVC or PEX pipes), and the drain, which runs down by gravity (thicker PVC pipes, laid at a slope). Before touching any pipe, close the shut-off valve.',
        'Under every sink and shower there is a trap (a U- or P-shaped bend) that holds a little water and stops sewer smells from coming up. Many clogs clear by taking it apart.',
        'The most common leaks are worn washers in taps and the toilet flapper (the flush valve). To seal threads, use PTFE (Teflon) tape, wound in the direction of the thread.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'A 1100 L water tank is filled by a tap giving 20 L/min. How long does it take?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ minutes.' }],
      },
      preguntas: [
        { p: 'What must you do before repairing a pipe?', o: ['Close the shut-off valve', 'Open every tap', 'Heat the pipe', 'Turn off the power'], c: 0 },
        { p: 'What is the trap under the sink for?', o: ['To stop sewer smells coming up', 'To raise the pressure', 'To heat the water', 'To filter drinking water'], c: 0 },
        { p: 'How does water flow down the drain?', o: ['By gravity, on a slope', 'With a pump', 'By mains pressure', 'By suction'], c: 0 },
        { p: 'What is PTFE (Teflon) tape used for?', o: ['To seal threads', 'To insulate wires', 'To stick tiles', 'To sand wood'], c: 0 },
        { p: 'Which way is PTFE tape wound?', o: ['In the direction of the thread', 'Against the thread', 'It does not matter', 'Along the pipe'], c: 0 },
        { p: 'A dripping tap usually has…', o: ['A worn washer', 'Too much electricity', 'An empty tank', 'A broken drain'], c: 0 },
        { p: 'Which material is typical of a house drain?', o: ['PVC', 'Thin copper', 'Glass', 'Aluminium'], c: 0 },
        { p: 'Which toilet part usually makes the water run nonstop?', o: ['The flapper (flush valve)', 'The lid', 'The seat', 'The floor bolts'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Wood and joints',
      teoria: [
        'Solid wood has grain: it is stronger along it and splits easily in that direction. Boards (plywood, MDF, chipboard) are more stable and cheaper, but MDF suffers with moisture.',
        'To join pieces there are screws (with a pilot hole so they do not split the wood), nails, white glue (which needs clamps until it dries) and joints such as mortise and tenon or dowels. The strongest joint usually combines glue with something mechanical.',
        'The saw eats material: each cut (the «kerf») is 2 to 3 mm wide. Count it when planning cuts, and measure twice before cutting once.',
      ],
      formula: 'pieces = (length + kerf) / (piece + kerf), no decimals',
      ejemplo: {
        enunciado: 'How many 30 cm pieces come out of a 244 cm board if the saw takes 3 mm per cut?',
        pasos: [{ texto: 'Each piece uses $30 + 0.3 = 30.3$ cm; one kerf is added to the length because the last piece needs no cut.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → you get 8 pieces.' }],
      },
      preguntas: [
        { p: 'In which direction is solid wood strongest?', o: ['Along the grain', 'Across the grain', 'The same in all', 'Diagonally'], c: 0 },
        { p: 'Why drill a pilot hole before screwing?', o: ['So the wood does not split', 'So the screw shines', 'To save glue', 'To measure the piece'], c: 0 },
        { p: 'Which board suffers most from moisture?', o: ['MDF', 'Marine plywood', 'Cedar wood', 'A steel sheet'], c: 0 },
        { p: 'What does white glue need for a good joint?', o: ['Clamps until it dries', 'Heat from a blowtorch', 'Water on top', 'Sanding right after applying it'], c: 0 },
        { p: 'What is a saw’s «kerf»?', o: ['The width of material the cut removes', 'The length of the blade', 'The motor speed', 'The handle'], c: 0 },
        { p: '«Measure twice, cut once» helps you…', o: ['Avoid mistakes that cannot be undone', 'Cut faster', 'Sharpen the saw', 'Save sandpaper'], c: 0 },
        { p: 'What is a mortise and tenon joint?', o: ['A piece that fits into a hole in the other', 'Two pieces nailed at an angle', 'A metal hinge', 'A kind of sandpaper'], c: 0 },
        { p: 'Why combine glue and screws?', o: ['Together they make a stronger joint', 'Glue loosens the screws', 'So the furniture weighs less', 'So it is easy to take apart'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Concrete and mixes',
      teoria: [
        'Concrete is cement, sand, gravel and water. The cement reacts with the water (it sets) and binds everything; the sand fills gaps and the gravel gives body. Mortar has no gravel and is used to lay blocks or bricks and to render walls.',
        'Mixes are measured by volume, with the same bucket: a typical ratio for a slab is 1:2:3 (cement : sand : gravel). More water makes it easier to work but much weaker.',
        'Concrete does not dry: it sets and hardens. It must be cured, kept wet for several days so it does not crack, and it reaches almost all its strength at 28 days. Slabs and columns carry steel rebar.',
      ],
      formula: 'cement : sand : gravel = 1 : 2 : 3',
      ejemplo: {
        enunciado: 'How many buckets of sand and of gravel go with 4 buckets of cement in a 1:2:3 ratio?',
        pasos: [{ texto: 'Sand: $4 · 2 = 8$ buckets.' }, { texto: 'Gravel: $4 · 3 = 12$ buckets.' }],
      },
      preguntas: [
        { p: 'Which concrete ingredient reacts with water and binds everything?', o: ['Cement', 'Gravel', 'Sand', 'Steel'], c: 0 },
        { p: 'What makes mortar different from concrete?', o: ['Mortar has no gravel', 'Mortar has no cement', 'Mortar contains steel', 'There is no difference'], c: 0 },
        { p: 'In the ratio 1:2:3, what does the 3 stand for?', o: ['Gravel', 'Cement', 'Sand', 'Water'], c: 0 },
        { p: 'What happens if you add too much water to the mix?', o: ['It ends up much weaker', 'It hardens faster', 'It becomes waterproof', 'Nothing changes'], c: 0 },
        { p: 'What does curing concrete mean?', o: ['Keeping it wet for several days so it does not crack', 'Painting it', 'Sanding it', 'Heating it with a blowtorch'], c: 0 },
        { p: 'After how many days does it reach almost all its strength?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Why does a slab carry steel rebar?', o: ['To resist tension and not break', 'To weigh less', 'To dry sooner', 'To be waterproof'], c: 0 },
        { p: 'What is mortar used for?', o: ['To lay blocks and render walls', 'To pour columns without rebar', 'To paint', 'To seal pipes'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Solar energy',
      teoria: [
        'A photovoltaic panel turns sunlight into direct-current electricity; an inverter changes it to alternating current for use at home. The panel’s power rating (for example, 450 W) is what it gives in full sun.',
        'What it produces in a day depends on the peak sun hours where you live: $energy = power · hours$. A 450 W panel with 5 hours of sun gives $450 · 5 = 2250$ Wh, that is, 2.25 kWh a day.',
        'Install them free of shade, facing the equator (south in the northern hemisphere) and tilted roughly at your latitude. Batteries store energy for the night; without them, a grid-tied system sends the surplus to the grid.',
      ],
      formula: 'energy (kWh) = power (W) · hours / 1000',
      ejemplo: {
        enunciado: 'Your home uses 9 kWh a day and each 450 W panel gets 5 hours of sun. How many panels do you need?',
        pasos: [{ texto: 'Each panel: $450 · 5 / 1000 = 2.25$ kWh a day.' }, { texto: '$9 / 2.25 = 4$ panels.' }],
      },
      preguntas: [
        { p: 'What does a photovoltaic panel do?', o: ['Turns sunlight into electricity', 'Heats water with the sun', 'Stores energy for the night', 'Turns wind into electricity'], c: 0 },
        { p: 'What is the inverter for?', o: ['To change direct current into alternating current', 'To store energy', 'To clean the panels', 'To measure the sun'], c: 0 },
        { p: 'How many kWh a day does a 400 W panel give with 5 hours of sun?', o: ['2', '20', '0.4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, which is 2 kWh.' },
        { p: 'Which way should panels face in the northern hemisphere?', o: ['South', 'North', 'Towards the ground', 'It does not matter'], c: 0 },
        { p: 'What cuts a panel’s output the most?', o: ['Shade', 'Cold', 'Wind', 'Light rain'], c: 0 },
        { p: 'What are batteries for in a solar system?', o: ['To store energy for the night', 'To increase the panel’s power', 'To cool the inverter', 'To aim the panels'], c: 0 },
        { p: 'What are «peak sun hours»?', o: ['The equivalent hours of sun at full power', 'All the hours of daylight', 'Only midday', 'The hottest hours'], c: 0 },
        { p: 'What kind of current does a solar panel produce?', o: ['Direct', 'Alternating', 'Three-phase', 'None'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Saving energy at home',
      teoria: [
        'The cheapest energy is the energy you don’t use. An LED bulb gives the same light as an incandescent one using about an eighth of the power, and lasts many times longer.',
        'A home’s big users are usually water heating, the fridge, heating and cooling, and the iron or dryer. And switching off with the remote is not enough: many appliances on standby draw power all day («phantom load»).',
        'Insulating windows, doors and roofs well stops heat or cold from escaping. To compare, do the sum: $saving = (power before − power after) · hours$.',
      ],
      formula: 'saving (kWh) = (W before − W after) · hours / 1000',
      ejemplo: {
        enunciado: 'You swap a 60 W bulb for a 9 W LED and use it 5 hours a day. How much do you save in 30 days?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh a day.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh a month.' }],
      },
      preguntas: [
        { p: 'Roughly how much does an LED use compared with an incandescent bulb giving the same light?', o: ['About an eighth', 'Twice as much', 'The same', 'Exactly half'], c: 0 },
        { p: 'What is «phantom load»?', o: ['What appliances draw on standby', 'A meter error', 'Panel energy at night', 'A type of bulb'], c: 0 },
        { p: 'What usually uses the most energy in a home?', o: ['Water heating and heating/cooling', 'A phone charger', 'An LED bulb', 'A wall clock'], c: 0 },
        { p: 'What is insulating windows and roofs for?', o: ['So heat or cold does not escape', 'To let in more light', 'To lower the water pressure', 'To improve the Wi-Fi'], c: 0 },
        { p: 'You swap a 100 W bulb for a 14 W LED. How much do you save while it is on?', o: ['86 W', '14 W', '114 W', 'Nothing'], c: 0 },
        { p: 'What should you do with appliances you are not using?', o: ['Unplug them or switch them fully off', 'Leave them on standby', 'Cover them', 'Put them in the sun'], c: 0 },
        { p: 'In which unit is electricity charged on the bill?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'A 1000 W appliance switched on for 2 hours uses…', o: ['2 kWh', '2000 kWh', '0.5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'Your home network',
      teoria: [
        'The modem connects your home to the internet; the router shares that connection among your devices, by cable (Ethernet) or by Wi-Fi. Each device gets an IP address inside the home network.',
        '2.4 GHz Wi-Fi reaches further and gets through walls better; 5 GHz is faster but has a shorter range. Put the router somewhere high and central, away from the microwave and thick walls.',
        'Protect the network: change the router’s default password, use WPA2 or WPA3 encryption and update its firmware. For things that do not move (the TV, the console, the desktop computer), a cable is still the most stable.',
      ],
      ejemplo: {
        enunciado: 'The Wi-Fi is weak in a bedroom at the back. What do you do?',
        pasos: [{ texto: 'Move the router somewhere high and central, and try the 2.4 GHz band, which gets through walls better.' }, { texto: 'If that is not enough, add a repeater or a mesh system halfway.' }],
      },
      preguntas: [
        { p: 'What shares the connection among the devices at home?', o: ['The router', 'The electricity meter', 'The aerial cable', 'The neighbour’s modem'], c: 0 },
        { p: 'Which Wi-Fi band reaches further and gets through walls better?', o: ['2.4 GHz', '5 GHz', '60 GHz', 'They are all the same'], c: 0 },
        { p: 'Which band is usually faster but has a shorter range?', o: ['5 GHz', '2.4 GHz', '900 MHz', 'Neither'], c: 0 },
        { p: 'Where is the best place for the router?', o: ['Somewhere high and central', 'Inside a metal cabinet', 'Next to the microwave', 'On the basement floor'], c: 0 },
        { p: 'What is the first step to protect the router?', o: ['Change the default password', 'Paint it', 'Switch it off at night', 'Put a cover on it'], c: 0 },
        { p: 'Which Wi-Fi encryption is recommended today?', o: ['WPA2 or WPA3', 'None', 'WEP', 'An open network'], c: 0 },
        { p: 'What is an IP address?', o: ['The number that identifies a device on the network', 'The Wi-Fi password', 'The internet speed', 'The router’s name'], c: 0 },
        { p: 'Which connection is most stable for a fixed TV or console?', o: ['An Ethernet cable', 'The most distant Wi-Fi', 'Bluetooth', 'Phone data'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Understanding household electricity lets you change a socket, choose a cable or know how much an appliance uses, safely.',
      errores: [
        'Working with the power on: switch it off at the panel and check with a tester.',
        'Confusing watts (power) with kWh (energy used over time).',
        'Using a thinner cable than the current needs: it heats up.',
      ],
      consejo: 'Keep $V = I · R$ and $P = V · I$ at hand: almost every household electrical calculation comes from them.',
    },
    obra: {
      intro: 'Measuring well, choosing the right tool and working out materials is what separates a professional job from an improvised one.',
      errores: [
        'Cutting without measuring twice.',
        'Mixing inches and millimetres on the same plan.',
        'Buying just enough paint: buy a little extra for the second coat and touch-ups.',
      ],
      consejo: 'Keep a job notebook with measurements, calculations and the shopping list before going to the hardware store.',
    },
    mantenimiento: {
      intro: 'Water, wood and concrete: what you need to fix a leak, build a piece of furniture or pour a small slab.',
      errores: [
        'Repairing a pipe without closing the shut-off valve.',
        'Adding extra water to the mix so it is easy to work: it loses strength.',
        'Forgetting the saw kerf when planning cuts.',
      ],
      consejo: 'Before every job, make the list: materials, tools, protection and where to shut off the water or the power.',
    },
    energia: {
      intro: 'Making your own energy, using less and having a fast, secure home network: what we ask of a modern home today.',
      errores: [
        'Working out panels without counting the sun hours where you live.',
        'Thinking switching off with the remote is enough: appliances on standby keep drawing power.',
        'Leaving the router with its default password.',
      ],
      consejo: 'Grab your electricity bill: with the month’s kWh and these formulas you will know how many panels or how much saving you can expect.',
    },
  },
}
