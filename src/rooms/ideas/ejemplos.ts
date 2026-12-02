import type { TipoMapa } from '../../core/data/db'
import type { Idioma } from '../../core/i18n/idiomas'
import type { PorIdioma } from '../../core/i18n/porIdioma'
import { idiomaActual } from '../../core/i18n/useT'
import { EJEMPLOS_EN } from './ejemplosEn'
import type { MapaPropuesto } from './ia'
import type { NodoPropuesto } from './layouts'

/**
 * Un ejemplo de fábrica por formato, con su guía.
 *
 * Explicar un formato con palabras no sirve de mucho: lo que enseña es verlo
 * hecho y poder moverlo. Por eso el ejemplo se MATERIALIZA como un mapa normal
 * (`MapaIdeas.ejemplo`), con su guía encima del lienzo, y el usuario puede
 * editarlo, quedárselo de plantilla o tirarlo.
 *
 * El CONTENIDO no pasa por `dict.ts` —en cuanto se crea es un dato del usuario,
 * no texto de interfaz—, así que el catálogo está entero en cada idioma
 * (`ejemplosEn.ts`) y se elige completo al crear. La guía sí es interfaz: viaja
 * por `ideas.guia.<tipo>` y aquí solo queda su español de respaldo.
 */

/** Lo que se materializa: el mapa de ejemplo en un idioma. */
export interface ContenidoEjemplo {
  /** Nombre del mapa que se crea. */
  titulo: string
  /** Mismo contrato que devuelve la IA: se materializa por el mismo camino. */
  propuesta: MapaPropuesto
}

export interface EjemploMapa extends ContenidoEjemplo {
  /** Para qué sirve el formato y cómo se llena (2-3 frases). */
  guiaEs: string
}

const n = (texto: string, ...hijos: NodoPropuesto[]): NodoPropuesto => ({ texto, hijos })

/** Encadena los pasos de un flujo: cada uno cuelga del anterior. */
function cadena(pasos: NodoPropuesto[]): NodoPropuesto[] {
  for (let i = pasos.length - 1; i > 0; i--) pasos[i - 1].hijos = [pasos[i]]
  return pasos[0] ? pasos[0].hijos : []
}

const paso = (texto: string, forma?: NodoPropuesto['forma']): NodoPropuesto => ({ texto, hijos: [], forma })

const EJEMPLOS_PT: Record<TipoMapa, ContenidoEjemplo> = {
  mental: {
    titulo: 'Viagem ao Japão',
    propuesta: {
      raiz: 'Viagem ao Japão',
      ramas: [
        n('Rota', n('Tóquio'), n('Quioto'), n('Osaka')),
        n('Orçamento', n('Passagens'), n('Hotel'), n('Comida por dia')),
        n('O que levar', n('Adaptador'), n('JR Pass'), n('Sapatos confortáveis')),
        n('Antes de sair', n('Verificar o passaporte'), n('Trocar ienes')),
      ],
    },
  },

  arbol: {
    titulo: 'Fontes de energia',
    propuesta: {
      raiz: 'Fontes de energia',
      ramas: [
        n('Renováveis', n('Solar'), n('Eólica'), n('Hidrelétrica')),
        n('Fósseis', n('Carvão'), n('Petróleo'), n('Gás natural')),
        n('Nuclear', n('Fissão'), n('Fusão')),
      ],
    },
  },

  etimologia: {
    titulo: 'Ideia',
    propuesta: {
      raiz: 'Ideia',
      ramas: [
        n('Origem', n('Gr. idéa: ‘forma, aspecto’'), n('De ideîn: ‘ver’'), n('Ao português pelo latim')),
        n('Significados', n('Representação mental'), n('Plano ou intenção'), n('Conceito ou opinião')),
        n('Usos', n('«Ter uma ideia»'), n('«Nem ideia»'), n('«Acostumar-se com a ideia»')),
        n('Família de palavras', n('Ideal'), n('Idear'), n('Ideologia'), n('Ideário')),
      ],
    },
  },

  llaves: {
    titulo: 'Partes de uma bicicleta',
    propuesta: {
      raiz: 'Bicicleta',
      ramas: [
        n('Quadro', n('Tubo superior'), n('Garfo'), n('Selim')),
        n('Transmissão', n('Pedais'), n('Corrente'), n('Catraca')),
        n('Rodas', n('Aro'), n('Raios'), n('Câmara de ar')),
        n('Freios', n('Manetes'), n('Pastilhas')),
      ],
    },
  },

  circulo: {
    titulo: 'Café',
    propuesta: {
      raiz: 'Café',
      ramas: [
        n('Tem cafeína'),
        n('Cresce nos trópicos'),
        n('Arábica e robusta'),
        n('Torra clara ou escura'),
        n('Espresso'),
        n('Colhido à mão'),
        n('Descafeinado'),
        n('Segunda bebida mais consumida do mundo'),
      ],
    },
  },

  flujo: {
    titulo: 'Marcar uma consulta médica',
    propuesta: {
      raiz: 'Preciso de uma consulta',
      formaRaiz: 'inicio',
      ramas: cadena([
        paso('Preciso de uma consulta', 'inicio'),
        paso('Abrir o app do plano de saúde'),
        paso('Tem horário esta semana?', 'decision'),
        paso('Escolher dia e horário'),
        paso('Confirmar e salvar'),
        paso('Colocar no calendário', 'fin'),
      ]),
    },
  },

  linea: {
    titulo: 'História da internet',
    propuesta: {
      raiz: 'História da internet',
      ramas: [
        n('1969 · Nasce a ARPANET', n('Quatro universidades')),
        n('1983 · O TCP/IP é adotado'),
        n('1991 · Primeiro site público', n('Tim Berners-Lee')),
        n('2004 · Chegam as redes sociais'),
        n('2007 · O celular domina tudo'),
      ],
    },
  },

  ciclo: {
    titulo: 'O ciclo da água',
    propuesta: {
      raiz: 'O ciclo da água',
      ramas: [
        n('Evaporação', n('O sol aquece o mar')),
        n('Condensação', n('As nuvens se formam')),
        n('Precipitação', n('Chove ou neva')),
        n('Escoamento', n('Os rios voltam ao mar')),
      ],
    },
  },

  piramide: {
    titulo: 'Pirâmide de Maslow',
    propuesta: {
      raiz: 'Pirâmide de Maslow',
      ramas: [],
      conjuntos: ['Autorrealização', 'Reconhecimento', 'Afeto e segurança', 'Necessidades básicas'],
      elementos: [
        { texto: 'Criar e dar sentido', zona: 'p1' },
        { texto: 'Respeito e conquistas', zona: 'p2' },
        { texto: 'Amizade e parceria', zona: 'p3' },
        { texto: 'Casa e trabalho', zona: 'p3' },
        { texto: 'Comer e dormir', zona: 'p4' },
        { texto: 'Saúde', zona: 'p4' },
      ],
    },
  },

  venn: {
    titulo: 'Cães e gatos',
    propuesta: {
      raiz: 'Cães e gatos',
      ramas: [],
      conjuntos: ['Cães', 'Gatos'],
      elementos: [
        { texto: 'Saem para passear', zona: 'a' },
        { texto: 'Obedecem a comandos', zona: 'a' },
        { texto: 'Se limpam sozinhos', zona: 'b' },
        { texto: 'Usam caixa de areia', zona: 'b' },
        { texto: 'Mamíferos', zona: 'ab' },
        { texto: 'Precisam de vacinas', zona: 'ab' },
        { texto: 'Vivem dentro de casa', zona: 'ab' },
      ],
    },
  },

  comparacion: {
    titulo: 'Café ou chá',
    propuesta: {
      raiz: 'Café ou chá',
      ramas: [],
      conjuntos: ['Café', 'Chá'],
      elementos: [
        { texto: 'Mais cafeína', zona: 'izq' },
        { texto: 'Sabor tostado', zona: 'izq' },
        { texto: 'Ambos tomados quentes', zona: 'centro' },
        { texto: 'Cheios de antioxidantes', zona: 'centro' },
        { texto: 'Mais suave', zona: 'der' },
        { texto: 'Variedades incontáveis', zona: 'der' },
      ],
    },
  },

  proscontras: {
    titulo: 'Trabalhar em casa',
    propuesta: {
      raiz: 'Trabalhar em casa',
      ramas: [],
      elementos: [
        { texto: 'Sem deslocamento', zona: 'izq', peso: 5 },
        { texto: 'Horário flexível', zona: 'izq', peso: 4 },
        { texto: 'Como em casa', zona: 'izq', peso: 2 },
        { texto: 'Menos contato com a equipe', zona: 'der', peso: 4 },
        { texto: 'Difícil desligar', zona: 'der', peso: 3 },
        { texto: 'Conta de luz mais alta', zona: 'der', peso: 1 },
      ],
    },
  },

  fuerzas: {
    titulo: 'Correr pela manhã',
    propuesta: {
      raiz: 'Correr pela manhã',
      ramas: [],
      elementos: [
        { texto: 'Quero dormir melhor', zona: 'izq', peso: 4 },
        { texto: 'Tenho um parque perto', zona: 'izq', peso: 3 },
        { texto: 'Uma amiga me acompanha', zona: 'izq', peso: 4 },
        { texto: 'Durmo tarde', zona: 'der', peso: 5 },
        { texto: 'Faz frio ao amanhecer', zona: 'der', peso: 3 },
        { texto: 'Meu tênis já era', zona: 'der', peso: 2 },
      ],
    },
  },

  foda: {
    titulo: 'Abrir uma cafeteria',
    propuesta: {
      raiz: 'Abrir uma cafeteria',
      ramas: [],
      elementos: [
        { texto: 'Entendo muito de café', zona: 'f' },
        { texto: 'Receita própria de pão', zona: 'f' },
        { texto: 'Pouco capital', zona: 'd' },
        { texto: 'Nunca contratei ninguém', zona: 'd' },
        { texto: 'Bairro sem cafeterias', zona: 'o' },
        { texto: 'Escritórios a duas quadras', zona: 'o' },
        { texto: 'O aluguel está subindo', zona: 'a' },
        { texto: 'Uma rede está abrindo perto', zona: 'a' },
      ],
    },
  },

  eisenhower: {
    titulo: 'Minha semana',
    propuesta: {
      raiz: 'Minha semana',
      ramas: [],
      elementos: [
        { texto: 'Entregar o relatório hoje', zona: 'hacer' },
        { texto: 'Ligar para o dentista', zona: 'hacer' },
        { texto: 'Preparar a apresentação', zona: 'agendar' },
        { texto: 'Fazer exercício', zona: 'agendar' },
        { texto: 'Pedir o material', zona: 'delegar' },
        { texto: 'Responder ao fornecedor', zona: 'delegar' },
        { texto: 'Ficar no celular o tempo todo', zona: 'quitar' },
        { texto: 'Reunião sem pauta', zona: 'quitar' },
      ],
    },
  },

  decision: {
    titulo: 'Aceito o emprego novo?',
    propuesta: {
      raiz: 'Aceito o emprego novo?',
      ramas: [
        n('Aceito', n('Salário mais alto'), n('Mudar de cidade'), n('Começar do zero')),
        n('Fico', n('Equipe que já conheço'), n('Teto salarial')),
        n('Negociar para ficar', n('Pode dar certo'), n('Pode ficar estranho')),
      ],
    },
  },

  tier: {
    titulo: 'Meus cafés da manhã',
    propuesta: {
      raiz: 'Meus cafés da manhã',
      ramas: [],
      elementos: [
        { texto: 'Chilaquiles', zona: 's' },
        { texto: 'Ovos rancheros', zona: 's' },
        { texto: 'Fruta com iogurte', zona: 'a' },
        { texto: 'Molletes', zona: 'a' },
        { texto: 'Torrada', zona: 'b' },
        { texto: 'Cereal de caixinha', zona: 'c' },
        { texto: 'Só café', zona: 'd' },
        { texto: 'Tamales', zona: 'sin' },
      ],
    },
  },

  matriz: {
    titulo: 'Qual notebook eu compro?',
    propuesta: {
      raiz: 'Qual notebook eu compro?',
      ramas: [],
      criterios: [
        { texto: 'Preço', peso: 5 },
        { texto: 'Bateria', peso: 4 },
        { texto: 'Peso', peso: 3 },
        { texto: 'Tela', peso: 2 },
      ],
      opciones: [
        { texto: 'O barato', puntajes: [5, 3, 3, 2] },
        { texto: 'O leve', puntajes: [3, 4, 5, 3] },
        { texto: 'O potente', puntajes: [1, 2, 2, 5] },
      ],
    },
  },

  ishikawa: {
    titulo: 'O bolo não cresceu',
    propuesta: {
      raiz: 'O bolo não cresceu',
      ramas: [
        n('Ingredientes', n('Fermento vencido'), n('Ovos gelados')),
        n('Método', n('Bati demais a massa'), n('Abri o forno cedo demais')),
        n('Equipamento', n('Forno descalibrado'), n('Forma grande demais')),
        n('Medição', n('Medi com xícara, não com balança')),
      ],
    },
  },
}

