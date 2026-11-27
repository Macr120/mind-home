import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'The human body',
    nutricion: 'Nutrition',
    prevencion: 'Prevention and first aid',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'The body’s systems',
      teoria: [
        'The body is organized in levels: cells, tissues, organs and systems. Each system brings together organs that work as a team: the digestive system breaks down food, the respiratory system exchanges gases, the circulatory system carries blood, the nervous system coordinates and the immune system defends.',
        'Systems don’t work alone: to run, the nervous system sends the order, muscles and bones (the musculoskeletal system) move, the respiratory system takes in more oxygen and the circulatory system delivers it faster to the muscles.',
        'Homeostasis is the inner balance the body keeps: a temperature near 37 °C, water, blood sugar, pressure. When something drifts, the body reacts: sweating when hot or shivering when cold are examples.',
      ],
      ejemplo: {
        enunciado: 'Which systems take part when you eat an apple?',
        pasos: [{ texto: 'The digestive system chews it up, digests it and absorbs its nutrients in the intestine.' }, { texto: 'The circulatory system distributes those nutrients, and the nervous system coordinates chewing and swallowing.' }],
      },
      preguntas: [
        { p: 'What is the correct order of the body’s organization?', o: ['Cells, tissues, organs, systems', 'Organs, cells, systems, tissues', 'Tissues, cells, systems, organs', 'Systems, organs, cells, tissues'], c: 0 },
        { p: 'Which system exchanges oxygen and carbon dioxide?', o: ['The respiratory system', 'The digestive system', 'The nervous system', 'The excretory system'], c: 0 },
        { p: 'Which system defends the body against germs?', o: ['The immune system', 'The skeletal system', 'The digestive system', 'The endocrine system'], c: 0 },
        { p: 'What is homeostasis?', o: ['The inner balance the body keeps', 'A blood disease', 'The growth of bones', 'The digestion of fats'], c: 0 },
        { p: 'Why do we sweat when it is hot?', o: ['To lower the body’s temperature', 'To gain water', 'To digest better', 'To produce energy'], c: 0, x: 'As sweat evaporates, it carries heat away from the skin.' },
        { p: 'Which organ filters the blood and makes urine?', o: ['The kidney', 'The liver', 'The lung', 'The stomach'], c: 0 },
        { p: 'What is the approximate normal body temperature?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'Which system produces hormones, such as insulin?', o: ['The endocrine system', 'The respiratory system', 'The muscular system', 'The lymphatic system'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'The heart and circulation',
      teoria: [
        'The heart is a muscle with four chambers (two atria and two ventricles) that pumps without rest. Arteries carry blood away from the heart; veins bring it back; tiny capillaries handle the exchange with every cell.',
        'There are two circuits: the pulmonary one, which takes blood to the lungs to pick up oxygen, and the systemic one, which delivers it to the whole body. At rest, an adult usually has between 60 and 100 beats per minute.',
        'The pulse is taken at the wrist or neck: count the beats in 15 seconds and multiply by 4. A simple estimate of the maximum heart rate is $220 − age$, useful for gauging exercise intensity.',
      ],
      formula: 'HRmax ≈ 220 − age',
      ejemplo: {
        enunciado: 'You count 18 beats in 15 seconds. What is your pulse?',
        pasos: [{ texto: '15 seconds are a quarter of a minute: multiply by 4.' }, { texto: '$18 · 4 = 72$ beats per minute: normal at rest.' }],
      },
      preguntas: [
        { p: 'How many chambers does the human heart have?', o: ['Four', 'Two', 'Three', 'Six'], c: 0 },
        { p: 'Which vessels carry blood from the heart to the body?', o: ['Arteries', 'Veins', 'Nerves', 'Lymph vessels'], c: 0 },
        { p: 'Where does the exchange of substances with cells happen?', o: ['In the capillaries', 'In the aorta', 'In the atria', 'In the valves'], c: 0 },
        { p: 'What is the pulmonary circulation for?', o: ['So the blood can pick up oxygen', 'To digest food', 'To filter urine', 'To produce hormones'], c: 0 },
        { p: 'What is a normal resting pulse for an adult?', o: ['Between 60 and 100 beats per minute', 'Between 20 and 40', 'Between 150 and 200', 'Over 220'], c: 0 },
        { p: 'Where is the pulse easy to take?', o: ['At the wrist or neck', 'At the knee', 'At the ear', 'At the elbow'], c: 0 },
        { p: 'Using 220 − age, what is the estimated maximum heart rate at 40?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ beats per minute.' },
        { p: 'What helps keep the heart healthy?', o: ['Regular exercise and not smoking', 'Sleeping less', 'Eating more salt', 'Sitting all day'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'The brain and nerves',
      teoria: [
        'The nervous system has a central part (brain and spinal cord) and a peripheral part (the nerves that reach the whole body). Its cells, neurons, communicate with electrical and chemical signals across synapses.',
        'Each area of the brain specializes: the frontal cortex plans and decides, the occipital lobe processes vision, the cerebellum coordinates movement and balance, and the brainstem controls breathing and heartbeat.',
        'Reflexes, like pulling your hand away from something hot, go through the spinal cord without waiting for the brain: that is why they are so fast. Good sleep is key: during sleep the brain consolidates memory and clears out waste.',
      ],
      ejemplo: {
        enunciado: 'You touch a hot pan and pull your hand away before feeling pain. Why?',
        pasos: [{ texto: 'It is a reflex: the signal goes from the nerve to the spinal cord and back to the muscle.' }, { texto: 'The message to the brain, which produces the feeling of pain, arrives a moment later.' }],
      },
      preguntas: [
        { p: 'What makes up the central nervous system?', o: ['The brain and spinal cord', 'The nerves of the arms and legs', 'The heart and vessels', 'The eyes and ears'], c: 0 },
        { p: 'What are the cells that carry nerve impulses called?', o: ['Neurons', 'Red blood cells', 'Bone cells', 'Platelets'], c: 0 },
        { p: 'What is the connection between two neurons called?', o: ['A synapse', 'An artery', 'An alveolus', 'A tendon'], c: 0 },
        { p: 'Which part of the brain coordinates balance?', o: ['The cerebellum', 'The frontal lobe', 'The pituitary gland', 'The thalamus'], c: 0 },
        { p: 'What does the brainstem control?', o: ['Breathing and heartbeat', 'Written language', 'Color vision', 'Smell'], c: 0 },
        { p: 'Why are reflexes so fast?', o: ['Because the signal goes through the spinal cord without waiting for the brain', 'Because they are voluntary', 'Because the stomach controls them', 'Because they travel in the blood'], c: 0 },
        { p: 'Which lobe mainly processes vision?', o: ['The occipital lobe', 'The frontal lobe', 'The temporal lobe', 'The parietal lobe'], c: 0 },
        { p: 'What does the brain do during sleep, among other things?', o: ['Consolidates memory', 'Stops working completely', 'Makes red blood cells', 'Digests dinner'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'Macronutrients',
      teoria: [
        'Macronutrients are what we eat in the largest amounts and they give us energy: carbohydrates (bread, rice, fruit), proteins (meat, eggs, legumes) and fats (oil, nuts). Energy is measured in kilocalories (kcal).',
        'A gram of carbohydrate or protein provides about 4 kcal; a gram of fat, about 9. That is why fatty foods pack a lot of energy into a small volume. Fiber, a type of carbohydrate, provides almost no energy but helps digestion.',
        'Proteins build and repair tissues; carbohydrates are the preferred fuel of the brain and muscles; fats make up membranes and carry vitamins. A balanced diet combines all three, with more vegetables, legumes and whole grains than ultra-processed foods.',
      ],
      formula: 'kcal = 4 · carbohydrates + 4 · protein + 9 · fat',
      ejemplo: {
        enunciado: 'A yogurt has 12 g of carbohydrates, 6 g of protein and 3 g of fat. How many kcal does it provide?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: 'Roughly how many kcal does a gram of fat provide?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Roughly how many kcal does a gram of protein provide?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'What is the main job of proteins?', o: ['To build and repair tissues', 'To color the skin', 'To store water', 'To produce fiber'], c: 0 },
        { p: 'Which of these foods is rich in carbohydrates?', o: ['Rice', 'Oil', 'Egg', 'Butter'], c: 0 },
        { p: 'What does fiber do?', o: ['Helps digestion and gives almost no energy', 'Gives lots of quick energy', 'Provides high-quality protein', 'Provides vitamin D'], c: 0 },
        { p: 'Which of these foods is a good source of plant protein?', o: ['Lentils', 'Sugar', 'Lettuce', 'Water'], c: 0 },
        { p: 'Why are nuts so high in calories?', o: ['Because they are rich in fat', 'Because they contain a lot of water', 'Because they have fiber', 'Because they are salty'], c: 0 },
        { p: 'What is the brain’s preferred fuel?', o: ['Glucose (carbohydrates)', 'Saturated fat', 'Protein', 'Salt'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Weight, BMI and energy balance',
      teoria: [
        'The body mass index relates weight to height: $BMI = weight / height²$ (kg and meters). In adults, 18.5 to 24.9 is considered normal weight; 25 to 29.9, overweight; 30 or more, obesity.',
        'BMI is a quick guide, not a diagnosis: it doesn’t tell muscle from fat, so a muscular athlete can come out high. Waist circumference adds information about abdominal fat, the kind most linked to cardiovascular risk.',
        'Weight changes with energy balance: if you take in more energy than you burn, the body stores it; if you burn more, it uses reserves. Moving every day, sleeping well and eating minimally processed food help more than extreme diets.',
      ],
      formula: 'BMI = weight (kg) / height² (m)',
      ejemplo: {
        enunciado: 'A person weighs 72 kg and is 1.75 m tall. What is their BMI?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: normal weight.' }],
      },
      preguntas: [
        { p: 'What does BMI relate?', o: ['Weight to height', 'Age to pulse', 'Fat to water', 'Height to age'], c: 0 },
        { p: 'In adults, which BMI is considered normal weight?', o: ['18.5 to 24.9', '10 to 15', '30 to 35', 'Over 40'], c: 0 },
        { p: 'A BMI of 27 in an adult indicates…', o: ['Overweight', 'Underweight', 'Normal weight', 'Severe obesity'], c: 0 },
        { p: 'What is one limitation of BMI?', o: ['It doesn’t tell muscle from fat', 'It only works for children', 'It needs a blood test', 'It changes every hour'], c: 0 },
        { p: 'Which measurement tells you about abdominal fat?', o: ['Waist circumference', 'Shoe size', 'Pulse', 'Temperature'], c: 0 },
        { p: 'If you take in more energy than you burn for weeks, you will usually…', o: ['Gain weight', 'Lose weight', 'Always stay the same', 'Grow taller'], c: 0 },
        { p: 'What helps most with a healthy weight in the long run?', o: ['Moving daily and eating minimally processed food', 'Skipping meals', 'Single-food diets', 'Sleeping very little'], c: 0 },
        { p: 'A person weighing 60 kg is 1.60 m tall. What is their approximate BMI?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitamins, minerals and water',
      teoria: [
        'Micronutrients are needed in small amounts but are essential. Vitamins regulate processes: C helps the immune system and iron absorption, D helps fix calcium, A supports vision, B12 helps form red blood cells.',
        'Minerals build structures and regulate functions: calcium, the bones; iron, the hemoglobin that carries oxygen; sodium and potassium, the balance of fluids. Too much salt is linked to high blood pressure.',
        'Water is more than half of body weight. It is lost through breathing, sweating and urinating, and must be replaced; thirst and dark urine warn that you are short. A variety of fruit and vegetables provides almost all micronutrients.',
      ],
      ejemplo: {
        enunciado: 'Why is it a good idea to eat fruit rich in vitamin C with lentils?',
        pasos: [{ texto: 'Lentils provide plant-based iron, which is hard to absorb.' }, { texto: 'Vitamin C improves that absorption.' }],
      },
      preguntas: [
        { p: 'Which vitamin helps fix calcium in the bones?', o: ['D', 'C', 'K', 'B1'], c: 0 },
        { p: 'Which mineral is part of hemoglobin?', o: ['Iron', 'Sodium', 'Iodine', 'Fluoride'], c: 0 },
        { p: 'What is too much salt linked to?', o: ['High blood pressure', 'Short-sightedness', 'Hair loss', 'Lack of sleep'], c: 0 },
        { p: 'Which vitamin is made in the skin with sunlight?', o: ['D', 'A', 'C', 'B12'], c: 0 },
        { p: 'Which sign shows you are short of water?', o: ['Thirst and dark urine', 'Very pale urine', 'More energy', 'Craving sweets'], c: 0 },
        { p: 'Which mineral is key for bones and teeth?', o: ['Calcium', 'Sodium', 'Copper', 'Iron'], c: 0 },
        { p: 'Which vitamin is found mainly in animal foods and forms red blood cells?', o: ['B12', 'C', 'E', 'K'], c: 0 },
        { p: 'Roughly what share of body weight is water?', o: ['More than half', 'About 10 %', 'About 90 %', 'Almost none'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Healthy habits',
      teoria: [
        'Most of our health is decided in everyday life. For adults, the general recommendation is at least 150 minutes of moderate activity a week (such as brisk walking), plus strength exercises twice a week, and moving often instead of sitting for hours.',
        'Sleeping 7 to 9 hours lets the body repair itself and the mind consolidate what it has learned. Regular hours, little screen time before bed and a dark, cool room help you sleep better.',
        'Not smoking, limiting alcohol, looking after your mental health and having regular check-ups (blood pressure, tests, screenings by age) prevent many diseases. Small, steady changes work better than drastic ones.',
      ],
      ejemplo: {
        enunciado: 'You walk briskly for 30 minutes, 5 days a week. Do you meet the activity recommendation?',
        pasos: [{ texto: '$30 · 5 = 150$ minutes of moderate activity a week.' }, { texto: 'Yes: you reach the minimum. Add strength work two days to complete it.' }],
      },
      preguntas: [
        { p: 'How much moderate activity a week is recommended for an adult?', o: ['At least 150 minutes', '10 minutes', '30 minutes', 'Only at weekends'], c: 0 },
        { p: 'How many hours of sleep are recommended for an adult?', o: ['7 to 9', '3 to 4', '11 to 12', 'It doesn’t matter'], c: 0 },
        { p: 'What helps you sleep better?', o: ['Regular hours and little screen time before bed', 'Coffee at night', 'A very bright room', 'A large, very late dinner'], c: 0 },
        { p: 'How often a week are strength exercises recommended?', o: ['At least twice', 'Never', 'Once a month', 'Seven times a day'], c: 0 },
        { p: 'Which of these habits prevents the most disease?', o: ['Not smoking', 'Skipping breakfast', 'Drinking soda', 'Sleeping with the TV on'], c: 0 },
        { p: 'What are regular check-ups for?', o: ['To catch problems early', 'So you don’t need to sleep', 'To replace exercise', 'Nothing'], c: 0 },
        { p: 'What kind of habit change usually lasts longer?', o: ['Small and steady', 'Drastic and overnight', 'Only on holiday', 'One you never track'], c: 0 },
        { p: 'What should you do if you sit for many hours?', o: ['Get up and move often', 'Sit up straighter and stay still', 'Eat more', 'Nothing'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Germs, defenses and vaccines',
      teoria: [
        'Many diseases are caused by germs: bacteria, viruses, fungi and parasites. They spread through the air, contact, contaminated water or food, or bites. Washing your hands is one of the most effective ways to stop infection.',
        'The immune system recognizes invaders and makes antibodies; it also keeps a memory, which is why some diseases don’t come back. Antibiotics work against bacteria, not against viruses such as the common cold.',
        'A vaccine teaches the immune system to recognize a germ without going through the disease. When most people are vaccinated, the germ circulates less and also protects those who cannot be vaccinated (herd immunity). Thanks to vaccination, smallpox was eradicated in 1980.',
      ],
      ejemplo: {
        enunciado: 'Why is it no use taking antibiotics for a cold?',
        pasos: [{ texto: 'A cold is caused by a virus.' }, { texto: 'Antibiotics only work against bacteria; using them when not needed also helps bacteria become resistant.' }],
      },
      preguntas: [
        { p: 'What do antibiotics work against?', o: ['Bacteria', 'Viruses', 'Allergies', 'Pain'], c: 0 },
        { p: 'What does the immune system make to neutralize invaders?', o: ['Antibodies', 'Hormones', 'Digestive enzymes', 'Glucose'], c: 0 },
        { p: 'How does a vaccine work?', o: ['It teaches the defenses to recognize a germ', 'It kills every germ in the body', 'It replaces white blood cells', 'It cures any advanced disease'], c: 0 },
        { p: 'What is herd immunity?', o: ['Everyone is protected when most people are vaccinated', 'A contagious disease', 'A type of antibiotic', 'Vaccinating only adults'], c: 0 },
        { p: 'Which disease was declared eradicated in 1980 thanks to vaccines?', o: ['Smallpox', 'Flu', 'The common cold', 'Chickenpox'], c: 0 },
        { p: 'What is one of the most effective ways to avoid infection?', o: ['Washing your hands', 'Taking antibiotics just in case', 'Sleeping with the window shut', 'Eating spicy food'], c: 0 },
        { p: 'What causes the common cold?', o: ['A virus', 'A bacterium', 'Cold weather by itself', 'A fungus'], c: 0 },
        { p: 'What does the misuse of antibiotics encourage?', o: ['Bacteria becoming resistant', 'Viruses disappearing', 'Bones growing', 'Nothing'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'First aid',
      teoria: [
        'In an emergency, the sequence is Protect, Alert and Help: first make sure there is no danger to you or the victim, call your country’s emergency number and then help as best you know how.',
        'If a person does not respond and is not breathing normally, start cardiopulmonary resuscitation (CPR): compressions in the center of the chest, hard and fast, at 100–120 per minute. If you are trained, alternate 30 compressions with 2 breaths; if not, compressions only. If there is a defibrillator (AED), use it following its instructions.',
        'Other common situations: for bleeding, press on the wound with a clean cloth; for a minor burn, cool water for about 10 to 20 minutes and no ice or home remedies; for choking with coughing, encourage coughing, and if the person cannot breathe, back blows and abdominal thrusts.',
      ],
      formula: 'CPR: 30 compressions + 2 breaths · 100–120 per minute',
      ejemplo: {
        enunciado: 'You find someone lying in the street. What do you do first?',
        pasos: [{ texto: 'Protect: check there is no traffic or other danger.' }, { texto: 'Check whether they respond and breathe, call emergency services and, if they are not breathing normally, start CPR.' }],
      },
      preguntas: [
        { p: 'What is the basic sequence in an emergency?', o: ['Protect, alert and help', 'Help, protect and alert', 'Alert and leave', 'Wait for someone to come'], c: 0 },
        { p: 'At what rate are CPR compressions given?', o: ['100–120 per minute', '20–30 per minute', '200–250 per minute', 'One every 10 seconds'], c: 0 },
        { p: 'When do you start CPR?', o: ['If the person does not respond and is not breathing normally', 'If they have a headache', 'If they have a fever', 'If they are asleep and breathing well'], c: 0 },
        { p: 'What ratio of compressions to breaths is used in adult CPR?', o: ['30 and 2', '5 and 1', '15 and 15', '2 and 30'], c: 0 },
        { p: 'What should you do for a minor burn?', o: ['Cool water for a few minutes', 'Put ice straight on it', 'Spread butter on it', 'Pop the blisters'], c: 0 },
        { p: 'What should you do for a bleeding wound?', o: ['Press on it with a clean cloth', 'Clean it with alcohol and leave it open', 'Put soil on it', 'Ignore it'], c: 0 },
        { p: 'What is an AED for?', o: ['To give a shock that can restore the heart’s rhythm', 'To take a temperature', 'To splint fractures', 'To give oxygen'], c: 0 },
        { p: 'If someone is choking but coughing hard, what do you do?', o: ['Encourage them to keep coughing', 'Give them water right away', 'Lay them on their back', 'Hit them on the chest'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'How the body is organized and how its systems work together: from the heart that pumps to the brain that coordinates.',
      errores: [
        'Thinking of organs separately: almost everything you do puts several systems to work at once.',
        'Mixing up arteries and veins: arteries leave the heart, veins return to it.',
        'Believing the brain decides reflexes: they go through the spinal cord.',
      ],
      consejo: 'Take your pulse at rest and after climbing some stairs: you will see circulation adapt in real time.',
    },
    nutricion: {
      intro: 'What food is made of and what it does in the body: energy, building and regulation, and how it relates to weight.',
      errores: [
        'Forgetting that fat provides more than twice as much energy per gram as carbohydrates or protein.',
        'Treating BMI as a diagnosis: it is a guide that doesn’t tell muscle from fat.',
        'Thinking vitamins give energy: they regulate processes but provide no calories.',
      ],
      consejo: 'Read the label of a food you eat often and work out its kcal with this unit’s formula.',
    },
    prevencion: {
      intro: 'What protects health most: daily habits, defenses and vaccines, and what to do in the first minutes of an emergency. This is general information: if in doubt, ask a professional.',
      errores: [
        'Using antibiotics against viruses like the common cold: they don’t work and they encourage resistance.',
        'Putting ice or home remedies on a burn: the right thing is cool water.',
        'Starting to help without protecting yourself or calling emergency services first.',
      ],
      consejo: 'Look for an in-person first aid and CPR course: practicing on a mannequin can’t be replaced by theory.',
    },
  },
}
