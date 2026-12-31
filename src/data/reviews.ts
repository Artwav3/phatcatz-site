import { SITE } from './site';

export type ReviewSource = 'Google' | 'Yelp' | 'DoorDash' | 'Uber Eats';

export type ReviewPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Review = {
  id: string;
  name: string;
  source: ReviewSource;
  stars?: number;
  /** Used where the platform shows a label instead of stars (DoorDash). */
  ratingLabel?: string;
  date: string;
  dateLabel: string;
  quote: string;
  meta?: string;
  photos?: ReviewPhoto[];
  url: string;
  urlLabel: string;
};

export type GuestPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  href: string;
};

/** Date the public review pages and photo feeds were checked. */
export const REVIEWS_CHECKED = 'December 31, 2026';
export const REVIEWS_CHECKED_SHORT = REVIEWS_CHECKED.replace('December', 'Dec');

export const YELP_URL = 'https://www.yelp.com/biz/phat-catz-restaurant-and-bar-buffalo-4';
export const YELP_PHOTOS_URL = 'https://www.yelp.com/biz_photos/phat-catz-restaurant-and-bar-buffalo-4';

const yelpPhotoUrl = (id: string) => `${YELP_PHOTOS_URL}?select=${id}`;

export const RATING_BREAKDOWN = [
  { stars: 5, count: 411 },
  { stars: 4, count: 125 },
  { stars: 3, count: 52 },
  { stars: 2, count: 17 },
  { stars: 1, count: 57 },
];

export const PLATFORMS = [
  { name: 'Google', score: '4.2', count: '662 reviews' },
  { name: 'Yelp', score: '4.1', count: '97 reviews' },
  { name: 'Uber Eats', score: '4.4', count: '260+ ratings' },
  { name: 'DoorDash', score: '4.3', count: '1k+ ratings' },
];

/**
 * Featured Google reviews from PhatCatz’s Google Maps listing (checked Dec 31, 2026).
 * Rob's and Jasmine's reviews include the photos they attached on Google.
 */
export const SPOTLIGHT_REVIEWS: Review[] = [
  {
    id: 'google-rob-leawood',
    name: 'Rob Leawood',
    source: 'Google',
    stars: 5,
    date: '2026-09-27',
    dateLabel: 'Sep 27, 2026',
    quote:
      'I don’t think I’ve ever had more delicious fried chicken and ribs in my life! I would give this restaurant 1000 stars if i could! If you are looking for incredible food, THIS is the only restaurant you need to come to! They have everything from Haddock to Ribs, fresh vegetables with dinner and a wonderful blueberry lemon dessert! They also have LEGENDARY macaroni and cheese! It is PHENOMENAL! Highly recommend!',
    meta: 'Google review',
    photos: [
      {
        src: '/images/review-rob-chicken.webp',
        alt: 'Fried chicken plate with mac-n-cheese, green beans, coleslaw, cornbread and a drink',
        caption: 'Fried chicken plate with mac-n-cheese, green beans, slaw and cornbread',
        width: 1200,
        height: 900,
      },
    ],
    url: SITE.googleMaps,
    urlLabel: 'Read on Google',
  },
  {
    id: 'google-jasmine-j',
    name: 'Jasmine J',
    source: 'Google',
    stars: 5,
    date: '2024-10-17',
    dateLabel: 'Oct 17, 2024',
    quote:
      'The employees were very welcoming. The food was amazing! Will definitely be back here whenever I come to Buffalo. I would like to give special recognition to Dahlea, she was very patient & accommodating to our party of 3.',
    meta: 'Local Guide · 168 reviews',
    photos: [
      {
        src: '/images/review-jasmine-plate.webp',
        alt: 'Plate of fried chicken with collard greens, mac-n-cheese, coleslaw, cornbread and a drink',
        caption: 'Fried chicken plate with greens, mac, slaw and cornbread',
        width: 900,
        height: 1200,
      },
      {
        src: '/images/review-jasmine-shrimp.webp',
        alt: 'Crispy fried shrimp in a foil-lined takeout tray',
        caption: 'Fried shrimp in a foil tray',
        width: 900,
        height: 1200,
      },
      {
        src: '/images/review-jasmine-mac.webp',
        alt: 'Hand holding a plate of mac-n-cheese and collard greens over a PhatCatz menu',
        caption: 'Mac-n-cheese and collard greens',
        width: 900,
        height: 1200,
      },
      {
        src: '/images/review-jasmine-cocktail.webp',
        alt: 'Tall yellow cocktail on a table with the PhatCatz bar in the background',
        caption: 'A tall yellow cocktail at the bar',
        width: 900,
        height: 1200,
      },
    ],
    url: SITE.googleMaps,
    urlLabel: 'Read on Google',
  },
  {
    id: 'google-sha-j',
    name: 'Sha J',
    source: 'Google',
    stars: 5,
    date: '2026-12-22',
    dateLabel: 'Dec 22, 2026',
    quote:
      "I'm from New York City and I was in Buffalo supporting a friend's event. This is the second time that I've been to this establishment and I must say it never disappoints. I had the catfish breakfast and everything was 👩‍🍳 💋. If inn in buffalo again, I will be stopping by for a third time.",
    meta: 'Local Guide · 23 reviews',
    url: SITE.googleMaps,
    urlLabel: 'Read on Google',
  },
  {
    id: 'google-elder-quaye',
    name: 'Elder Quaye',
    source: 'Google',
    stars: 5,
    date: '2026-10-01',
    dateLabel: 'Oct 1, 2026',
    quote:
      'What a wonderful time. Dolly was an assume attentive server. The manager took care in proving heat when we entered and moved our seats to the breast room in the house. This experience was greater and definitely worth the price. Extremely affordable for the food and drinks. A must see, if you are from Buffalo or out of town. Check it out, I assure you, you won’t be disappointed.',
    meta: 'Local Guide · 12 reviews',
    url: SITE.googleMaps,
    urlLabel: 'Read on Google',
  },
  {
    id: 'google-stefan-andrews',
    name: 'Stefan Andrews',
    source: 'Google',
    stars: 5,
    date: '2026-08-30',
    dateLabel: 'Aug 30, 2026',
    quote:
      'Loved this place, the waitress and bartender were very nice same with everyone in the building, bathrooms were clean, food took a bit long but thats fine if its good imo and it was very good. Got the dollar wings on Saturday. Great pricing on everything I ordered. Great location Great food.',
    meta: 'Local Guide · 44 reviews',
    url: SITE.googleMaps,
    urlLabel: 'Read on Google',
  },
];