const EJEMPLOS_FR: Record<TipoMapa, ContenidoEjemplo> = {
  mental: {
    titulo: 'Voyage au Japon',
    propuesta: {
      raiz: 'Voyage au Japon',
      ramas: [
        n('Itinéraire', n('Tokyo'), n('Kyoto'), n('Osaka')),
        n('Budget', n('Vols'), n('Hôtel'), n('Repas par jour')),
        n('Quoi emporter', n('Adaptateur'), n('JR Pass'), n('Chaussures confortables')),
        n('Avant de partir', n('Vérifier le passeport'), n('Changer des yens')),
      ],
    },
  },

  arbol: {
    titulo: "Sources d'énergie",
    propuesta: {
      raiz: "Sources d'énergie",
      ramas: [
        n('Renouvelables', n('Solaire'), n('Éolienne'), n('Hydraulique')),
        n('Fossiles', n('Charbon'), n('Pétrole'), n('Gaz naturel')),
        n('Nucléaire', n('Fission'), n('Fusion')),
      ],
    },
  },

  etimologia: {
    titulo: 'Idée',
    propuesta: {
      raiz: 'Idée',
      ramas: [
        n(
          'Origine',
          n('Gr. idéa : ‘forme, aspect’'),
          n('De ideîn : ‘voir’'),
          n('Vers le français par le latin'),
        ),
        n('Significations', n('Représentation mentale'), n('Projet ou intention'), n('Concept ou opinion')),
        n('Usages', n('«Avoir une idée»'), n('«Aucune idée»'), n("«Se faire à l'idée»")),
        n('Famille de mots', n('Idéal'), n('Idéaliser'), n('Idéologie')),
      ],
    },
  },

  llaves: {
    titulo: "Les pièces d'un vélo",
    propuesta: {
      raiz: 'Vélo',
      ramas: [
        n('Cadre', n('Tube supérieur'), n('Fourche'), n('Selle')),
        n('Transmission', n('Pédales'), n('Chaîne'), n('Pignons')),
        n('Roues', n('Jante'), n('Rayons'), n('Chambre à air')),
        n('Freins', n('Leviers'), n('Plaquettes')),
      ],
    },
  },

  circulo: {
    titulo: 'Le café',
    propuesta: {
      raiz: 'Le café',
      ramas: [
        n('Contient de la caféine'),
        n('Pousse sous les tropiques'),
        n('Arabica et robusta'),
        n('Torréfaction claire ou foncée'),
        n('Expresso'),
        n('Récolté à la main'),
        n('Décaféiné'),
        n('Deuxième boisson la plus bue au monde'),
      ],
    },
  },

  flujo: {
    titulo: 'Prendre un rendez-vous médical',
    propuesta: {
      raiz: "J'ai besoin d'une consultation",
      formaRaiz: 'inicio',
      ramas: cadena([
        paso("J'ai besoin d'une consultation", 'inicio'),
        paso("Ouvrir l'appli de l'assurance"),
        paso('Un créneau cette semaine ?', 'decision'),
        paso('Choisir un jour et une heure'),
        paso('Confirmer et enregistrer'),
        paso("L'ajouter au calendrier", 'fin'),
      ]),
    },
  },

  linea: {
    titulo: "Histoire d'Internet",
    propuesta: {
      raiz: "Histoire d'Internet",
      ramas: [
        n("1969 · Naissance d'ARPANET", n('Quatre universités')),
        n('1983 · Adoption de TCP/IP'),
        n('1991 · Premier site web public', n('Tim Berners-Lee')),
        n('2004 · Arrivée des réseaux sociaux'),
        n('2007 · Le mobile prend le dessus'),
      ],
    },
  },

  ciclo: {
    titulo: "Le cycle de l'eau",
    propuesta: {
      raiz: "Le cycle de l'eau",
      ramas: [
        n('Évaporation', n('Le soleil chauffe la mer')),
        n('Condensation', n('Les nuages se forment')),
        n('Précipitations', n('Il pleut ou il neige')),
        n('Ruissellement', n('Les rivières retournent à la mer')),
      ],
    },
  },

  piramide: {
    titulo: 'La pyramide de Maslow',
    propuesta: {
      raiz: 'La pyramide de Maslow',
      ramas: [],
      conjuntos: ['Accomplissement de soi', 'Estime', 'Amour et sécurité', 'Besoins de base'],
      elementos: [
        { texto: 'Créer et donner du sens', zona: 'p1' },
        { texto: 'Respect et réussite', zona: 'p2' },
        { texto: 'Amitié et couple', zona: 'p3' },
        { texto: 'Un foyer et un travail', zona: 'p3' },
        { texto: 'Manger et dormir', zona: 'p4' },
        { texto: 'Santé', zona: 'p4' },
      ],
    },
  },

  venn: {
    titulo: 'Chiens et chats',
    propuesta: {
      raiz: 'Chiens et chats',
      ramas: [],
      conjuntos: ['Chiens', 'Chats'],
      elementos: [
        { texto: 'Sortent en promenade', zona: 'a' },
        { texto: 'Obéissent aux ordres', zona: 'a' },
        { texto: 'Font leur toilette seuls', zona: 'b' },
        { texto: 'Utilisent une litière', zona: 'b' },
        { texto: 'Mammifères', zona: 'ab' },
        { texto: 'Ont besoin de vaccins', zona: 'ab' },
        { texto: "Vivent à l'intérieur", zona: 'ab' },
      ],
    },
  },

  comparacion: {
    titulo: 'Café ou thé',
    propuesta: {
      raiz: 'Café ou thé',
      ramas: [],
      conjuntos: ['Café', 'Thé'],
      elementos: [
        { texto: 'Plus de caféine', zona: 'izq' },
        { texto: 'Goût torréfié', zona: 'izq' },
        { texto: 'Se boivent chauds tous les deux', zona: 'centro' },
        { texto: "Pleins d'antioxydants", zona: 'centro' },
        { texto: 'Plus doux', zona: 'der' },
        { texto: 'Variétés infinies', zona: 'der' },
      ],
    },
  },

  proscontras: {
    titulo: 'Travailler à domicile',
    propuesta: {
      raiz: 'Travailler à domicile',
      ramas: [],
      elementos: [
        { texto: 'Pas de trajet', zona: 'izq', peso: 5 },
        { texto: 'Horaires flexibles', zona: 'izq', peso: 4 },
        { texto: 'Je mange à la maison', zona: 'izq', peso: 2 },
        { texto: "Moins de contact avec l'équipe", zona: 'der', peso: 4 },
        { texto: 'Difficile de décrocher', zona: 'der', peso: 3 },
        { texto: "Facture d'électricité plus élevée", zona: 'der', peso: 1 },
      ],
    },
  },

  fuerzas: {
    titulo: 'Courir le matin',
    propuesta: {
      raiz: 'Courir le matin',
      ramas: [],
      elementos: [
        { texto: 'Je veux mieux dormir', zona: 'izq', peso: 4 },
        { texto: "J'ai un parc à côté", zona: 'izq', peso: 3 },
        { texto: "Une amie m'accompagne", zona: 'izq', peso: 4 },
        { texto: 'Je me couche tard', zona: 'der', peso: 5 },
        { texto: "Il fait froid à l'aube", zona: 'der', peso: 3 },
        { texto: 'Mes baskets sont fichues', zona: 'der', peso: 2 },
      ],
    },
  },

  foda: {
    titulo: 'Ouvrir un café',
    propuesta: {
      raiz: 'Ouvrir un café',
      ramas: [],
      elementos: [
        { texto: "Je m'y connais en café", zona: 'f' },
        { texto: 'Recette de pain maison', zona: 'f' },
        { texto: 'Peu de capital', zona: 'd' },
        { texto: "Je n'ai jamais embauché personne", zona: 'd' },
        { texto: 'Pas de café dans le quartier', zona: 'o' },
        { texto: 'Des bureaux à deux rues', zona: 'o' },
        { texto: "Le loyer ne cesse d'augmenter", zona: 'a' },
        { texto: 'Une chaîne ouvre à côté', zona: 'a' },
      ],
    },
  },

  eisenhower: {
    titulo: 'Ma semaine',
    propuesta: {
      raiz: 'Ma semaine',
      ramas: [],
      elementos: [
        { texto: "Envoyer le rapport aujourd'hui", zona: 'hacer' },
        { texto: 'Appeler le dentiste', zona: 'hacer' },
        { texto: 'Préparer la présentation', zona: 'agendar' },
        { texto: 'Faire du sport', zona: 'agendar' },
        { texto: 'Commander le matériel', zona: 'delegar' },
        { texto: 'Répondre au fournisseur', zona: 'delegar' },
        { texto: 'Regarder mon téléphone sans arrêt', zona: 'quitar' },
        { texto: 'Réunion sans ordre du jour', zona: 'quitar' },
      ],
    },
  },

  decision: {
    titulo: 'Dois-je accepter le nouveau poste ?',
    propuesta: {
      raiz: 'Dois-je accepter le nouveau poste ?',
      ramas: [
        n('Accepter', n('Salaire plus élevé'), n('Déménager'), n('Repartir de zéro')),
        n('Rester', n('Une équipe que je connais déjà'), n('Plafond de salaire')),
        n('Négocier pour rester', n('Ça pourrait bien se passer'), n('Ça pourrait devenir gênant')),
      ],
    },
  },

  tier: {
    titulo: 'Mes petits-déjeuners',
    propuesta: {
      raiz: 'Mes petits-déjeuners',
      ramas: [],
      elementos: [
        { texto: 'Chilaquiles', zona: 's' },
        { texto: 'Œufs à la mexicaine', zona: 's' },
        { texto: 'Fruits et yaourt', zona: 'a' },
        { texto: 'Molletes', zona: 'a' },
        { texto: 'Toast', zona: 'b' },
        { texto: 'Céréales en boîte', zona: 'c' },
        { texto: 'Juste un café', zona: 'd' },
        { texto: 'Tamales', zona: 'sin' },
      ],
    },
  },

  matriz: {
    titulo: 'Quel ordinateur portable acheter ?',
    propuesta: {
      raiz: 'Quel ordinateur portable acheter ?',
      ramas: [],
      criterios: [
        { texto: 'Prix', peso: 5 },
        { texto: 'Batterie', peso: 4 },
        { texto: 'Poids', peso: 3 },
        { texto: 'Écran', peso: 2 },
      ],
      opciones: [
        { texto: 'Le pas cher', puntajes: [5, 3, 3, 2] },
        { texto: 'Le léger', puntajes: [3, 4, 5, 3] },
        { texto: 'Le puissant', puntajes: [1, 2, 2, 5] },
      ],
    },
  },

  ishikawa: {
    titulo: "Le gâteau n'a pas gonflé",
    propuesta: {
      raiz: "Le gâteau n'a pas gonflé",
      ramas: [
        n('Ingrédients', n('Levure périmée'), n('Œufs froids')),
        n('Méthode', n('Pâte trop travaillée'), n('Four ouvert trop tôt')),
        n('Équipement', n('Four mal calibré'), n('Moule trop grand')),
        n('Mesure', n('Mesuré à la tasse, pas à la balance')),
      ],
    },
  },
}

