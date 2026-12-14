/* ───────────────────────────────────────────────────────────────
   LA ZONE VERTE · le menu
   Pour changer un prix : modifiez le nombre après « prix: », enregistrez,
   puis remettez le site en ligne. Les QR codes restent les mêmes.
   Pour retirer un article : supprimez sa ligne.
   nom: [français, arabe, anglais]
   Pour changer une photo : remplacez photos/<id>.webp (même nom, même format).
   ─────────────────────────────────────────────────────────────── */

/* Compris dans toutes les formules du petit déjeuner */
const COMPRIS = ['chaud', 'orange', 'olives', 'danone', 'eau'];

/* Ingrédients : [français, arabe, anglais] */
const INGREDIENTS = {
  chaud:      ['Boisson chaude', 'مشروب ساخن', 'Hot drink'],
  orange:     ['Jus d’orange', 'عصير برتقال', 'Orange juice'],
  olives:     ['Olives noires', 'زيتون أسود', 'Black olives'],
  danone:     ['Danone', 'دانون', 'Danone yoghurt'],
  eau:        ['Eau minérale', 'ماء معدني', 'Mineral water'],
  harcha:     ['Harcha', 'حرشة', 'Harcha (semolina bread)'],
  oeufs:      ['2 œufs', 'بيضتان', '2 eggs'],
  beldi:      ['2 œufs beldi', 'بيضتان بلديتان', '2 beldi (farm) eggs'],
  huile:      ['Huile', 'زيت', 'Oil'],
  fruits:     ['Salade de fruits', 'سلطة فواكه', 'Fruit salad'],
  khlia:      ['Tajine khlia', 'طاجين الخليع', 'Khlia tajine (cured beef)'],
  jben:       ['Jben', 'جبن بلدي', 'Jben (fresh cheese)'],
  rouge:      ['Fromage rouge', 'جبن أحمر', 'Edam cheese'],
  mortadelle: ['Mortadelle', 'مرتديلا', 'Mortadella'],
  tomate:     ['Tomate', 'طماطم', 'Tomato'],
  fromage:    ['Fromage', 'جبن', 'Cheese'],
};

