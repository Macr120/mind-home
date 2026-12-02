import type { PorIdioma } from '../../../core/i18n/porIdioma'

/**
 * Banco del Ahorcado por idioma: su ALFABETO (el teclado del juego) y sus 100
 * palabras. Las palabras NO se traducen: se SUSTITUYEN por palabras bonitas y
 * cotidianas de ese idioma (la regla de la «palabra del día» del diario), en
 * MAYÚSCULAS. Pueden llevar diacríticos que se plieguen a una tecla del
 * alfabeto (Á→A en español); una letra que esté en `letras` (la Ñ, las umlauts
 * del alemán…) se juega tal cual.
 *
 * Solo escrituras alfabéticas: latinos + ruso (cirílico). Los idiomas sin rama
 * (ja/zh/ko/ar/hi, donde adivinar letra a letra no funciona) caen al INGLÉS
 * por la cascada de `enIdioma` — decisión registrada en el glosario.
 */

export interface BancoAhorcado {
  letras: string
  palabras: string[]
}

export const BANCOS_AHORCADO: PorIdioma<BancoAhorcado> = {
  es: {
    letras: 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ',
    palabras: [
      'ÁRBOL', 'MONTAÑA', 'GUITARRA', 'ELEFANTE', 'MARIPOSA', 'BIBLIOTECA', 'CHOCOLATE', 'VENTANA', 'PIRÁMIDE', 'DINOSAURIO',
      'TELÉFONO', 'CASTILLO', 'JIRAFA', 'HELADO', 'PLANETA', 'VOLCÁN', 'BRÚJULA', 'CANGREJO', 'ESPEJO', 'FANTASMA',
      'GALLETA', 'HORMIGA', 'INVIERNO', 'JARDÍN', 'LÁMPARA', 'MURCIÉLAGO', 'NARANJA', 'ORQUESTA', 'PAYASO', 'QUESO',
      'RELÁMPAGO', 'SEMÁFORO', 'TIBURÓN', 'UNICORNIO', 'VIOLÍN', 'ZANAHORIA', 'AVIÓN', 'BALLENA', 'CIRUELA', 'DELFÍN',
      'ESCALERA', 'FUEGO', 'GLOBO', 'HURACÁN', 'IGLESIA', 'JUGUETE', 'KOALA', 'LIMONADA', 'MERCADO', 'NUBE',
      'OSO', 'PINGÜINO', 'RATÓN', 'SERPIENTE', 'TORTUGA', 'UVA', 'VAMPIRO', 'YOGUR', 'ZAPATO', 'ARAÑA',
      'BOSQUE', 'CAMISETA', 'DRAGÓN', 'ESTRELLA', 'FLAUTA', 'GIRASOL', 'HOSPITAL', 'ISLA', 'JAMÓN', 'LEÓN',
      'MAGIA', 'NIEVE', 'OCÉANO', 'PELUCHE', 'RANA', 'SOMBRERO', 'TREN', 'VELERO', 'ZORRO', 'ANILLO',
      'BUFANDA', 'COMETA', 'DIAMANTE', 'ESQUELETO', 'FRESA', 'GAVIOTA', 'HAMACA', 'IMÁN', 'LADRILLO', 'MELÓN',
      'NIDO', 'OVEJA', 'PIRATA', 'ROBOT', 'SIRENA', 'TAMBOR', 'VACUNA', 'CIGÜEÑA', 'MUÑECA', 'PIÑATA',
    ],
  },
  en: {
    letras: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    palabras: [
      'TREE', 'MOUNTAIN', 'GUITAR', 'ELEPHANT', 'BUTTERFLY', 'LIBRARY', 'CHOCOLATE', 'WINDOW', 'PYRAMID', 'DINOSAUR',
      'TELEPHONE', 'CASTLE', 'GIRAFFE', 'ICECREAM', 'PLANET', 'VOLCANO', 'COMPASS', 'CRAB', 'MIRROR', 'GHOST',
      'COOKIE', 'ANT', 'WINTER', 'GARDEN', 'LAMP', 'BAT', 'ORANGE', 'ORCHESTRA', 'CLOWN', 'CHEESE',
      'LIGHTNING', 'RAINBOW', 'SHARK', 'UNICORN', 'VIOLIN', 'CARROT', 'AIRPLANE', 'WHALE', 'PLUM', 'DOLPHIN',
      'LADDER', 'FIRE', 'BALLOON', 'HURRICANE', 'CHURCH', 'TOY', 'KOALA', 'LEMONADE', 'MARKET', 'CLOUD',
      'BEAR', 'PENGUIN', 'MOUSE', 'SNAKE', 'TURTLE', 'GRAPE', 'VAMPIRE', 'YOGURT', 'SHOE', 'SPIDER',
      'FOREST', 'SHIRT', 'DRAGON', 'STAR', 'FLUTE', 'SUNFLOWER', 'HOSPITAL', 'ISLAND', 'HAM', 'LION',
      'MAGIC', 'SNOW', 'OCEAN', 'TEDDY', 'FROG', 'HAT', 'TRAIN', 'SAILBOAT', 'FOX', 'RING',
      'SCARF', 'KITE', 'DIAMOND', 'SKELETON', 'STRAWBERRY', 'SEAGULL', 'HAMMOCK', 'MAGNET', 'BRICK', 'MELON',
      'NEST', 'SHEEP', 'PIRATE', 'ROBOT', 'MERMAID', 'DRUM', 'VACCINE', 'STORK', 'DOLL', 'PINATA',
    ],
  },
  pt: {
    letras: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    palabras: [
      'ABACAXI', 'ANDORINHA', 'AZULEJO', 'BORBOLETA', 'BRIGADEIRO', 'CACHOEIRA', 'CADERNO', 'CANELA', 'CARANGUEJO', 'CASTANHA',
      'CEBOLA', 'CEGONHA', 'CHAPÉU', 'CHUVA', 'COELHO', 'COLHER', 'CORAÇÃO', 'CORUJA', 'COZINHA', 'DINHEIRO',
      'DOMINGO', 'ESCADA', 'ESPELHO', 'ESTRELA', 'FAROL', 'FEIJÃO', 'FLORESTA', 'FOGUEIRA', 'FORMIGA', 'GAIVOTA',
      'GIRASSOL', 'GOIABA', 'GOLFINHO', 'GUARDANAPO', 'IGREJA', 'ILHA', 'INVERNO', 'JABUTICABA', 'JANELA', 'JARDIM',
      'JOANINHA', 'LARANJA', 'LEITE', 'LIVRARIA', 'MAÇÃ', 'MADEIRA', 'MANTEIGA', 'MARACUJÁ', 'MELANCIA', 'MERCADO',
      'MOCHILA', 'MORANGO', 'NEVOEIRO', 'NINHO', 'NUVEM', 'OCEANO', 'ORVALHO', 'OVELHA', 'PADARIA', 'PALHAÇO',
      'PANDEIRO', 'PÁSSARO', 'PEIXE', 'PIMENTA', 'PINGUIM', 'PIPOCA', 'PRAIA', 'PRESUNTO', 'QUEIJO', 'RAPOSA',
      'RELÓGIO', 'SANDÁLIA', 'SAUDADE', 'SEREIA', 'SOMBRINHA', 'SORVETE', 'TAMBOR', 'TARTARUGA', 'TESOURA', 'TIJOLO',
      'TOALHA', 'TROVOADA', 'TUCANO', 'URSO', 'VASSOURA', 'VELEIRO', 'VENTO', 'VIOLÃO', 'VIZINHO', 'XÍCARA',
      'ZEBRA', 'ABELHA', 'AREIA', 'BALEIA', 'BONECA', 'CAFÉ', 'CANOA', 'CAVALO', 'CIDADE', 'DESERTO',
    ],
  },
  fr: {
    letras: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    palabras: [
      'ABEILLE', 'ARROSOIR', 'BAGUETTE', 'BALEINE', 'BATEAU', 'BOULANGER', 'BOUSSOLE', 'BROUILLARD', 'CABANE', 'CAILLOU',
      'CANARD', 'CAROTTE', 'CASSEROLE', 'CERISE', 'CHÂTEAU', 'CHEMINÉE', 'CHOCOLAT', 'CIGOGNE', 'CITRON', 'CLOCHER',
      'COQUELICOT', 'COUSSIN', 'CRAYON', 'CUILLÈRE', 'DAUPHIN', 'ÉCHARPE', 'ÉCUREUIL', 'ÉTOILE', 'FALAISE', 'FENÊTRE',
      'FLAMANT', 'FORÊT', 'FOUGÈRE', 'FRAISE', 'FROMAGE', 'GÂTEAU', 'GIRAFE', 'GRENOUILLE', 'GUITARE', 'HIBOU',
      'HIRONDELLE', 'HORLOGE', 'JARDIN', 'JONQUILLE', 'LAVANDE', 'LIBELLULE', 'LUMIÈRE', 'LUNE', 'MARCHÉ', 'MARMITE',
      'MOUETTE', 'MOULIN', 'MONTAGNE', 'MUGUET', 'MYRTILLE', 'NEIGE', 'NUAGE', 'OCÉAN', 'OISEAU', 'ORAGE',
      'PAPILLON', 'PARAPLUIE', 'PÊCHE', 'PEINTURE', 'PHARE', 'PIVOINE', 'PLUME', 'POTIRON', 'POUSSIN', 'PRINTEMPS',
      'RENARD', 'RIVIÈRE', 'ROSÉE', 'RUCHE', 'SABLE', 'SAPIN', 'SIRÈNE', 'SOLEIL', 'SOURIS', 'TAMBOUR',
      'TARTINE', 'THÉIÈRE', 'TISANE', 'TOURNESOL', 'TRAÎNEAU', 'TRÈFLE', 'TULIPE', 'VAGUE', 'VELOURS', 'VENDANGE',
      'VERGER', 'VIOLON', 'VOILIER', 'ÉCLAIR', 'ESCARGOT', 'FANFARE', 'GALET', 'JOURNAL', 'LANTERNE', 'MIEL',
    ],
  },
  de: {
    letras: 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ',
    palabras: [
      'AHORN', 'AMSEL', 'APFEL', 'BAUM', 'BIENE', 'BLUME', 'BRÖTCHEN', 'BRÜCKE', 'BUCHSTABE', 'DACHS',
      'DECKE', 'DRACHEN', 'EICHHÖRNCHEN', 'EIMER', 'EISBÄR', 'ERDBEERE', 'FAHRRAD', 'FEDER', 'FENSTER', 'FEUER',
      'FLÖTE', 'FROSCH', 'GABEL', 'GARTEN', 'GEIGE', 'GEWITTER', 'GITARRE', 'GLOCKE', 'HAFEN', 'HANDSCHUH',
      'HASE', 'HEIMAT', 'HERBST', 'HIMMEL', 'HONIG', 'IGEL', 'INSEL', 'KAFFEE', 'KAMIN', 'KARTOFFEL',
      'KASTANIE', 'KATZE', 'KERZE', 'KIRSCHE', 'KLAVIER', 'KOFFER', 'KÖNIGIN', 'KRANICH', 'KÜCHE', 'KUCHEN',
      'LATERNE', 'LÖFFEL', 'LÖWE', 'MANDEL', 'MÄRCHEN', 'MEER', 'MÖWE', 'MÜHLE', 'MUSCHEL', 'NACHBAR',
      'NEBEL', 'NELKE', 'OBST', 'PFANNE', 'PFERD', 'PILZ', 'REGEN', 'REGENBOGEN', 'SCHNECKE', 'SCHNEE',
      'SEGELBOOT', 'SESSEL', 'SOMMER', 'SONNE', 'SPIEGEL', 'STERN', 'TASSE', 'TAUBE', 'TEPPICH', 'TRAUM',
      'TROMPETE', 'TULPE', 'UHR', 'VOGEL', 'WALD', 'WANDERUNG', 'WOLKE', 'WÜSTE', 'ZEBRA', 'ZITRONE',
      'ZUCKER', 'ZWIEBEL', 'ANANAS', 'BÄCKER', 'BIBLIOTHEK', 'DELFIN', 'FÄHRE', 'GEMÜSE', 'HOLZ', 'KOMPASS',
    ],
  },
}