const EJEMPLOS_DE: Record<TipoMapa, ContenidoEjemplo> = {
  mental: {
    titulo: 'Japanreise',
    propuesta: {
      raiz: 'Japanreise',
      ramas: [
        n('Route', n('Tokio'), n('Kyoto'), n('Osaka')),
        n('Budget', n('Flüge'), n('Hotel'), n('Essen pro Tag')),
        n('Was mitnehmen', n('Adapter'), n('JR Pass'), n('Bequeme Schuhe')),
        n('Vor der Abreise', n('Reisepass prüfen'), n('Yen wechseln')),
      ],
    },
  },

  arbol: {
    titulo: 'Energiequellen',
    propuesta: {
      raiz: 'Energiequellen',
      ramas: [
        n('Erneuerbar', n('Solar'), n('Wind'), n('Wasserkraft')),
        n('Fossil', n('Kohle'), n('Erdöl'), n('Erdgas')),
        n('Kernkraft', n('Kernspaltung'), n('Kernfusion')),
      ],
    },
  },

  etimologia: {
    titulo: 'Idee',
    propuesta: {
      raiz: 'Idee',
      ramas: [
        n(
          'Ursprung',
          n('Griech. idéa: „Form, Gestalt“'),
          n('Von ideîn: „sehen“'),
          n('Über das Latein ins Deutsche'),
        ),
        n('Bedeutungen', n('Gedankenbild'), n('Plan oder Absicht'), n('Konzept oder Meinung')),
        n('Verwendung', n('„Eine Idee haben“'), n('„Keine Ahnung“'), n('„Mit einer Idee spielen“')),
        n('Wortfamilie', n('Ideal'), n('Idealisieren'), n('Ideologie')),
      ],
    },
  },

  llaves: {
    titulo: 'Teile eines Fahrrads',
    propuesta: {
      raiz: 'Fahrrad',
      ramas: [
        n('Rahmen', n('Oberrohr'), n('Gabel'), n('Sattel')),
        n('Antrieb', n('Pedale'), n('Kette'), n('Ritzel')),
        n('Räder', n('Felge'), n('Speichen'), n('Schlauch')),
        n('Bremsen', n('Bremshebel'), n('Bremsbeläge')),
      ],
    },
  },

  circulo: {
    titulo: 'Kaffee',
    propuesta: {
      raiz: 'Kaffee',
      ramas: [
        n('Enthält Koffein'),
        n('Wächst in den Tropen'),
        n('Arabica und Robusta'),
        n('Helle oder dunkle Röstung'),
        n('Espresso'),
        n('Von Hand gepflückt'),
        n('Koffeinfrei'),
        n('Zweitmeistgetrunkenes Getränk der Welt'),
      ],
    },
  },

  flujo: {
    titulo: 'Einen Arzttermin buchen',
    propuesta: {
      raiz: 'Ich brauche einen Termin',
      formaRaiz: 'inicio',
      ramas: cadena([
        paso('Ich brauche einen Termin', 'inicio'),
        paso('Die App der Versicherung öffnen'),
        paso('Gibt es diese Woche einen Termin?', 'decision'),
        paso('Tag und Uhrzeit wählen'),
        paso('Bestätigen und speichern'),
        paso('In den Kalender eintragen', 'fin'),
      ]),
    },
  },

  linea: {
    titulo: 'Geschichte des Internets',
    propuesta: {
      raiz: 'Geschichte des Internets',
      ramas: [
        n('1969 · ARPANET entsteht', n('Vier Universitäten')),
        n('1983 · TCP/IP wird eingeführt'),
        n('1991 · Erste öffentliche Website', n('Tim Berners-Lee')),
        n('2004 · Soziale Netzwerke kommen auf'),
        n('2007 · Das Handy übernimmt alles'),
      ],
    },
  },

  ciclo: {
    titulo: 'Der Wasserkreislauf',
    propuesta: {
      raiz: 'Der Wasserkreislauf',
      ramas: [
        n('Verdunstung', n('Die Sonne erwärmt das Meer')),
        n('Kondensation', n('Wolken bilden sich')),
        n('Niederschlag', n('Es regnet oder schneit')),
        n('Abfluss', n('Flüsse fließen zurück ins Meer')),
      ],
    },
  },

  piramide: {
    titulo: 'Maslows Bedürfnispyramide',
    propuesta: {
      raiz: 'Maslows Bedürfnispyramide',
      ramas: [],
      conjuntos: ['Selbstverwirklichung', 'Wertschätzung', 'Liebe und Sicherheit', 'Grundbedürfnisse'],
      elementos: [
        { texto: 'Sinn schaffen und finden', zona: 'p1' },
        { texto: 'Respekt und Erfolge', zona: 'p2' },
        { texto: 'Freundschaft und Partnerschaft', zona: 'p3' },
        { texto: 'Zuhause und Arbeit', zona: 'p3' },
        { texto: 'Essen und Schlafen', zona: 'p4' },
        { texto: 'Gesundheit', zona: 'p4' },
      ],
    },
  },

  venn: {
    titulo: 'Hunde und Katzen',
    propuesta: {
      raiz: 'Hunde und Katzen',
      ramas: [],
      conjuntos: ['Hunde', 'Katzen'],
      elementos: [
        { texto: 'Gehen spazieren', zona: 'a' },
        { texto: 'Befolgen Kommandos', zona: 'a' },
        { texto: 'Putzen sich selbst', zona: 'b' },
        { texto: 'Benutzen ein Katzenklo', zona: 'b' },
        { texto: 'Säugetiere', zona: 'ab' },
        { texto: 'Brauchen Impfungen', zona: 'ab' },
        { texto: 'Leben drinnen', zona: 'ab' },
      ],
    },
  },

  comparacion: {
    titulo: 'Kaffee oder Tee',
    propuesta: {
      raiz: 'Kaffee oder Tee',
      ramas: [],
      conjuntos: ['Kaffee', 'Tee'],
      elementos: [
        { texto: 'Mehr Koffein', zona: 'izq' },
        { texto: 'Gerösteter Geschmack', zona: 'izq' },
        { texto: 'Beide werden heiß getrunken', zona: 'centro' },
        { texto: 'Voller Antioxidantien', zona: 'centro' },
        { texto: 'Milder', zona: 'der' },
        { texto: 'Unzählige Sorten', zona: 'der' },
      ],
    },
  },

  proscontras: {
    titulo: 'Von zu Hause arbeiten',
    propuesta: {
      raiz: 'Von zu Hause arbeiten',
      ramas: [],
      elementos: [
        { texto: 'Kein Arbeitsweg', zona: 'izq', peso: 5 },
        { texto: 'Flexible Zeiten', zona: 'izq', peso: 4 },
        { texto: 'Ich esse zu Hause', zona: 'izq', peso: 2 },
        { texto: 'Weniger Kontakt zum Team', zona: 'der', peso: 4 },
        { texto: 'Schwer abzuschalten', zona: 'der', peso: 3 },
        { texto: 'Höhere Stromrechnung', zona: 'der', peso: 1 },
      ],
    },
  },

  fuerzas: {
    titulo: 'Morgens laufen gehen',
    propuesta: {
      raiz: 'Morgens laufen gehen',
      ramas: [],
      elementos: [
        { texto: 'Ich will besser schlafen', zona: 'izq', peso: 4 },
        { texto: 'Es gibt einen Park in der Nähe', zona: 'izq', peso: 3 },
        { texto: 'Eine Freundin läuft mit', zona: 'izq', peso: 4 },
        { texto: 'Ich gehe spät ins Bett', zona: 'der', peso: 5 },
        { texto: 'Morgens ist es kalt', zona: 'der', peso: 3 },
        { texto: 'Meine Laufschuhe sind hinüber', zona: 'der', peso: 2 },
      ],
    },
  },

  foda: {
    titulo: 'Ein Café eröffnen',
    propuesta: {
      raiz: 'Ein Café eröffnen',
      ramas: [],
      elementos: [
        { texto: 'Ich kenne mich mit Kaffee aus', zona: 'f' },
        { texto: 'Eigenes Brotrezept', zona: 'f' },
        { texto: 'Wenig Kapital', zona: 'd' },
        { texto: 'Ich habe noch nie jemanden eingestellt', zona: 'd' },
        { texto: 'Kein Café in der Gegend', zona: 'o' },
        { texto: 'Büros zwei Straßen weiter', zona: 'o' },
        { texto: 'Die Miete steigt ständig', zona: 'a' },
        { texto: 'Eine Kette eröffnet in der Nähe', zona: 'a' },
      ],
    },
  },

  eisenhower: {
    titulo: 'Meine Woche',
    propuesta: {
      raiz: 'Meine Woche',
      ramas: [],
      elementos: [
        { texto: 'Bericht heute abschicken', zona: 'hacer' },
        { texto: 'Zahnarzt anrufen', zona: 'hacer' },
        { texto: 'Präsentation vorbereiten', zona: 'agendar' },
        { texto: 'Sport machen', zona: 'agendar' },
        { texto: 'Material bestellen', zona: 'delegar' },
        { texto: 'Lieferanten antworten', zona: 'delegar' },
        { texto: 'Ständig aufs Handy schauen', zona: 'quitar' },
        { texto: 'Meeting ohne Tagesordnung', zona: 'quitar' },
      ],
    },
  },

  decision: {
    titulo: 'Nehme ich den neuen Job an?',
    propuesta: {
      raiz: 'Nehme ich den neuen Job an?',
      ramas: [
        n('Annehmen', n('Höheres Gehalt'), n('Umzug in eine andere Stadt'), n('Neu anfangen')),
        n('Bleiben', n('Ein Team, das ich schon kenne'), n('Gehaltsdeckel')),
        n('Über das Bleiben verhandeln', n('Könnte gut ausgehen'), n('Könnte unangenehm werden')),
      ],
    },
  },

  tier: {
    titulo: 'Meine Frühstücke',
    propuesta: {
      raiz: 'Meine Frühstücke',
      ramas: [],
      elementos: [
        { texto: 'Chilaquiles', zona: 's' },
        { texto: 'Ranchero-Eier', zona: 's' },
        { texto: 'Obst mit Joghurt', zona: 'a' },
        { texto: 'Molletes', zona: 'a' },
        { texto: 'Toast', zona: 'b' },
        { texto: 'Frühstücksflocken aus der Packung', zona: 'c' },
        { texto: 'Nur Kaffee', zona: 'd' },
        { texto: 'Tamales', zona: 'sin' },
      ],
    },
  },

  matriz: {
    titulo: 'Welchen Laptop kaufe ich?',
    propuesta: {
      raiz: 'Welchen Laptop kaufe ich?',
      ramas: [],
      criterios: [
        { texto: 'Preis', peso: 5 },
        { texto: 'Akku', peso: 4 },
        { texto: 'Gewicht', peso: 3 },
        { texto: 'Bildschirm', peso: 2 },
      ],
      opciones: [
        { texto: 'Der günstige', puntajes: [5, 3, 3, 2] },
        { texto: 'Der leichte', puntajes: [3, 4, 5, 3] },
        { texto: 'Der starke', puntajes: [1, 2, 2, 5] },
      ],
    },
  },

  ishikawa: {
    titulo: 'Der Kuchen ist nicht aufgegangen',
    propuesta: {
      raiz: 'Der Kuchen ist nicht aufgegangen',
      ramas: [
        n('Zutaten', n('Abgelaufenes Backpulver'), n('Kalte Eier')),
        n('Methode', n('Teig zu lange gerührt'), n('Backofen zu früh geöffnet')),
        n('Ausrüstung', n('Backofen falsch kalibriert'), n('Form zu groß')),
        n('Messung', n('Mit Tasse statt Waage gemessen')),
      ],
    },
  },
}

