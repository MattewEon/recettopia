import { RecipeSection } from '../models/recipe.models';
import { ingredients, notes, recipe, steps, variantes } from '../models/recipe.builder';

const CAKE_SALE = recipe({
  theme: 'choco',
  emoji: '🍞',
  tag: 'Four · 180°C · 40–45 min',
  title: 'Cake salé',
  desc: 'Recette classique · Facile & généreux',
  groups: [
    ingredients(
      [
        ['Farine', '200 g'],
        ['Levure chimique', '1 sachet'],
        ['Œufs', '3'],
        ['Huile', '100 ml'],
        ['Lait', '100 ml'],
        ['Sel', '1 pincée'],
        ['Poivre', '1 pincée'],
      ],
      'Base',
    ),
    ingredients(
      [
        ['Lardons', '200 g'],
        ['Olives', '150 g'],
        ['Gruyère râpé', '100 g'],
      ],
      'Garniture',
    ),
    steps([
      [
        'Mélanger',
        "Mélanger les ingrédients dans l'ordre : farine, sel, poivre, levure, œufs, huile, lait chaud et former une pâte homogène.",
      ],
      ['Garnir', 'Ajouter la garniture de votre choix, ici : lardons, olives, et gruyère.'],
      [
        'Cuisson',
        'Verser dans un moule beurré. Enfourner à 180°C pendant 40 à 45 min. Vérifier la cuisson avec une lame.',
      ],
    ]),
  ],
  notes: notes([
    [
      'Garniture au choix :',
      "Pour une version végétarienne, on pourra garnir d'olives, tomates séchées et fromage.",
    ],
  ]),
});

const PAIN_LENTILLES_CORAIL = recipe({
  theme: 'gold',
  emoji: '🍞',
  tag: 'Four · 180°C · 30 min + trempage · 10 tranches',
  title: 'Pain de lentilles corail',
  desc: 'Riche en protéines · Moelleux · Facile à préparer',
  labels: ['sans-gluten', 'sans-lactose', 'vegetarien'],
  groups: [
    ingredients([
      ['Lentilles corail', '250 g'],
      ['Œufs', '1'],
      ['Eau', '15 cl'],
      ["Huile d'olive", '2 càs'],
      ['Levure chimique', '10 g'],
      ['Sel', '1,5 càc'],
    ]),
    steps([
      [
        'Trempage ⚠️',
        'Faire tremper les lentilles corail pendant une nuit dans un grand volume d’eau.',
      ],
      [
        'Mixage',
        'Égoutter soigneusement les lentilles puis ajouter l’œuf, l’eau, l’huile d’olive, la levure et le sel. Mixer jusqu’à obtenir une pâte homogène.',
      ],
      ['Moule', 'Verser la préparation dans un moule chemisé de papier cuisson.'],
      [
        'Cuisson',
        'Enfourner à 180°C pendant environ 30 min jusqu’à ce que le pain soit bien cuit et légèrement doré.',
      ],
      ['Repos', 'Laisser refroidir avant de démouler et de trancher.'],
    ]),
  ],
  notes: notes([
    ['Astuce :', 'Ajouter des herbes, des épices ou des graines pour varier les saveurs.'],
    ['Apéro original :', 'Servir en toast pour un apéro sans gluten !'],
  ]),
});

const SALADE_CONCOMBRE_CHEVRE_CORIANDRE_SESAME = recipe({
  theme: 'green',
  emoji: '🥒',
  tag: 'Frais · Sans cuisson · 10 min · Idéal en verrine',
  title: 'Salade concombre, chèvre frais, coriandre & sésame',
  desc: 'Fraîche · Parfumée · Croquante',
  labels: ['vegetarien', 'sans-gluten', 'lactose-reduit'],
  groups: [
    ingredients([
      ['Concombre', '1'],
      ['Chèvre frais', '100 g'],
      ['Coriandre fraîche (feuilles)', '1 càc', 'Coriandre'],
      ['Graines de sésame (toastées de préférence)', '1 càc'],
      ["Huile d'olive", '2 càc'],
      ['Jus de citron', '1 càc'],
      ['Sel', 'q.s.'],
      ['Poivre', 'q.s.'],
    ]),
    steps([
      [
        'Concombre',
        'Trancher le concombre en rondelles fines ou en demi-lunes. Si les graines sont grosses, les retirer à la cuillère. Saler légèrement, laisser dégorger 5 min puis éponger.',
      ],
      [
        'Vinaigrette',
        'Mélanger l’huile d’olive, le chèvre frais, et le jus de citron. Assaisonner avec le sel et le poivre.',
      ],
      ['Mélanger', 'Disposer le concombre dans un plat. Ajouter la vinaigrette et mélanger.'],
      ['Finition', 'Parsemer de coriandre fraîche ciselée et de graines de sésame toastées.'],
    ]),
  ],
  notes: notes([
    [
      'Twist :',
      'Ajouter un filet de miel sur le chèvre, remplacer l’huile d’olive par de l’huile de sésame grillé, ou ajouter une touche de piment.',
    ],
    [
      'Astuce clé :',
      'Le dégorgeage du concombre est essentiel pour éviter une salade trop aqueuse.',
    ],
  ]),
});

