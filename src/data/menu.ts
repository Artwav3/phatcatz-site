/**
 * PhatCatz online menu.
 * Prices and descriptions follow PhatCatz's own online ordering menu (order.online store 27641358,
 * checked Dec 31, 2026). Third-party apps and in-store prices can differ.
 */

export type OptionChoice = { id: string; label: string };

export type OptionGroup = {
  id: string;
  label: string;
  type: 'single' | 'multi';
  required?: boolean;
  max?: number;
  choices: OptionChoice[];
  note?: string;
};

export type MenuCategoryId = 'entrees' | 'combos' | 'wings' | 'sandwiches' | 'sides';

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  cat: MenuCategoryId;
  badge?: string;
  /** Shown under the "Most liked" filter. */
  liked?: boolean;
  image?: string;
  /** Alt text for the item modal photo; menu list thumbnails stay decorative. */
  imageAlt?: string;
  options?: OptionGroup[];
};

export type MenuCategory = {
  id: MenuCategoryId;
  label: string;
  title: string;
  blurb: string;
};

export const CATEGORIES: MenuCategory[] = [
  {
    id: 'entrees',
    label: 'Entrées',
    title: 'Entrées & Seafood Dinners',
    blurb:
      'Southern plates, seafood dinners, and rice bowls — cooked to order. Most dinners come with mac-n-cheese, coleslaw, potato salad, cornbread, and your choice of vegetable.',
  },
  {
    id: 'combos',
    label: 'Combos & Pit',
    title: 'Combos, Pit & Family Meals',
    blurb:
      'Half fried chicken paired with ribs, fish, or seafood, plus wings-and-ribs combos, the Family Pack from the pit, and meal deals for the whole crew.',
  },
  {
    id: 'wings',
    label: 'Wings & Apps',
    title: 'Wings, Tenders & Appetizers',
    blurb:
      'Crispy wings tossed to order, hand-breaded tenders, and Southern starters for the table. More than a dozen wing flavors to choose from.',
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches & Salads',
    title: 'Sandwiches & Salads',
    blurb:
      'Jumbo burgers, fried fish and pork chop sandwiches, shrimp baskets, and fresh salads. Sandwiches come with fries.',
  },
  {
    id: 'sides',
    label: 'Sides',
    title: 'Phat Soulful Sides',
    blurb:
      'The mac, greens, yams, and cornbread everyone comes back for — plus dipping sauces, fries, and onion rings.',
  },
];

const VEGGIE: OptionGroup = {
  id: 'veggie',
  label: 'Pick your vegetable',
  type: 'single',
  required: true,
  choices: [
    { id: 'greens', label: 'Collard greens' },
    { id: 'green-beans', label: 'Green beans' },
    { id: 'cabbage', label: 'Cabbage' },
  ],
};

const SEASONING: OptionGroup = {
  id: 'seasoning',
  label: 'Choose your seasoning',
  type: 'single',
  required: true,
  choices: [
    { id: 'lemon-pepper', label: 'Lemon pepper' },
    { id: 'cajun', label: 'Cajun' },
  ],
};

const FISH_STYLE: OptionGroup = {
  id: 'style',
  label: 'Choose your fish style',
  type: 'single',
  required: true,
  choices: [
    { id: 'cornmeal', label: 'Cornmeal' },
    { id: 'beer', label: 'Beer-battered' },
  ],
  note: 'Beer batter may add a charge. We confirm any extra charge when you order.',
};

const RICE: OptionGroup = {
  id: 'rice',
  label: 'Choose your rice',
  type: 'single',
  required: true,
  choices: [
    { id: 'white', label: 'White rice' },
    { id: 'brown', label: 'Brown rice' },
  ],
};