const EJEMPLOS_JA: Record<TipoMapa, ContenidoEjemplo> = {
  mental: {
    titulo: 'メキシコ旅行',
    propuesta: {
      raiz: 'メキシコ旅行',
      ramas: [
        n('ルート', n('メキシコシティ'), n('オアハカ'), n('メリダ')),
        n('予算', n('航空券'), n('ホテル'), n('1日の食費')),
        n('持ち物', n('スペイン語の会話帳'), n('歩きやすい靴'), n('日焼け止め')),
        n('出発前に', n('パスポートを確認'), n('ペソに両替')),
      ],
    },
  },

  arbol: {
    titulo: 'エネルギー源',
    propuesta: {
      raiz: 'エネルギー源',
      ramas: [
        n('再生可能', n('太陽光'), n('風力'), n('水力')),
        n('化石', n('石炭'), n('石油'), n('天然ガス')),
        n('原子力', n('核分裂'), n('核融合')),
      ],
    },
  },

  etimologia: {
    titulo: 'アイデア',
    propuesta: {
      raiz: 'アイデア',
      ramas: [
        n('語源', n('ギリシャ語 idéa「形、姿」'), n('ideîn「見る」から'), n('英語を経て日本語に定着')),
        n('意味', n('心に浮かぶ考え'), n('計画や意図'), n('概念や意見')),
        n('使い方', n('「アイデアが浮かぶ」'), n('「いいアイデアがない」'), n('「アイデアに慣れる」')),
        n('よく使う形', n('アイデアマン'), n('グッドアイデア'), n('アイデア倒れ')),
      ],
    },
  },

  llaves: {
    titulo: '自転車の部品',
    propuesta: {
      raiz: '自転車',
      ramas: [
        n('フレーム', n('トップチューブ'), n('フォーク'), n('サドル')),
        n('駆動系', n('ペダル'), n('チェーン'), n('スプロケット')),
        n('車輪', n('リム'), n('スポーク'), n('チューブ')),
        n('ブレーキ', n('レバー'), n('ブレーキパッド')),
      ],
    },
  },

  circulo: {
    titulo: 'コーヒー',
    propuesta: {
      raiz: 'コーヒー',
      ramas: [
        n('カフェインを含む'),
        n('熱帯地域で育つ'),
        n('アラビカ種とロブスタ種'),
        n('浅煎りと深煎り'),
        n('エスプレッソ'),
        n('手摘みで収穫'),
        n('カフェインレス'),
        n('世界で2番目に飲まれている飲み物'),
      ],
    },
  },

  flujo: {
    titulo: '病院の予約を取る',
    propuesta: {
      raiz: '診察が必要',
      formaRaiz: 'inicio',
      ramas: cadena([
        paso('診察が必要', 'inicio'),
        paso('保険のアプリを開く'),
        paso('今週空きはある?', 'decision'),
        paso('日時を選ぶ'),
        paso('確認して保存'),
        paso('カレンダーに登録', 'fin'),
      ]),
    },
  },

  linea: {
    titulo: 'インターネットの歴史',
    propuesta: {
      raiz: 'インターネットの歴史',
      ramas: [
        n('1969年・ARPANET誕生', n('4つの大学')),
        n('1983年・TCP/IPが採用される'),
        n('1991年・最初の公開ウェブサイト', n('ティム・バーナーズ=リー')),
        n('2004年・SNSの登場'),
        n('2007年・スマホがすべてを飲み込む'),
      ],
    },
  },

  ciclo: {
    titulo: '水の循環',
    propuesta: {
      raiz: '水の循環',
      ramas: [
        n('蒸発', n('太陽が海を温める')),
        n('凝結', n('雲ができる')),
        n('降水', n('雨や雪が降る')),
        n('流出', n('川が海に戻る')),
      ],
    },
  },

  piramide: {
    titulo: 'マズローの欲求段階',
    propuesta: {
      raiz: 'マズローの欲求段階',
      ramas: [],
      conjuntos: ['自己実現', '承認', '愛情と安心', '基本的欲求'],
      elementos: [
        { texto: '創造し意味を見出す', zona: 'p1' },
        { texto: '尊敬と達成', zona: 'p2' },
        { texto: '友情とパートナー', zona: 'p3' },
        { texto: '家と仕事', zona: 'p3' },
        { texto: '食事と睡眠', zona: 'p4' },
        { texto: '健康', zona: 'p4' },
      ],
    },
  },

  venn: {
    titulo: '犬と猫',
    propuesta: {
      raiz: '犬と猫',
      ramas: [],
      conjuntos: ['犬', '猫'],
      elementos: [
        { texto: '散歩に行く', zona: 'a' },
        { texto: '指示に従う', zona: 'a' },
        { texto: '自分で毛づくろいする', zona: 'b' },
        { texto: 'トイレの砂を使う', zona: 'b' },
        { texto: '哺乳類', zona: 'ab' },
        { texto: 'ワクチンが必要', zona: 'ab' },
        { texto: '室内で暮らす', zona: 'ab' },
      ],
    },
  },

  comparacion: {
    titulo: 'コーヒーか紅茶か',
    propuesta: {
      raiz: 'コーヒーか紅茶か',
      ramas: [],
      conjuntos: ['コーヒー', '紅茶'],
      elementos: [
        { texto: 'カフェインが多い', zona: 'izq' },
        { texto: '香ばしい味', zona: 'izq' },
        { texto: 'どちらも温かくして飲む', zona: 'centro' },
        { texto: '抗酸化物質を含む', zona: 'centro' },
        { texto: 'まろやか', zona: 'der' },
        { texto: '種類がとても豊富', zona: 'der' },
      ],
    },
  },

  proscontras: {
    titulo: '在宅勤務',
    propuesta: {
      raiz: '在宅勤務',
      ramas: [],
      elementos: [
        { texto: '通勤がない', zona: 'izq', peso: 5 },
        { texto: '自由な時間割', zona: 'izq', peso: 4 },
        { texto: '家で食事できる', zona: 'izq', peso: 2 },
        { texto: 'チームとの接点が減る', zona: 'der', peso: 4 },
        { texto: '仕事を終わらせにくい', zona: 'der', peso: 3 },
        { texto: '電気代が上がる', zona: 'der', peso: 1 },
      ],
    },
  },

  fuerzas: {
    titulo: '朝のランニング',
    propuesta: {
      raiz: '朝のランニング',
      ramas: [],
      elementos: [
        { texto: 'よく眠りたい', zona: 'izq', peso: 4 },
        { texto: '近くに公園がある', zona: 'izq', peso: 3 },
        { texto: '友達が付き合ってくれる', zona: 'izq', peso: 4 },
        { texto: '夜更かししてしまう', zona: 'der', peso: 5 },
        { texto: '明け方は寒い', zona: 'der', peso: 3 },
        { texto: 'スニーカーがボロボロ', zona: 'der', peso: 2 },
      ],
    },
  },

  foda: {
    titulo: 'カフェを開く',
    propuesta: {
      raiz: 'カフェを開く',
      ramas: [],
      elementos: [
        { texto: 'コーヒーに詳しい', zona: 'f' },
        { texto: '自家製パンのレシピがある', zona: 'f' },
        { texto: '資金が少ない', zona: 'd' },
        { texto: '人を雇ったことがない', zona: 'd' },
        { texto: '近所にカフェがない', zona: 'o' },
        { texto: '2ブロック先にオフィス街', zona: 'o' },
        { texto: '家賃が上がり続けている', zona: 'a' },
        { texto: '近くにチェーン店ができる', zona: 'a' },
      ],
    },
  },

  eisenhower: {
    titulo: '今週のタスク',
    propuesta: {
      raiz: '今週のタスク',
      ramas: [],
      elementos: [
        { texto: '今日中に報告書を出す', zona: 'hacer' },
        { texto: '歯医者に電話する', zona: 'hacer' },
        { texto: 'プレゼンの準備をする', zona: 'agendar' },
        { texto: '運動する', zona: 'agendar' },
        { texto: '資材を発注する', zona: 'delegar' },
        { texto: '取引先に返信する', zona: 'delegar' },
        { texto: 'しょっちゅうスマホを見る', zona: 'quitar' },
        { texto: '議題のない会議', zona: 'quitar' },
      ],
    },
  },

  decision: {
    titulo: '新しい仕事を受ける?',
    propuesta: {
      raiz: '新しい仕事を受ける?',
      ramas: [
        n('受ける', n('給料が上がる'), n('引っ越しが必要'), n('ゼロからのスタート')),
        n('残る', n('もう知っているチーム'), n('給料の頭打ち')),
        n('残る交渉をする', n('うまくいくかもしれない'), n('気まずくなるかもしれない')),
      ],
    },
  },

  tier: {
    titulo: '朝ごはんランキング',
    propuesta: {
      raiz: '朝ごはんランキング',
      ramas: [],
      elementos: [
        { texto: 'チラキレス', zona: 's' },
        { texto: 'ウエボス・ランチェロス', zona: 's' },
        { texto: 'フルーツとヨーグルト', zona: 'a' },
        { texto: 'モジェテス', zona: 'a' },
        { texto: 'トースト', zona: 'b' },
        { texto: '箱入りシリアル', zona: 'c' },
        { texto: 'コーヒーだけ', zona: 'd' },
        { texto: 'タマレス', zona: 'sin' },
      ],
    },
  },

  matriz: {
    titulo: 'どのノートパソコンを買う?',
    propuesta: {
      raiz: 'どのノートパソコンを買う?',
      ramas: [],
      criterios: [
        { texto: '価格', peso: 5 },
        { texto: 'バッテリー', peso: 4 },
        { texto: '重さ', peso: 3 },
        { texto: '画面', peso: 2 },
      ],
      opciones: [
        { texto: '安い方', puntajes: [5, 3, 3, 2] },
        { texto: '軽い方', puntajes: [3, 4, 5, 3] },
        { texto: '高性能な方', puntajes: [1, 2, 2, 5] },
      ],
    },
  },

  ishikawa: {
    titulo: 'ケーキが膨らまなかった',
    propuesta: {
      raiz: 'ケーキが膨らまなかった',
      ramas: [
        n('材料', n('ベーキングパウダーが期限切れ'), n('卵が冷たいまま')),
        n('やり方', n('生地を混ぜすぎた'), n('オーブンを早く開けすぎた')),
        n('道具', n('オーブンの温度が合っていない'), n('型が大きすぎる')),
        n('計量', n('カップで量って、はかりを使わなかった')),
      ],
    },
  },
}

