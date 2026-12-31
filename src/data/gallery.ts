export type GalleryCategory = 'food' | 'inside' | 'drinks' | 'outside';

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
};

export const GALLERY_FILTERS: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All photos' },
  { id: 'food', label: 'Food' },
  { id: 'inside', label: 'Inside' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'outside', label: 'Outside' },
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'chef-ribs',
    src: '/images/chef-ribs.webp',
    alt: 'Chef Kim Collins-Jones holding a plate of BBQ ribs at PhatCatz',
    caption: 'Chef Kim with a fresh plate of BBQ ribs',
    category: 'inside',
    width: 800,
    height: 541,
  },
  {
    id: 'fish-dinner',
    src: '/images/fish-dinner.webp',
    alt: 'Haddock dinner with mac-n-cheese, collard greens, coleslaw, cornbread and a drink',
    caption: 'Haddock dinner with all the fixings',
    category: 'food',
    width: 1400,
    height: 788,
  },
  {
    id: 'storefront',
    src: '/images/wings.webp',
    alt: 'PhatCatz Restaurant & Bar storefront with a NOW OPEN sign on Kensington Ave',
    caption: 'PhatCatz on Kensington Ave',
    category: 'outside',
    width: 563,
    height: 422,
  },
  {
    id: 'waffles-table',
    src: '/images/waffles-table.webp',
    alt: 'A pile of honey Cajun wings in a takeout tray',
    caption: 'Honey Cajun wings, piled high',
    category: 'food',
    width: 720,
    height: 960,
  },
  {
    id: 'fish-fry-plate',
    src: '/images/shrimp-promo.webp',
    alt: 'Fried fish plate with mac-n-cheese, collard greens, potato salad, cornbread, and a drink',
    caption: 'Fish fry plate with the works',
    category: 'food',
    width: 622,
    height: 440,
  },
  {
    id: 'greens-mac',
    src: '/images/greens-mac.webp',
    alt: 'Baked mac-n-cheese and collard greens on a plate',
    caption: 'Mac-n-cheese & collard greens',
    category: 'food',
    width: 634,
    height: 846,
  },
  {
    id: 'interior-bar',
    src: '/images/interior-bar.webp',
    alt: 'PhatCatz full bar with stools, bottles, and TVs',
    caption: 'The full bar & big screens',
    category: 'inside',
    width: 1500,
    height: 842,
  },
  {
    id: 'chicken-waffles',
    src: '/images/chicken-waffles.webp',
    alt: 'Fried chicken and waffles with powdered sugar and strawberries',
    caption: 'Chicken & waffles with strawberries',
    category: 'food',
    width: 1200,
    height: 669,
  },
  {
    id: 'fish-sandwich',
    src: '/images/fish-sandwich.webp',
    alt: 'Crispy fish sandwich with lettuce, tomato and a side of fries',
    caption: 'Fish sandwich & fries',
    category: 'food',
    width: 508,
    height: 508,
  },
  {
    id: 'yellow-cocktail',
    src: '/images/yellow-cocktail.webp',
    alt: 'Yellow cocktail in a martini glass with a lemon wedge',
    caption: 'Cocktail hour at the bar',
    category: 'drinks',
    width: 720,
    height: 960,
  },
  {
    id: 'bar-shelves',
    src: '/images/bar-shelves.webp',
    alt: 'Stocked bar shelves with bottles at PhatCatz',
    caption: 'Stocked and ready',
    category: 'inside',
    width: 483,
    height: 362,
  },
  {
    id: 'fish-dinner-plate',
    src: '/images/fish-dinner-plate.webp',
    alt: 'Fried fish dinner plate with mac-n-cheese, coleslaw, potatoes and cornbread',
    caption: 'Fish dinner plate',
    category: 'food',
    width: 563,
    height: 422,
  },
];
