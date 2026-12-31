import siteConfig from '../../site.json';

/** The site URL comes from one place: site.json productionUrl. */
export const SITE_URL = siteConfig.productionUrl.replace(/\/+$/, '');

/** Google Place ID for the “Write a Google review” link. Leave empty until the owner supplies it. */
export const GOOGLE_PLACE_ID = '';

export const SITE = {
  name: 'PhatCatz Restaurant & Bar',
  shortName: 'PhatCatz',
  legalName: 'PhatCatz of WNY, Inc.',
  tagline: 'A Taste Above',
  phoneDisplay: '(716) 235-8549',
  phoneHref: 'tel:+17162358549',
  addressLine1: '965 Kensington Ave',
  addressLine2: 'Buffalo, NY 14215',
  addressFull: '965 Kensington Ave, Buffalo, NY 14215',
  orderOnline: 'https://order.online/store/phatcatz-of-wny-inc-kensington-ave-27641358',
  doorDash: 'https://www.doordash.com/store/phatcatz-of-wny-inc-buffalo-27641358',
  uberEats: 'https://www.ubereats.com/store/phat-catz-buffalo/PYf8Fkq3WUiKmBdyzxoUlQ',
  facebook: 'https://www.facebook.com/phatcatzofwnyinc',
  googleMaps:
    'https://www.google.com/maps/search/?api=1&query=PhatCatz+Restaurant+%26+Bar%2C+965+Kensington+Ave%2C+Buffalo%2C+NY+14215',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=PhatCatz+Restaurant+%26+Bar%2C+965+Kensington+Ave%2C+Buffalo%2C+NY+14215',
  mapEmbed: 'https://www.google.com/maps?q=965+Kensington+Ave,+Buffalo,+NY+14215&output=embed',
  googleRating: 4.2,
  googleReviewCount: 662,
  email: 'Phatcatzphatcatz@yahoo.com',
} as const;

export const ORDER_LINKS = [
  { label: 'PhatCatz Online Ordering', note: 'Pickup & delivery', href: SITE.orderOnline },
  { label: 'DoorDash', note: 'Delivery & pickup', href: SITE.doorDash },
  { label: 'Uber Eats', note: 'Delivery & pickup', href: SITE.uberEats },
] as const;

export const AMENITIES = [
  'Dine-in',
  'Takeout',
  'Delivery',
  'Full bar',
  'Cocktails',
  'Sunday brunch',
  'Good for groups',
  'Catering',
  'Free Wi-Fi',
  'Wheelchair accessible',
  'Rear lot + street parking',
] as const;

export const PRESS = [
  {
    outlet: 'WKBW',
    title: 'She puts her heart and soul into her food at PhatCatz',
    href: 'https://www.wkbw.com/news/local-news/kim-collins-jones-puts-her-heart-and-soul-into-her-food-at-phatcatz-restaurant',
  },
  {
    outlet: 'YouTube',
    title: "Buffalo NY's Best Restaurant Spotlight — Phat Catz",
    href: 'https://www.youtube.com/watch?v=YQJR3B-lawk',
  },
  {
    outlet: 'Empire State Development',
    title: "East Side Building Fund award for upgrades on Kensington Ave (2025)",
    href: 'https://esd.ny.gov/esd-media-center/press-releases/governor-hochul-announces-10-million-awarded-commercial-and-mixed',
  },
] as const;