const EJEMPLOS_ZH: Record<TipoMapa, ContenidoEjemplo> = {
  mental: {
    titulo: '日本之旅',
    propuesta: {
      raiz: '日本之旅',
      ramas: [
        n('路线', n('东京'), n('京都'), n('大阪')),
        n('预算', n('机票'), n('酒店'), n('每日餐费')),
        n('要带的东西', n('转换插头'), n('JR周游券'), n('舒适的鞋子')),
        n('出发前', n('检查护照'), n('兑换日元')),
      ],
    },
  },

  arbol: {
    titulo: '能源',
    propuesta: {
      raiz: '能源',
      ramas: [
        n('可再生能源', n('太阳能'), n('风能'), n('水力')),
        n('化石能源', n('煤炭'), n('石油'), n('天然气')),
        n('核能', n('裂变'), n('聚变')),
      ],
    },
  },

  etimologia: {
    titulo: '主意',
    propuesta: {
      raiz: '主意',
      ramas: [
        n('字源', n('主:主要、为主'), n('意:心意、想法'), n('合起来:主要的想法')),
        n('意思', n('个人的看法或决定'), n('计划或打算'), n('概念或见解')),
        n('用法', n('「拿主意」'), n('「没主意」'), n('「打主意」')),
        n('同源词', n('意思'), n('意见'), n('意图')),
      ],
    },
  },

  llaves: {
    titulo: '自行车的部件',
    propuesta: {
      raiz: '自行车',
      ramas: [
        n('车架', n('上管'), n('前叉'), n('车座')),
        n('传动系统', n('脚踏'), n('链条'), n('飞轮')),
        n('车轮', n('轮圈'), n('辐条'), n('内胎')),
        n('刹车', n('刹车把'), n('刹车片')),
      ],
    },
  },

  circulo: {
    titulo: '咖啡',
    propuesta: {
      raiz: '咖啡',
      ramas: [
        n('含有咖啡因'),
        n('生长在热带地区'),
        n('阿拉比卡和罗布斯塔'),
        n('浅烘或深烘'),
        n('浓缩咖啡'),
        n('人工采摘'),
        n('低因咖啡'),
        n('世界第二大饮品'),
      ],
    },
  },

  flujo: {
    titulo: '预约看医生',
    propuesta: {
      raiz: '需要看诊',
      formaRaiz: 'inicio',
      ramas: cadena([
        paso('需要看诊', 'inicio'),
        paso('打开保险App'),
        paso('这周有号吗?', 'decision'),
        paso('选日期和时间'),
        paso('确认并保存'),
        paso('加入日历', 'fin'),
      ]),
    },
  },

  linea: {
    titulo: '互联网的历史',
    propuesta: {
      raiz: '互联网的历史',
      ramas: [
        n('1969年・ARPANET诞生', n('四所大学')),
        n('1983年・采用TCP/IP协议'),
        n('1991年・第一个公开网站', n('蒂姆·伯纳斯-李')),
        n('2004年・社交网络兴起'),
        n('2007年・手机接管一切'),
      ],
    },
  },

  ciclo: {
    titulo: '水循环',
    propuesta: {
      raiz: '水循环',
      ramas: [
        n('蒸发', n('太阳晒热海洋')),
        n('凝结', n('云朵形成')),
        n('降水', n('下雨或下雪')),
        n('径流', n('河流流回大海')),
      ],
    },
  },

  piramide: {
    titulo: '马斯洛需求层次',
    propuesta: {
      raiz: '马斯洛需求层次',
      ramas: [],
      conjuntos: ['自我实现', '尊重', '爱与安全感', '基本需求'],
      elementos: [
        { texto: '创造并赋予意义', zona: 'p1' },
        { texto: '尊重与成就', zona: 'p2' },
        { texto: '友谊与伴侣', zona: 'p3' },
        { texto: '家庭与工作', zona: 'p3' },
        { texto: '吃饭与睡眠', zona: 'p4' },
        { texto: '健康', zona: 'p4' },
      ],
    },
  },

  venn: {
    titulo: '狗和猫',
    propuesta: {
      raiz: '狗和猫',
      ramas: [],
      conjuntos: ['狗', '猫'],
      elementos: [
        { texto: '会出去散步', zona: 'a' },
        { texto: '会听从指令', zona: 'a' },
        { texto: '自己清洁', zona: 'b' },
        { texto: '用猫砂盆', zona: 'b' },
        { texto: '哺乳动物', zona: 'ab' },
        { texto: '需要打疫苗', zona: 'ab' },
        { texto: '住在家里', zona: 'ab' },
      ],
    },
  },

  comparacion: {
    titulo: '咖啡还是茶',
    propuesta: {
      raiz: '咖啡还是茶',
      ramas: [],
      conjuntos: ['咖啡', '茶'],
      elementos: [
        { texto: '咖啡因更多', zona: 'izq' },
        { texto: '烘焙的味道', zona: 'izq' },
        { texto: '都可以热着喝', zona: 'centro' },
        { texto: '富含抗氧化物', zona: 'centro' },
        { texto: '口感更柔和', zona: 'der' },
        { texto: '品种多得数不清', zona: 'der' },
      ],
    },
  },

  proscontras: {
    titulo: '在家办公',
    propuesta: {
      raiz: '在家办公',
      ramas: [],
      elementos: [
        { texto: '省去通勤', zona: 'izq', peso: 5 },
        { texto: '时间灵活', zona: 'izq', peso: 4 },
        { texto: '在家吃饭', zona: 'izq', peso: 2 },
        { texto: '和团队接触变少', zona: 'der', peso: 4 },
        { texto: '很难下班', zona: 'der', peso: 3 },
        { texto: '电费变高', zona: 'der', peso: 1 },
      ],
    },
  },

  fuerzas: {
    titulo: '早晨跑步',
    propuesta: {
      raiz: '早晨跑步',
      ramas: [],
      elementos: [
        { texto: '想睡得更好', zona: 'izq', peso: 4 },
        { texto: '附近有公园', zona: 'izq', peso: 3 },
        { texto: '有朋友陪着跑', zona: 'izq', peso: 4 },
        { texto: '睡得太晚', zona: 'der', peso: 5 },
        { texto: '清晨很冷', zona: 'der', peso: 3 },
        { texto: '跑鞋已经不行了', zona: 'der', peso: 2 },
      ],
    },
  },

  foda: {
    titulo: '开一家咖啡馆',
    propuesta: {
      raiz: '开一家咖啡馆',
      ramas: [],
      elementos: [
        { texto: '很懂咖啡', zona: 'f' },
        { texto: '有自己的面包配方', zona: 'f' },
        { texto: '资金不多', zona: 'd' },
        { texto: '从没雇过人', zona: 'd' },
        { texto: '附近没有咖啡馆', zona: 'o' },
        { texto: '两条街外全是办公楼', zona: 'o' },
        { texto: '房租一直在涨', zona: 'a' },
        { texto: '附近要开一家连锁店', zona: 'a' },
      ],
    },
  },

  eisenhower: {
    titulo: '我的这一周',
    propuesta: {
      raiz: '我的这一周',
      ramas: [],
      elementos: [
        { texto: '今天交报告', zona: 'hacer' },
        { texto: '给牙医打电话', zona: 'hacer' },
        { texto: '准备演讲', zona: 'agendar' },
        { texto: '去运动', zona: 'agendar' },
        { texto: '订购材料', zona: 'delegar' },
        { texto: '回复供应商', zona: 'delegar' },
        { texto: '总是刷手机', zona: 'quitar' },
        { texto: '没有议程的会议', zona: 'quitar' },
      ],
    },
  },

  decision: {
    titulo: '要不要接受新工作?',
    propuesta: {
      raiz: '要不要接受新工作?',
      ramas: [
        n('接受', n('薪水更高'), n('要搬去别的城市'), n('一切从零开始')),
        n('留下', n('已经熟悉的团队'), n('薪资天花板')),
        n('谈判留下来', n('可能会顺利'), n('也可能变得尴尬')),
      ],
    },
  },

  tier: {
    titulo: '我的早餐排行',
    propuesta: {
      raiz: '我的早餐排行',
      ramas: [],
      elementos: [
        { texto: '奇拉基莱斯', zona: 's' },
        { texto: '农场蛋', zona: 's' },
        { texto: '水果酸奶', zona: 'a' },
        { texto: '莫耶特', zona: 'a' },
        { texto: '吐司', zona: 'b' },
        { texto: '盒装麦片', zona: 'c' },
        { texto: '只喝咖啡', zona: 'd' },
        { texto: '塔马利', zona: 'sin' },
      ],
    },
  },

  matriz: {
    titulo: '买哪台笔记本?',
    propuesta: {
      raiz: '买哪台笔记本?',
      ramas: [],
      criterios: [
        { texto: '价格', peso: 5 },
        { texto: '电池', peso: 4 },
        { texto: '重量', peso: 3 },
        { texto: '屏幕', peso: 2 },
      ],
      opciones: [
        { texto: '便宜的那台', puntajes: [5, 3, 3, 2] },
        { texto: '轻便的那台', puntajes: [3, 4, 5, 3] },
        { texto: '性能强的那台', puntajes: [1, 2, 2, 5] },
      ],
    },
  },

  ishikawa: {
    titulo: '蛋糕没发起来',
    propuesta: {
      raiz: '蛋糕没发起来',
      ramas: [
        n('食材', n('泡打粉过期了'), n('鸡蛋没回温')),
        n('方法', n('面糊搅拌过头'), n('烤箱开早了')),
        n('设备', n('烤箱温度不准'), n('模具太大')),
        n('测量', n('用杯子量而不是用秤')),
      ],
    },
  },
}