/**
 * More public reviews checked on Dec 31, 2026 from Yelp, DoorDash and Uber Eats.
 * Quotes are shown as written; Rashika's is an excerpt.
 */
export const MORE_REVIEWS: Review[] = [
  {
    id: 'yelp-sharee-r',
    name: 'Sharee R.',
    source: 'Yelp',
    stars: 5,
    date: '2026-09-14',
    dateLabel: 'Sep 14, 2026',
    quote:
      'The Food, Service and Atmosphere were A-MA-ZING!!! I will DEFINITELY be back when I get in town',
    url: YELP_URL,
    urlLabel: 'Read on Yelp',
  },
  {
    id: 'yelp-arthur-h',
    name: 'Arthur H.',
    source: 'Yelp',
    stars: 3,
    date: '2026-11-22',
    dateLabel: 'Nov 22, 2026',
    quote:
      'The food is always great here, but the Cajun honey shrimp tasted way too spicy. The service was ok, but it might of felt like that because they were about to close in like 45 min.',
    url: YELP_URL,
    urlLabel: 'Read on Yelp',
  },
  {
    id: 'yelp-rashika-h',
    name: 'Rashika H.',
    source: 'Yelp',
    stars: 4,
    date: '2026-05-31',
    dateLabel: 'May 31, 2026',
    quote:
      'Great service from our waitress. Was sat right away and most of our needs were met. I ordered the pancake breakfast with the pancakes prepared well done, cheese eggs, bacon and a side of cheesy grits…',
    url: YELP_URL,
    urlLabel: 'Read on Yelp',
  },
  {
    id: 'doordash-michele-b',
    name: 'Michele B.',
    source: 'DoorDash',
    ratingLabel: 'Loved',
    date: '2026-08-30',
    dateLabel: 'Aug 30, 2026',
    quote:
      "This food is amazing! Great value for the amount of food you get. The pork chops are seasoned well, the macaroni and cheese was creamy and the potato salad is like your grandma's. And this was via Doordash, if in the area again definitely want to visit the restaurant",
    meta: 'DoorDash order',
    url: SITE.doorDash,
    urlLabel: 'Read on DoorDash',
  },
  {
    id: 'doordash-tiffany-m',
    name: 'Tiffany M.',
    source: 'DoorDash',
    ratingLabel: 'Loved',
    date: '2026-04-11',
    dateLabel: 'Apr 11, 2026',
    quote:
      'This has became one of our new favorites! Great taste, quality, and considerate take-out packaging! Portions are terrific. My fiancé loves the fish fry. I have tried the pork chops and fried chicken meals and both were delicious.',
    meta: 'DoorDash order',
    url: SITE.doorDash,
    urlLabel: 'Read on DoorDash',
  },
  {
    id: 'ubereats-shawntre-a',
    name: 'Shawntre A.',
    source: 'Uber Eats',
    date: '2026-12-20',
    dateLabel: 'Dec 20, 2026',
    quote:
      "It's worth every penny!!!! Great selection, and a great value for the amount of food that you get!!",
    meta: 'Uber Eats order',
    url: SITE.uberEats,
    urlLabel: 'Read on Uber Eats',
  },
];