const MENU = [
  {
    id: 'petit-dejeuner',
    titre: ['Petit déjeuner', 'الفطور', 'Breakfast'],
    court: ['Petit déj.', 'الفطور', 'Breakfast'],
    articles: [
      { id: 'zone-verte',   prix: 40, nom: ['La Zone Verte', 'لا زون فيرت', 'La Zone Verte'],                         avec: ['beldi', 'harcha', 'fruits', 'huile'], maison: true },
      { id: 'fassi-beldi',  prix: 38, nom: ['Fassi Œuf Beldi', 'فاسي بالبيض البلدي', 'Fassi with Beldi Eggs'],        avec: ['khlia'] },
      { id: 'fassi',        prix: 34, nom: ['Fassi', 'فاسي', 'Fassi'],                                               avec: ['khlia'] },
      { id: 'jebli',        prix: 34, nom: ['Jebli', 'جبلي', 'Jebli'],                                               avec: ['oeufs', 'jben', 'rouge', 'huile', 'mortadelle'] },
      { id: 'atlas',        prix: 30, nom: ['Atlas', 'أطلس', 'Atlas'],                                               avec: ['oeufs', 'tomate', 'huile'] },
      { id: 'omelette',     prix: 32, nom: ['Omelette', 'أومليت', 'Omelette'],                                       avec: ['oeufs', 'rouge', 'huile'] },
      { id: 'marocain-beldi', prix: 32, nom: ['Marocain Œuf Beldi', 'مغربي بالبيض البلدي', 'Moroccan with Beldi Eggs'], avec: ['beldi', 'huile', 'fromage'] },
      { id: 'marocain',     prix: 28, nom: ['Marocain', 'مغربي', 'Moroccan'],                                        avec: ['oeufs', 'huile', 'fromage'] },
    ],
  },
  {
    id: 'boissons-chaudes',
    titre: ['Boissons chaudes', 'مشروبات ساخنة', 'Hot drinks'],
    court: ['Chaudes', 'ساخنة', 'Hot'],
    articles: [
      { id: 'cafe-noir',     prix: 9,  nom: ['Café noir', 'قهوة سوداء', 'Black coffee'] },
      { id: 'cafe-prestige', prix: 11, nom: ['Café Prestige', 'قهوة بريستيج', 'Prestige coffee'] },
      { id: 'cafe-creme',    prix: 11, nom: ['Café crème', 'قهوة كريم', 'Coffee with cream'] },
      { id: 'cafe-separe',   prix: 11, nom: ['Café séparé', 'قهوة سيباري', 'Coffee, milk aside'] },
      { id: 'cappuccino',    prix: 12, nom: ['Cappuccino', 'كابتشينو', 'Cappuccino'] },
      { id: 'chocolat',      prix: 12, nom: ['Chocolat chaud', 'شوكولاتة ساخنة', 'Hot chocolate'] },
      { id: 'lait-chaud',    prix: 9,  nom: ['Lait chaud', 'حليب ساخن', 'Hot milk'] },
      { id: 'lait-lipton',   prix: 11, nom: ['Lait Lipton', 'حليب ليبتون', 'Lipton milk tea'] },
      { id: 'lait-verveine', prix: 11, nom: ['Lait verveine', 'حليب باللويزة', 'Verbena milk'] },
      { id: 'verveine',      prix: 9,  nom: ['Verveine', 'لويزة', 'Verbena tea'] },
      { id: 'the-marocain',  prix: 9,  nom: ['Thé marocain', 'أتاي مغربي', 'Moroccan tea'] },
      { id: 'the-noir',      prix: 9,  nom: ['Thé noir', 'شاي أسود', 'Black tea'] },
    ],
  },
  {
    id: 'jus-frais',
    titre: ['Jus frais', 'عصائر طازجة', 'Fresh juices'],
    court: ['Jus frais', 'عصائر', 'Juices'],
    articles: [
      { id: 'jus-orange',  prix: 16, nom: ['Jus d’orange', 'عصير البرتقال', 'Orange juice'] },
      { id: 'jus-citron',  prix: 16, nom: ['Jus de citron', 'عصير الليمون', 'Lemon juice'] },
      { id: 'jus-banane',  prix: 16, nom: ['Jus de banane', 'عصير الموز', 'Banana juice'] },
      { id: 'jus-pomme',   prix: 16, nom: ['Jus de pomme', 'عصير التفاح', 'Apple juice'] },
      { id: 'jus-fraise',  prix: 17, nom: ['Jus de fraise', 'عصير الفراولة', 'Strawberry juice'] },
      { id: 'jus-avocat',  prix: 18, nom: ['Jus d’avocat', 'عصير الأفوكادو', 'Avocado juice'] },
      { id: 'jus-ananas',  prix: 21, nom: ['Jus d’ananas', 'عصير الأناناس', 'Pineapple juice'] },
      { id: 'jus-mangue',  prix: 21, nom: ['Jus de mangue', 'عصير المانجو', 'Mango juice'] },
      { id: 'panache-lait',   prix: 21, nom: ['Panaché au lait', 'باناشي بالحليب', 'Mixed fruit with milk'] },
      { id: 'panache-orange', prix: 23, nom: ['Panaché à l’orange', 'باناشي بالبرتقال', 'Mixed fruit with orange'] },
    ],
  },
  {
    id: 'boissons-fraiches',
    titre: ['Boissons fraîches', 'مشروبات باردة', 'Cold drinks'],
    court: ['Fraîches', 'باردة', 'Cold'],
    articles: [
      { id: 'eau-minerale', prix: 8,  nom: ['Eau minérale 0,5 L', 'ماء معدني 0,5 ل', 'Mineral water 0.5 L'] },
      { id: 'gazeuse',      prix: 12, nom: ['Boisson gazeuse', 'مشروب غازي', 'Soft drink'] },
      { id: 'oulmes',       prix: 13, nom: ['Oulmès aux fruits', 'أولماس بالفواكه', 'Fruit Oulmès'] },
    ],
  },
];