const EJEMPLOS_HI: Record<TipoMapa, ContenidoEjemplo> = {
  mental: {
    titulo: 'जापान की यात्रा',
    propuesta: {
      raiz: 'जापान की यात्रा',
      ramas: [
        n('रूट', n('टोक्यो'), n('क्योतो'), n('ओसाका')),
        n('बजट', n('फ़्लाइट'), n('होटल'), n('रोज़ का खाना')),
        n('क्या ले जाना है', n('एडॉप्टर'), n('JR पास'), n('आरामदायक जूते')),
        n('निकलने से पहले', n('पासपोर्ट चेक करना'), n('येन बदलवाना')),
      ],
    },
  },

  arbol: {
    titulo: 'ऊर्जा के स्रोत',
    propuesta: {
      raiz: 'ऊर्जा के स्रोत',
      ramas: [
        n('नवीकरणीय', n('सौर'), n('पवन'), n('जल विद्युत')),
        n('जीवाश्म', n('कोयला'), n('पेट्रोलियम'), n('प्राकृतिक गैस')),
        n('परमाणु ऊर्जा', n('विखंडन'), n('संलयन')),
      ],
    },
  },

  etimologia: {
    titulo: 'विचार',
    propuesta: {
      raiz: 'विचार',
      ramas: [
        n('मूल', n('वि: अलग, विशेष रूप से'), n('चर्: चलना, घूमना'), n('मिलकर: मन में घूमना, सोचना')),
        n('अर्थ', n('मन में उठने वाली सोच'), n('योजना या इरादा'), n('धारणा या राय')),
        n('इस्तेमाल', n('‘विचार आना’'), n('‘कोई विचार नहीं’'), n('‘विचार से जुड़ना’')),
        n('इसी मूल के शब्द', n('विचारक'), n('विचारशील'), n('विचार-विमर्श')),
      ],
    },
  },

  llaves: {
    titulo: 'साइकिल के हिस्से',
    propuesta: {
      raiz: 'साइकिल',
      ramas: [
        n('फ़्रेम', n('ऊपरी ट्यूब'), n('फ़ोर्क'), n('सीट')),
        n('ट्रांसमिशन', n('पैडल'), n('चेन'), n('स्प्रॉकेट')),
        n('पहिए', n('रिम'), n('स्पोक'), n('ट्यूब')),
        n('ब्रेक', n('ब्रेक लीवर'), n('ब्रेक पैड')),
      ],
    },
  },

  circulo: {
    titulo: 'कॉफ़ी',
    propuesta: {
      raiz: 'कॉफ़ी',
      ramas: [
        n('इसमें कैफ़ीन होता है'),
        n('उष्णकटिबंधीय इलाक़ों में उगती है'),
        n('अरेबिका और रोबस्टा'),
        n('हल्का या गहरा रोस्ट'),
        n('एस्प्रेसो'),
        n('हाथ से तोड़ी जाती है'),
        n('डीकैफ़ीनेटेड'),
        n('दुनिया में दूसरा सबसे ज़्यादा पिया जाने वाला पेय'),
      ],
    },
  },

  flujo: {
    titulo: 'डॉक्टर की अपॉइंटमेंट लेना',
    propuesta: {
      raiz: 'अपॉइंटमेंट चाहिए',
      formaRaiz: 'inicio',
      ramas: cadena([
        paso('अपॉइंटमेंट चाहिए', 'inicio'),
        paso('इंश्योरेंस ऐप खोलना'),
        paso('क्या इस हफ़्ते स्लॉट है?', 'decision'),
        paso('दिन और समय चुनना'),
        paso('कन्फ़र्म करना और सेव करना'),
        paso('कैलेंडर में डालना', 'fin'),
      ]),
    },
  },

  linea: {
    titulo: 'इंटरनेट का इतिहास',
    propuesta: {
      raiz: 'इंटरनेट का इतिहास',
      ramas: [
        n('1969 · ARPANET का जन्म', n('चार विश्वविद्यालय')),
        n('1983 · TCP/IP अपनाया गया'),
        n('1991 · पहली सार्वजनिक वेबसाइट', n('टिम बर्नर्स-ली')),
        n('2004 · सोशल नेटवर्क आते हैं'),
        n('2007 · मोबाइल सब कुछ अपने हाथ में ले लेता है'),
      ],
    },
  },

  ciclo: {
    titulo: 'जल चक्र',
    propuesta: {
      raiz: 'जल चक्र',
      ramas: [
        n('वाष्पीकरण', n('सूरज समुद्र को गर्म करता है')),
        n('संघनन', n('बादल बनते हैं')),
        n('वर्षा', n('बारिश या बर्फ़ गिरती है')),
        n('अपवाह', n('नदियाँ वापस समुद्र में मिलती हैं')),
      ],
    },
  },

  piramide: {
    titulo: 'मास्लो का आवश्यकता पिरामिड',
    propuesta: {
      raiz: 'मास्लो का आवश्यकता पिरामिड',
      ramas: [],
      conjuntos: ['आत्म-साक्षात्कार', 'सम्मान', 'प्रेम और सुरक्षा', 'बुनियादी ज़रूरतें'],
      elementos: [
        { texto: 'रचना करना और अर्थ देना', zona: 'p1' },
        { texto: 'सम्मान और उपलब्धियाँ', zona: 'p2' },
        { texto: 'दोस्ती और साथी', zona: 'p3' },
        { texto: 'घर और काम', zona: 'p3' },
        { texto: 'खाना और सोना', zona: 'p4' },
        { texto: 'स्वास्थ्य', zona: 'p4' },
      ],
    },
  },

  venn: {
    titulo: 'कुत्ते और बिल्लियाँ',
    propuesta: {
      raiz: 'कुत्ते और बिल्लियाँ',
      ramas: [],
      conjuntos: ['कुत्ते', 'बिल्लियाँ'],
      elementos: [
        { texto: 'टहलने जाते हैं', zona: 'a' },
        { texto: 'कमांड मानते हैं', zona: 'a' },
        { texto: 'खुद को साफ़ करती हैं', zona: 'b' },
        { texto: 'लिटर बॉक्स इस्तेमाल करती हैं', zona: 'b' },
        { texto: 'स्तनधारी हैं', zona: 'ab' },
        { texto: 'वैक्सीन ज़रूरी है', zona: 'ab' },
        { texto: 'घर के अंदर रहते हैं', zona: 'ab' },
      ],
    },
  },

  comparacion: {
    titulo: 'कॉफ़ी या चाय',
    propuesta: {
      raiz: 'कॉफ़ी या चाय',
      ramas: [],
      conjuntos: ['कॉफ़ी', 'चाय'],
      elementos: [
        { texto: 'ज़्यादा कैफ़ीन', zona: 'izq' },
        { texto: 'भुना हुआ स्वाद', zona: 'izq' },
        { texto: 'दोनों गरम पी जाती हैं', zona: 'centro' },
        { texto: 'एंटीऑक्सीडेंट से भरपूर', zona: 'centro' },
        { texto: 'ज़्यादा हल्की', zona: 'der' },
        { texto: 'बेशुमार क़िस्में', zona: 'der' },
      ],
    },
  },

  proscontras: {
    titulo: 'घर से काम',
    propuesta: {
      raiz: 'घर से काम',
      ramas: [],
      elementos: [
        { texto: 'आने-जाने का झंझट नहीं', zona: 'izq', peso: 5 },
        { texto: 'समय लचीला', zona: 'izq', peso: 4 },
        { texto: 'घर का खाना', zona: 'izq', peso: 2 },
        { texto: 'टीम से कम संपर्क', zona: 'der', peso: 4 },
        { texto: 'काम बंद करना मुश्किल', zona: 'der', peso: 3 },
        { texto: 'बिजली का बिल ज़्यादा', zona: 'der', peso: 1 },
      ],
    },
  },

  fuerzas: {
    titulo: 'सुबह की दौड़',
    propuesta: {
      raiz: 'सुबह की दौड़',
      ramas: [],
      elementos: [
        { texto: 'बेहतर नींद चाहिए', zona: 'izq', peso: 4 },
        { texto: 'पास में पार्क है', zona: 'izq', peso: 3 },
        { texto: 'एक दोस्त साथ देती है', zona: 'izq', peso: 4 },
        { texto: 'देर रात सोना', zona: 'der', peso: 5 },
        { texto: 'सुबह-सुबह ठंड होती है', zona: 'der', peso: 3 },
        { texto: 'जूते पूरी तरह घिस चुके हैं', zona: 'der', peso: 2 },
      ],
    },
  },

  foda: {
    titulo: 'कैफ़े खोलना',
    propuesta: {
      raiz: 'कैफ़े खोलना',
      ramas: [],
      elementos: [
        { texto: 'कॉफ़ी की अच्छी समझ', zona: 'f' },
        { texto: 'अपनी ब्रेड रेसिपी', zona: 'f' },
        { texto: 'पूँजी कम', zona: 'd' },
        { texto: 'कभी किसी को नौकरी पर नहीं रखा', zona: 'd' },
        { texto: 'इलाक़े में कोई कैफ़े नहीं', zona: 'o' },
        { texto: 'दो गलियों में दफ़्तर ही दफ़्तर', zona: 'o' },
        { texto: 'किराया लगातार बढ़ रहा है', zona: 'a' },
        { texto: 'पास में एक चेन खुल रही है', zona: 'a' },
      ],
    },
  },

  eisenhower: {
    titulo: 'मेरा हफ़्ता',
    propuesta: {
      raiz: 'मेरा हफ़्ता',
      ramas: [],
      elementos: [
        { texto: 'आज रिपोर्ट देना', zona: 'hacer' },
        { texto: 'डेंटिस्ट को कॉल करना', zona: 'hacer' },
        { texto: 'प्रेज़ेंटेशन तैयार करना', zona: 'agendar' },
        { texto: 'एक्सरसाइज़ करना', zona: 'agendar' },
        { texto: 'सामान ऑर्डर करना', zona: 'delegar' },
        { texto: 'सप्लायर को जवाब देना', zona: 'delegar' },
        { texto: 'बार-बार फ़ोन देखना', zona: 'quitar' },
        { texto: 'बिना एजेंडा वाली मीटिंग', zona: 'quitar' },
      ],
    },
  },

  decision: {
    titulo: 'नई नौकरी लूँ?',
    propuesta: {
      raiz: 'नई नौकरी लूँ?',
      ramas: [
        n('स्वीकार करना', n('ज़्यादा सैलरी'), n('शहर बदलना पड़ेगा'), n('शून्य से शुरुआत')),
        n('रुक जाना', n('पहले से जानी-पहचानी टीम'), n('सैलरी की सीमा')),
        n('रुकने के लिए बातचीत करना', n('अच्छा भी हो सकता है'), n('अजीब भी हो सकता है')),
      ],
    },
  },

  tier: {
    titulo: 'मेरे नाश्ते',
    propuesta: {
      raiz: 'मेरे नाश्ते',
      ramas: [],
      elementos: [
        { texto: 'चिलाकिलेस', zona: 's' },
        { texto: 'ह्वेवोस रांचेरोस', zona: 's' },
        { texto: 'फल और दही', zona: 'a' },
        { texto: 'मोलेटेस', zona: 'a' },
        { texto: 'टोस्ट', zona: 'b' },
        { texto: 'बॉक्स वाला सीरियल', zona: 'c' },
        { texto: 'सिर्फ़ कॉफ़ी', zona: 'd' },
        { texto: 'तमाले', zona: 'sin' },
      ],
    },
  },

  matriz: {
    titulo: 'कौन-सा लैपटॉप खरीदूँ?',
    propuesta: {
      raiz: 'कौन-सा लैपटॉप खरीदूँ?',
      ramas: [],
      criterios: [
        { texto: 'क़ीमत', peso: 5 },
        { texto: 'बैटरी', peso: 4 },
        { texto: 'वज़न', peso: 3 },
        { texto: 'स्क्रीन', peso: 2 },
      ],
      opciones: [
        { texto: 'सस्ता वाला', puntajes: [5, 3, 3, 2] },
        { texto: 'हल्का वाला', puntajes: [3, 4, 5, 3] },
        { texto: 'दमदार वाला', puntajes: [1, 2, 2, 5] },
      ],
    },
  },

  ishikawa: {
    titulo: 'केक फूला नहीं',
    propuesta: {
      raiz: 'केक फूला नहीं',
      ramas: [
        n('सामग्री', n('बेकिंग पाउडर एक्सपायर हो चुका था'), n('अंडे ठंडे थे')),
        n('तरीक़ा', n('घोल को ज़रूरत से ज़्यादा फेंटा गया'), n('ओवन जल्दी खोल दिया गया')),
        n('उपकरण', n('ओवन का तापमान सही नहीं था'), n('साँचा बहुत बड़ा था')),
        n('मापन', n('कप से मापा गया, तराज़ू से नहीं')),
      ],
    },
  },
}

