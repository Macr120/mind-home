import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'The planet inside',
    atmosfera: 'Weather and climate',
    mapas: 'Oceans, landforms and maps',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'Earth\'s layers and rocks',
      teoria: [
        'The Earth has layers like an onion. The crust is the thinnest (from about 5 km under the oceans to about 70 km under mountains); beneath it lies the mantle, hot rock that flows very slowly; and at the center is the iron and nickel core: a liquid outer core and a solid inner core, at more than 5,000 °C.',
        'Rocks are classified by how they form. Igneous rocks form when magma cools (granite, basalt); sedimentary rocks form from layers of sediment that get compacted (sandstone, limestone), and they are the ones that hold fossils; metamorphic rocks form from other rocks transformed by heat and pressure (marble, slate).',
        'The rock cycle links all three: erosion turns any rock into sediment, heat melts it into magma and pressure transforms it. Rocks are made of minerals, natural solids with a definite composition and crystal structure, such as quartz or feldspar.',
      ],
      ejemplo: {
        enunciado: 'You find a layered rock with a fossil shell inside. What type is it?',
        pasos: [
          { texto: 'The layers show it formed as sediment built up.' },
          { texto: 'It is sedimentary: the only type that usually preserves fossils, because the heat that forms the others destroys them.' },
        ],
      },
      preguntas: [
        { p: 'What is the thinnest layer of the Earth?', o: ['The crust', 'The mantle', 'The outer core', 'The inner core'], c: 0 },
        { p: 'What is the core mainly made of?', o: ['Iron and nickel', 'Granite', 'Water', 'Sand and clay'], c: 0 },
        { p: 'What is the outer core like?', o: ['Liquid', 'Solid', 'Gaseous', 'Hollow'], c: 0 },
        { p: 'Rocks that form when magma cools are…', o: ['Igneous', 'Sedimentary', 'Metamorphic', 'Fossil'], c: 0 },
        { p: 'Which type of rock usually contains fossils?', o: ['Sedimentary', 'Igneous', 'Metamorphic', 'Volcanic'], c: 0 },
        { p: 'Marble is a rock that is…', o: ['Metamorphic', 'Igneous', 'Sedimentary', 'Lunar'], c: 0, x: 'It forms when limestone is transformed by heat and pressure.' },
        { p: 'What is a mineral?', o: ['A natural solid with a definite composition and crystal structure', 'Any pretty stone', 'A fossil', 'A type of soil'], c: 0 },
        { p: 'What does erosion do in the rock cycle?', o: ['It turns rocks into sediment', 'It melts rocks', 'It creates new minerals in the core', 'It stops the cycle'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Plates, earthquakes and volcanoes',
      teoria: [
        'The crust is broken into large tectonic plates that move a few centimeters a year, about as fast as your fingernails grow, driven by heat from the mantle. In 1912 Alfred Wegener proposed that the continents drift; about 250 million years ago they were joined in Pangaea.',
        'Where plates pull apart, new crust is born (mid-ocean ridges); where they collide, one sinks beneath the other (subduction) or mountain ranges such as the Himalayas rise; where they slide past each other, faults like the San Andreas form. Almost all earthquakes and volcanoes lie along these boundaries, such as the Pacific Ring of Fire.',
        'An earthquake releases energy as waves: the faster P waves arrive first, and the S waves later. The longer the gap between P and S waves, the farther away the earthquake is (about 8 km per second of difference). On the magnitude scale, each step releases about 32 times more energy. During an earthquake: drop, cover and hold on, away from windows.',
      ],
      formula: 'distance ≈ 8 km · (seconds between P and S)',
      ejemplo: {
        enunciado: 'The S waves arrive 12 s after the P waves. How far away is the earthquake?',
        pasos: [{ texto: 'Each second of difference is about 8 km: $12 · 8 = 96$ km.' }, { texto: 'The earthquake is about 96 km away.' }],
      },
      preguntas: [
        { p: 'What moves the tectonic plates?', o: ['Heat from the mantle', 'The wind', 'The tides', 'The Moon'], c: 0 },
        { p: 'Who proposed continental drift?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileo Galilei'], c: 0 },
        { p: 'What was the supercontinent of about 250 million years ago called?', o: ['Pangaea', 'Atlantis', 'South Gondwana', 'Eurasia'], c: 0 },
        { p: 'What happens in a subduction zone?', o: ['One plate sinks beneath another', 'The plates move apart', 'A desert forms', 'There are no earthquakes'], c: 0 },
        { p: 'How did the Himalayas form?', o: ['From the collision of two plates', 'From river erosion', 'From a meteorite', 'From a volcano'], c: 0 },
        { p: 'Which seismic waves arrive first?', o: ['P waves', 'S waves', 'Surface waves', 'All at once'], c: 0 },
        { p: 'Where are earthquakes and volcanoes concentrated?', o: ['Along plate boundaries', 'In the middle of continents', 'At the poles', 'At random'], c: 0 },
        { p: 'What should you do during an earthquake indoors?', o: ['Drop, cover and hold on, away from windows', 'Take the elevator', 'Run toward the windows', 'Run down the stairs'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fossils and deep time',
      teoria: [
        'The Earth is about 4.54 billion years old. To handle so much time, it is divided into eons, eras and periods. Life appeared more than 3.5 billion years ago, but large and varied animals did not arise until about 540 million years ago (the «Cambrian explosion»).',
        'A fossil is the remains or trace of a living thing preserved in rock, almost always sedimentary rock. According to the law of superposition, in undisturbed layers the lower ones are older. Dinosaurs dominated until 66 million years ago, when an asteroid triggered a mass extinction.',
        'Dating uses radioactive elements, which decay at a fixed rate: the half-life is the time it takes for half of them to decay. Carbon-14, with a half-life of 5,730 years, works for remains up to about 50,000 years old; for ancient rocks other elements are used, such as uranium.',
      ],
      formula: 'age = half-lives · 5730 years (carbon-14)',
      ejemplo: {
        enunciado: 'A piece of wood has 25 % of its carbon-14 left. How old is it?',
        pasos: [{ texto: '$100 → 50 → 25$: 2 half-lives have passed.' }, { texto: '$2 · 5730 = 11,460$ years.' }],
      },
      preguntas: [
        { p: 'Roughly how old is the Earth?', o: ['About 4.54 billion years', 'About 6,000 years', 'About 10 million years', 'About 100 billion years'], c: 0 },
        { p: 'What is a fossil?', o: ['The remains or trace of a living thing preserved in rock', 'A shiny mineral', 'A type of volcano', 'An igneous rock'], c: 0 },
        { p: 'According to the law of superposition, in undisturbed layers…', o: ['The lower ones are older', 'The upper ones are older', 'They are all the same age', 'Nothing can be known'], c: 0 },
        { p: 'When did the non-avian dinosaurs die out?', o: ['About 66 million years ago', '10,000 years ago', '1 billion years ago', '2,000 years ago'], c: 0 },
        { p: 'What is the half-life of a radioactive element?', o: ['The time it takes for half of it to decay', 'The time it takes for all of it to decay', 'The age of the element', 'Its weight'], c: 0 },
        { p: 'What remains is carbon-14 useful for?', o: ['Remains up to about 50,000 years old', 'Rocks millions of years old', 'Meteorites', 'Any volcanic rock'], c: 0 },
        { p: 'What was the Cambrian explosion?', o: ['The rapid appearance of varied animals about 540 million years ago', 'A giant eruption', 'An asteroid impact', 'The origin of the Moon'], c: 0 },
        { p: 'After 3 half-lives, what fraction is left?', o: ['One eighth', 'One third', 'One half', 'One sixth'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'The atmosphere',
      teoria: [
        'The atmosphere is the layer of gases that surrounds the Earth: 78 % nitrogen, 21 % oxygen and a little argon, carbon dioxide and water vapor. It gives us air to breathe, keeps in heat and protects us from the Sun\'s radiation.',
        'It is divided into layers. In the troposphere, the lowest (about 12 km), weather happens, and the temperature drops about 6.5 °C for every km of height: that is why it is cold in the mountains. Above it is the stratosphere, with the ozone layer that filters out ultraviolet rays; then come the mesosphere and the thermosphere.',
        'Air has weight: atmospheric pressure at sea level is about 1013 hectopascals and decreases with altitude. Wind is air moving from areas of high pressure to areas of low pressure, driven by differences in temperature.',
      ],
      formula: 'T(altitude) ≈ T(ground) − 6.5 °C · km',
      ejemplo: {
        enunciado: 'It is 20 °C at sea level. What will the temperature be on a summit 3 km up?',
        pasos: [{ texto: 'It drops $6.5 · 3 = 19.5$ °C.' }, { texto: '$20 − 19.5 = 0.5$ °C.' }],
      },
      preguntas: [
        { p: 'What is the most abundant gas in the air?', o: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Hydrogen'], c: 0 },
        { p: 'What percentage of the air is oxygen?', o: ['About 21 %', 'About 78 %', 'About 50 %', 'Less than 1 %'], c: 0 },
        { p: 'In which layer does weather happen?', o: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'], c: 0 },
        { p: 'Where is the ozone layer?', o: ['In the stratosphere', 'In the troposphere', 'In the core', 'In the oceans'], c: 0 },
        { p: 'What does the ozone layer filter out?', o: ['Ultraviolet rays', 'Rain', 'Wind', 'Sound'], c: 0 },
        { p: 'How much does the temperature drop per km in the troposphere?', o: ['About 6.5 °C', 'About 50 °C', 'Not at all', 'It rises 10 °C'], c: 0 },
        { p: 'Which way does the wind blow?', o: ['From high pressure to low pressure', 'From low pressure to high pressure', 'Always toward the north', 'Only upward'], c: 0 },
        { p: 'What happens to air pressure as you climb a mountain?', o: ['It decreases', 'It increases', 'It stays the same', 'It doubles'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'Weather: clouds and rain',
      teoria: [
        'Weather is the state of the atmosphere at a given time and place: temperature, humidity, wind, clouds and precipitation. Climate, on the other hand, is the average of that weather over at least 30 years.',
        'The water cycle drives it all: the Sun evaporates water from seas and rivers; as it rises, the vapor cools and condenses into droplets that form clouds; when the drops grow, they fall as rain, snow or hail (precipitation), and the water returns to rivers, soil and seas.',
        'Clouds are named by their shape: cumulus are fluffy, fair-weather clouds; stratus, gray layers that cover the sky; cirrus, thin and high, made of ice; and cumulonimbus, huge towers that bring storms. A front is where two different air masses meet, and it usually brings a change in the weather.',
      ],
      ejemplo: {
        enunciado: 'In the afternoon you see a huge tower-shaped cloud growing, dark at the bottom. What do you expect?',
        pasos: [{ texto: 'It is a cumulonimbus, the storm cloud.' }, { texto: 'Heavy rain, lightning and even hail may come soon: better to take shelter.' }],
      },
      preguntas: [
        { p: 'What is the difference between weather and climate?', o: ['Climate is the average of the weather over many years', 'They are the same thing', 'Weather lasts 30 years', 'Climate only measures rain'], c: 0 },
        { p: 'How do clouds form?', o: ['Water vapor cools and condenses', 'The wind carries dust', 'Smoke rises into the sky', 'The ocean jumps'], c: 0 },
        { p: 'What drives the water cycle?', o: ['The Sun', 'The Moon', 'Volcanoes', 'The Earth\'s core'], c: 0 },
        { p: 'Which cloud brings storms?', o: ['Cumulonimbus', 'Cirrus', 'Fair-weather cumulus', 'None'], c: 0 },
        { p: 'Thin, high clouds made of ice are…', o: ['Cirrus', 'Stratus', 'Cumulonimbus', 'Fog'], c: 0 },
        { p: 'What is a front?', o: ['Where two different air masses meet', 'A mountain', 'A type of cloud', 'The leading edge of a sandstorm'], c: 0 },
        { p: 'What is precipitation?', o: ['Water that falls: rain, snow or hail', 'Vapor that rises', 'Fog', 'Strong wind'], c: 0 },
        { p: 'How many years, at least, are used to define climate?', o: ['About 30', 'One', 'Five', 'A thousand'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Climate and climate change',
      teoria: [
        'Climate depends above all on latitude: near the equator sunlight arrives more directly and it is hot all year; toward the poles it arrives at a slant and it is cold. Altitude, distance from the sea and ocean currents also play a part. That is how tropical, desert, temperate and polar climates arise.',
        'The greenhouse effect is natural and necessary: gases such as carbon dioxide and methane trap part of the heat the Earth gives off. Without it, the average temperature would be about −18 °C instead of about 15 °C.',
        'By burning coal, oil and gas, and by cutting down forests, we have greatly increased the carbon dioxide in the air, and the planet has warmed by more than 1 °C since pre-industrial times. The consequences: melting glaciers, rising sea levels and more frequent extreme events. It is tackled by cutting emissions, with clean energy and efficiency.',
      ],
      ejemplo: {
        enunciado: 'Two cities lie at the same latitude, one on the coast and one inland. Which will have milder winters?',
        pasos: [{ texto: 'The sea warms up and cools down slowly, which moderates temperatures on the coast.' }, { texto: 'The coastal city will have milder winters and cooler summers.' }],
      },
      preguntas: [
        { p: 'Which factor has the greatest influence on a place\'s climate?', o: ['Latitude', 'Population', 'Time of day', 'Language'], c: 0 },
        { p: 'Why is it colder at the poles?', o: ['Sunlight arrives at a steep slant', 'They are farther from the Sun', 'There is no air', 'There are more volcanoes'], c: 0 },
        { p: 'Is the greenhouse effect bad in itself?', o: ['No: without it the Earth would be much colder', 'Yes, always', 'It does not exist', 'It only exists in greenhouses'], c: 0 },
        { p: 'Which gas increases most when fossil fuels are burned?', o: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'], c: 0 },
        { p: 'How much has the planet warmed since pre-industrial times?', o: ['More than 1 °C', 'Not at all', 'About 20 °C', 'It has cooled'], c: 0 },
        { p: 'What is one consequence of global warming?', o: ['Rising sea levels', 'More ice at the poles', 'Longer days', 'Less rain everywhere equally'], c: 0 },
        { p: 'How does the sea affect the climate of the coast?', o: ['It moderates temperatures', 'It makes them more extreme', 'It has no effect', 'It only brings fog'], c: 0 },
        { p: 'What helps slow climate change?', o: ['Cutting emissions and using clean energy', 'Cutting down more forests', 'Burning more coal', 'Nothing can be done'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'The oceans',
      teoria: [
        'The oceans cover about 71 % of the Earth\'s surface and hold 97 % of the planet\'s water, which is salty. The largest and deepest is the Pacific: in the Mariana Trench it is more than 10,900 m deep.',
        'Ocean currents are rivers within the sea that spread heat around the planet. The Gulf Stream carries warm water from the Caribbean toward Europe and makes its climate milder. Deep currents, driven by differences in temperature and salinity, form a global «conveyor belt».',
        'Tides are the rise and fall of sea level, caused mainly by the pull of the Moon and to a lesser extent the Sun: there are usually two high tides and two low tides a day. The oceans absorb a lot of carbon dioxide and heat, which is why they are key to the climate.',
      ],
      ejemplo: {
        enunciado: 'Why does London have milder winters than Canadian cities at the same latitude?',
        pasos: [{ texto: 'The Gulf Stream carries warm water from the Caribbean to the coasts of Europe.' }, { texto: 'That heat from the sea warms the air and softens European winters.' }],
      },
      preguntas: [
        { p: 'How much of the Earth\'s surface do the oceans cover?', o: ['About 71 %', 'About 30 %', 'Exactly half', '95 %'], c: 0 },
        { p: 'Which is the largest ocean?', o: ['The Pacific', 'The Atlantic', 'The Indian', 'The Arctic'], c: 0 },
        { p: 'Where is the deepest point in the ocean?', o: ['In the Mariana Trench', 'In the Mediterranean Sea', 'At the South Pole', 'In the Dead Sea'], c: 0 },
        { p: 'What do ocean currents do?', o: ['They spread heat around the planet', 'They cause earthquakes', 'They form clouds', 'They stop the tides'], c: 0 },
        { p: 'What mainly causes the tides?', o: ['The pull of the Moon', 'The wind', 'Earthquakes', 'Ships'], c: 0 },
        { p: 'How many high tides are there usually per day?', o: ['Two', 'One a week', 'None', 'Ten'], c: 0 },
        { p: 'Which current makes the climate of western Europe milder?', o: ['The Gulf Stream', 'The Humboldt Current', 'The California Current', 'None'], c: 0 },
        { p: 'What percentage of the planet\'s water is salty?', o: ['About 97 %', 'About 50 %', 'About 10 %', '100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Maps, coordinates and time zones',
      teoria: [
        'A map represents the Earth to scale. On a 1:100,000 scale, 1 cm on the map equals 100,000 real cm, that is, 1 km. The larger the number after the colon, the more ground fits and the less detail you see.',
        'Any place can be located with two coordinates. Latitude measures the degrees north or south of the equator (from 0° to 90°); longitude, the degrees east or west of the Greenwich meridian (from 0° to 180°). Flat maps always distort something: on the Mercator projection, Greenland looks as big as Africa, although it is about 14 times smaller.',
        'The Earth turns 360° in 24 hours, that is, 15° per hour. That is why the world is divided into time zones: to the east it is later and to the west earlier. Today digital maps and GPS work out our position using satellites.',
      ],
      formula: 'real = map · E (scale 1:E) · hours = degrees / 15',
      ejemplo: {
        enunciado: 'On a 1:50,000 scale map, two towns are 6 cm apart. How many km apart are they?',
        pasos: [{ texto: '$6 · 50,000 = 300,000$ real cm.' }, { texto: '$300,000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'On a 1:100,000 scale, what does 1 cm on the map represent?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'What does latitude measure?', o: ['The degrees north or south of the equator', 'The degrees east or west of Greenwich', 'The height above sea level', 'The distance to the Sun'], c: 0 },
        { p: 'From which meridian is longitude measured?', o: ['Greenwich', 'The equator', 'The Tropic of Cancer', 'The North Pole'], c: 0 },
        { p: 'How many degrees does the Earth turn per hour?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'If you travel east, the local time is…', o: ['Later', 'Earlier', 'The same', 'Always midnight'], c: 0 },
        { p: 'What does the Mercator projection distort?', o: ['It enlarges areas near the poles', 'It shrinks the equator by half', 'It changes the names', 'It distorts nothing'], c: 0 },
        { p: 'Which map shows a city in the most detail?', o: ['One at 1:10,000 scale', 'One at 1:1,000,000 scale', 'One at 1:50,000,000 scale', 'All the same'], c: 0, x: 'The smaller the number after the colon, the larger the ground is drawn.' },
        { p: 'What is the latitude of the equator?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'Landforms and erosion',
      teoria: [
        'Landforms are the shapes of the surface: mountains, plains, plateaus, valleys. Internal forces, such as colliding plates and volcanoes, raise them; external forces, such as water, wind and ice, wear them down. Geomorphology studies that struggle.',
        'Erosion breaks material away; transport carries it off and deposition lays it down. Rivers carve V-shaped valleys and build deltas at their mouths; glaciers carve U-shaped valleys; wind shapes dunes in deserts, and waves shape cliffs and beaches.',
        'These processes are slow but relentless: the Colorado River took millions of years to carve the Grand Canyon. People change the land too: cutting down forests speeds up the erosion of soil, which takes centuries to form, and dams hold back the sediment that used to feed beaches.',
      ],
      ejemplo: {
        enunciado: 'A mountain valley has a wide, flat floor and very steep sides, in a U shape. What carved it?',
        pasos: [{ texto: 'Rivers leave V-shaped valleys, narrow at the bottom.' }, { texto: 'The U shape is the mark of a glacier that filled the whole valley.' }],
      },
      preguntas: [
        { p: 'What forces raise landforms?', o: ['Internal ones, such as colliding plates', 'Only rain', 'The wind', 'The Moon'], c: 0 },
        { p: 'What shape are valleys carved by rivers?', o: ['V-shaped', 'U-shaped', 'Circular', 'Square'], c: 0 },
        { p: 'What shape are glacial valleys?', o: ['U-shaped', 'V-shaped', 'Zigzag', 'Star-shaped'], c: 0 },
        { p: 'What is deposition?', o: ['The laying down of transported material', 'The breaking away of rock', 'An eruption', 'The formation of clouds'], c: 0 },
        { p: 'What does a river form at its mouth when it drops sediment?', o: ['A delta', 'A glacier', 'A volcano', 'A dune'], c: 0 },
        { p: 'What shapes dunes?', o: ['The wind', 'Glaciers', 'Earthquakes', 'Tides'], c: 0 },
        { p: 'What carved the Grand Canyon?', o: ['The Colorado River, over millions of years', 'An earthquake in a single day', 'A meteorite', 'People'], c: 0 },
        { p: 'What effect does cutting down forests have on soil?', o: ['It speeds up its erosion', 'It protects it', 'It has no effect', 'It makes it volcanic'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'What the Earth is made of, why the continents move and how we read its long history in rocks and fossils.',
      errores: [
        'Thinking the mantle is liquid lava: it is solid rock that flows very slowly.',
        'Believing the continents stay still: they move a few centimeters a year.',
        'Confusing half-life with total life: it is the time it takes for HALF to decay.',
      ],
      consejo: 'For the distance to an earthquake, remember: seconds between P and S times 8 km.',
    },
    atmosfera: {
      intro: 'The air around us, how clouds and rain form, and what decides each place\'s climate and why it is changing.',
      errores: [
        'Confusing weather (today) with climate (the average over decades).',
        'Believing the greenhouse effect is bad in itself: the problem is strengthening it.',
        'Thinking it is warmer at the top of a mountain because it is closer to the Sun: it is cold.',
      ],
      consejo: 'Look at the sky today and name the clouds you see: cumulus, stratus, cirrus or cumulonimbus.',
    },
    mapas: {
      intro: 'The oceans and their currents, how to read a map and its scale, and how water, wind and ice sculpt the landscape.',
      errores: [
        'Confusing latitude (north-south) with longitude (east-west).',
        'Believing a scale with a larger number shows more detail: it is the other way around.',
        'Taking the size of Greenland on a Mercator map as real.',
      ],
      consejo: 'Look up the coordinates of your home on a digital map and check which hemispheres you are in.',
    },
  },
}
