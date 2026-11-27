import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Society and culture',
    economia: 'Economics',
    politica: 'Politics and citizenship',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Living in society',
      teoria: [
        'Sociology studies how people organize themselves into groups and societies. From birth we learn the norms, values and customs around us: this is socialization, and its first agents are family, school, friends and the media.',
        'Each person holds positions, or statuses (daughter, student, worker), and each one comes with a role: the behavior expected of them. Institutions such as the family, school, the state, the market or religions are stable ways of organizing life together.',
        'Societies are stratified: resources, power and prestige are not shared equally, and this creates social classes or strata. Social mobility is the chance to change position; sociologists study what helps or hinders it, such as education or family background.',
      ],
      ejemplo: {
        enunciado: 'A child learns to greet people with a handshake because they see it at home and at school. What process is this?',
        pasos: [{ texto: 'The child is learning a norm from their surroundings through family and school.' }, { texto: 'It\'s socialization: this is how customs are passed down from one generation to the next.' }],
      },
      preguntas: [
        { p: 'What does sociology study?', o: ['How people organize themselves into groups and societies', 'The stars', 'Rocks', 'The human body'], c: 0 },
        { p: 'What is socialization?', o: ['Learning the norms and values of your surroundings', 'Using social media', 'Going to parties', 'Moving to another country'], c: 0 },
        { p: 'What is usually the first agent of socialization?', o: ['The family', 'The government', 'The company', 'The army'], c: 0 },
        { p: 'What is a social role?', o: ['The behavior expected of a position', 'Only a part in a play', 'A type of tax', 'A social network'], c: 0 },
        { p: 'Which of these is a social institution?', o: ['School', 'A cloud', 'A river', 'A volcano'], c: 0 },
        { p: 'What is social stratification?', o: ['The unequal distribution of resources, power and prestige in layers', 'The division of soil into strata', 'The layout of a building', 'A type of election'], c: 0 },
        { p: 'What is social mobility?', o: ['The chance to change social position', 'Moving house', 'A city\'s traffic', 'Traveling abroad'], c: 0 },
        { p: 'Which factor usually makes social mobility easier?', o: ['Education', 'The weather', 'Height', 'Your star sign'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Culture and diversity',
      teoria: [
        'In the social sciences, culture is everything a group learns and shares: language, beliefs, customs, food, art, techniques and values. It isn\'t inherited through genes; it\'s passed on, and it changes over time and through contact between peoples.',
        'Anthropology studies the diversity of human cultures. Its classic method is fieldwork: living with a community for months and observing as a participant. Bronisław Malinowski popularized it in the early 20th century in the Trobriand Islands.',
        'Ethnocentrism means judging other cultures by the standards of your own, as if yours were the "normal" one. Cultural relativism proposes understanding each practice within its context. Identities are expressed through symbols and rituals: flags, festivals, and rites of passage such as a wedding or a graduation.',
      ],
      ejemplo: {
        enunciado: 'A traveler says another country\'s food is "weird" because it isn\'t like theirs. What attitude are they showing?',
        pasos: [{ texto: 'They judge another culture using their own as the measure of what\'s normal.' }, { texto: 'That\'s ethnocentrism; cultural relativism would invite them to understand that food in its context.' }],
      },
      preguntas: [
        { p: 'What is culture in the social sciences?', o: ['Everything a group learns and shares', 'Only the art in museums', 'What\'s inherited through genes', 'Only classical music'], c: 0 },
        { p: 'How is culture passed on?', o: ['It\'s learned and transmitted', 'It\'s inherited through genes', 'It\'s bought', 'It isn\'t passed on'], c: 0 },
        { p: 'What does anthropology study?', o: ['The diversity of human cultures', 'Minerals', 'Climate', 'Planets'], c: 0 },
        { p: 'What does fieldwork involve?', o: ['Living with a community and observing as a participant', 'Farming a field', 'Only doing phone surveys', 'Reading books in a library'], c: 0 },
        { p: 'What is ethnocentrism?', o: ['Judging other cultures by the standards of your own', 'Studying other cultures in depth', 'Speaking several languages', 'Living in a city center'], c: 0 },
        { p: 'What does cultural relativism propose?', o: ['Understanding each practice within its context', 'That one culture is superior', 'That all cultures are the same in every way', 'Banning customs'], c: 0 },
        { p: 'A wedding or a graduation are examples of…', o: ['Rites of passage', 'Economic institutions', 'Laws', 'Censuses'], c: 0 },
        { p: 'Who popularized fieldwork in the Trobriand Islands?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Plato'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Population, migration and cities',
      teoria: [
        'Demography studies population through numbers. The birth rate counts births per 1,000 inhabitants in a year (‰), and the death rate counts deaths. The difference between them is natural increase; adding migration gives the actual growth.',
        'Humanity passed 8 billion people in 2022. Many countries have gone through the "demographic transition": first mortality falls thanks to medicine and hygiene, the population grows fast, and then the birth rate falls too. Today several countries are aging and have few births.',
        'Migration moves people for work, study, family, or to escape conflicts and disasters. Since 2007, more than half of humanity has lived in cities. Population density (inhabitants per km²) helps compare very different territories.',
      ],
      formula: 'birth rate (‰) = births / population · 1000 · density = inhabitants / km²',
      ejemplo: {
        enunciado: 'A city of 200,000 inhabitants has 3,000 births and 1,600 deaths in a year. What is its natural increase?',
        pasos: [{ texto: 'Birth rate: $3000 / 200,000 · 1000 = 15$ ‰. Death rate: $1600 / 200,000 · 1000 = 8$ ‰.' }, { texto: 'Natural increase: $15 − 8 = 7$ ‰, that is, $0.7$ %.' }],
      },
      preguntas: [
        { p: 'What does demography study?', o: ['Population', 'Volcanoes', 'Laws', 'Prices'], c: 0 },
        { p: 'How is the birth rate expressed?', o: ['Births per 1,000 inhabitants', 'Births per country', 'Inhabitants per km²', 'Percentage of elderly people'], c: 0 },
        { p: 'What is natural increase?', o: ['Birth rate minus death rate', 'Birth rate plus migration', 'The total number of inhabitants', 'A country\'s area'], c: 0 },
        { p: 'When did humanity pass 8 billion people?', o: ['In 2022', 'In 1900', 'In 1950', 'It hasn\'t yet'], c: 0 },
        { p: 'What falls first in the demographic transition?', o: ['Mortality', 'The birth rate', 'Migration', 'Land area'], c: 0 },
        { p: 'How is population density calculated?', o: ['Inhabitants divided by km²', 'Km² divided by inhabitants', 'Births divided by deaths', 'Inhabitants per family'], c: 0 },
        { p: 'Since when has more than half of humanity lived in cities?', o: ['Since around 2007', 'Since the Middle Ages', 'Since 1800', 'It has never happened'], c: 0 },
        { p: 'What is a common reason for migrating?', o: ['Looking for work', 'Changing star signs', 'Learning to swim', 'Seeing an eclipse'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Supply, demand and choices',
      teoria: [
        'Economics studies how we use scarce resources to meet needs. Since you can\'t have everything, choosing means giving something up: opportunity cost is the value of the best alternative you give up. An hour of studying costs the hour of play you didn\'t get.',
        'In a market, demand is how much consumers want to buy at each price: the higher the price, the less people buy. Supply is how much producers want to sell: the higher the price, the more they offer. Where the two meet is the equilibrium price.',
        'If the price is above equilibrium, there\'s too much product (a surplus); if it\'s below, there isn\'t enough (a shortage). A legal price ceiling set below equilibrium causes a shortage. When demand for something rises, for example because it\'s trendy, its price tends to go up.',
      ],
      formula: 'equilibrium: Qd = Qs',
      ejemplo: {
        enunciado: 'Demand is Qd = 100 − 2·P and supply is Qs = 20 + 2·P. What is the equilibrium price?',
        pasos: [{ texto: 'Set them equal: $100 − 2·P = 20 + 2·P$, so $80 = 4·P$.' }, { texto: '$P = 20$, and $Q = 20 + 2 · 20 = 60$ units are traded.' }],
      },
      preguntas: [
        { p: 'What is opportunity cost?', o: ['The value of the best alternative you give up', 'The price of a product on sale', 'A tax', 'The minimum wage'], c: 0 },
        { p: 'If a product\'s price rises, the quantity demanded usually…', o: ['Falls', 'Rises', 'Stays the same', 'Disappears completely'], c: 0 },
        { p: 'If the price rises, the quantity supplied usually…', o: ['Rises', 'Falls', 'Stays the same', 'Drops to zero'], c: 0 },
        { p: 'What is the equilibrium price?', o: ['Where quantity demanded equals quantity supplied', 'The highest possible price', 'The price always set by the government', 'The cost price'], c: 0 },
        { p: 'If the price is below equilibrium, there is…', o: ['A shortage', 'A surplus', 'Equilibrium', 'Certain inflation'], c: 0 },
        { p: 'What does a price ceiling set below equilibrium cause?', o: ['A shortage', 'Leftover product', 'More supply', 'Nothing'], c: 0 },
        { p: 'If a product becomes trendy and demand rises, its price tends to…', o: ['Rise', 'Fall', 'Always stay the same', 'Drop to zero'], c: 0 },
        { p: 'What does economics study?', o: ['How to use scarce resources to meet needs', 'Only the money in banks', 'Only the stock market', 'Rocks and minerals'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'GDP, inflation and jobs',
      teoria: [
        'Macroeconomics looks at a whole country\'s economy. Gross domestic product (GDP) is the value of all final goods and services produced in a year; divided by the population it gives GDP per capita, useful for comparing countries, although it doesn\'t measure how wealth is distributed or how well people live.',
        'Inflation is a general rise in prices: the same money buys fewer things. It\'s measured with a price index for a basket of goods. Low, stable inflation is considered healthy; very high inflation makes people poorer, especially those living on a fixed income.',
        'Unemployment counts people who are looking for work and can\'t find it. Governments use fiscal policy (taxes and public spending) and central banks use monetary policy (interest rates): raising rates makes borrowing more expensive and usually slows inflation.',
      ],
      formula: 'inflation (%) = (new price − old price) / old price · 100',
      ejemplo: {
        enunciado: 'A basket of goods cost 500 and a year later it costs 530. What was the inflation rate?',
        pasos: [{ texto: 'It went up by $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: 'What does GDP measure?', o: ['The value of final goods and services produced in a year', 'The number of inhabitants', 'Household debt', 'The price of oil'], c: 0 },
        { p: 'What is GDP per capita?', o: ['GDP divided by the population', 'A city\'s GDP', 'The minimum wage', 'Taxes per person'], c: 0 },
        { p: 'What doesn\'t GDP per capita measure well?', o: ['How wealth is distributed', 'Total output', 'The size of the economy', 'The value of what\'s produced'], c: 0 },
        { p: 'What is inflation?', o: ['A general rise in prices', 'A fall in wages', 'Population growth', 'A type of tax'], c: 0 },
        { p: 'Who is hurt most by high inflation?', o: ['People living on a fixed income', 'Nobody', 'Only banks', 'Only tourists'], c: 0 },
        { p: 'What is fiscal policy?', o: ['Taxes and public spending', 'Police decisions', 'Traffic laws', 'Border control'], c: 0 },
        { p: 'What does a central bank usually do to slow inflation?', o: ['Raise interest rates', 'Print more money', 'Cut all taxes', 'Close shops'], c: 0 },
        { p: 'Who counts as unemployed?', o: ['Someone looking for work who can\'t find it', 'Anyone without a salary', 'Students', 'Retirees'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Trade and globalization',
      teoria: [
        'Countries trade because nobody is good at producing everything. Adam Smith championed specialization, and David Ricardo explained comparative advantage: it pays to produce what you have the lowest opportunity cost for and trade for the rest, even if someone else is better at everything.',
        'Exports are what a country sells abroad and imports are what it buys. Tariffs are taxes on imports: they make foreign goods more expensive and protect local producers, but raise prices for consumers. The trade balance compares exports and imports.',
        'Globalization is the growing interconnection of the world\'s economies. A phone is designed in one country, its parts are made in others, and it\'s assembled in yet another: that\'s a global value chain. It brings cheaper products and growth, but also dependence between countries and challenges for some sectors.',
      ],
      ejemplo: {
        enunciado: 'A country puts a 20 % tariff on imported cars. What effects would you expect?',
        pasos: [{ texto: 'Foreign cars become more expensive, which favors local manufacturers.' }, { texto: 'Consumers pay more and have fewer cheap options to choose from.' }],
      },
      preguntas: [
        { p: 'Why do countries trade?', o: ['Because nobody is good at producing everything', 'Because the UN requires it', 'Only for tourism', 'They don\'t trade'], c: 0 },
        { p: 'Who explained comparative advantage?', o: ['David Ricardo', 'Karl Marx', 'Aristotle', 'Newton'], c: 0 },
        { p: 'What are exports?', o: ['What a country sells abroad', 'What a country buys from abroad', 'Domestic taxes', 'Incoming tourists'], c: 0 },
        { p: 'What is a tariff?', o: ['A tax on imports', 'A subsidy for exports', 'A type of currency', 'A peace treaty'], c: 0 },
        { p: 'Who is usually hurt by a tariff?', o: ['Consumers, who pay more', 'Local producers', 'Nobody', 'Only the government'], c: 0 },
        { p: 'What is the trade balance?', o: ['The comparison between exports and imports', 'A market scale', 'A household budget', 'The number of companies'], c: 0 },
        { p: 'What is a global value chain?', o: ['Production of a good spread across several countries', 'A chain of stores', 'A piece of jewelry', 'An international bank'], c: 0 },
        { p: 'What did Adam Smith champion?', o: ['Specialization and trade', 'Each country producing everything on its own', 'Banning trade', 'Abolishing money'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'The state and government',
      teoria: [
        'A state has territory, a population and a government with sovereign power: it can make laws, collect taxes and administer justice. Max Weber defined it by its monopoly on the legitimate use of force within its territory.',
        'There are different forms of government. In a democracy, power comes from the citizens, who elect their representatives in free, regular elections; in an autocracy, power is concentrated in one person or group without real checks. A monarchy can be absolute or parliamentary, and a republic has an elected head of state.',
        'Montesquieu proposed separating powers so they check one another: the legislature makes the laws, the executive carries them out and governs, and the judiciary rules on whether they\'re being followed. The constitution is the supreme law that organizes the state and recognizes rights.',
      ],
      ejemplo: {
        enunciado: 'A court strikes down a law because it contradicts the constitution. What principle is at work?',
        pasos: [{ texto: 'The judiciary is checking what the legislature did.' }, { texto: 'It\'s the separation of powers, with the constitution as the supreme law.' }],
      },
      preguntas: [
        { p: 'What elements does a state have?', o: ['Territory, population and a sovereign government', 'Just a flag', 'Just an army', 'Just a capital'], c: 0 },
        { p: 'How did Weber define the state?', o: ['By its monopoly on the legitimate use of force', 'By its wealth', 'By its language', 'By its religion'], c: 0 },
        { p: 'In a democracy, where does power come from?', o: ['From the citizens', 'From a single family', 'From the army', 'From the banks'], c: 0 },
        { p: 'Who proposed the separation of powers?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'What does the legislature do?', o: ['Makes the laws', 'Tries crimes', 'Commands the army exclusively', 'Collects traffic fines'], c: 0 },
        { p: 'What does the judiciary do?', o: ['Rules on whether laws are followed', 'Makes the laws', 'Runs day-to-day government', 'Always organizes elections'], c: 0 },
        { p: 'What is the constitution?', o: ['The supreme law that organizes the state', 'A school rulebook', 'An employment contract', 'The national anthem'], c: 0 },
        { p: 'What sets a republic apart?', o: ['Its head of state is elected', 'It always has a king', 'It has no laws', 'It has no government'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Human rights and citizenship',
      teoria: [
        'Human rights are the rights every person has simply by being human, regardless of origin, sex, religion or opinion. They are universal, inalienable (they can\'t be taken away or sold) and indivisible. The Universal Declaration of Human Rights was adopted by the UN in 1948.',
        'They\'re usually grouped into civil and political rights (life, freedom of expression, voting, a fair trial) and economic, social and cultural rights (education, health, work, housing). More recently people also speak of collective rights, such as the right to a healthy environment.',
        'Citizenship is membership in a political community, with rights and duties: voting, paying taxes, obeying the law, taking part. Rights are protected by courts, ombudsman offices and international bodies, and they expand through people\'s participation.',
      ],
      ejemplo: {
        enunciado: 'A person is arrested and convicted without a trial or a lawyer. Which right is being violated?',
        pasos: [{ texto: 'Everyone accused of a crime has the right to defend themselves before an independent court.' }, { texto: 'The right to a fair trial is being violated, a civil right recognized in the Universal Declaration.' }],
      },
      preguntas: [
        { p: 'Who has human rights?', o: ['Every person, simply by being human', 'Only a country\'s citizens', 'Only adults', 'Only taxpayers'], c: 0 },
        { p: 'When was the Universal Declaration of Human Rights adopted?', o: ['In 1948', 'In 1789', 'In 1918', 'In 2000'], c: 0 },
        { p: 'What does it mean that rights are inalienable?', o: ['They can\'t be taken away or sold', 'They\'re only for foreigners', 'They change every year', 'They can be bought'], c: 0 },
        { p: 'Which is a civil and political right?', o: ['Freedom of expression', 'Housing', 'Health', 'Paid vacation'], c: 0 },
        { p: 'Which is an economic, social or cultural right?', o: ['Education', 'Voting', 'A fair trial', 'Freedom of assembly'], c: 0 },
        { p: 'What is citizenship?', o: ['Belonging to a political community with rights and duties', 'Living in a city', 'Having a passport to travel', 'Paying for public transport'], c: 0 },
        { p: 'Which is a duty of citizenship?', o: ['Obeying the law', 'Owning a car', 'Traveling abroad', 'Using social media'], c: 0 },
        { p: 'Who protects rights when they\'re violated?', o: ['Courts, ombudsmen and international bodies', 'Nobody', 'Only the media', 'Companies'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'International relations',
      teoria: [
        'International relations studies how states and other actors deal with each other: international organizations, companies and civil society groups. The Peace of Westphalia in 1648 is usually seen as the origin of the system of sovereign states that recognize each other as equals.',
        'Diplomacy settles differences through negotiation, via embassies and treaties. After World War II, the United Nations (UN) was founded in 1945 to keep the peace and promote cooperation; its Security Council has five permanent members with veto power.',
        'There are also regional and specialized organizations: the European Union, the African Union, the World Trade Organization or the World Health Organization. The big challenges — climate, pandemics, migration — don\'t stop at a border and call for cooperation, like the Paris Agreement on climate.',
      ],
      ejemplo: {
        enunciado: 'Two countries disagree over a border and agree to let an international court decide. Which path are they choosing?',
        pasos: [{ texto: 'They give up force and seek a solution under international law.' }, { texto: 'It\'s a peaceful path, like the one offered by the UN\'s International Court of Justice.' }],
      },
      preguntas: [
        { p: 'Which treaty is seen as the origin of the system of sovereign states?', o: ['The Peace of Westphalia', 'The Paris Agreement', 'Magna Carta', 'The Maastricht Treaty'], c: 0 },
        { p: 'When was the UN founded?', o: ['In 1945', 'In 1918', 'In 1648', 'In 1989'], c: 0 },
        { p: 'Why was the UN founded?', o: ['To keep the peace and promote cooperation', 'To govern every country', 'To organize the Olympic Games', 'To issue a world currency'], c: 0 },
        { p: 'How many permanent members does the Security Council have?', o: ['Five', 'Ten', 'One', 'Every country'], c: 0 },
        { p: 'What is diplomacy?', o: ['Settling differences through negotiation', 'Declaring war', 'Closing borders', 'Raising tariffs'], c: 0 },
        { p: 'Which organization deals with world trade?', o: ['The World Trade Organization', 'The World Health Organization', 'UNESCO', 'FIFA'], c: 0 },
        { p: 'Why do global challenges call for cooperation?', o: ['Because they don\'t stop at a single border', 'Because it\'s trendy', 'Because they\'re small', 'They don\'t'], c: 0 },
        { p: 'What is the Paris Agreement about?', o: ['Climate change', 'The wine trade', 'The French Revolution', 'Soccer'], c: 0 },
      ],
      fechas: [
        { t: 'Peace of Westphalia', a: 1648 },
        { t: 'Constitution of the United States', a: 1787 },
        { t: 'Declaration of the Rights of Man and of the Citizen', a: 1789 },
        { t: 'Founding of the UN', a: 1945 },
        { t: 'Universal Declaration of Human Rights', a: 1948 },
        { t: 'Maastricht Treaty (European Union)', a: 1992 },
        { t: 'Creation of the World Trade Organization', a: 1995 },
        { t: 'Paris Agreement on climate', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'How we organize ourselves in society, what culture is, and how population, migration and cities change.',
      errores: [
        'Thinking culture is inherited through genes: it\'s learned.',
        'Judging other customs as "weird" without understanding their context.',
        'Confusing natural increase (births minus deaths) with total growth, which adds migration.',
      ],
      consejo: 'Think of three roles you have today and what\'s expected of you in each one.',
    },
    economia: {
      intro: 'How we make choices with scarce resources, how prices are set, and what GDP, inflation and trade between countries measure.',
      errores: [
        'Forgetting opportunity cost: choosing something always means giving something else up.',
        'Confusing a rise in ONE price with inflation, which is a general rise.',
        'Taking GDP per capita as a measure of everyone\'s well-being: it doesn\'t say how wealth is shared.',
      ],
      consejo: 'To find equilibrium, set demand equal to supply and solve for P.',
    },
    politica: {
      intro: 'What the state is, how power is divided, what rights we have and how countries relate to one another.',
      errores: [
        'Confusing the state with the government: governments change, the state endures.',
        'Thinking human rights are only for a country\'s citizens: they belong to every person.',
        'Believing the UN is a world government: it coordinates sovereign states.',
      ],
      consejo: 'Look up your country\'s constitution and find how it divides the three branches of power.',
    },
  },
}