const MINI_GALETTES_COURGETTES = recipe({
  theme: 'green',
  emoji: '🥒',
  tag: 'Poêle · 25 min · 8 à 10 galettes',
  title: 'Mini galettes de courgettes',
  desc: 'Croustillantes · Sauce yaourt-citron',
  labels: ['vegetarien'],
  groups: [
    ingredients([
      ['Courgette moyenne', '1', 'Courgette'],
      ['Œuf', '1', 'Œufs'],
      ['Farine', '30 g'],
      ['Parmesan râpé', '30 g', 'Parmesan'],
      ["Gousse d'ail", '1 petite', 'Ail'],
      ['Ciboulette ou persil', 'q.s.'],
      ["Huile d'olive", 'q.s.'],
      ['Sel', 'q.s.'],
      ['Poivre', 'q.s.'],
    ]),
    ingredients(
      [
        ['Yaourt grec', '2 càs'],
        ['Jus de citron', 'q.s.'],
        ['Ciboulette', 'q.s.'],
        ['Sel', 'q.s.'],
        ['Poivre', 'q.s.'],
      ],
      'Sauce',
    ),
    steps([
      ['Râper', 'Râper la courgette.'],
      [
        'Essorer ⚠️',
        "Presser la courgette dans un torchon propre pour retirer un maximum d'eau. C'est le secret pour avoir des galettes qui tiennent !",
      ],
      ['Mélanger', "Mélanger avec l'œuf, la farine, le parmesan, l'ail haché et les herbes. Saler et poivrer."],
      ['Façonner', "Former de petites galettes à l'aide d'une cuillère."],
      [
        'Cuisson',
        "Faire chauffer un peu d'huile dans une poêle. Cuire environ 3 min de chaque côté, jusqu'à ce qu'elles soient bien dorées.",
      ],
      ['Sauce', 'Mélanger le yaourt grec, le jus de citron, la ciboulette ciselée, le sel et le poivre.'],
    ]),
  ],
  notes: notes([
    ['Astuce :', 'Les faire assez petites et fines pour avoir un extérieur croustillant.'],
    ['Accord :', 'La sauce yaourt-citron fonctionne vraiment bien avec.'],
  ]),
});