/**
 * Customer photos posted to PhatCatz’s Yelp page and checked on Dec 31, 2026.
 * Captions follow the photos' Yelp captions.
 */
export const GUEST_PHOTOS: GuestPhoto[] = [
  {
    id: 'guest-mimosa',
    src: '/images/guest-mimosa.webp',
    alt: 'Strawberry mimosa in a stemmed glass',
    caption: 'Strawberry mimosa',
    width: 750,
    height: 1000,
    href: yelpPhotoUrl('NnsjAVnbe0fgA4gB2MQ8CQ'),
  },
  {
    id: 'guest-pancakes',
    src: '/images/guest-pancakes.webp',
    alt: 'Pancakes dusted with powdered sugar, bacon, eggs and a side of cheesy grits',
    caption: 'Pancakes, bacon, eggs & cheesy grits',
    width: 1000,
    height: 750,
    href: yelpPhotoUrl('Yaq03yiMd9Ed40vxF8wGXA'),
  },
  {
    id: 'guest-haddock-breakfast',
    src: '/images/guest-haddock-breakfast.webp',
    alt: 'Fried haddock breakfast plate over home fries with mac-n-cheese, scrambled eggs and sauce packets',
    caption: 'Haddock breakfast',
    width: 900,
    height: 900,
    href: yelpPhotoUrl('h7P9tzPXOGKgHxj8MucS6g'),
  },
  {
    id: 'guest-catfish-plate',
    src: '/images/guest-catfish-plate.webp',
    alt: 'Takeout spread of fried catfish, mac-n-cheese, potato salad, coleslaw, green beans and cornbread',
    caption: 'Catfish, potato salad, coleslaw, green beans & cornbread',
    width: 750,
    height: 1000,
    href: yelpPhotoUrl('0DOPSH18PrPKQJ5P_8wsZQ'),
  },
  {
    id: 'guest-shrimp-haddock',
    src: '/images/guest-shrimp-haddock.webp',
    alt: 'Pan-seared shrimp and haddock with bell peppers, onions and lemon wedges',
    caption: 'Pan-seared shrimp & haddock',
    width: 1000,
    height: 750,
    href: yelpPhotoUrl('tzbCCQAxcywpLDYDKSF7KA'),
  },
  {
    id: 'guest-fried-chicken',
    src: '/images/guest-fried-chicken.webp',
    alt: 'Fried chicken pieces in a foil tray with fries and a drink',
    caption: 'Country fried chicken with fries',
    width: 750,
    height: 1000,
    href: yelpPhotoUrl('7bm94LrSQW_QVVNvyVovlQ'),
  },
  {
    id: 'guest-cajun-shrimp',
    src: '/images/guest-cajun-shrimp.webp',
    alt: 'Sauced honey Cajun fried shrimp in a foil-lined tray',
    caption: 'Honey Cajun fried shrimp',
    width: 1000,
    height: 750,
    href: yelpPhotoUrl('EO1gRc_f8A0CG4-XTtJkjw'),
  },
  {
    id: 'guest-cajun-wings',
    src: '/images/guest-cajun-wings.webp',
    alt: 'Country honey Cajun wings in a foil-lined tray with a cup of blue cheese',
    caption: 'Country honey Cajun wings',
    width: 900,
    height: 900,
    href: yelpPhotoUrl('mhlB1-K-pZd4pRxSJBHl0A'),
  },
];