/**
 * El contenido traducido, por idioma. Un idioma que falte aquí se queda con el
 * español, que es el catálogo base (`EJEMPLOS`).
 */
const TRADUCIDOS: Partial<Record<Idioma, Record<TipoMapa, ContenidoEjemplo>>> = {
  en: EJEMPLOS_EN,
  pt: EJEMPLOS_PT,
  fr: EJEMPLOS_FR,
  de: EJEMPLOS_DE,
  ja: EJEMPLOS_JA,
  zh: EJEMPLOS_ZH,
  hi: EJEMPLOS_HI,
}

/** El ejemplo en el idioma activo; la guía siempre lleva su respaldo español. */
export function ejemploDe(tipo: TipoMapa): EjemploMapa {
  const es = EJEMPLOS[tipo]
  const traducido = TRADUCIDOS[idiomaActual()]?.[tipo]
  return traducido ? { ...traducido, guiaEs: es.guiaEs } : es
}

/**
 * El ejemplo de un formato en TODOS los idiomas: el ejemplo de fábrica de las
 * pestañas (`ejemplos.paquete.ts`) reconoce así su texto en cualquier idioma
 * para retraducirlo.
 */
export function ejemploEnIdiomas(tipo: TipoMapa): PorIdioma<ContenidoEjemplo> {
  const catalogo: PorIdioma<ContenidoEjemplo> = { es: EJEMPLOS[tipo] }
  for (const [idioma, ejemplos] of Object.entries(TRADUCIDOS)) {
    if (ejemplos) catalogo[idioma as Idioma] = ejemplos[tipo]
  }
  return catalogo
}

