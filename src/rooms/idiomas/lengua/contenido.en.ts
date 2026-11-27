import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'Words and sentences',
    literatura: 'Literature',
    comunicacion: 'Communication and argument',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'Parts of speech',
      teoria: [
        'Words fall into classes, or parts of speech, according to the job they do in a sentence. A noun names a person, thing or idea (dog, city, joy); a verb expresses an action, state or process (run, be, grow); an adjective describes a noun (tall, red, kind).',
        'An adverb modifies a verb, an adjective or another adverb, and usually tells you how, when, where or how much (quickly, yesterday, here, very). A pronoun stands in for a noun so you don\'t have to repeat it (she, we, this).',
        'Prepositions (in, with, of) and conjunctions (and, but, because) link words and clauses. The same word can change class depending on how it\'s used: in “Swimming is fun”, a verb form works as a noun.',
      ],
      ejemplo: {
        enunciado: 'In “The curious girl quickly read a book”, what part of speech is each word?',
        pasos: [
          { texto: '“girl” and “book” are nouns; “curious” is an adjective describing the girl.' },
          { texto: '“read” is the verb and “quickly” an adverb of manner; “the” and “a” are articles (determiners).' },
        ],
      },
      preguntas: [
        { p: 'Which part of speech names people, things or ideas?', o: ['The noun', 'The verb', 'The adverb', 'The preposition'], c: 0 },
        { p: 'What does a verb express?', o: ['Actions, states or processes', 'What an object is like', 'An exact place', 'The link between two clauses'], c: 0 },
        { p: 'In “a huge house”, what is “huge”?', o: ['An adjective', 'A verb', 'A pronoun', 'A conjunction'], c: 0 },
        { p: 'What does a pronoun do?', o: ['It stands in for a noun', 'It describes an action', 'It joins two clauses', 'It gives an exact quantity'], c: 0 },
        { p: 'In “she runs very fast”, what is “very”?', o: ['An adverb', 'A noun', 'An adjective', 'A verb'], c: 0, x: '“very” modifies another adverb (“fast”), and only an adverb can do that.' },
        { p: 'What are conjunctions like “and”, “but” or “because” for?', o: ['Linking words or clauses', 'Naming objects', 'Expressing actions', 'Showing a place'], c: 0 },
        { p: 'Which of these words is an abstract noun?', o: ['Joy', 'Table', 'Run', 'Blue'], c: 0, x: 'It names an idea or a feeling, something you can\'t touch.' },
        { p: 'Can a word change class depending on how it\'s used?', o: ['Yes, for example a verb form working as a noun', 'No, never', 'Only in poetry', 'Only numbers can'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'The sentence: subject and predicate',
      teoria: [
        'A sentence is the smallest unit that expresses a complete thought. Most have two parts: the subject, who or what the sentence is about, and the predicate, what is said about it. The heart of the predicate is the verb, and the subject agrees with it in number and person (“she walks”, “they walk”).',
        'The predicate is completed by other elements: the direct object receives the action (“I bought bread”), the indirect object shows who it is for or directed at (“I gave Ana a book”) and adverbials tell you when, where, how or why (“yesterday”, “at home”).',
        'A simple sentence has one finite verb; a compound or complex sentence has two or more, joined by conjunctions or punctuation. Languages such as Spanish or Italian can leave the subject out because the verb ending shows it. English normally can\'t: the main exception is commands, where “you” is understood (“Close the door!”).',
      ],
      ejemplo: {
        enunciado: 'Analyse: “My brother sent his grandmother a letter on Monday.”',
        pasos: [
          { texto: 'Subject: “My brother”. Predicate: everything else, with the verb “sent” at its heart.' },
          { texto: 'Direct object: “a letter”; indirect object: “his grandmother”; adverbial of time: “on Monday”.' },
        ],
      },
      preguntas: [
        { p: 'What is the subject of a sentence?', o: ['Who or what the sentence is about', 'What is said about the subject', 'Where the action happens', 'The verb tense'], c: 0 },
        { p: 'What is the heart of the predicate?', o: ['The verb', 'The noun', 'The adjective', 'The article'], c: 0 },
        { p: 'In “I bought bread”, what role does “bread” play?', o: ['Direct object', 'Subject', 'Indirect object', 'Adverbial of place'], c: 0 },
        { p: 'What do adverbials tell you?', o: ['When, where, how or why', 'Who does the action', 'What receives the action', 'The gender of a word'], c: 0 },
        { p: 'In “I gave Luis a present”, what is “Luis”?', o: ['Indirect object', 'Direct object', 'Subject', 'Subject complement'], c: 0 },
        { p: 'How many finite verbs does a simple sentence have?', o: ['One', 'None', 'Two', 'Three or more'], c: 0 },
        { p: 'In “Close the door!”, where is the subject?', o: ['It\'s understood: “you”', 'It\'s “door”', 'It isn\'t a sentence', 'It\'s “close”'], c: 0 },
        { p: 'The subject and the verb agree in…', o: ['Number and person', 'Colour and size', 'Time and place', 'Length'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'What words mean',
      teoria: [
        'Semantics is the study of meaning. Synonyms mean the same or nearly the same (begin, start); antonyms mean the opposite (cold, hot). A polysemous word has several related meanings (the “head” of your body and the “head” of a company), while homonyms sound or look the same but are unrelated (a “bat” that flies and a cricket “bat”).',
        'Denotation is a word\'s literal meaning; connotation is what it suggests or brings to mind. “House” and “home” denote almost the same thing, but “home” connotes warmth and family.',
        'Pragmatics studies meaning in context. “Do you have the time?” isn\'t asking whether you own a watch: it\'s asking what time it is. Irony says the opposite of what you mean, and you only get it from the context and the tone.',
      ],
      ejemplo: {
        enunciado: 'Someone walks in soaking wet and says: “What a lovely day!” What do they mean?',
        pasos: [
          { texto: 'Literally they\'re praising the day, but the context (they\'re drenched) contradicts it.' },
          { texto: 'It\'s irony: they mean the day is awful. Pragmatics explains this, not the dictionary.' },
        ],
      },
      preguntas: [
        { p: 'What are synonyms?', o: ['Words with the same or a similar meaning', 'Words with opposite meanings', 'Words that sound the same', 'Words from another language'], c: 0 },
        { p: 'What is an antonym of “open”?', o: ['Close', 'Unlock', 'Begin', 'Break'], c: 0 },
        { p: 'A word with several related meanings is…', o: ['Polysemous', 'A synonym', 'An antonym', 'A loanword'], c: 0 },
        { p: 'What is connotation?', o: ['What a word suggests or brings to mind', 'Its dictionary meaning', 'How many letters it has', 'Its historical origin'], c: 0 },
        { p: 'What does pragmatics study?', o: ['Meaning in context', 'The sounds of a language', 'Word order', 'Spelling'], c: 0 },
        { p: 'When someone asks “Can you pass the salt?”, what do they expect?', o: ['That you pass the salt, not that you answer “yes, I can”', 'That you explain what salt is', 'That you say whether you like salt', 'Nothing'], c: 0, x: 'It\'s a request shaped like a question: the context gives it its meaning.' },
        { p: 'Saying the opposite of what you mean, so that people get it, is…', o: ['Irony', 'Synonymy', 'Definition', 'Translation'], c: 0 },
        { p: '“House” and “home” differ mainly in their…', o: ['Connotation', 'Denotation', 'Part of speech', 'Number'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'Literary genres',
      teoria: [
        'Literature has traditionally been divided into three main genres. Narrative tells a story through a narrator (novel, short story, epic); lyric poetry expresses feelings and emotions, almost always in verse (poem, ode, sonnet); and drama presents a story through the characters\' dialogue, to be performed on stage.',
        'Today the essay is often added: a prose text in which the author reflects on a subject in a personal style. Verse is arranged in lines with rhythm and sometimes rhyme; prose runs across the full line.',
        'Every story has a narrator, who is not the author. The narrator can tell it in the first person, as the main character or a witness, or in the third person; an omniscient narrator knows everything, even what the characters are thinking. The order of events can be shuffled with flashbacks (analepsis) or flash-forwards.',
      ],
      ejemplo: {
        enunciado: 'A text begins: “That morning I had no idea my life was about to change.” What genre is it, and what kind of narrator?',
        pasos: [
          { texto: 'It tells a story, so it\'s narrative.' },
          { texto: 'It uses “I” and the teller lives through the events: a first-person narrator who is the main character.' },
        ],
      },
      preguntas: [
        { p: 'Which genre mainly expresses feelings, often in verse?', o: ['Lyric poetry', 'Narrative', 'Drama', 'Journalism'], c: 0 },
        { p: 'Which genre is meant to be performed?', o: ['Drama', 'Lyric poetry', 'The essay', 'The novel'], c: 0 },
        { p: 'Novels and short stories belong to…', o: ['Narrative', 'Lyric poetry', 'Drama', 'Oratory'], c: 0 },
        { p: 'What is an essay?', o: ['A prose text that reflects on a subject', 'A fourteen-line poem', 'A short play', 'A news report'], c: 0 },
        { p: 'Is the narrator the same as the author?', o: ['No, it\'s a voice the author creates', 'Yes, always', 'Only in novels', 'Only in the first person'], c: 0 },
        { p: 'What does an omniscient narrator know?', o: ['Everything, even what the characters are thinking', 'Only what they see', 'Nothing about the ending', 'Only their own life'], c: 0 },
        { p: 'What is analepsis?', o: ['A jump back in the story\'s timeline', 'A rhyme', 'A kind of play', 'The ending of a story'], c: 0 },
        { p: 'What sets verse apart from prose?', o: ['It\'s arranged in lines with rhythm', 'It\'s always longer', 'It has no words', 'It\'s only used in the news'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Figures of speech',
      teoria: [
        'Figures of speech (or rhetorical devices) use language in special ways to make it more beautiful or more expressive. A simile compares two things using a linking word (“your eyes are like the sea”); a metaphor identifies them without one (“your eyes are the sea”).',
        'Personification gives human qualities to things or animals (“the wind whispered”); hyperbole exaggerates (“I\'ve told you a thousand times”); anaphora repeats words at the start of several lines or sentences for rhythm and emphasis.',
        'Alliteration repeats sounds; antithesis sets opposing ideas against each other (“Love is so short, forgetting is so long”). They aren\'t just for poetry: you\'ll find them in advertising, speeches and everyday conversation.',
      ],
      ejemplo: {
        enunciado: 'What figure of speech is in “The city slept under the rain”?',
        pasos: [
          { texto: 'Sleeping is something living beings do, not cities.' },
          { texto: 'A human action is given to a thing: it\'s personification.' },
        ],
      },
      preguntas: [
        { p: '“Your teeth are pearls” is…', o: ['A metaphor', 'A simile', 'Hyperbole', 'Anaphora'], c: 0 },
        { p: '“As quick as lightning” is…', o: ['A simile', 'A metaphor', 'Personification', 'Antithesis'], c: 0, x: 'It uses the linking word “as”: it compares without identifying.' },
        { p: '“The sun smiled down on us” is…', o: ['Personification', 'Hyperbole', 'Alliteration', 'A simile'], c: 0 },
        { p: '“I\'m starving to death” is…', o: ['Hyperbole', 'A metaphor', 'Anaphora', 'Antithesis'], c: 0 },
        { p: 'Repeating words at the start of several lines is…', o: ['Anaphora', 'Hyperbole', 'Simile', 'Irony'], c: 0 },
        { p: 'What is antithesis?', o: ['Setting opposing ideas against each other', 'Exaggerating', 'Repeating sounds', 'Comparing with “like”'], c: 0 },
        { p: 'Repeating sounds for effect is called…', o: ['Alliteration', 'Metaphor', 'Personification', 'Analepsis'], c: 0 },
        { p: 'Where do you find figures of speech?', o: ['In poetry, advertising and everyday speech', 'Only in ancient poetry', 'Only in dictionaries', 'Only in plays'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Great works of literature',
      teoria: [
        'The oldest written literature that survives is the Epic of Gilgamesh, from Mesopotamia. In ancient Greece, the Iliad and the Odyssey, attributed to Homer, set the model for epic poetry. In Japan, around the year 1000, Murasaki Shikibu wrote The Tale of Genji, often called the first novel.',
        'In the Middle Ages, Dante wrote the Divine Comedy, a journey through Hell, Purgatory and Paradise. In the early 17th century, Cervantes published Don Quixote, the foundation of the modern novel, and Shakespeare wrote tragedies such as Hamlet.',
        'The 19th century brought the great realist novel (Jane Austen, Tolstoy, Dostoevsky), and the 20th renewed it with new techniques: stream of consciousness, or the magical realism of Gabriel García Márquez\'s One Hundred Years of Solitude. Reading translations opens up the literature of the whole world.',
      ],
      ejemplo: {
        enunciado: 'Why is Don Quixote said to launch the modern novel?',
        pasos: [
          { texto: 'It mixes a parody of chivalric romances with complex characters who change over the course of the book.' },
          { texto: 'It plays with the very act of storytelling and with different points of view, something later novels would take up.' },
        ],
      },
      preguntas: [
        { p: 'What is the oldest surviving work of literature?', o: ['The Epic of Gilgamesh', 'The Iliad', 'Don Quixote', 'Hamlet'], c: 0 },
        { p: 'Who are the Iliad and the Odyssey attributed to?', o: ['Homer', 'Dante', 'Cervantes', 'Tolstoy'], c: 0 },
        { p: 'Who wrote The Tale of Genji?', o: ['Murasaki Shikibu', 'Confucius', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: 'What is the Divine Comedy about?', o: ['A journey through Hell, Purgatory and Paradise', 'The adventures of a mad knight', 'The Trojan War', 'A prince who avenges his father'], c: 0 },
        { p: 'Who wrote Don Quixote?', o: ['Miguel de Cervantes', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Hamlet is a tragedy by…', o: ['William Shakespeare', 'Homer', 'Murasaki Shikibu', 'Fyodor Dostoevsky'], c: 0 },
        { p: 'Which movement is One Hundred Years of Solitude associated with?', o: ['Magical realism', 'Romanticism', 'Greek epic', 'The Theatre of the Absurd'], c: 0 },
        { p: 'What kind of novel dominated the 19th century?', o: ['The realist novel', 'The chivalric romance', 'The epic', 'The graphic novel'], c: 0 },
      ],
      fechas: [
        { t: 'Babylonian version of the Epic of Gilgamesh', a: -1800 },
        { t: 'The Iliad', a: -750 },
        { t: 'The Tale of Genji', a: 1008 },
        { t: 'Divine Comedy', a: 1320 },
        { t: 'Hamlet', a: 1601 },
        { t: 'Don Quixote (Part One)', a: 1605 },
        { t: 'Pride and Prejudice', a: 1813 },
        { t: 'War and Peace', a: 1869 },
        { t: 'One Hundred Years of Solitude', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Text types and register',
      teoria: [
        'Depending on their purpose, texts can be narrative (they recount events), descriptive (they say what something is like), expository (they inform or explain, like a textbook), argumentative (they defend an opinion) or instructional (they give steps, like a recipe).',
        'A good text has coherence, because all its parts revolve around one topic in a way that makes sense, and cohesion, because its sentences are well linked with connectives (“also”, “however”, “therefore”) and with pronouns that avoid repetition.',
        'Register is how formal your language is: you don\'t write to a friend the way you write a job application. Fitting your words to the reader, the purpose and the situation matters as much as spelling.',
      ],
      ejemplo: {
        enunciado: 'A text says: “First, preheat the oven; then mix the flour with the eggs.” What type is it?',
        pasos: [
          { texto: 'It gives ordered steps for doing something.' },
          { texto: 'It\'s an instructional text; “first” and “then” are sequencing connectives that give it cohesion.' },
        ],
      },
      preguntas: [
        { p: 'An instruction manual is a text that is…', o: ['Instructional', 'Narrative', 'Lyric', 'Argumentative'], c: 0 },
        { p: 'What does an argumentative text do?', o: ['It defends an opinion with reasons', 'It tells a story', 'It describes a landscape', 'It gives the steps of a recipe'], c: 0 },
        { p: 'An encyclopedia article explaining photosynthesis is…', o: ['Expository', 'Narrative', 'Instructional', 'Dramatic'], c: 0 },
        { p: 'What is cohesion in a text?', o: ['Its sentences being well linked', 'Being very long', 'Having a title', 'Using difficult words'], c: 0 },
        { p: 'What is coherence?', o: ['Everything revolving around one topic in a way that makes sense', 'Rhyming', 'Having no connectives', 'Using only short sentences'], c: 0 },
        { p: 'Which of these is a contrast connective?', o: ['However', 'Also', 'First', 'For example'], c: 0 },
        { p: 'What is register?', o: ['How formal the language is', 'A list of words', 'The font size', 'The language a text is in'], c: 0 },
        { p: 'What register suits a job application?', o: ['Formal', 'Casual, with jokes', 'Full of text-speak', 'It doesn\'t matter'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Arguing well and spotting fallacies',
      teoria: [
        'To argue is to defend an idea, the thesis, with reasons or arguments: facts, examples, expert opinion or cause-and-effect links. A good argumentative text states the thesis, supports it, answers objections and ends with a conclusion.',
        'A fallacy is reasoning that looks valid but isn\'t. A personal attack (ad hominem) criticises the person instead of their argument; a straw man distorts the other side\'s position so it\'s easy to knock down; a false dilemma offers only two options when there are more.',
        'Other common fallacies: appealing to the majority (“everyone does it”), to an authority who isn\'t an expert on the subject, or the slippery slope, which assumes a chain of disastrous consequences without evidence. Recognising them helps you debate and avoid being manipulated.',
      ],
      ejemplo: {
        enunciado: '“Ignore her transport proposal: she can\'t even dress properly.” Which fallacy is this?',
        pasos: [
          { texto: 'It doesn\'t discuss the proposal, but a trait of the person making it.' },
          { texto: 'It\'s a personal attack (ad hominem): how someone dresses says nothing about whether the proposal is good.' },
        ],
      },
      preguntas: [
        { p: 'What is the thesis of an argumentative text?', o: ['The idea being defended', 'The title', 'Always the first sentence', 'A number'], c: 0 },
        { p: 'What is a fallacy?', o: ['Reasoning that looks valid but isn\'t', 'A false fact', 'A figure of speech', 'A rhetorical question'], c: 0 },
        { p: 'Criticising the person instead of their argument is…', o: ['Ad hominem', 'A straw man', 'A false dilemma', 'A slippery slope'], c: 0 },
        { p: '“You\'re either with me or against me” is…', o: ['A false dilemma', 'An ad hominem', 'An appeal to authority', 'A valid argument'], c: 0 },
        { p: 'Distorting someone\'s position so it\'s easy to knock down is…', o: ['A straw man', 'A slippery slope', 'Irony', 'Anaphora'], c: 0 },
        { p: '“If we allow this, soon everything will be chaos”, with no evidence, is…', o: ['A slippery slope', 'Ad hominem', 'A straw man', 'A simile'], c: 0 },
        { p: '“It must be true because lots of people believe it” appeals to…', o: ['The majority', 'Logic', 'The data', 'Personal experience'], c: 0 },
        { p: 'What does a good arguer do with objections?', o: ['Answers them', 'Ignores them', 'Attacks whoever raises them', 'Changes the subject'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'News and journalism',
      teoria: [
        'A news story reports a current, relevant event. It answers six basic questions: what, who, when, where, how and why. It has a headline, a lead (the first paragraph, with the essentials) and a body with the details.',
        'It follows the inverted pyramid: the most important information comes first and the details later, so readers get the essentials even if they stop reading. It\'s important to tell news (verifiable facts) apart from opinion (editorials, columns).',
        'Good journalism checks sources and verifies facts. When a story seems dubious, look at who published it, its date, whether other outlets confirm it and whether the headline matches the content: sensationalist headlines are after clicks more than informing you.',
      ],
      ejemplo: {
        enunciado: 'You get an alarming message with no source that says “Share this now!”. What do you do?',
        pasos: [
          { texto: 'Be wary of the urgency and the missing source: they\'re classic signs of misinformation.' },
          { texto: 'Look it up in reliable outlets or on fact-checking sites before sharing it.' },
        ],
      },
      preguntas: [
        { p: 'Which questions does a news story answer?', o: ['What, who, when, where, how and why', 'Only what and when', 'Only the author\'s opinion', 'None in particular'], c: 0 },
        { p: 'What is the inverted pyramid?', o: ['Putting the most important information first', 'Putting the conclusion first and the title last', 'Writing in verse', 'Sorting in alphabetical order'], c: 0 },
        { p: 'What is the lead?', o: ['The first paragraph, with the essentials', 'The front-page photo', 'The name of the newspaper', 'The last line'], c: 0 },
        { p: 'A signed column giving the author\'s view is…', o: ['An opinion piece', 'A news story', 'An advert', 'An interview'], c: 0 },
        { p: 'What does a good journalist do with facts?', o: ['Verifies them and checks sources', 'Makes them up if they\'re missing', 'Copies the first one they see', 'Exaggerates them'], c: 0 },
        { p: 'What is a possible sign of misinformation?', o: ['Pressure to share and no source', 'Several sources that agree', 'A clear date and author', 'A calm tone'], c: 0 },
        { p: 'What are sensationalist headlines after?', o: ['Clicks more than informing', 'Informing accurately', 'Summing up the text well', 'Citing sources'], c: 0 },
        { p: 'Why does the inverted pyramid help readers?', o: ['They get the essentials even if they stop reading', 'It forces them to read to the end', 'It hides the topic', 'It saves the ending for last'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'The building blocks of any message: parts of speech, how a sentence is put together and how meaning shifts with context.',
      errores: [
        'Mixing up adjectives (they describe a noun) and adverbs (they modify a verb or an adjective).',
        'Expecting the subject to always come first: in questions and sentences like “Here comes the bus” it follows the verb, and in commands it\'s left unsaid.',
        'Reading only the literal meaning: context and tone can change what someone means.',
      ],
      consejo: 'To find the subject, ask “who or what?” in front of the verb: the answer is the subject.',
    },
    literatura: {
      intro: 'The genres, the figures of speech literature is made of and some works worth knowing, from Gilgamesh to the 20th century.',
      errores: [
        'Thinking the narrator is the author: it\'s a voice the author invents.',
        'Mixing up metaphor and simile: a simile uses a linking word like “like” or “as”.',
        'Believing figures of speech only live in poems: they\'re in adverts and speeches too.',
      ],
      consejo: 'When you read, underline one figure of speech per page and think about the effect it\'s going for.',
    },
    comunicacion: {
      intro: 'How to write with a clear purpose, defend an idea without tricks and read the news with a critical eye.',
      errores: [
        'Writing the same way in every situation: register should fit the reader.',
        'Attacking the person instead of answering their argument.',
        'Sharing a story on the strength of the headline without reading it or checking the source.',
      ],
      consejo: 'Before you share something, ask yourself: who says so, when, and does another source confirm it?',
    },
  },
}