const DRESSING: OptionGroup = {
  id: 'dressing',
  label: 'Choose your dressing',
  type: 'single',
  required: true,
  choices: [
    { id: 'balsamic', label: 'Balsamic' },
    { id: 'french', label: 'French' },
    { id: 'blue-cheese', label: 'Blue cheese' },
    { id: 'ranch', label: 'Ranch' },
    { id: 'italian', label: 'Italian' },
  ],
};

const CHEESE: OptionGroup = {
  id: 'cheese',
  label: 'Cheese',
  type: 'single',
  required: false,
  choices: [
    { id: 'none', label: 'No cheese' },
    { id: 'add', label: 'Add cheese' },
  ],
  note: 'Cheese is an additional charge, confirmed when you order.',
};

const WING_FLAVORS: OptionGroup = {
  id: 'flavors',
  label: 'Pick your wing flavors',
  type: 'multi',
  required: true,
  max: 2,
  choices: [
    { id: 'hot', label: 'Hot' },
    { id: 'medium', label: 'Medium' },
    { id: 'mild', label: 'Mild' },
    { id: 'lemon-pepper', label: 'Lemon pepper' },
    { id: 'cajun', label: 'Cajun' },
    { id: 'bbq', label: 'BBQ' },
    { id: 'honey-bbq', label: 'Honey BBQ' },
    { id: 'honey-cajun', label: 'Honey Cajun' },
    { id: 'honey-mustard', label: 'Honey mustard' },
    { id: 'garlic-parm', label: 'Garlic Parmesan' },
    { id: 'country-honey-mustard', label: 'Country honey mustard' },
    { id: 'country-garlic-parm', label: 'Country garlic Parmesan' },
    { id: 'country-honey-cajun', label: 'Country honey Cajun' },
    { id: 'southern-fried', label: 'Southern fried' },
    { id: 'from-the-pit', label: 'From the pit' },
    { id: 'suicide', label: 'Suicide' },
  ],
  note: 'Pick up to 2 flavors. Specialty flavors may add a charge for every 10 wings — we confirm when you order.',
};

const TENDER_SAUCE: OptionGroup = {
  id: 'sauce',
  label: 'Choose your sauce',
  type: 'single',
  required: true,
  choices: [
    { id: 'hot', label: 'Hot' },
    { id: 'medium', label: 'Medium' },
    { id: 'mild', label: 'Mild' },
  ],
  note: 'Other sauces may add a charge. We confirm when you order.',
};