const MINI_BRUSCHETTAS = recipe({
  theme: 'terracotta',
  emoji: '🥑',
  tag: 'Four ou grille-pain · 15 min · 8 à 10 bruschettas',
  title: 'Mini bruschettas',
  desc: 'Très facile · Fraîches & colorées',
  variantLabel: 'Avocat-feta',
  labels: ['vegetarien'],
  groups: [
    ingredients([
      ['Baguette', '½'],
      ['Avocat mûr', '1', 'Avocat'],
      ['Feta', '50 g'],
      ['Tomates cerises', '5 à 6'],
      ['Citron', '½'],
      ["Huile d'olive", 'q.s.'],
      ['Poivre', 'q.s.'],
      ['Basilic ou coriandre', 'q.s.'],
    ]),
    steps([
      ['Pain', 'Couper la baguette en petites tranches.'],
      ['Griller', 'Faire griller quelques minutes au four ou au grille-pain.'],
      ['Avocat', "Écraser l'avocat avec le jus de citron, un filet d'huile d'olive et du poivre."],
      ['Tomates', 'Couper les tomates cerises en petits dés.'],
      ['Montage', "Étaler l'avocat sur les tranches de pain, ajouter les tomates et émietter la feta par-dessus."],
      ['Finition', 'Terminer avec quelques feuilles de basilic.'],
    ]),
  ],
  notes: notes([
    ['Astuce :', 'Ajouter un filet de crème de balsamique pour une petite touche sucrée-acidulée.'],
  ]),
  alternatives: [
    {
      label: 'Saumon fumé',
      emoji: '🐟',
      desc: 'Fromage frais citronné · Aneth',
      labels: [],
      groups: [
        ingredients([
          ['Baguette', '½'],
          ['Saumon fumé', '2 à 3 tranches'],
          ['Fromage frais (type St Môret)', '80 g', 'Fromage frais'],
          ['Citron', '½'],
          ['Aneth', 'q.s.'],
          ['Oignon rouge', '¼'],
          ['Poivre', 'q.s.'],
        ]),
        steps([
          ['Pain', 'Couper la baguette en petites tranches et les faire griller.'],
          ['Crème', "Mélanger le fromage frais avec un peu de zeste et de jus de citron, l'aneth ciselé et du poivre."],
          ['Garniture', "Émincer finement l'oignon rouge. Couper le saumon en lanières."],
          ['Montage', 'Tartiner le pain de crème citronnée, déposer le saumon, et quelques lamelles d’oignon.'],
          ['Finition', "Terminer avec un brin d'aneth et un tour de poivre."],
        ]),
      ],
      notes: notes([
        ['Astuce :', 'Pour une version plus légère, remplacer le fromage frais par du yaourt grec.'],
      ]),
    },
    {
      label: 'Serrano',
      emoji: '🍅',
      desc: 'Façon pan con tomate · Jambon cru & roquette',
      labels: ['sans-lactose'],
      groups: [
        ingredients([
          ['Baguette', '½'],
          ['Jambon serrano', '3 à 4 tranches', 'Jambon cru'],
          ['Tomate bien mûre', '1', 'Tomate'],
          ["Gousse d'ail", '1', 'Ail'],
          ["Huile d'olive", 'q.s.'],
          ['Roquette', '1 poignée'],
          ['Fleur de sel', 'q.s.', 'Sel'],
        ]),
        steps([
          ['Pain', 'Couper la baguette en petites tranches et les faire griller.'],
          ['Ail', "Frotter chaque tranche encore chaude avec la gousse d'ail coupée en deux."],
          ['Tomate', 'Couper la tomate en deux et la frotter sur le pain pour qu’il s’imbibe de pulpe.'],
          ['Assaisonner', "Arroser d'un filet d'huile d'olive et d'une pincée de fleur de sel."],
          ['Montage', 'Déposer quelques feuilles de roquette et un morceau de serrano plissé.'],
        ]),
      ],
      notes: notes([
        ['Twist :', 'Ajouter quelques copeaux de manchego ou de parmesan (la recette ne sera alors plus sans lactose).'],
      ]),
    },
    {
      label: 'Chèvre-miel',
      emoji: '🍯',
      tag: 'Four · 200°C · 15 min · 8 à 10 bruschettas',
      desc: 'Chèvre gratiné · Noix & miel',
      labels: ['vegetarien'],
      groups: [
        ingredients([
          ['Baguette', '½'],
          ['Bûche de chèvre', '100 g', 'Chèvre'],
          ['Miel', '2 càs'],
          ['Noix', '1 poignée'],
          ['Thym', 'q.s.'],
          ["Huile d'olive", 'q.s.'],
          ['Poivre', 'q.s.'],
        ]),
        steps([
          ['Pain', "Couper la baguette en petites tranches et les badigeonner d'un peu d'huile d'olive."],
          ['Chèvre', 'Déposer une rondelle de chèvre sur chaque tranche.'],
          ['Cuisson', 'Enfourner à 200°C pendant 5 à 8 min, jusqu’à ce que le chèvre soit fondant et doré.'],
          ['Finition', 'Arroser de miel, parsemer de noix concassées, de thym et d’un tour de poivre.'],
        ]),
      ],
      notes: notes([
        ['Variante :', 'Ajouter une fine tranche de figue ou de poire sous le chèvre.'],
      ]),
    },
  ],
});

const OEUFS_MIMOSA = recipe({
  theme: 'gold',
  emoji: '🥚',
  tag: 'Casserole · 20 min · 8 demi-œufs',
  title: 'Œufs mimosa',
  desc: 'Classique · Très facile',
  labels: ['vegetarien', 'sans-gluten', 'sans-lactose'],
  groups: [
    ingredients([
      ['Œufs', '4'],
      ['Mayonnaise', '2 càs'],
      ['Moutarde', '1 càc'],
      ['Ciboulette', 'q.s.'],
      ['Paprika', 'q.s.'],
      ['Sel', 'q.s.'],
      ['Poivre', 'q.s.'],
    ]),
    steps([
      ['Cuisson', "Faire cuire les œufs 10 min dans l'eau bouillante."],
      ['Écaler', "Les passer sous l'eau froide puis les écaler."],
      ['Couper', 'Couper les œufs en deux dans la longueur et récupérer délicatement les jaunes.'],
      ['Farce', 'Écraser les jaunes avec la mayonnaise, la moutarde, le sel et le poivre.'],
      ['Garnir', 'Garnir les blancs avec le mélange, à la petite cuillère ou avec une poche à douille.'],
      ['Finition', "Terminer avec de la ciboulette ciselée et une pincée de paprika."],
    ]),
    variantes([
      ['Curry', 'Ajouter une pointe de curry dans la préparation.'],
      ['Cornichon', 'Ajouter un peu de cornichon finement haché.'],
      ['Plus léger', 'Remplacer une partie de la mayonnaise par du fromage frais.'],
    ]),
  ],
});

export const APERO_BISCUITS: RecipeSection = {
  label: 'Apéro & biscuits salés',
  description:
    ' "Avant les grands plats viennent les petites bouchées, celles qui ouvrent l\'appétit et le cœur..." ',
  cards: [
    CAKE_SALE,
    PAIN_LENTILLES_CORAIL,
    SALADE_CONCOMBRE_CHEVRE_CORIANDRE_SESAME,
    MINI_GALETTES_COURGETTES,
    MINI_BRUSCHETTAS,
    OEUFS_MIMOSA,
  ],
};
