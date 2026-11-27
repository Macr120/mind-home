import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'The big questions',
    conocer: 'Knowing and reasoning',
    etica: 'Ethics and society',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'What is philosophy?',
      teoria: [
        'Philosophy means “love of wisdom”. It was born when, instead of explaining the world through myths, some thinkers began looking for reasons: in Greece, around the 6th century BC, Thales of Miletus proposed that everything came from water. At about the same time, Confucius in China and the Buddha in India were reflecting on how to live.',
        'Socrates wrote nothing, yet he changed the way we think: he asked question after question until it became clear that what we thought we knew wasn\'t clear at all (the Socratic method). “I know that I know nothing” sums up his starting point. His student Plato founded the Academy, and Aristotle, Plato\'s student, founded the Lyceum.',
        'Philosophy has several branches: metaphysics asks what exists; epistemology, what we can know; logic, how to reason well; ethics, how we should act; aesthetics, what beauty is; and political philosophy, how to organise society.',
      ],
      ejemplo: {
        enunciado: 'Someone says: “Being brave means not being afraid.” How would Socrates reply?',
        pasos: [
          { texto: 'With a question: “And is someone who feels no fear because they can\'t see the danger brave, or reckless?”' },
          { texto: 'The definition turns out to be incomplete and needs refining: perhaps a brave person is one who does the right thing DESPITE their fear.' },
        ],
      },
      preguntas: [
        { p: 'What does “philosophy” mean?', o: ['Love of wisdom', 'The science of numbers', 'The study of the gods', 'The art of speaking'], c: 0 },
        { p: 'What characterises the Socratic method?', o: ['Asking questions to examine what we think we know', 'Writing long treatises', 'Doing laboratory experiments', 'Repeating what wise people say'], c: 0 },
        { p: 'Who founded the Academy?', o: ['Plato', 'Socrates', 'Thales', 'Confucius'], c: 0 },
        { p: 'Who was Plato\'s student and founded the Lyceum?', o: ['Aristotle', 'Socrates', 'Descartes', 'Kant'], c: 0 },
        { p: 'Which branch of philosophy studies how we should act?', o: ['Ethics', 'Logic', 'Aesthetics', 'Metaphysics'], c: 0 },
        { p: 'What does epistemology ask?', o: ['What we can know, and how', 'What beauty is', 'How a country should be governed', 'How big the universe is'], c: 0 },
        { p: 'What changed when philosophy was born in Greece?', o: ['People looked for reasons instead of myths', 'People stopped thinking about nature', 'Questions were banned', 'Writing was invented'], c: 0 },
        { p: 'Which Chinese thinker reflected on virtue and society in the 6th century BC?', o: ['Confucius', 'Plato', 'Kant', 'Descartes'], c: 0 },
      ],
      fechas: [
        { t: 'Thales of Miletus predicts an eclipse', a: -585 },
        { t: 'Death of Socrates', a: -399 },
        { t: 'Plato founds the Academy', a: -387 },
        { t: 'Aristotle founds the Lyceum', a: -335 },
        { t: 'Augustine of Hippo writes his Confessions', a: 397 },
        { t: 'Descartes publishes the Discourse on the Method', a: 1637 },
        { t: 'Kant publishes the Critique of Pure Reason', a: 1781 },
        { t: 'Simone de Beauvoir publishes The Second Sex', a: 1949 },
        { t: 'Rawls publishes A Theory of Justice', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'Mind and consciousness',
      teoria: [
        'The mind-body problem asks how thoughts and feelings relate to the body and the brain. René Descartes defended dualism: mind and body would be two distinct substances, one that thinks and one that takes up space.',
        'Materialism (or physicalism) holds that the mind is what the brain does: there is nothing but matter. Functionalism defines mental states by what they do, not by what they\'re made of, and so leaves open the possibility that a machine could think.',
        'The “hard problem” of consciousness asks why subjective experience exists at all: what it is like to see the colour red. Alan Turing proposed judging whether a machine thinks by whether its conversation is indistinguishable from a person\'s: the Turing test, which is being debated again in the age of artificial intelligence.',
      ],
      ejemplo: {
        enunciado: 'A chatbot talks just like a person. According to the Turing test, does it think? What would a critic object?',
        pasos: [
          { texto: 'For Turing, if we can\'t tell it apart from a person, we have the same reason to say it thinks.' },
          { texto: 'A critic would reply that imitating a conversation doesn\'t prove there is understanding or subjective experience.' },
        ],
      },
      preguntas: [
        { p: 'What does the mind-body problem ask?', o: ['How the mind and the body are related', 'How much the brain weighs', 'Why we dream', 'How we learn a language'], c: 0 },
        { p: 'What did Descartes defend?', o: ['Dualism: mind and body are distinct substances', 'That the mind doesn\'t exist', 'That everything is water', 'That machines think'], c: 0 },
        { p: 'What does materialism say about the mind?', o: ['That it is what the brain does', 'That it is an immortal soul', 'That it lies outside the body', 'That it can\'t be studied'], c: 0 },
        { p: 'How does functionalism define a mental state?', o: ['By what it does, not by what it\'s made of', 'By its weight', 'By its colour', 'By the person\'s age'], c: 0 },
        { p: 'What is the “hard problem” of consciousness?', o: ['Why subjective experience exists', 'How to memorise faster', 'How many neurons there are', 'Why we forget'], c: 0 },
        { p: 'What does the Turing test propose?', o: ['Judging whether a machine thinks by whether its conversation seems human', 'Measuring intelligence with numbers', 'Checking whether a machine feels pain', 'Counting the words in a text'], c: 0 },
        { p: 'Which theory leaves open the possibility that a machine has a mind?', o: ['Functionalism', 'Substance dualism', 'Myth', 'None'], c: 0 },
        { p: 'What criticism is made of the Turing test?', o: ['Imitating a conversation doesn\'t prove understanding', 'It\'s too hard to carry out', 'It only works for animals', 'It doesn\'t use questions'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Free will and determinism',
      teoria: [
        'Determinism holds that everything that happens, including our decisions, is caused by what happened before and by the laws of nature. If that\'s true, could we ever have acted otherwise?',
        'Libertarians believe we are truly free and that determinism is false, at least where our choices are concerned. Compatibilists, such as David Hume, argue that freedom and determinism don\'t clash: you are free if you act on your own desires and nobody forces you, even if those desires have causes.',
        'Existentialism, with Jean-Paul Sartre, put freedom at the centre: we are “condemned to be free”, because even not choosing is a choice, and we are responsible for what we make of ourselves. The question matters in real life: how we understand responsibility and punishment depends on it.',
      ],
      ejemplo: {
        enunciado: 'Ana chooses tea instead of coffee because she feels like it. Her choice has causes (tastes, habits). Is she free?',
        pasos: [
          { texto: 'A compatibilist would say yes: she acts on her own desire and nobody forces her.' },
          { texto: 'A strict determinist would reply that, given the causes, she couldn\'t have chosen anything else; a libertarian, that she could.' },
        ],
      },
      preguntas: [
        { p: 'What does determinism hold?', o: ['That everything, including decisions, has prior causes', 'That everything happens by chance', 'That we are completely free', 'That the future doesn\'t exist'], c: 0 },
        { p: 'What do compatibilists claim?', o: ['That freedom and determinism can coexist', 'That nobody is free', 'That everything is chance', 'That the laws of nature don\'t exist'], c: 0 },
        { p: 'Which philosopher is a classic compatibilist?', o: ['David Hume', 'Plato', 'Thales', 'Confucius'], c: 0 },
        { p: 'What do libertarians believe about freedom?', o: ['That we are truly free and determinism is false', 'That it doesn\'t exist', 'That only kings are free', 'That it depends on money'], c: 0 },
        { p: '“We are condemned to be free” is an idea from…', o: ['Sartre', 'Aristotle', 'Hume', 'Descartes'], c: 0 },
        { p: 'For a compatibilist, when are you free?', o: ['When you act on your desires without being forced', 'Never', 'Only if your actions have no cause', 'Only when you\'re asleep'], c: 0 },
        { p: 'Why does the free will debate matter?', o: ['It affects how we understand responsibility', 'It has no consequences', 'It only matters in maths', 'It only affects the climate'], c: 0 },
        { p: 'According to Sartre, not choosing is…', o: ['A choice too', 'A way of not being responsible', 'Impossible', 'The freest option'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Reasoning well: logic',
      teoria: [
        'An argument has premises (the reasons) and a conclusion. In a deductive argument, if the premises are true the conclusion must be true: “All humans are mortal; Socrates is human; therefore Socrates is mortal.” This pattern is called a syllogism, and Aristotle studied it.',
        'An argument is valid if its form guarantees the conclusion, even when the premises are false: “All fish fly; Nemo is a fish; therefore Nemo flies” is valid but false. It is sound when, in addition, its premises are true.',
        'Induction generalises from cases: “Every swan I\'ve seen is white, so all swans are white.” It\'s useful but gives no certainty: there are black swans in Australia. Many sciences reason this way, always open to correction.',
      ],
      ejemplo: {
        enunciado: '“If it rains, the ground gets wet. The ground is wet. Therefore it rained.” Is it valid?',
        pasos: [
          { texto: 'No: the ground could be wet for another reason, such as a sprinkler.' },
          { texto: 'It\'s the fallacy of affirming the consequent. The valid form would be: “It\'s raining, therefore the ground gets wet.”' },
        ],
      },
      preguntas: [
        { p: 'What are the premises of an argument?', o: ['The reasons that support the conclusion', 'The conclusion', 'The title', 'The questions'], c: 0 },
        { p: 'In a valid deductive argument with true premises, the conclusion is…', o: ['Necessarily true', 'Probably false', 'Always doubtful', 'Irrelevant'], c: 0 },
        { p: 'Who studied the syllogism?', o: ['Aristotle', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '“All fish fly; Nemo is a fish; therefore Nemo flies” is…', o: ['Valid but not sound', 'Sound', 'Invalid', 'Inductive'], c: 0, x: 'The form is correct (valid), but one premise is false, so it isn\'t sound.' },
        { p: 'What is induction?', o: ['Generalising from observed cases', 'Deducing with absolute certainty', 'Making up premises', 'Denying the conclusion'], c: 0 },
        { p: 'What does the black swan example teach us?', o: ['Induction gives no certainty', 'All swans are white', 'Deduction always fails', 'Swans don\'t exist'], c: 0 },
        { p: '“If it rains, the ground gets wet; it\'s wet; therefore it rained” is…', o: ['A fallacy: affirming the consequent', 'A valid argument', 'A correct syllogism', 'A perfect induction'], c: 0 },
        { p: 'An argument is sound when…', o: ['It is valid and its premises are true', 'It is long', 'It convinces most people', 'It uses technical words'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'What can we know?',
      teoria: [
        'Since Plato, knowledge has been defined as justified true belief: it isn\'t enough to be right by luck, you need good reasons. Epistemology studies what counts as a good reason.',
        'Rationalists, like Descartes, trusted reason: by doubting everything he arrived at something beyond doubt, “I think, therefore I am”. Empiricists, like John Locke and David Hume, held that all knowledge comes from experience: the mind starts out as a blank slate.',
        'Immanuel Kant tried to bring the two views together: knowledge begins with experience, but the mind organises it with its own forms, such as space, time and causality. Scepticism, for its part, reminds us that we can be wrong and that it\'s wise to revisit our certainties.',
      ],
      ejemplo: {
        enunciado: 'You look at a stopped clock that, by chance, shows exactly the right time. Do you know what time it is?',
        pasos: [
          { texto: 'Your belief is true and seems justified, because you looked at a clock.' },
          { texto: 'But you got it right by luck: many philosophers would say that isn\'t knowledge. Cases like this put the classic definition to the test.' },
        ],
      },
      preguntas: [
        { p: 'How has knowledge classically been defined?', o: ['Justified true belief', 'Any opinion', 'Whatever the majority says', 'Whatever you feel'], c: 0 },
        { p: '“I think, therefore I am” comes from…', o: ['Descartes', 'Hume', 'Locke', 'Kant'], c: 0 },
        { p: 'What do empiricists hold?', o: ['That all knowledge comes from experience', 'That we are born knowing everything', 'That reason is useless', 'That nothing exists'], c: 0 },
        { p: 'What did rationalists trust?', o: ['Reason', 'Only the senses', 'Tradition', 'Chance'], c: 0 },
        { p: 'Which philosopher tried to unite rationalism and empiricism?', o: ['Kant', 'Socrates', 'Thales', 'Sartre'], c: 0 },
        { p: 'The image of the mind as a “blank slate” belongs to…', o: ['Empiricism', 'Rationalism', 'Existentialism', 'Utilitarianism'], c: 0 },
        { p: 'What does scepticism contribute?', o: ['A reminder that we can be wrong', 'Absolute certainty', 'Rejecting every question', 'Believing everything you hear'], c: 0 },
        { p: 'Getting the time right from a stopped clock shows that…', o: ['A true belief may not be knowledge', 'Clocks are useless', 'Everything is knowledge', 'Time doesn\'t exist'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Philosophy of science',
      teoria: [
        'The philosophy of science asks what makes a theory scientific. Francis Bacon argued for observing and experimenting rather than relying on authority: the origin of the experimental method.',
        'Karl Popper proposed the criterion of falsifiability: a theory is scientific if some observation could show it to be false. “All metals expand when heated” is falsifiable; “something mysterious guides our destiny” is not. For Popper, science advances by testing its theories and trying to refute them.',
        'Thomas Kuhn described how science works within a paradigm, a shared framework, until anomalies pile up and a scientific revolution comes, like the shift from Ptolemy\'s model, with the Earth at the centre, to Copernicus\'s.',
      ],
      ejemplo: {
        enunciado: '“This bracelet boosts your energy in ways no device can measure.” Is that a scientific claim?',
        pasos: [
          { texto: 'There is no possible observation that could show it to be false.' },
          { texto: 'According to Popper, it isn\'t falsifiable and so it isn\'t scientific, however technical the wording.' },
        ],
      },
      preguntas: [
        { p: 'What is falsifiability according to Popper?', o: ['That some observation could show a theory to be false', 'That a theory is false', 'That nobody understands it', 'That it is very old'], c: 0 },
        { p: 'Which of these claims is falsifiable?', o: ['All metals expand when heated', 'An invisible, undetectable force guides us', 'Destiny is written', 'Everything happens for a reason'], c: 0 },
        { p: 'What is a paradigm for Kuhn?', o: ['A shared framework within which science works', 'A failed experiment', 'A law of physics', 'A textbook'], c: 0 },
        { p: 'What is a classic example of a scientific revolution?', o: ['From Ptolemy to Copernicus', 'From the wheel to the cart', 'From paper to screens', 'From Latin to Spanish'], c: 0 },
        { p: 'What did Francis Bacon argue for?', o: ['Observing and experimenting rather than relying on authority', 'Trusting only the ancients', 'Avoiding experiments', 'That science is impossible'], c: 0 },
        { p: 'For Popper, science advances by…', o: ['Trying to refute its theories', 'Always confirming the same thing', 'Ignoring the data', 'Voting'], c: 0 },
        { p: 'What triggers a scientific revolution according to Kuhn?', o: ['A build-up of anomalies', 'A change of government', 'Fashion', 'Pure chance'], c: 0 },
        { p: 'A claim that no observation could refute is, according to Popper…', o: ['Not scientific', 'The most scientific', 'Always true', 'A law'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Ethical theories',
      teoria: [
        'Utilitarianism, from Jeremy Bentham and John Stuart Mill, judges actions by their consequences: the right thing is what produces the greatest happiness for the greatest number of people.',
        'Immanuel Kant\'s deontological ethics judges actions by duty, not by their results. His categorical imperative asks you to act only on rules you could want everyone to follow, and to treat people always as ends, never merely as means.',
        'Aristotle\'s virtue ethics asks what kind of person you want to be: virtues such as courage or generosity are a mean between two extremes, and they are acquired through practice, in pursuit of a flourishing life (eudaimonia).',
      ],
      ejemplo: {
        enunciado: 'Is it right to lie to a friend so as not to hurt their feelings? What would each theory say?',
        pasos: [
          { texto: 'A utilitarian would weigh up the consequences: if the lie prevents greater harm, it might be justified.' },
          { texto: 'Kant would say no: you couldn\'t want everyone to lie. Aristotle would look for the mean between cruelty and deceit: telling the truth tactfully.' },
        ],
      },
      preguntas: [
        { p: 'How does utilitarianism judge actions?', o: ['By their consequences', 'By intention alone', 'By tradition', 'By the law'], c: 0 },
        { p: 'Who are utilitarian authors?', o: ['Bentham and Mill', 'Plato and Socrates', 'Kant and Descartes', 'Popper and Kuhn'], c: 0 },
        { p: 'What is Kant\'s ethics based on?', o: ['Duty', 'Pleasure', 'Results', 'The majority'], c: 0 },
        { p: 'Treating people as ends and never merely as means is an idea from…', o: ['Kant', 'Bentham', 'Aristotle', 'Hume'], c: 0 },
        { p: 'For Aristotle, virtue is…', o: ['A mean between two extremes', 'Always doing what the law says', 'Seeking maximum pleasure', 'Obeying without thinking'], c: 0 },
        { p: 'How are virtues acquired according to Aristotle?', o: ['Through practice', 'At birth', 'By reading a book', 'By lottery'], c: 0 },
        { p: 'Courage is the mean between…', o: ['Cowardice and recklessness', 'Joy and sadness', 'Wealth and poverty', 'Day and night'], c: 0 },
        { p: '“The greatest happiness for the greatest number” sums up…', o: ['Utilitarianism', 'Deontology', 'Virtue ethics', 'Scepticism'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Justice and society',
      teoria: [
        'Social contract theories explain the state as an agreement between people. Thomas Hobbes thought that without a state life would be “solitary, poor, nasty, brutish, and short”, and that we accept a strong power in exchange for security. John Locke defended natural rights to life, liberty and property, which government must protect.',
        'Jean-Jacques Rousseau spoke of the “general will”: legitimate laws are the ones the people give themselves. These ideas inspired modern revolutions and democracies.',
        'In the 20th century, John Rawls proposed the veil of ignorance: choosing the rules of a society without knowing what place you\'d occupy in it (rich or poor, healthy or ill). That way, he said, we would choose rules that are fair to everyone. Robert Nozick, by contrast, argued that justice means respecting legitimately acquired property.',
      ],
      ejemplo: {
        enunciado: 'You have to design a country\'s health system without knowing whether you\'ll be rich or poor. What would you do?',
        pasos: [
          { texto: 'This is Rawls\'s veil of ignorance thought experiment.' },
          { texto: 'Since you could be poor or ill, you would probably guarantee a minimum level of care for everyone.' },
        ],
      },
      preguntas: [
        { p: 'What does the social contract explain?', o: ['The state as an agreement between people', 'The origin of the universe', 'How to write an employment contract', 'The evolution of species'], c: 0 },
        { p: 'According to Hobbes, without a state life would be…', o: ['Solitary, poor, nasty, brutish, and short', 'Happy and peaceful', 'Just as it is now', 'Fairer'], c: 0 },
        { p: 'Which natural rights did Locke defend?', o: ['Life, liberty and property', 'Food, clothing and shelter', 'Only voting and standing for election', 'None'], c: 0 },
        { p: 'Who is the “general will” associated with?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: 'What is Rawls\'s veil of ignorance?', o: ['Choosing rules without knowing what place you\'ll occupy', 'Not knowing how to read', 'Hiding the laws', 'Voting in secret'], c: 0 },
        { p: 'What did Nozick argue against Rawls?', o: ['That justice means respecting legitimately acquired property', 'That everything should be shared equally', 'That there\'s no need for a state or laws', 'That the veil is compulsory'], c: 0 },
        { p: 'What did social contract theories inspire?', o: ['Modern revolutions and democracies', 'Medieval absolute monarchies', 'Agriculture', 'Greek philosophy'], c: 0 },
        { p: 'For Hobbes, we accept a strong power in exchange for…', o: ['Security', 'Wealth', 'Entertainment', 'Travel'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bioethics and applied ethics',
      teoria: [
        'Bioethics applies ethics to medicine, biology and technology. Its four classic principles are: autonomy (respecting each person\'s decisions about their own body), beneficence (doing good), non-maleficence (doing no harm) and justice (sharing resources fairly).',
        'Informed consent grows out of autonomy: before a treatment or taking part in research, a person must understand the risks and agree freely. Many dilemmas arise when principles clash, for example when what someone wants could harm them.',
        'Applied ethics also looks at new technologies: gene editing, data privacy and artificial intelligence raise questions such as who is responsible for a machine\'s decisions or how to stop it discriminating. There are no automatic answers: it\'s about arguing well.',
      ],
      ejemplo: {
        enunciado: 'A hospital wants to use an algorithm to decide whom to treat first. What ethical questions does this raise?',
        pasos: [
          { texto: 'Justice: does it treat everyone equally, or does it discriminate against some groups because of how it was trained?' },
          { texto: 'Responsibility and transparency: who answers for it if it gets things wrong, and can patients find out why a decision was made?' },
        ],
      },
      preguntas: [
        { p: 'What does bioethics study?', o: ['Ethics applied to medicine, biology and technology', 'Plant biology', 'The history of medicine', 'The chemistry of drugs'], c: 0 },
        { p: 'What does the principle of autonomy require?', o: ['Respecting each person\'s decisions about themselves', 'That the doctor always decides', 'That nobody decides anything', 'Doing whatever the majority says'], c: 0 },
        { p: 'What does “non-maleficence” mean?', o: ['Doing no harm', 'Doing good at all costs', 'Sharing resources', 'Doing more research'], c: 0 },
        { p: 'What is informed consent?', o: ['Freely agreeing to a treatment while understanding its risks', 'Signing without reading', 'Letting your family decide for you', 'A health insurance policy'], c: 0 },
        { p: 'Which principle asks for resources to be shared fairly?', o: ['Justice', 'Autonomy', 'Beneficence', 'Non-maleficence'], c: 0 },
        { p: 'When do bioethical dilemmas arise?', o: ['When principles clash with one another', 'Never', 'Only in films', 'Only with animals'], c: 0 },
        { p: 'What ethical question does artificial intelligence raise?', o: ['Who answers for a machine\'s decisions', 'What colour it is', 'How much it weighs', 'What language it speaks'], c: 0 },
        { p: 'How many classic principles does bioethics have?', o: ['Four', 'Two', 'Ten', 'One'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'What philosophy is and how it began, plus two of its big questions: what the mind is and whether we are free.',
      errores: [
        'Thinking philosophy just offers opinions: it looks for reasons and puts them to the test.',
        'Confusing determinism with fatalism: it doesn\'t say nothing matters, only that everything has causes.',
        'Thinking the Turing test proves a machine has feelings: it only looks at how it converses.',
      ],
      consejo: 'Take one of your beliefs and ask “why?” three times in a row, the way Socrates would.',
    },
    conocer: {
      intro: 'How to reason well, what counts as knowing something and what separates science from things that only look like it.',
      errores: [
        'Confusing a valid argument with a true one: validity is about form.',
        'Believing induction gives certainty: it generalises, and it can fail.',
        'Thinking a theory is more scientific the harder it is to refute: it\'s the other way round.',
      ],
      consejo: 'Faced with any claim, ask: what observation could show it to be false?',
    },
    etica: {
      intro: 'The major ethical theories, what makes a society just and how all of this applies to medicine and technology.',
      errores: [
        'Thinking one theory solves every dilemma: each one sheds light on something different.',
        'Reducing utilitarianism to “the end justifies the means”: it counts the well-being of everyone affected.',
        'Seeing ethics as a list of prohibitions: it\'s learning to argue about what is best to do.',
      ],
      consejo: 'Take a dilemma from the news and analyse it with all three theories: consequences, duty and virtue.',
    },
  },
}
