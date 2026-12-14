/* ───────────────────────────────────────────────────────────────
   LA ZONE VERTE · le menu
   Pour changer un prix : modifiez le nombre après « prix: », enregistrez,
   puis remettez le site en ligne. Les QR codes restent les mêmes.
   Pour retirer un article : supprimez sa ligne.
   nom: [français, anglais]
   Pour changer une photo : remplacez photos/<id>.webp (même nom, même format).
   ─────────────────────────────────────────────────────────────── */

/* Compris dans toutes les formules du petit déjeuner */
const COMPRIS = ['chaud', 'orange', 'olives', 'danone', 'eau'];

/* Ingrédients : [français, anglais] */
const INGREDIENTS = {
  chaud:      ['Boisson chaude', 'Hot drink'],
  orange:     ['Jus d’orange', 'Orange juice'],
  olives:     ['Olives noires', 'Black olives'],
  danone:     ['Danone', 'Danone yoghurt'],
  eau:        ['Eau minérale', 'Mineral water'],
  harcha:     ['Harcha', 'Harcha (semolina bread)'],
  oeufs:      ['2 œufs', '2 eggs'],
  beldi:      ['2 œufs beldi', '2 beldi (farm) eggs'],
  huile:      ['Huile', 'Oil'],
  fruits:     ['Salade de fruits', 'Fruit salad'],
  khlia:      ['Tajine khlia', 'Khlia tajine (cured beef)'],
  jben:       ['Jben', 'Jben (fresh cheese)'],
  rouge:      ['Fromage rouge', 'Edam cheese'],
  mortadelle: ['Mortadelle', 'Mortadella'],
  tomate:     ['Tomate', 'Tomato'],
  fromage:    ['Fromage', 'Cheese'],
};

const MENU = [
  {
    id: 'petit-dejeuner',
    titre: ['Petit déjeuner', 'Breakfast'],
    court: ['Petit déj.', 'Breakfast'],
    articles: [
      { id: 'zone-verte',   prix: 40, nom: ['La Zone Verte', 'La Zone Verte'],                         avec: ['beldi', 'harcha', 'fruits', 'huile'], maison: true },
      { id: 'fassi-beldi',  prix: 38, nom: ['Fassi Œuf Beldi', 'Fassi with Beldi Eggs'],        avec: ['khlia'] },
      { id: 'fassi',        prix: 34, nom: ['Fassi', 'Fassi'],                                               avec: ['khlia'] },
      { id: 'jebli',        prix: 34, nom: ['Jebli', 'Jebli'],                                               avec: ['oeufs', 'jben', 'rouge', 'huile', 'mortadelle'] },
      { id: 'atlas',        prix: 30, nom: ['Atlas', 'Atlas'],                                               avec: ['oeufs', 'tomate', 'huile'] },
      { id: 'omelette',     prix: 32, nom: ['Omelette', 'Omelette'],                                       avec: ['oeufs', 'rouge', 'huile'] },
      { id: 'marocain-beldi', prix: 32, nom: ['Marocain Œuf Beldi', 'Moroccan with Beldi Eggs'], avec: ['beldi', 'huile', 'fromage'] },
      { id: 'marocain',     prix: 28, nom: ['Marocain', 'Moroccan'],                                        avec: ['oeufs', 'huile', 'fromage'] },
    ],
  },
  {
    id: 'boissons-chaudes',
    titre: ['Boissons chaudes', 'Hot drinks'],
    court: ['Chaudes', 'Hot'],
    articles: [
      { id: 'cafe-noir',     prix: 9,  nom: ['Café noir', 'Black coffee'] },
      { id: 'cafe-prestige', prix: 11, nom: ['Café Prestige', 'Prestige coffee'] },
      { id: 'cafe-creme',    prix: 11, nom: ['Café crème', 'Coffee with cream'] },
      { id: 'cafe-separe',   prix: 11, nom: ['Café séparé', 'Coffee, milk aside'] },
      { id: 'cappuccino',    prix: 12, nom: ['Cappuccino', 'Cappuccino'] },
      { id: 'chocolat',      prix: 12, nom: ['Chocolat chaud', 'Hot chocolate'] },
      { id: 'lait-chaud',    prix: 9,  nom: ['Lait chaud', 'Hot milk'] },
      { id: 'lait-lipton',   prix: 11, nom: ['Lait Lipton', 'Lipton milk tea'] },
      { id: 'lait-verveine', prix: 11, nom: ['Lait verveine', 'Verbena milk'] },
      { id: 'verveine',      prix: 9,  nom: ['Verveine', 'Verbena tea'] },
      { id: 'the-marocain',  prix: 9,  nom: ['Thé marocain', 'Moroccan tea'] },
      { id: 'the-noir',      prix: 9,  nom: ['Thé noir', 'Black tea'] },
    ],
  },
  {
    id: 'jus-frais',
    titre: ['Jus frais', 'Fresh juices'],
    court: ['Jus frais', 'Juices'],
    articles: [
      { id: 'jus-orange',  prix: 16, nom: ['Jus d’orange', 'Orange juice'] },
      { id: 'jus-citron',  prix: 16, nom: ['Jus de citron', 'Lemon juice'] },
      { id: 'jus-banane',  prix: 16, nom: ['Jus de banane', 'Banana juice'] },
      { id: 'jus-pomme',   prix: 16, nom: ['Jus de pomme', 'Apple juice'] },
      { id: 'jus-fraise',  prix: 17, nom: ['Jus de fraise', 'Strawberry juice'] },
      { id: 'jus-avocat',  prix: 18, nom: ['Jus d’avocat', 'Avocado juice'] },
      { id: 'jus-ananas',  prix: 21, nom: ['Jus d’ananas', 'Pineapple juice'] },
      { id: 'jus-mangue',  prix: 21, nom: ['Jus de mangue', 'Mango juice'] },
      { id: 'panache-lait',   prix: 21, nom: ['Panaché au lait', 'Mixed fruit with milk'] },
      { id: 'panache-orange', prix: 23, nom: ['Panaché à l’orange', 'Mixed fruit with orange'] },
    ],
  },
  {
    id: 'boissons-fraiches',
    titre: ['Boissons fraîches', 'Cold drinks'],
    court: ['Fraîches', 'Cold'],
    articles: [
      { id: 'eau-minerale', prix: 8,  nom: ['Eau minérale 0,5 L', 'Mineral water 0.5 L'] },
      { id: 'gazeuse',      prix: 12, nom: ['Boisson gazeuse', 'Soft drink'] },
      { id: 'oulmes',       prix: 13, nom: ['Oulmès aux fruits', 'Fruit Oulmès'] },
    ],
  },
];
