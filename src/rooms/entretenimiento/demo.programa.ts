import type { PorIdioma } from '../../core/i18n/porIdioma'
/**
 * El programa «clásicos de ciencia ficción por ver» de Pep@, escrito a mano.
 *
 * Va aparte del contenido generado a propósito: el generador trocea el año en
 * dos llamadas y solo sabe concatenar arrays de primer nivel, así que un
 * objeto como este llegaba siempre a medias. Son diez títulos canónicos —
 * escribirlos cuesta menos que pelearse con el troceo.
 */
export interface ItemPrograma {
  titulo: string
  detalle: string
}

export const PROGRAMA_DEMO: PorIdioma<{ nombre: string; items: ItemPrograma[] }> = {
  es: {
    nombre: 'Clásicos de ciencia ficción pendientes',
    items: [
      { titulo: 'Solaris (1972)', detalle: 'Me la recomendaron cuando dije que Blade Runner me había dejado triste.' },
      { titulo: 'Stalker (1979)', detalle: 'Dicen que es lenta y que ese es justo el punto.' },
      { titulo: '2001: Una odisea del espacio', detalle: 'La he visto a trozos en clase de física; toca completa y sin pausas.' },
      { titulo: 'Metrópolis (1927)', detalle: 'Todo lo que me gusta del género sale de aquí, y no la he visto.' },
      { titulo: 'Primer (2004)', detalle: 'Rodada con casi nada de presupuesto; quiero ver hasta dónde llega la idea.' },
      { titulo: 'La llegada', detalle: 'Va de cómo el idioma te cambia la cabeza. Justo ahora que estudio uno.' },
      { titulo: 'Gattaca', detalle: 'Me la puso mi profesor de laboratorio como ejemplo de ética.' },
      { titulo: 'Akira', detalle: 'Después de Japón tengo pendiente el anime que todo el mundo cita.' },
      { titulo: 'Contact', detalle: 'Sagan otra vez: si el libro me gustó, la película debería.' },
      { titulo: 'Moon (2009)', detalle: 'Una sola persona, una base y una idea. Suena a mi tipo de película.' },
    ],
  },
  en: {
    nombre: 'Sci-fi classics to watch',
    items: [
      { titulo: 'Solaris (1972)', detalle: 'Someone recommended it when I said Blade Runner had left me sad.' },
      { titulo: 'Stalker (1979)', detalle: 'They say it is slow and that this is exactly the point.' },
      { titulo: '2001: A Space Odyssey', detalle: 'I have seen bits of it in physics class; time to watch it whole.' },
      { titulo: 'Metropolis (1927)', detalle: 'Everything I love about the genre comes from here, and I have not seen it.' },
      { titulo: 'Primer (2004)', detalle: 'Shot on almost no budget; I want to see how far the idea goes.' },
      { titulo: 'Arrival', detalle: 'It is about how language rewires you. Right while I am learning one.' },
      { titulo: 'Gattaca', detalle: 'My lab professor showed it to us as an ethics case.' },
      { titulo: 'Akira', detalle: 'After Japan I owe myself the anime everyone quotes.' },
      { titulo: 'Contact', detalle: 'Sagan again: if I liked the book, the film should land.' },
      { titulo: 'Moon (2009)', detalle: 'One person, one base, one idea. Sounds like my kind of film.' },
    ],
  },
  pt: {
    nombre: 'Clássicos de ficção científica pendentes',
    items: [
      { titulo: 'Solaris (1972)', detalle: 'Recomendaram quando eu disse que Blade Runner tinha me deixado triste.' },
      { titulo: 'Stalker (1979)', detalle: 'Dizem que é lento e que esse é exatamente o ponto.' },
      { titulo: '2001: Uma Odisseia no Espaço', detalle: 'Já vi pedaços dele na aula de física; hora de assistir inteiro e sem pausas.' },
      { titulo: 'Metropolis (1927)', detalle: 'Tudo que eu amo no gênero vem daqui, e eu nunca vi.' },
      { titulo: 'Primer (2004)', detalle: 'Filmado com quase nenhum orçamento; quero ver até onde a ideia vai.' },
      { titulo: 'A Chegada', detalle: 'É sobre como o idioma muda sua cabeça. Bem na hora em que estou estudando um.' },
      { titulo: 'Gattaca', detalle: 'Meu professor de laboratório mostrou como exemplo de ética.' },
      { titulo: 'Akira', detalle: 'Depois do Japão, falta assistir ao anime que todo mundo cita.' },
      { titulo: 'Contato', detalle: 'Sagan de novo: se gostei do livro, o filme deve entregar.' },
      { titulo: 'Moon (2009)', detalle: 'Uma pessoa só, uma base e uma ideia. Parece o tipo de filme que eu gosto.' },
    ],
  },
  fr: {
    nombre: 'Classiques de science-fiction à voir',
    items: [
      { titulo: 'Solaris (1972)', detalle: "On me l'a conseillé le jour où j'ai dit que Blade Runner m'avait laissé un goût triste." },
      { titulo: 'Stalker (1979)', detalle: "On dit que c'est lent et que c'est justement le but." },
      { titulo: "2001 : l'Odyssée de l'espace", detalle: 'Vu par bouts en cours de physique ; il est temps de le voir en entier, sans pause.' },
      { titulo: 'Metropolis (1927)', detalle: "Tout ce que j'aime dans ce genre vient de là, et je ne l'ai jamais vu." },
      { titulo: 'Primer (2004)', detalle: "Tourné avec presque aucun budget ; je veux voir jusqu'où l'idée va." },
      { titulo: 'Premier Contact', detalle: "Ça parle de comment la langue change ta façon de penser. Juste au moment où j'en apprends une." },
      { titulo: 'Gattaca', detalle: "Mon prof de labo l'a montré comme exemple d'éthique." },
      { titulo: 'Akira', detalle: 'Après le Japon, il me reste cet anime que tout le monde cite.' },
      { titulo: 'Contact', detalle: "Sagan encore : si le livre m'a plu, le film devrait aussi." },
      { titulo: 'Moon (2009)', detalle: "Une seule personne, une base et une idée. Ça ressemble au genre de film que j'aime." },
    ],
  },
  de: {
    nombre: 'Ausstehende Science-Fiction-Klassiker',
    items: [
      { titulo: 'Solaris (1972)', detalle: 'Jemand hat ihn mir empfohlen, als ich sagte, dass mich Blade Runner traurig gemacht hat.' },
      { titulo: 'Stalker (1979)', detalle: 'Man sagt, er sei langsam, und genau das sei der Punkt.' },
      { titulo: '2001: Odyssee im Weltraum', detalle: 'Ich habe ihn in Bruchstücken im Physikunterricht gesehen; Zeit, ihn ganz und ohne Pause zu sehen.' },
      { titulo: 'Metropolis (1927)', detalle: 'Alles, was ich am Genre liebe, kommt von hier, und ich habe ihn noch nie gesehen.' },
      { titulo: 'Primer (2004)', detalle: 'Mit fast keinem Budget gedreht; ich will sehen, wie weit die Idee trägt.' },
      { titulo: 'Arrival', detalle: 'Es geht darum, wie Sprache das Denken verändert. Genau jetzt, wo ich eine lerne.' },
      { titulo: 'Gattaca', detalle: 'Mein Laborprofessor hat ihn als Beispiel für Ethik gezeigt.' },
      { titulo: 'Akira', detalle: 'Nach Japan schulde ich mir noch den Anime, den alle zitieren.' },
      { titulo: 'Contact', detalle: 'Wieder Sagan: Wenn mir das Buch gefallen hat, sollte es auch der Film.' },
      { titulo: 'Moon (2009)', detalle: 'Eine einzige Person, eine Basis und eine Idee. Klingt nach meiner Art Film.' },
    ],
  },
  ja: {
    nombre: 'まだ観ていないSFクラシック',
    items: [
      { titulo: 'ソラリス (1972)', detalle: 'ブレードランナーで切なくなったと話したら、勧めてもらった一本です。' },
      { titulo: 'ストーカー (1979)', detalle: '遅いと言われていますが、それこそが狙いなのだそうです。' },
      { titulo: '2001年宇宙の旅', detalle: '物理の授業で断片だけ観ました。今度こそ通しで、一時停止なしで。' },
      { titulo: 'メトロポリス (1927)', detalle: 'このジャンルで好きなものは全部ここから来ているのに、まだ観ていません。' },
      { titulo: 'プライマー (2004)', detalle: 'ほぼ予算ゼロで撮られた作品。アイデアだけでどこまで行けるのか見たいです。' },
      { titulo: 'メッセージ', detalle: '言語が頭の中を変えていく話。ちょうど一つ学んでいる今にぴったりです。' },
      { titulo: 'ガタカ', detalle: '実験の先生が倫理の例として見せてくれました。' },
      { titulo: 'AKIRA', detalle: 'みんなが引き合いに出す伝説のアニメ。そろそろ観ないといけません。' },
      { titulo: 'コンタクト', detalle: 'またセーガン。原作が良かったのだから、映画も良いはずです。' },
      { titulo: '月に囚われた男 (2009)', detalle: '一人と基地一つとアイデア一つ。私好みの映画の予感がします。' },
    ],
  },
  zh: {
    nombre: '待看的科幻经典',
    items: [
      { titulo: '索拉里斯 (1972)', detalle: '我说《银翼杀手》让我难过之后，有人推荐了它。' },
      { titulo: '潜行者 (1979)', detalle: '都说它节奏慢，而慢正是它的意义所在。' },
      { titulo: '2001太空漫游', detalle: '物理课上只看过片段，该完整不暂停地看一遍了。' },
      { titulo: '大都会 (1927)', detalle: '我喜欢这个类型的一切都源于它，我却还没看过。' },
      { titulo: 'Primer (2004)', detalle: '几乎零成本拍出来的，想看看一个点子能走多远。' },
      { titulo: '降临', detalle: '讲语言如何改变思维。正好我在学一门语言。' },
      { titulo: '千钧一发', detalle: '实验课老师拿它当伦理学的例子。' },
      { titulo: '阿基拉', detalle: '从日本回来后，欠自己一部人人都引用的动画。' },
      { titulo: '超时空接触', detalle: '又是萨根：书我喜欢，电影应该也不会差。' },
      { titulo: '月球 (2009)', detalle: '一个人、一个基地、一个点子。听起来就是我的菜。' },
    ],
  },
  hi: {
    nombre: 'देखने के लिए बाक़ी साइंस फ़िक्शन क्लासिक्स',
    items: [
      { titulo: 'Solaris (1972)', detalle: 'जब मैंने कहा कि Blade Runner ने मुझे उदास कर दिया, तो किसी ने यह फ़िल्म सुझाई।' },
      { titulo: 'Stalker (1979)', detalle: 'कहते हैं धीमी है, और यही तो असल बात है।' },
      { titulo: '2001: A Space Odyssey', detalle: 'फ़िज़िक्स की क्लास में टुकड़ों में देखी है; अब पूरी और बिना रुके देखनी है।' },
      { titulo: 'Metropolis (1927)', detalle: 'इस जॉनर की जो भी चीज़ मुझे पसंद है, सब यहीं से निकली है, और यही फ़िल्म नहीं देखी।' },
      { titulo: 'Primer (2004)', detalle: 'लगभग बिना बजट के बनी; देखना है कि एक आइडिया कितनी दूर जाता है।' },
      { titulo: 'Arrival', detalle: 'यह इस बारे में है कि भाषा सोच बदल देती है। ठीक उसी दौर में जब एक नई भाषा सीखना चल रहा है।' },
      { titulo: 'Gattaca', detalle: 'लैब के प्रोफ़ेसर ने नैतिकता की मिसाल के तौर पर दिखाई थी।' },
      { titulo: 'Akira', detalle: 'जापान से लौटकर वह एनीमे देखना बाक़ी है जिसका हवाला सब देते हैं।' },
      { titulo: 'Contact', detalle: 'फिर से सेगन: किताब पसंद आई थी, तो फ़िल्म भी जमनी चाहिए।' },
      { titulo: 'Moon (2009)', detalle: 'एक इंसान, एक बेस और एक आइडिया। लगता है यह मेरी पसंद की फ़िल्म है।' },
    ],
  },
}
