import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Lever',
      resumen: 'A rigid bar that turns on a support point (the fulcrum). It trades force for distance: you push less, but further.',
      puntos: [
        'What matters are the arms: the distance from the fulcrum to your hand and from the fulcrum to the load.',
        'Force × effort arm = load × load arm. If your arm is twice as long, you need half the force.',
        'Class 1: fulcrum in the middle (seesaw). Class 2: load in the middle (wheelbarrow). Class 3: effort in the middle (tweezers): it loses force but gains speed.',
        'Nothing is free: what you save in force you pay in distance.',
      ],
      ejemplos: 'Seesaw, scissors, wheelbarrow, nutcracker, bottle opener, tweezers, your forearm.',
    },
    plano: {
      nombre: 'Inclined plane',
      resumen: 'A ramp: pushing something up a slope takes less force than lifting it straight up, in exchange for a longer path.',
      puntos: [
        'Without friction, the force you apply is the weight times the sine of the angle: the gentler the slope, the less force.',
        'The ramp is longer than the height: the mechanical advantage is length ÷ height.',
        'The work (force × distance) is the same with or without the ramp: you just spread it over more metres.',
      ],
      ejemplos: 'Wheelchair ramps, zigzag mountain roads, the ramp of a moving truck.',
    },
    poleas: {
      nombre: 'Pulleys',
      resumen: 'Wheels with a rope. A fixed pulley only changes the direction of the force; movable pulleys share it among several rope segments.',
      puntos: [
        'Count the rope segments holding the load: the force is divided among them.',
        'With 4 segments you lift 80 kg with the force of 20 kg.',
        'The price: to raise the load 1 m, you pull as many metres of rope as there are segments.',
      ],
      ejemplos: 'Construction cranes, lifts, a sailboat mast, clotheslines and wells.',
    },
    ruedaEje: {
      nombre: 'Wheel and axle',
      resumen: 'A large wheel fixed to a thin axle that turn together. Turning the wheel with little force makes a lot of force at the axle.',
      puntos: [
        'It is a lever that goes round: the wheel radius is the effort arm and the axle radius is the load arm.',
        'Mechanical advantage = wheel radius ÷ axle radius.',
        'The other way round (driving the axle to move the wheel) gains speed: that is how car wheels work.',
      ],
      ejemplos: 'Steering wheel, door knob, screwdriver, well winch, mill.',
    },
    tornillo: {
      nombre: 'Screw',
      resumen: 'An inclined plane wrapped around a cylinder. Each turn moves it a small distance: the thread pitch.',
      puntos: [
        'In one turn your hand travels a whole circle (2π × handle) while the screw only advances one pitch.',
        'Mechanical advantage = 2π × handle ÷ pitch: with a 20 cm handle and a 2 mm pitch it multiplies force more than 600 times.',
        'Real friction eats a good part of it, and that is why a screw doesn’t loosen by itself.',
      ],
      ejemplos: 'Presses and bench vices, car jacks, jar lids, corkscrews, wood screws.',
    },
    cuna: {
      nombre: 'Wedge',
      resumen: 'Two inclined planes back to back. It turns a downward blow into sideways forces that split or cut.',
      puntos: [
        'The sharper it is (smaller angle), the more sideways force for the same blow.',
        'In exchange it has to go in further to open the same amount.',
        'Mechanical advantage ≈ length ÷ thickness of the wedge.',
      ],
      ejemplos: 'Axe, knife, chisel, nail, door stop, the bow of a ship.',
    },
    engranajes: {
      nombre: 'Gears',
      resumen: 'Toothed wheels that push each other tooth by tooth. They pass on rotation and change its speed, force and direction.',
      puntos: [
        'Two meshing gears turn in opposite directions.',
        'Ratio = teeth of the driven gear ÷ teeth of the driver: from 12 to 36 teeth it turns 3 times slower with 3 times more force (torque).',
        'In two stages the ratios multiply: 3 × 3 = 9 times slower.',
        'Gears on the same axle turn together: that is how stages are chained.',
      ],
      ejemplos: 'Clocks, mixers, gearboxes, drills, windmills.',
    },
    banda: {
      nombre: 'Belt drive',
      resumen: 'Two pulleys joined by a belt. It passes rotation to a distant axle, in the same direction.',
      puntos: [
        'The belt moves at the same speed on both pulleys, so the small one turns more times.',
        'Ratio = radius of the driven pulley ÷ radius of the driver.',
        'If the load jams, the belt slips instead of breaking something.',
      ],
      ejemplos: 'Washing machines, car engines (alternator belt), industrial fans, lathes.',
    },
    piston: {
      nombre: 'Crank and piston',
      resumen: 'The connecting rod joins a turning crankshaft to a piston that goes up and down. It turns rotation into back-and-forth motion, or the other way.',
      puntos: [
        'The piston travels twice the crank radius every turn: that is the stroke.',
        'In an engine, the explosion pushes the piston and the rod turns the crankshaft.',
        'A heavy flywheel stores momentum to get past the dead points (top and bottom).',
      ],
      ejemplos: 'Car and motorbike engines, compressors, sewing machines, the steam locomotive.',
    },
    leva: {
      nombre: 'Cam',
      resumen: 'A shaped part (here an off-centre disc) that, as it turns, pushes a follower up and down.',
      puntos: [
        'The cam’s shape decides the motion: when it rises, how much and for how long it stays.',
        'With an off-centre disc, the follower rises and falls twice the eccentricity.',
        'In an engine, cams open and close the valves at just the right moment.',
      ],
      ejemplos: 'An engine’s camshaft, mechanical toys (automata), music boxes, sewing machines.',
    },
    bicicleta: {
      nombre: 'Bicycle',
      resumen: 'Your legs turn the pedals; the big chainring passes the rotation through the chain to the small sprocket on the rear wheel.',
      puntos: [
        'A 44 chainring and a 16 sprocket: each pedal turn gives 44 ÷ 16 = 2.75 wheel turns.',
        'At 60 pedal turns per minute and with 68 cm wheels, you ride at about 21 km/h.',
        'Gears put bigger sprockets for climbing (more force) or smaller ones for speed.',
        'The triangle frame is stiff and light.',
      ],
      ejemplos: 'Try it in the builder: change the sprocket teeth and watch the rpm and the speed change.',
    },
    moto: {
      nombre: 'Motorbike',
      resumen: 'A piston engine turns the crankshaft; a chain takes that rotation to the rear wheel.',
      puntos: [
        'The piston goes up and down; the connecting rod turns that motion into crankshaft rotation.',
        'The engine turns very fast (here 1500 rpm) with little force: the 15-to-45-tooth chain reduces it 3 times.',
        'A real motorbike also has a gearbox and a clutch between the engine and the chain.',
        'The animation is in slow motion: at real speed you couldn’t see the piston.',
      ],
      ejemplos: 'Motorbikes, scooters, quad bikes and lawnmowers use the same idea.',
    },
  },
  piezas: {
    motor: ['Motor', 'Provides the rotation: you choose the revolutions per minute and the direction.'],
    manivela: ['Crank or pedal', 'An arm turned by hand or foot. It also sets the train in motion.'],
    engranaje: ['Gear', 'A toothed wheel. It meshes with another on its layer if their edges touch, and turns the opposite way.'],
    catarina: ['Sprocket', 'A toothed wheel for a chain, like a bike’s chainring and sprocket.'],
    polea: ['Pulley', 'A wheel with a groove for a belt.'],
    rueda: ['Wheel', 'A wheel with a tyre. It can take a belt or rest on the ground together with another wheel.'],
    piston: ['Crank and piston', 'Turns the rotation of its axle into up-and-down motion.'],
    leva: ['Cam', 'An off-centre disc that pushes a follower up and down.'],
    helice: ['Propeller', 'Blades that push the air as they turn.'],
    barra: ['Bar', 'A fixed part to make the frame or structure. It doesn’t turn.'],
  },
  enlaces: {
    cadena: ['Chain', 'Joins two sprockets: they turn the same way and the ratio is that of their teeth.'],
    banda: ['Belt', 'Joins two pulleys or wheels: they turn the same way and the ratio is that of their radii.'],
    suelo: ['Ground', 'Two wheels resting on the same ground move together, like a bike’s.'],
  },
}