const TENDER_STYLE: OptionGroup = {
  id: 'tender-style',
  label: 'Choose your tender style',
  type: 'single',
  required: true,
  choices: [
    { id: 'southern-fried', label: 'Southern fried' },
    { id: 'hot', label: 'Hot' },
    { id: 'medium', label: 'Medium' },
    { id: 'mild', label: 'Mild' },
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  // ───────────────────────── Entrées & Seafood Dinners ─────────────────────────
  {
    id: 'haddock-dinner',
    name: 'Haddock Dinner',
    price: 25.99,
    description:
      '12–14 oz crispy fried haddock served with mac-n-cheese, coleslaw, potato salad, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    badge: '#1 Most Liked',
    liked: true,
    image: 'fish-dinner.webp',
    imageAlt: 'Haddock dinner with mac-n-cheese, collard greens, coleslaw and cornbread',
    options: [VEGGIE],
  },
  {
    id: 'catfish-dinner',
    name: 'Catfish Dinner',
    price: 27.95,
    description:
      'Fried catfish served with mac-n-cheese, coleslaw, potato salad, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    badge: 'Popular',
    liked: true,
    options: [VEGGIE],
  },
  {
    id: 'perch-dinner',
    name: 'Perch Dinner',
    price: 26.95,
    description:
      'Fried perch served with mac-n-cheese, potato salad, coleslaw, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    options: [VEGGIE],
  },
  {
    id: 'southern-fried-half-chicken-dinner',
    name: 'Southern Fried Half Chicken Dinner',
    price: 26.95,
    description:
      'Half a fried chicken — breast, wing, leg, and thigh — with mac-n-cheese, potato salad, coleslaw, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    badge: 'Comfort Classic',
    options: [VEGGIE],
  },
  {
    id: 'bbq-pork-rib-dinner',
    name: 'BBQ Pork Rib Dinner',
    price: 34.99,
    description:
      'Four tender pork ribs with mac-n-cheese, potato salad, coleslaw, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    badge: 'From the Pit',
    liked: true,
    options: [VEGGIE],
  },
  {
    id: 'honey-cajun-pork-rib-dinner',
    name: 'Honey Cajun Pork Rib Dinner',
    price: 35.99,
    description:
      'Four bones glazed with honey Cajun sauce, served with mac-n-cheese, coleslaw, potato salad, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    options: [VEGGIE],
  },
  {
    id: 'turkey-rib-dinner-bbq',
    name: 'Turkey Rib Dinner (BBQ)',
    price: 34.99,
    description:
      'Three char-grilled turkey ribs with mac-n-cheese, potato salad, coleslaw, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    options: [VEGGIE],
  },
  {
    id: 'turkey-rib-dinner-honey-cajun',
    name: 'Turkey Rib Dinner (Honey Cajun)',
    price: 35.99,
    description:
      'Three char-grilled turkey ribs seasoned and glazed with honey Cajun, served with mac-n-cheese, coleslaw, potato salad, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    options: [VEGGIE],
  },
  {
    id: 'porkchop-dinner',
    name: 'Porkchop Dinner',
    price: 27.99,
    description:
      'Two fried pork chops with mac-n-cheese, potato salad, coleslaw, cornbread, and your choice of vegetable.',
    cat: 'entrees',
    badge: 'Popular',
    liked: true,
    options: [VEGGIE],
  },
  {
    id: 'specialty-supreme-haddock-shrimp',
    name: 'With Haddock & Shrimp (8) Over Rice',
    price: 42.99,
    description:
      'Haddock and shrimp with your choice of lemon pepper or Cajun seasoning, served over white or brown rice with your choice of greens, green beans, or cabbage.',
    cat: 'entrees',
    badge: 'Specialty Supreme',
    options: [SEASONING, RICE, VEGGIE],
  },

  // ───────────────────────── Combos, Pit & Family Meals ─────────────────────────
  {
    id: 'half-chicken-rib-combo',
    name: '1/2 Fried Chicken & Rib Combo',
    price: 33.99,
    description: 'Half a fried chicken paired with ribs, with your choice of greens, green beans, or cabbage.',
    cat: 'combos',
    badge: 'Combo Favorite',
    liked: true,
    image: 'chef-ribs.webp',
    imageAlt: 'Chef Kim Collins-Jones holding a plate of BBQ ribs at PhatCatz',
    options: [VEGGIE],
  },
  {
    id: 'half-chicken-haddock-combo',
    name: '1/2 Fried Chicken & Haddock Combo',
    price: 39.99,
    description: 'Half a fried chicken and fried haddock, with your choice of greens, green beans, or cabbage.',
    cat: 'combos',
    liked: true,
    options: [VEGGIE],
  },
  {
    id: 'half-chicken-perch-combo',
    name: '1/2 Fried Chicken & Perch Combo',
    price: 41.99,
    description: 'Half a fried chicken and fried perch, with your choice of greens, green beans, or cabbage.',
    cat: 'combos',
    options: [VEGGIE],
  },
  {
    id: 'half-chicken-catfish-combo',
    name: '1/2 Fried Chicken & Catfish Combo',
    price: 43.99,
    description: 'Half a fried chicken and fried catfish, with your choice of greens, green beans, or cabbage.',
    cat: 'combos',
    options: [VEGGIE],
  },
  {
    id: 'wing-ding-rib-combo',
    name: '(8) Wing Ding & Rib Combo',
    price: 35.99,
    description: 'Eight crispy wings paired with tender ribs, with your choice of greens, green beans, or cabbage.',
    cat: 'combos',
    options: [VEGGIE],
  },
  {
    id: 'haddock-shrimp-dinner',
    name: 'Haddock & Shrimp (8) Dinner',
    price: 35.99,
    description:
      'Haddock and eight shrimp — cornmeal or beer-battered — with mac-n-cheese, potato salad, coleslaw, cornbread, and your choice of vegetable.',
    cat: 'combos',
    badge: 'Seafood Pick',
    liked: true,
    options: [FISH_STYLE, VEGGIE],
  },
  {
    id: 'catfish-shrimp-dinner',
    name: 'Catfish & Shrimp (8) Dinner',
    price: 38.99,
    description:
      'Fried catfish and eight shrimp — cornmeal or beer-battered — with your choice of greens, green beans, or cabbage.',
    cat: 'combos',
    options: [FISH_STYLE, VEGGIE],
  },
  {
    id: 'perch-shrimp-dinner',
    name: 'Perch & Shrimp (8) Dinner',
    price: 37.99,
    description:
      'Fried perch and eight shrimp — cornmeal or beer-battered — with your choice of greens, green beans, or cabbage.',
    cat: 'combos',
    options: [FISH_STYLE, VEGGIE],
  },
  {
    id: 'jumbo-shrimp-10',
    name: 'Jumbo Shrimp (10)',
    price: 26.95,
    description: 'Ten fried jumbo shrimp with your choice of greens, green beans, or cabbage.',
    cat: 'combos',
    options: [VEGGIE],
  },
  {
    id: 'fried-haddock-shrimp-fries-slaw',
    name: 'Fried Haddock & Shrimp (8) — Fries & Slaw',
    price: 29.99,
    description: 'Fried haddock and eight shrimp with fries and coleslaw only.',
    cat: 'combos',
    badge: 'Most Ordered',
    liked: true,
  },
  {
    id: 'fried-perch-shrimp-fries-slaw',
    name: 'Fried Perch & Shrimp (8) — Fries & Slaw',
    price: 31.99,
    description: 'Fried perch and eight shrimp with fries and coleslaw only.',
    cat: 'combos',
  },
  {
    id: 'fried-catfish-shrimp-fries-slaw',
    name: 'Fried Catfish & Shrimp (8) — Fries & Slaw',
    price: 32.99,
    description: 'Fried catfish and eight shrimp with fries and coleslaw only.',
    cat: 'combos',
  },
  {
    id: 'family-pack',
    name: 'Family Pack (From the Pit)',
    price: 69.99,
    description:
      'Mounds of BBQ pork rib tidbits, 30 BBQ wings from the pit, large fries, coleslaw, and three blue cheese.',
    cat: 'combos',
    badge: 'Feeds the Crew',
    liked: true,
  },
  {
    id: 'meal-12',
    name: '(12) Pieces Fried Chicken Family Meal',
    price: 55.99,
    description:
      'Twelve pieces of fried chicken with large potato salad, large green beans, large mac-n-cheese, large coleslaw, and six pieces of cornbread. No greens or cabbage. Feeds 4–5.',
    cat: 'combos',
    badge: 'Feeds 4–5',
    liked: true,
  },
  {
    id: 'meal-16',
    name: '(16) Pieces Fried Chicken Family Meal',
    price: 65.99,
    description:
      'Sixteen pieces of fried chicken with large mac-n-cheese, large potato salad, large green beans, large coleslaw, and six pieces of cornbread. No substitutions. Feeds 6–7.',
    cat: 'combos',
    badge: 'Feeds 6–7',
    liked: true,
  },

  // ───────────────────────── Wings, Tenders & Appetizers ─────────────────────────
  {
    id: 'double-wings-20',
    name: 'Double Wings (20)',
    price: 27.99,
    description: 'Twenty crispy wings tossed in up to two flavors — from classic hot and mild to honey Cajun, garlic Parmesan, and more.',
    cat: 'wings',
    badge: 'Most Liked',
    liked: true,
    options: [WING_FLAVORS],
  },
  {
    id: 'triple-wings-30',
    name: 'Triple Wings (30)',
    price: 38.99,
    description: 'Thirty crispy wings for sharing, with up to two flavors of your choice.',
    cat: 'wings',
    options: [WING_FLAVORS],
  },
  {
    id: 'bucket-wings-50',
    name: 'Bucket of Wings (50)',
    price: 62.99,
    description: 'Fifty wings for the whole crew, with up to two flavors of your choice.',
    cat: 'wings',
    badge: 'Game Day',
    options: [WING_FLAVORS],
  },
  {
    id: 'chicken-tenders-4',
    name: 'Chicken Tenders (4 Large)',
    price: 23.95,
    description: 'Four large crispy chicken tenders served with fries and your choice of hot, medium, or mild.',
    cat: 'wings',
    options: [TENDER_SAUCE],
  },
  {
    id: 'breaded-fried-okra',
    name: 'Breaded Fried Okra',
    price: 12.95,
    description: 'Breaded, golden-fried okra served with ranch dressing.',
    cat: 'wings',
  },
  {
    id: 'buffalo-shrimp-10',
    name: 'Buffalo Shrimp (10)',
    price: 18.95,
    description: 'Ten crispy shrimp tossed in Buffalo sauce, served with blue cheese. Add BBQ for an additional charge.',
    cat: 'wings',
    badge: 'Spicy',
  },
  {
    id: 'fried-shrimp-10',
    name: 'Fried Shrimp (10)',
    price: 16.0,
    description: 'Ten crispy fried shrimp — choose cornmeal or beer-battered.',
    cat: 'wings',
    options: [FISH_STYLE],
  },
  {
    id: 'honey-cajun-fried-shrimp-10',
    name: 'Honey Cajun Fried Shrimp (10)',
    price: 18.95,
    description:
      'Crispy shrimp coated in honey Cajun seasoning, garnished with a lemon wedge and served with a side of dipping sauce.',
    cat: 'wings',
    badge: 'House Favorite',
    liked: true,
    image: 'shrimp-fries.webp',
    imageAlt: 'Fried shrimp and french fries in a PhatCatz Shrimp & Fish promo graphic',
  },
  {
    id: 'half-chicken-fried-only',
    name: 'Half Chicken (Fried) Only',
    price: 16.95,
    description: 'Half a crispy, golden-brown fried chicken, seasoned and fried to order.',
    cat: 'wings',
  },
  {
    id: 'fried-pork-chops-2-side',
    name: 'Fried Pork Chops (2) Side Order',
    price: 16.0,
    description:
      'Two fried pork chops with mac-n-cheese, potato salad, coleslaw, cornbread, and your choice of vegetable.',
    cat: 'wings',
    options: [VEGGIE],
  },
  {
    id: 'pan-seared-shrimp-10',
    name: 'Pan-Seared Shrimp (10)',
    price: 18.95,
    description: 'Ten pan-seared shrimp, available lemon pepper or Cajun.',
    cat: 'wings',
    options: [SEASONING],
  },
  {
    id: 'boneless-fried-chicken-breast',
    name: 'Boneless Fried Chicken Breast',
    price: 16.95,
    description: 'Boneless chicken breast, hand-breaded and fried to order. Served with a selection of dipping sauces.',
    cat: 'wings',
  },
  {
    id: 'bbq-ribs-side-4',
    name: 'BBQ Ribs (Side) (4 Bones)',
    price: 22.99,
    description: 'Four tender pork ribs glazed with BBQ sauce and grilled, served on a bed of mixed greens.',
    cat: 'wings',
    badge: 'Pit Favorite',
    liked: true,
  },
  {
    id: 'honey-cajun-ribs-side-4',
    name: 'Honey Cajun Ribs (Side) (4 Bones)',
    price: 23.99,
    description: 'Four pork ribs glazed with sweet-and-spicy honey Cajun sauce.',
    cat: 'wings',
  },
  {
    id: 'turkey-ribs-bbq-side-3',
    name: 'Turkey Ribs (BBQ) (3) Side Order',
    price: 24.0,
    description: 'Three grilled turkey ribs drizzled with smoky BBQ sauce.',
    cat: 'wings',
  },
  {
    id: 'turkey-ribs-honey-cajun-side-3',
    name: 'Turkey Ribs (Honey Cajun) (3) Side Order',
    price: 24.0,
    description: 'Three tender turkey ribs seasoned with Cajun spices and finished with a honey glaze.',
    cat: 'wings',
  },

  // ───────────────────────── Sandwiches & Salads ─────────────────────────
  {
    id: 'burlington-jumbo-hamburger',
    name: 'Burlington Jumbo Hamburger',
    price: 16.95,
    description: 'A jumbo hamburger with lettuce and tomato. Add cheese for an additional charge.',
    cat: 'sandwiches',
    options: [CHEESE],
  },
  {
    id: 'cajun-jumbo-burger',
    name: 'Cajun Jumbo Burger',
    price: 17.95,
    description: 'Fresh ground beef with sautéed onions, peppers, and melted cheese, served with Cajun-seasoned fries.',
    cat: 'sandwiches',
  },
  {
    id: 'cajun-turkey-burger',
    name: 'Cajun Turkey Burger',
    price: 18.95,
    description: 'Turkey burger with sautéed onions, peppers, melted cheese, and Cajun-seasoned fries.',
    cat: 'sandwiches',
  },
  {
    id: 'pork-chop-sandwich',
    name: 'Pork Chop Sandwich',
    price: 21.95,
    description: 'Two pork chops on Texas toast with fries.',
    cat: 'sandwiches',
  },
  {
    id: 'andover-haddock-sandwich',
    name: 'Andover Haddock Fish Sandwich',
    price: 20.95,
    description: 'Fried haddock sandwich — beer-battered for an additional charge, or cornmeal.',
    cat: 'sandwiches',
    badge: 'Fish Fry Favorite',
    options: [FISH_STYLE],
    image: 'fish-sandwich.webp',
    imageAlt: 'Crispy fish sandwich with lettuce, tomato and a side of fries',
  },
  {
    id: 'manhart-catfish-sandwich',
    name: 'Manhart Catfish Sandwich',
    price: 23.95,
    description: 'Fried catfish sandwich — beer-battered for an additional charge, or cornmeal.',
    cat: 'sandwiches',
    options: [FISH_STYLE],
  },
  {
    id: 'decker-perch-sandwich',
    name: 'Decker Perch Sandwich',
    price: 22.95,
    description: 'Fried perch sandwich — beer-battered for an additional charge, or cornmeal.',
    cat: 'sandwiches',
    options: [FISH_STYLE],
  },
  {
    id: 'super-jumbo-shrimp-basket-10',
    name: 'Super Jumbo Shrimp Basket (10)',
    price: 19.95,
    description: 'Ten crispy shrimp — beer-battered for an additional charge, or cornmeal.',
    cat: 'sandwiches',
    options: [FISH_STYLE],
  },
  {
    id: 'southern-fried-chicken-sandwich',
    name: 'Southern Fried Chicken Sandwich',
    price: 21.95,
    description: 'Fried chicken with lettuce, tomato, and special sauce. Add cheese for an additional charge.',
    cat: 'sandwiches',
    options: [CHEESE],
  },
  {
    id: 'regular-side-chef-salad',
    name: 'Regular Side Chef Salad',
    price: 8.95,
    description: 'Fresh greens, tomatoes, onions, cucumbers, and croutons.',
    cat: 'sandwiches',
    options: [DRESSING],
  },
  {
    id: 'chicken-tender-salad-4',
    name: 'Chicken Tender Salad (4 Tenders)',
    price: 25.95,
    description:
      'Fresh greens with four breaded tenders, tomatoes, onions, peppers, cucumbers, croutons, and mixed cheese.',
    cat: 'sandwiches',
    options: [TENDER_STYLE, DRESSING],
  },
  {
    id: 'fried-shrimp-salad-8',
    name: 'Fried Shrimp Salad (8)',
    price: 28.95,
    description:
      'Fresh greens, tomatoes, onions, peppers, cucumbers, croutons, and mixed cheese, topped with eight fried shrimp.',
    cat: 'sandwiches',
    badge: 'Popular',
    liked: true,
    options: [DRESSING],
  },
  {
    id: 'pan-seared-shrimp-salad-8',
    name: 'Pan-Seared Shrimp Salad (8)',
    price: 28.99,
    description:
      'Lemon pepper or Cajun shrimp over organic spring mix with tomatoes, onions, peppers, cucumbers, croutons, and mixed cheese.',
    cat: 'sandwiches',
    options: [SEASONING, DRESSING],
  },
  {
    id: 'grilled-chicken-salad',
    name: 'Grilled Chicken Salad',
    price: 26.95,
    description:
      'Lemon pepper or Cajun grilled chicken over organic spring mix with tomatoes, onions, peppers, cucumbers, croutons, and mixed cheese.',
    cat: 'sandwiches',
    options: [SEASONING, DRESSING],
  },
  {
    id: 'tenders-shrimp-combo-salad',
    name: 'Fried Chicken Tenders (3) & Shrimp (6) Combo Salad',
    price: 31.99,
    description:
      'Three fried tenders and six shrimp over organic spring mix with tomatoes, onions, peppers, cucumbers, croutons, and mixed cheese.',
    cat: 'sandwiches',
    options: [DRESSING],
  },

  // ───────────────────────── Phat Soulful Sides ─────────────────────────
  {
    id: 'yams',
    name: 'Yams',
    price: 6.0,
    description: 'Tender yams, lightly sweetened and mashed to a smooth consistency.',
    cat: 'sides',
    badge: '#2 Most Liked',
    liked: true,
  },
  {
    id: 'greens',
    name: 'Collard Greens',
    price: 6.0,
    description: 'A medley of collard, turnip, and mustard greens with smoked turkey and house seasonings.',
    cat: 'sides',
    liked: true,
  },
  {
    id: 'mac-n-cheese',
    name: 'Mac-n-Cheese',
    price: 6.0,
    description: 'Creamy, comforting mac-n-cheese — the side everyone talks about.',
    cat: 'sides',
    badge: '#3 Most Liked',
    liked: true,
    image: 'greens-mac.webp',
    imageAlt: 'Baked mac-n-cheese and collard greens on a plate',
  },
  {
    id: 'green-beans',
    name: 'Green Beans',
    price: 6.0,
    description: 'Tender green beans cooked with chunks of potato.',
    cat: 'sides',
  },
  {
    id: 'cabbage',
    name: 'Cabbage',
    price: 6.0,
    description: 'Fresh, crisp garden cabbage, trimmed and seasoned.',
    cat: 'sides',
  },
  {
    id: 'potato-salad',
    name: 'Potato Salad',
    price: 6.0,
    description: 'Creamy potato salad with finely chopped chives and a sprinkle of paprika.',
    cat: 'sides',
    badge: 'Most Liked Side',
    liked: true,
  },
  {
    id: 'coleslaw',
    name: 'Coleslaw',
    price: 6.0,
    description: 'Crisp shredded cabbage in a creamy, tangy dressing.',
    cat: 'sides',
  },
  {
    id: 'white-rice',
    name: 'White Rice',
    price: 4.0,
    description: 'Light and fluffy white rice.',
    cat: 'sides',
  },
  {
    id: 'brown-rice',
    name: 'Brown Rice',
    price: 4.0,
    description: 'Wholesome brown rice.',
    cat: 'sides',
  },
  {
    id: 'tartar-3',
    name: 'Tartar Sauce (3)',
    price: 1.5,
    description: 'House-made tartar sauce with finely chopped pickles, mayonnaise, and subtle herbs.',
    cat: 'sides',
  },
  {
    id: 'cornbread',
    name: 'Cornbread',
    price: 2.0,
    description: 'Southern cornbread — the perfect partner for greens, ribs, and fish.',
    cat: 'sides',
    badge: 'Fan Favorite',
    liked: true,
  },
  {
    id: 'blue-cheese',
    name: 'Blue Cheese',
    price: 1.0,
    description: 'Creamy, tangy blue cheese for dipping or topping.',
    cat: 'sides',
  },
  {
    id: 'cocktail-sauce',
    name: 'Cocktail Sauce',
    price: 1.0,
    description: 'Tangy tomato-horseradish cocktail sauce for seafood.',
    cat: 'sides',
  },
  {
    id: 'onion-rings',
    name: 'Onion Rings',
    price: 12.95,
    description: 'Crispy, golden-fried onion rings.',
    cat: 'sides',
  },
  {
    id: 'fries',
    name: 'Fries',
    price: 7.95,
    description: 'Hot, golden fries.',
    cat: 'sides',
  },
  {
    id: 'bbq-sauce',
    name: 'BBQ Sauce',
    price: 2.0,
    description: 'Smoky, tangy BBQ sauce.',
    cat: 'sides',
  },
  {
    id: 'honey-mustard',
    name: 'Honey Mustard',
    price: 2.0,
    description: 'Sweet honey and tangy mustard.',
    cat: 'sides',
  },
  {
    id: 'honey-bbq',
    name: 'Honey BBQ',
    price: 2.0,
    description: 'Sweet honey blended with our BBQ sauce.',
    cat: 'sides',
  },
  {
    id: 'honey-cajun',
    name: 'Honey Cajun',
    price: 2.0,
    description: 'Sweet honey with a spicy Cajun kick.',
    cat: 'sides',
  },
  {
    id: 'cheese-side',
    name: 'Yellow or White Cheese',
    price: 1.75,
    description: 'Choose yellow or white cheese.',
    cat: 'sides',
  },
  {
    id: 'salad-dressing',
    name: 'Salad Dressing',
    price: 2.0,
    description: 'Balsamic, French, blue cheese, ranch, or Italian.',
    cat: 'sides',
  },
];

export const PICKS: { itemId: string; line: string }[] = [
  { itemId: 'haddock-dinner', line: 'Crispy haddock, mac, greens & cornbread.' },
  { itemId: 'andover-haddock-sandwich', line: 'Hand-breaded haddock on a bun, your way.' },
  { itemId: 'half-chicken-rib-combo', line: 'Half fried chicken plus tender ribs.' },
  { itemId: 'mac-n-cheese', line: 'The side everyone talks about.' },
];

export const MENU_BY_ID: Record<string, MenuItem> = Object.fromEntries(MENU_ITEMS.map((i) => [i.id, i]));

export const CATEGORY_LABEL: Record<MenuCategoryId, string> = {
  entrees: 'Entrées',
  combos: 'Combos & Pit',
  wings: 'Wings & Apps',
  sandwiches: 'Sandwiches & Salads',
  sides: 'Sides',
};

export function itemSearchText(item: MenuItem): string {
  const opts = (item.options ?? []).flatMap((g) => g.choices.map((c) => c.label)).join(' ');
  return `${item.name} ${item.description} ${CATEGORY_LABEL[item.cat]} ${item.badge ?? ''} ${opts}`.toLowerCase();
}