const EJEMPLOS: Record<TipoMapa, EjemploMapa> = {
  mental: {
    titulo: 'Viaje a Japón',
    guiaEs:
      'El mapa mental abre un tema en todas direcciones: la idea al centro, las ramas grandes alrededor y sus detalles colgando de ellas. Es para vaciar la cabeza sin decidir todavía un orden.',
    propuesta: {
      raiz: 'Viaje a Japón',
      ramas: [
        n('Ruta', n('Tokio'), n('Kioto'), n('Osaka')),
        n('Presupuesto', n('Vuelos'), n('Hotel'), n('Comida diaria')),
        n('Qué llevar', n('Adaptador'), n('JR Pass'), n('Zapatos cómodos')),
        n('Antes de salir', n('Revisar el pasaporte'), n('Cambiar yenes')),
      ],
    },
  },

  arbol: {
    titulo: 'Fuentes de energía',
    guiaEs:
      'El árbol baja de lo general a lo concreto, como un organigrama. Úsalo cuando lo que tienes son categorías que se parten en subcategorías, no ideas sueltas.',
    propuesta: {
      raiz: 'Fuentes de energía',
      ramas: [
        n('Renovables', n('Solar'), n('Eólica'), n('Hidráulica')),
        n('Fósiles', n('Carbón'), n('Petróleo'), n('Gas natural')),
        n('Nuclear', n('Fisión'), n('Fusión')),
      ],
    },
  },

  etimologia: {
    titulo: 'Idea',
    guiaEs:
      'El árbol etimológico desarma una palabra: de dónde viene, qué significa, cómo se usa y qué palabras son de su familia. Va bien para entender un concepto a fondo antes de una lluvia o para ponerle nombre a algo.',
    propuesta: {
      raiz: 'Idea',
      ramas: [
        n('Origen', n('Gr. idéa: ‘forma, aspecto’'), n('De ideîn: ‘ver’'), n('Al español por el latín')),
        n('Significados', n('Representación mental'), n('Plan o propósito'), n('Concepto u opinión')),
        n('Usos', n('«Tener una idea»'), n('«Ni idea»'), n('«Hacerse a la idea»')),
        n('Familia léxica', n('Ideal'), n('Idear'), n('Ideología'), n('Ideario')),
      ],
    },
  },

  llaves: {
    titulo: 'Partes de una bicicleta',
    guiaEs:
      'Las llaves parten un todo en sus piezas, de izquierda a derecha: el cuadro sinóptico de toda la vida. Va bien para desarmar algo y ver de qué está hecho.',
    propuesta: {
      raiz: 'Bicicleta',
      ramas: [
        n('Cuadro', n('Tubo superior'), n('Horquilla'), n('Sillín')),
        n('Transmisión', n('Pedales'), n('Cadena'), n('Piñones')),
        n('Ruedas', n('Llanta'), n('Rayos'), n('Cámara')),
        n('Frenos', n('Manetas'), n('Pastillas')),
      ],
    },
  },

  circulo: {
    titulo: 'El café',
    guiaEs:
      'El círculo pone un tema al centro y lo rodea con todo lo que sabes de él, sin jerarquía ni orden. Sirve para explorar un concepto o para repasar antes de un examen.',
    propuesta: {
      raiz: 'El café',
      ramas: [
        n('Tiene cafeína'),
        n('Crece en el trópico'),
        n('Arábica y robusta'),
        n('Tueste claro u oscuro'),
        n('Espresso'),
        n('Se cosecha a mano'),
        n('Descafeinado'),
        n('Segunda bebida del mundo'),
      ],
    },
  },

  flujo: {
    titulo: 'Sacar una cita médica',
    guiaEs:
      'El flujo encadena pasos con flechas. Toca un paso y usa el botón de la figura para volverlo inicio, decisión o fin: los rombos son las preguntas de sí o no.',
    propuesta: {
      raiz: 'Necesito consulta',
      formaRaiz: 'inicio',
      ramas: cadena([
        paso('Necesito consulta', 'inicio'),
        paso('Abrir la app del seguro'),
        paso('¿Hay cita esta semana?', 'decision'),
        paso('Elegir día y hora'),
        paso('Confirmar y guardar'),
        paso('Ponerla en el calendario', 'fin'),
      ]),
    },
  },

  linea: {
    titulo: 'Historia de internet',
    guiaEs:
      'La línea del tiempo ordena por fechas: cada hito cae alternando arriba y abajo de la recta y sus detalles cuelgan hacia afuera. Empieza el hito con el año y se lee solo.',
    propuesta: {
      raiz: 'Historia de internet',
      ramas: [
        n('1969 · Nace ARPANET', n('Cuatro universidades')),
        n('1983 · Se adopta TCP/IP'),
        n('1991 · Primera web pública', n('Tim Berners-Lee')),
        n('2004 · Llegan las redes sociales'),
        n('2007 · El móvil se lleva todo'),
      ],
    },
  },

  ciclo: {
    titulo: 'Ciclo del agua',
    guiaEs:
      'El ciclo encadena etapas que vuelven a empezar. Agrega cada etapa desde la raíz —toca el fondo para no colgarla de la anterior— y se reparten solas en el círculo.',
    propuesta: {
      raiz: 'Ciclo del agua',
      ramas: [
        n('Evaporación', n('El sol calienta el mar')),
        n('Condensación', n('Se forman las nubes')),
        n('Precipitación', n('Llueve o nieva')),
        n('Escorrentía', n('Los ríos vuelven al mar')),
      ],
    },
  },

  piramide: {
    titulo: 'Pirámide de Maslow',
    guiaEs:
      'La pirámide apila niveles: cada uno se sostiene sobre el de abajo, así que la base es lo primero que hay que cubrir. Toca dos veces el nombre de un nivel para cambiarlo.',
    propuesta: {
      raiz: 'Pirámide de Maslow',
      ramas: [],
      conjuntos: ['Autorrealización', 'Reconocimiento', 'Afecto y seguridad', 'Necesidades básicas'],
      elementos: [
        { texto: 'Crear y dar sentido', zona: 'p1' },
        { texto: 'Respeto y logros', zona: 'p2' },
        { texto: 'Amistad y pareja', zona: 'p3' },
        { texto: 'Casa y trabajo', zona: 'p3' },
        { texto: 'Comer y dormir', zona: 'p4' },
        { texto: 'Salud', zona: 'p4' },
      ],
    },
  },

  venn: {
    titulo: 'Perros y gatos',
    guiaEs:
      'El Venn enfrenta dos conjuntos y lo que comparten cae donde se solapan. Elige la región en la barra de abajo antes de agregar, o arrastra un elemento a otra y se cambia solo.',
    propuesta: {
      raiz: 'Perros y gatos',
      ramas: [],
      conjuntos: ['Perros', 'Gatos'],
      elementos: [
        { texto: 'Salen a pasear', zona: 'a' },
        { texto: 'Obedecen órdenes', zona: 'a' },
        { texto: 'Se limpian solos', zona: 'b' },
        { texto: 'Usan arenero', zona: 'b' },
        { texto: 'Mamíferos', zona: 'ab' },
        { texto: 'Necesitan vacunas', zona: 'ab' },
        { texto: 'Viven en casa', zona: 'ab' },
      ],
    },
  },

  comparacion: {
    titulo: 'Café o té',
    guiaEs:
      'La comparación pone dos temas en columnas y lo común en el medio. Es el Venn en forma de tabla: se lee más rápido cuando hay muchos puntos por lado.',
    propuesta: {
      raiz: 'Café o té',
      ramas: [],
      conjuntos: ['Café', 'Té'],
      elementos: [
        { texto: 'Más cafeína', zona: 'izq' },
        { texto: 'Sabor tostado', zona: 'izq' },
        { texto: 'Se toman calientes', zona: 'centro' },
        { texto: 'Tienen antioxidantes', zona: 'centro' },
        { texto: 'Más suave', zona: 'der' },
        { texto: 'Muchísimas variedades', zona: 'der' },
      ],
    },
  },

  proscontras: {
    titulo: 'Trabajar desde casa',
    guiaEs:
      'Cada punto pesa de 1 a 5: selecciónalo y usa − + en la barra de abajo. La suma de cada columna va a su pie, así la decisión deja de ser «cuál lista es más larga».',
    propuesta: {
      raiz: 'Trabajar desde casa',
      ramas: [],
      elementos: [
        { texto: 'Me ahorro el traslado', zona: 'izq', peso: 5 },
        { texto: 'Horario flexible', zona: 'izq', peso: 4 },
        { texto: 'Como en casa', zona: 'izq', peso: 2 },
        { texto: 'Menos roce con el equipo', zona: 'der', peso: 4 },
        { texto: 'Cuesta desconectar', zona: 'der', peso: 3 },
        { texto: 'Sube el recibo de luz', zona: 'der', peso: 1 },
      ],
    },
  },

  fuerzas: {
    titulo: 'Salir a correr por las mañanas',
    guiaEs:
      'El campo de fuerzas mira un cambio: a la izquierda lo que lo empuja, a la derecha lo que lo frena, cada uno con su peso. Si gana la derecha, ataca primero la fuerza más pesada.',
    propuesta: {
      raiz: 'Salir a correr por las mañanas',
      ramas: [],
      elementos: [
        { texto: 'Quiero dormir mejor', zona: 'izq', peso: 4 },
        { texto: 'Tengo un parque cerca', zona: 'izq', peso: 3 },
        { texto: 'Una amiga me acompaña', zona: 'izq', peso: 4 },
        { texto: 'Me acuesto tarde', zona: 'der', peso: 5 },
        { texto: 'Hace frío al amanecer', zona: 'der', peso: 3 },
        { texto: 'Mis tenis están acabados', zona: 'der', peso: 2 },
      ],
    },
  },

  foda: {
    titulo: 'Abrir una cafetería',
    guiaEs:
      'Fortalezas y debilidades son TUYAS; oportunidades y amenazas vienen de fuera. Si dudas dónde va algo, pregúntate si depende de ti o no.',
    propuesta: {
      raiz: 'Abrir una cafetería',
      ramas: [],
      elementos: [
        { texto: 'Sé mucho de café', zona: 'f' },
        { texto: 'Receta propia de pan', zona: 'f' },
        { texto: 'Poco capital', zona: 'd' },
        { texto: 'Nunca he contratado a nadie', zona: 'd' },
        { texto: 'Barrio sin cafeterías', zona: 'o' },
        { texto: 'Oficinas a dos calles', zona: 'o' },
        { texto: 'La renta va subiendo', zona: 'a' },
        { texto: 'Una cadena abre cerca', zona: 'a' },
      ],
    },
  },

  eisenhower: {
    titulo: 'Mi semana',
    guiaEs:
      'Arriba lo importante, a la izquierda lo urgente. El cuadrante de «agéndalo» es el que mueve la aguja: si vive vacío, estás apagando fuegos todo el día.',
    propuesta: {
      raiz: 'Mi semana',
      ramas: [],
      elementos: [
        { texto: 'Entregar el informe hoy', zona: 'hacer' },
        { texto: 'Llamar al dentista', zona: 'hacer' },
        { texto: 'Preparar la presentación', zona: 'agendar' },
        { texto: 'Hacer ejercicio', zona: 'agendar' },
        { texto: 'Pedir el material', zona: 'delegar' },
        { texto: 'Contestar al proveedor', zona: 'delegar' },
        { texto: 'Mirar el móvil cada rato', zona: 'quitar' },
        { texto: 'Junta sin orden del día', zona: 'quitar' },
      ],
    },
  },

  decision: {
    titulo: '¿Acepto el trabajo nuevo?',
    guiaEs:
      'Cada rama es una opción y de ella cuelgan sus consecuencias. Escríbelas aunque parezcan obvias: lo que no está escrito no se compara con nada.',
    propuesta: {
      raiz: '¿Acepto el trabajo nuevo?',
      ramas: [
        n('Acepto', n('Sueldo más alto'), n('Mudarme de ciudad'), n('Empezar de cero')),
        n('Me quedo', n('Equipo que ya conozco'), n('Techo de sueldo')),
        n('Negocio quedarme', n('Puede salir bien'), n('Puede incomodar')),
      ],
    },
  },

  tier: {
    titulo: 'Mis desayunos',
    guiaEs:
      'S es lo mejor y D lo peor. Lo que todavía no clasificas espera abajo en «Sin clasificar»: arrástralo a su fila cuando lo tengas claro.',
    propuesta: {
      raiz: 'Mis desayunos',
      ramas: [],
      elementos: [
        { texto: 'Chilaquiles', zona: 's' },
        { texto: 'Huevos rancheros', zona: 's' },
        { texto: 'Fruta con yogur', zona: 'a' },
        { texto: 'Molletes', zona: 'a' },
        { texto: 'Pan tostado', zona: 'b' },
        { texto: 'Cereal de caja', zona: 'c' },
        { texto: 'Solo café', zona: 'd' },
        { texto: 'Tamales', zona: 'sin' },
      ],
    },
  },

  matriz: {
    titulo: '¿Qué laptop compro?',
    guiaEs:
      'Cada criterio pesa lo que te importe (1-5) y cada opción se puntúa del 1 al 5 en él. El total multiplica puntaje por peso, así nada gana por ser buenísimo en lo que te da igual.',
    propuesta: {
      raiz: '¿Qué laptop compro?',
      ramas: [],
      criterios: [
        { texto: 'Precio', peso: 5 },
        { texto: 'Batería', peso: 4 },
        { texto: 'Peso', peso: 3 },
        { texto: 'Pantalla', peso: 2 },
      ],
      opciones: [
        { texto: 'La barata', puntajes: [5, 3, 3, 2] },
        { texto: 'La ligera', puntajes: [3, 4, 5, 3] },
        { texto: 'La potente', puntajes: [1, 2, 2, 5] },
      ],
    },
  },

  ishikawa: {
    titulo: 'El pastel no esponjó',
    guiaEs:
      'La cabeza es el problema y cada espina, una familia de causas (método, equipo, materiales, medición…). Busca CAUSAS, no soluciones: eso viene después.',
    propuesta: {
      raiz: 'El pastel no esponjó',
      ramas: [
        n('Ingredientes', n('Polvo para hornear vencido'), n('Huevos fríos')),
        n('Método', n('Batí de más la mezcla'), n('Abrí el horno antes de tiempo')),
        n('Equipo', n('Horno descalibrado'), n('Molde demasiado grande')),
        n('Medición', n('Medí con taza, no con báscula')),
      ],
    },
  },
}
