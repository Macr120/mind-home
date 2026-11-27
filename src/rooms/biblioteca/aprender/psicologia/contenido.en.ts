import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'The mind: attention and memory',
    desarrollo: 'Development and personality',
    bienestar: 'Emotions and mental health',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Perception and attention',
      teoria: [
        'Perceiving is not recording reality like a camera: the brain interprets what reaches the senses using what it already knows. That is why optical illusions exist and why two people can see the same thing differently.',
        'Attention is limited: we choose what to process and leave out almost everything else. In the famous invisible gorilla experiment, half of those counting basketball passes did not see a person in a gorilla suit walk across the scene (inattentional blindness).',
        'Doing several things at once («multitasking») is really jumping from one to another, and every jump costs time and errors. To focus, cut distractions and work in blocks of a single task.',
      ],
      ejemplo: {
        enunciado: 'Why is texting while driving dangerous, even if it is «only a few seconds»?',
        pasos: [{ texto: 'Attention is limited: while you read or type, you stop processing much of what is happening on the road.' }, { texto: 'Switching back to driving costs extra reaction time, just when you may need to brake.' }],
      },
      preguntas: [
        { p: 'What does an optical illusion show?', o: ['That the brain interprets what we see', 'That our eyes are faulty', 'That light is colored', 'That memory is perfect'], c: 0 },
        { p: 'What did the «invisible gorilla» experiment show?', o: ['We can miss something obvious if our attention is elsewhere', 'Gorillas are hard to see', 'Vision improves with practice', 'Everyone sees the same thing'], c: 0 },
        { p: 'What really happens when we «multitask»?', o: ['We jump between tasks, at a cost in time and errors', 'We do two things at once at no cost', 'Concentration increases', 'Memory doubles'], c: 0 },
        { p: 'Attention is…', o: ['A limited resource', 'Infinite', 'The same at every moment', 'The same as memory'], c: 0 },
        { p: 'What helps you concentrate?', o: ['Cutting distractions and doing one task at a time', 'Having many tabs open', 'Checking your phone every minute', 'Sleeping less'], c: 0 },
        { p: 'Perceiving is…', o: ['Interpreting information from the senses', 'Recording reality exactly', 'Remembering the past', 'Imagining the future'], c: 0 },
        { p: 'What is it called when you fail to notice something visible because your attention is elsewhere?', o: ['Inattentional blindness', 'Color blindness', 'Short-sightedness', 'Amnesia'], c: 0 },
        { p: 'Why can two people perceive the same scene differently?', o: ['Because each brain interprets it with its own experience', 'Because one of them is lying', 'Because the light changes color', 'Because only one has good eyesight'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'How memory works',
      teoria: [
        'Memory has three steps: encoding (getting the information in), storage (keeping it) and retrieval (bringing it out when needed). A failure at any of the three feels like «forgetting».',
        'Working memory holds very few things at once, about 4 to 7, for seconds: that is why a long phone number is hard to remember and grouping it into chunks helps. Long-term memory, by contrast, is huge and lasts for years.',
        'Hermann Ebbinghaus described the forgetting curve: what you have just learned fades very quickly at first if you do not review it. Remembering is not playing back a recording: we reconstruct, which is why memories can change or even be false.',
      ],
      ejemplo: {
        enunciado: 'Why is 55 123 4567 easier to remember than 551234567?',
        pasos: [{ texto: 'Working memory holds few items at once.' }, { texto: 'Grouping turns nine digits into three «chunks», which fit better.' }],
      },
      preguntas: [
        { p: 'What are the three steps of memory?', o: ['Encoding, storage and retrieval', 'Seeing, hearing and touching', 'Reading, writing and counting', 'Sleeping, dreaming and waking'], c: 0 },
        { p: 'Roughly how many items does working memory hold?', o: ['About 4 to 7', 'About 100', 'Just one', 'Infinitely many'], c: 0 },
        { p: 'What does Ebbinghaus’s forgetting curve describe?', o: ['We forget new things very quickly if we do not review them', 'We never forget anything', 'We remember better over the years', 'Forgetting is linear'], c: 0 },
        { p: 'Why does grouping a number into chunks help?', o: ['It reduces the items you have to hold', 'It makes it longer', 'It changes the digits', 'It activates vision'], c: 0 },
        { p: 'Remembering something is…', o: ['Reconstructing it, and it can change', 'Playing back an exact recording', 'Impossible after a year', 'The same as perceiving'], c: 0 },
        { p: 'What is the memory that lasts for years and has a huge capacity called?', o: ['Long-term memory', 'Working memory', 'Sensory memory', 'RAM'], c: 0 },
        { p: 'Can false memories exist?', o: ['Yes, because memory reconstructs', 'No, memory is exact', 'Only in dreams', 'Only in children'], c: 0 },
        { p: 'If you cannot recall a name you know, which step is failing?', o: ['Retrieval', 'Encoding', 'Perception', 'Attention'], c: 0, x: 'The information is stored but you cannot get it out: the classic «it’s on the tip of my tongue».' },
      ],
    },
    'psi-aprender': {
      titulo: 'How to learn better',
      teoria: [
        'Rereading and highlighting give a feeling of mastery but help little. What works best is retrieval practice: closing the book and trying to remember, or answering questions, as in these rounds.',
        'Spaced repetition uses the forgetting curve: reviewing just as you begin to forget, with ever longer intervals (1 day, 2, 4, 8…), fixes what you learned with less total effort. That is what this app’s «Today’s review» does.',
        'It also helps to interleave topics instead of studying one in a long stretch, to explain what you learned in your own words and to sleep well: memory is consolidated during sleep. Getting things wrong while practicing is not failure: it is part of learning.',
      ],
      formula: 'review n = 1 + 2 + 4 + … (n intervals)',
      ejemplo: {
        enunciado: 'You study today and review with intervals that double: 1, 2, 4 days. On which day does the third review fall?',
        pasos: [{ texto: 'Add up the intervals: $1 + 2 + 4$.' }, { texto: 'The third review falls $7$ days after studying.' }],
      },
      preguntas: [
        { p: 'Which study technique has been shown to work best?', o: ['Retrieval practice', 'Rereading many times', 'Highlighting everything', 'Copying out the text'], c: 0 },
        { p: 'What is spaced repetition?', o: ['Reviewing at ever longer intervals', 'Studying everything the night before', 'Reviewing every hour', 'Never reviewing'], c: 0 },
        { p: 'Why does rereading give a false sense of mastery?', o: ['Because recognizing is not the same as recalling', 'Because it tires your eyes', 'Because the text changes', 'Because it is very slow'], c: 0 },
        { p: 'What does good sleep do for learning?', o: ['It consolidates memory', 'It erases what you learned', 'Nothing', 'Only physical rest'], c: 0 },
        { p: 'What is interleaving when you study?', o: ['Mixing topics or types of problem', 'Studying one topic a week', 'Studying with music', 'Taking notes by hand'], c: 0 },
        { p: 'What role do mistakes play when practicing?', o: ['They are part of learning', 'They prove you are no good', 'They must always be avoided', 'They do not matter at all'], c: 0 },
        { p: 'With intervals of 1, 2 and 4 days, when does the third review fall?', o: ['After 7 days', 'After 4 days', 'After 3 days', 'After 8 days'], c: 0 },
        { p: 'What helps you understand and retain a topic?', o: ['Explaining it in your own words', 'Memorizing it without understanding', 'Reading it quietly once', 'Glancing at it'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'Development in childhood',
      teoria: [
        'Jean Piaget proposed that children build their thinking in stages: sensorimotor (0–2 years, learning through the senses and movement), preoperational (2–7, language and symbolic play), concrete operational (7–11, logic with real objects) and formal operational (from 12, abstract thinking).',
        'A milestone of the first stage is object permanence: understanding that something still exists when it cannot be seen. Lev Vygotsky stressed the role of others: with the right help, a child achieves what they could not yet do alone (the zone of proximal development).',
        'Attachment, the bond with caregivers, gives a child a secure base from which to explore. Play is not wasted time: it is how children rehearse physical, social and language skills.',
      ],
      ejemplo: {
        enunciado: 'A 5-month-old baby stops looking for a toy when you cover it with a blanket. What does that show?',
        pasos: [{ texto: 'The baby has not yet developed object permanence.' }, { texto: 'Toward the end of the first year, they will start lifting the blanket to look for it.' }],
      },
      preguntas: [
        { p: 'Who proposed the stages of cognitive development?', o: ['Jean Piaget', 'Sigmund Freud', 'Ivan Pavlov', 'Carl Rogers'], c: 0 },
        { p: 'What is object permanence?', o: ['Understanding that something exists even when unseen', 'Remembering every toy', 'Never letting go of objects', 'Knowing how to count objects'], c: 0 },
        { p: 'In which stage does abstract thinking appear, according to Piaget?', o: ['Formal operational', 'Sensorimotor', 'Preoperational', 'Concrete operational'], c: 0 },
        { p: 'What is Vygotsky’s zone of proximal development?', o: ['What a child can do with help but not yet alone', 'The part of the brain that grows', 'The age to start school', 'The place where they play'], c: 0 },
        { p: 'What does secure attachment provide?', o: ['A secure base from which to explore', 'Dependence forever', 'Fear of strangers', 'Nothing important'], c: 0 },
        { p: 'What is play for in childhood?', o: ['Rehearsing physical, social and language skills', 'Only entertainment', 'Wasting time', 'Replacing sleep'], c: 0 },
        { p: 'What characterizes the sensorimotor stage (0–2 years)?', o: ['Learning through the senses and movement', 'Reasoning with hypotheses', 'Reading and writing', 'Doing arithmetic'], c: 0 },
        { p: 'What did Vygotsky emphasize in development?', o: ['The role of others and culture', 'Only genetics', 'Only nutrition', 'Birth order'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'Personality',
      teoria: [
        'Personality is a person’s fairly stable pattern of thinking, feeling and acting. The model most used in research is the «Big Five»: openness to experience, conscientiousness, extraversion, agreeableness and neuroticism (emotional instability).',
        'Each trait is a continuum, not a box: almost all of us are somewhere in the middle. Personality comes from a mix of genetics and experience, and although it is fairly stable, it changes gradually over a lifetime.',
        'Popular tests that sort you into closed «types» have little scientific basis. And context matters: someone reserved at a party can be very talkative with friends.',
      ],
      ejemplo: {
        enunciado: 'A person loves trying new food, traveling and art. Which trait do they score high on?',
        pasos: [{ texto: 'They are drawn to what is new and different.' }, { texto: 'That is openness to experience, one of the Big Five.' }],
      },
      preguntas: [
        { p: 'Which personality model is most used in research?', o: ['The Big Five', 'The signs of the zodiac', 'The four humors', 'Blood types'], c: 0 },
        { p: 'Which of these is NOT one of the Big Five?', o: ['Intelligence', 'Extraversion', 'Agreeableness', 'Conscientiousness'], c: 0 },
        { p: 'What does neuroticism measure?', o: ['A tendency toward emotional instability', 'Intelligence', 'Physical strength', 'Creativity'], c: 0 },
        { p: 'Personality traits are…', o: ['Continuous: almost all of us are somewhere in the middle', 'Closed boxes', 'The same in everyone', 'Impossible to measure'], c: 0 },
        { p: 'Where does personality come from?', o: ['A mix of genetics and experience', 'Only genetics', 'Only upbringing', 'The month you were born'], c: 0 },
        { p: 'Does personality change over the years?', o: ['Yes, gradually', 'Never', 'Every week', 'Only in childhood'], c: 0 },
        { p: 'Someone organized, punctual and steady scores high on…', o: ['Conscientiousness', 'Neuroticism', 'Extraversion', 'Openness'], c: 0 },
        { p: 'How much scientific basis do tests that sort people into closed «types» have?', o: ['Little', 'Complete', 'As much as a blood test', 'No different from the Big Five'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'The mind in a group',
      teoria: [
        'Social psychology studies how others influence what we think and do. In Solomon Asch’s experiments, many people gave a clearly wrong answer about the length of some lines just because the group gave it (conformity).',
        'In the 1960s, Stanley Milgram showed that many people obeyed orders from an authority even when they believed they were harming someone. The bystander effect explains that the more people witness an emergency, the less likely anyone is to help: each waits for someone else to act.',
        'Our thinking has shortcuts with biases: confirmation bias makes us look for what confirms what we already believe, and the attribution error leads us to blame other people’s character and our own circumstances. Knowing them helps correct them.',
      ],
      ejemplo: {
        enunciado: 'Someone faints on a crowded street and nobody goes over. What explains it and what should you do?',
        pasos: [{ texto: 'It is the bystander effect: responsibility is spread among many.' }, { texto: 'To break it, act and ask a specific person for help: «You, in the blue shirt, call emergency services».' }],
      },
      preguntas: [
        { p: 'What did Asch’s experiments show?', o: ['Group pressure can make us give a wrong answer', 'Eyesight fails in groups', 'Lines are deceptive', 'People always tell the truth'], c: 0 },
        { p: 'What did Milgram study?', o: ['Obedience to authority', 'Children’s memory', 'Dreams', 'Color perception'], c: 0 },
        { p: 'What is the bystander effect?', o: ['The more witnesses, the less likely anyone helps', 'Seeing better in a group', 'Applauding at the theater', 'Imitating actors'], c: 0 },
        { p: 'What is confirmation bias?', o: ['Looking for what confirms what we already believe', 'Confirming a doctor’s appointment', 'Doubting everything', 'Remembering everything exactly'], c: 0 },
        { p: 'What is conformity?', o: ['Adjusting what we do or say to the group', 'Being in a good mood', 'Always disagreeing', 'Signing a contract'], c: 0 },
        { p: 'How do you break the bystander effect in an emergency?', o: ['Give instructions to a specific person', 'Wait for someone else to act', 'Film it on your phone', 'Leave quickly'], c: 0 },
        { p: 'The attribution error leads us to…', o: ['Blame others’ character and our own circumstances', 'Always blame ourselves', 'Never judge', 'Remember dates wrongly'], c: 0 },
        { p: 'What is knowing about biases good for?', o: ['Spotting and correcting them', 'Removing them completely', 'Nothing', 'Manipulating everyone'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Emotions',
      teoria: [
        'Emotions are quick reactions that prepare the body to act: fear to flee or protect yourself, anger to defend boundaries, sadness to seek support and accept a loss, joy to draw near to what is good for us. They all serve a purpose.',
        'Paul Ekman found basic emotions (joy, sadness, fear, anger, disgust and surprise) whose facial expressions are recognized across very different cultures. An emotion includes changes in the body (pulse, breathing), a way of thinking and an urge to do something.',
        'Regulating an emotion is not suppressing it: it is naming it, understanding what triggers it and choosing what to do with it. Slow breathing, changing how you see the situation (reappraisal) and talking to someone are strategies that work.',
      ],
      ejemplo: {
        enunciado: 'You get very angry because a friend arrived late. How could you regulate that anger?',
        pasos: [{ texto: 'Name it and breathe slowly: lowering the arousal helps you think.' }, { texto: 'Reappraise (could they have had a problem?) and then calmly tell them how you felt.' }],
      },
      preguntas: [
        { p: 'What are emotions for?', o: ['They prepare body and mind to act', 'Nothing', 'Just to annoy us', 'To sleep better'], c: 0 },
        { p: 'Which of these is a basic emotion according to Ekman?', o: ['Disgust', 'Nostalgia', 'National pride', 'Boredom'], c: 0 },
        { p: 'What did Ekman find about facial expressions?', o: ['Some are recognized across very different cultures', 'Each country has different faces', 'Nobody recognizes others’ emotions', 'Only adults recognize them'], c: 0 },
        { p: 'Regulating an emotion means…', o: ['Naming it, understanding it and choosing what to do', 'Always suppressing it', 'Letting it decide for you', 'Pretending it does not exist'], c: 0 },
        { p: 'What purpose does sadness serve?', o: ['Seeking support and accepting a loss', 'None', 'Attacking others', 'Fleeing danger'], c: 0 },
        { p: 'What is reappraising a situation?', o: ['Seeing it from another angle to change how you feel', 'Forgetting it', 'Telling everyone', 'Exaggerating it'], c: 0 },
        { p: 'What helps calm a very intense emotion?', o: ['Breathing slowly', 'Shouting louder', 'Making quick decisions', 'Holding your breath'], c: 0 },
        { p: 'What does an emotion include?', o: ['Changes in the body, in thinking and an urge to act', 'Only a thought', 'Only a gesture', 'Only a memory'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Stress and anxiety',
      teoria: [
        'Stress is the body’s response to a demand: adrenaline and cortisol rise, the heart speeds up and the mind goes on alert. In short doses it helps you perform; when it is intense and lasts long, it wears down sleep, mood, digestion and immunity.',
        'Anxiety is worry or anticipatory fear about something that might happen. Feeling it sometimes is normal; it becomes a problem when it is out of proportion, lasts for weeks and interferes with daily life.',
        'What helps most: sleeping well, exercising, slow breathing, breaking problems into small steps, talking to someone you trust and limiting coffee and screens. Always avoiding what scares you brings relief for a moment but makes anxiety grow in the long run.',
      ],
      ejemplo: {
        enunciado: 'You have an exam in a week and cannot sleep for thinking about it. What could you do?',
        pasos: [{ texto: 'Turn the worry into a plan: split the material into parts and assign one to each day.' }, { texto: 'Look after sleep and exercise, and practice slow breathing before bed.' }],
      },
      preguntas: [
        { p: 'Which hormones rise with stress?', o: ['Adrenaline and cortisol', 'Insulin and melatonin', 'Vitamin D', 'None'], c: 0 },
        { p: 'Is stress always bad?', o: ['No: in short doses it helps you perform', 'Yes, always', 'Only in the morning', 'Only in children'], c: 0 },
        { p: 'What is anxiety?', o: ['Worry or anticipatory fear about something that might happen', 'A kind of allergy', 'A lack of vitamins', 'A joyful emotion'], c: 0 },
        { p: 'When does anxiety become a problem?', o: ['When it is out of proportion, lasting and interferes with life', 'When it appears once', 'Never', 'When it is cold'], c: 0 },
        { p: 'What is the effect of always avoiding what scares you?', o: ['Relief for a moment, but more anxiety in the long run', 'It cures anxiety', 'No effect', 'Better sleep'], c: 0 },
        { p: 'What helps manage stress?', o: ['Sleeping well, exercising and breaking problems down', 'Drinking more coffee', 'Cutting yourself off from everyone', 'Working without a break'], c: 0 },
        { p: 'What can chronic stress wear down?', o: ['Sleep, mood and immunity', 'Only your hair', 'Nothing', 'Only eyesight'], c: 0 },
        { p: 'How can you turn a worry into something useful?', o: ['Turn it into a plan of small steps', 'Mull it over all night', 'Ignore the problem', 'Wait for it to sort itself out'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Mental health and asking for help',
      teoria: [
        'Mental health is part of health: it is not just not having a disorder, but being able to cope with stress, work, relate to others and enjoy life. Over a lifetime, one in four people has some mental health problem; depression and anxiety disorders are the most common.',
        'Depression is not «feeling sad one day»: it is low mood or loss of interest lasting weeks, with changes in sleep, appetite and energy. It can be treated: psychotherapy (such as cognitive behavioral therapy) and, in some cases, medication prescribed by a professional.',
        'Asking for help is a sign of strength, not weakness. If someone talks about hurting themselves or not wanting to live, take it seriously: listen without judging, do not leave them alone and seek professional help or your country’s emergency number. If you are the one who feels this way, tell someone you trust today.',
      ],
      ejemplo: {
        enunciado: 'A friend has had no energy for anything for weeks, sleeps badly and has dropped her hobbies. What can you do?',
        pasos: [{ texto: 'Tell her what you have noticed, kindly, and listen without judging or lecturing.' }, { texto: 'Encourage her to talk to a professional and offer to go with her to seek help.' }],
      },
      preguntas: [
        { p: 'What is mental health?', o: ['Being able to cope with stress, relate to others and enjoy life, not just having no disorder', 'Never crying', 'Always being happy', 'Having a great memory'], c: 0 },
        { p: 'What are the most common mental health problems?', o: ['Depression and anxiety disorders', 'Total amnesia', 'Fears of colors', 'None is common'], c: 0 },
        { p: 'What sets depression apart from a sad day?', o: ['It lasts weeks and affects sleep, appetite and energy', 'Nothing, they are the same', 'It only lasts an hour', 'It always shows on your face'], c: 0 },
        { p: 'Can depression be treated?', o: ['Yes: psychotherapy and sometimes medication', 'No, never', 'Only with willpower', 'Only with a holiday'], c: 0 },
        { p: 'What should you do if someone says they want to hurt themselves?', o: ['Take it seriously, do not leave them alone and seek professional help', 'Change the subject', 'Assume they are exaggerating', 'Keep it secret'], c: 0 },
        { p: 'Asking for psychological help is…', o: ['An act of strength and self-care', 'A sign of weakness', 'Only for extreme cases', 'Useless'], c: 0 },
        { p: 'How can you support someone who is struggling?', o: ['Listen without judging and encourage them to seek help', 'Tell them it is not a big deal', 'Give lots of advice without listening', 'Avoid them'], c: 0 },
        { p: 'Roughly how many people have a mental health problem at some point in life?', o: ['One in four', 'One in a thousand', 'Nobody', 'Everyone, always'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'How we perceive, pay attention and remember, and how to use that to learn better: the most useful psychology for studying.',
      errores: [
        'Believing we see reality as it is: the brain interprets what it perceives.',
        'Relying on rereading and highlighting: practicing recall works much better.',
        'Thinking memory records like a camera: it reconstructs, and it can be wrong.',
      ],
      consejo: 'When you finish a lesson, close the theory and try to explain it out loud: that is retrieval practice.',
    },
    desarrollo: {
      intro: 'How thinking is built in childhood, what personality is and how other people influence us.',
      errores: [
        'Seeing personality traits as boxes: they are continuous and change gradually.',
        'Believing you would not be swayed by the group: experiments show otherwise.',
        'Thinking children’s play is wasted time: it is how children learn.',
      ],
      consejo: 'Next time you judge someone, ask yourself what circumstances might explain what they did.',
    },
    bienestar: {
      intro: 'What emotions, stress and anxiety are, how to handle them and when to ask for help. This is general information: it does not replace care from a professional.',
      errores: [
        'Confusing regulating an emotion with suppressing it.',
        'Always avoiding what scares you: it brings relief for a while, but anxiety grows.',
        'Thinking asking for help is for the weak: it is a way of looking after yourself.',
      ],
      consejo: 'If you or someone close to you is having a hard time, talking about it today with someone you trust or a professional is the first step.',
    },
  },
}
