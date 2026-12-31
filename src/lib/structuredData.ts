import { FAQS } from '../data/faq';
import { CATEGORIES, MENU_ITEMS } from '../data/menu';
import { SITE, SITE_URL } from '../data/site';
import { HOURS } from './hours';

const SITE_ROOT = `${SITE_URL}/`;

function schemaTime(minutes: number): string {
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
  const mm = String(minutes % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function openingHoursSpecification() {
  const groups = new Map<string, { opens: number; closes: number; days: string[] }>();
  for (const day of HOURS) {
    if (day.open === null || day.close === null) continue;
    const key = `${day.open}-${day.close}`;
    const group = groups.get(key) ?? { opens: day.open, closes: day.close, days: [] };
    group.days.push(day.long);
    groups.set(key, group);
  }
  return Array.from(groups.values()).map((group) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: group.days.length === 1 ? group.days[0] : group.days,
    opens: schemaTime(group.opens),
    closes: schemaTime(group.closes),
  }));
}

/** Restaurant, FAQPage, and Menu JSON-LD, built from the same data that renders the page. */
export function buildStructuredData(): Record<string, unknown>[] {
  const restaurant: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE_ROOT,
    image: `${SITE_URL}/og-image.jpg`,
    description:
      'Southern soul food, hand-breaded fish fry, wings, ribs, cocktails and Sunday brunch on Kensington Ave in Buffalo, NY.',
    telephone: '+1-716-235-8549',
    servesCuisine: ['Southern', 'Soul Food', 'American'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.addressLine1,
      addressLocality: 'Buffalo',
      addressRegion: 'NY',
      postalCode: '14215',
      addressCountry: 'US',
    },
    openingHoursSpecification: openingHoursSpecification(),
    hasMenu: SITE.orderOnline,
    sameAs: [SITE.facebook],
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Dine-in', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Takeout', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Delivery', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Full bar', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Sunday brunch', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Wheelchair accessible', value: true },
    ],
  };

  const faqPage: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const menuSections = CATEGORIES.flatMap((category) => {
    const items = MENU_ITEMS.filter((item) => item.cat === category.id);
    if (items.length === 0) return [];
    return [
      {
        '@type': 'MenuSection',
        name: category.title,
        description: category.blurb,
        hasMenuItem: items.map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          description: item.description,
          offers: {
            '@type': 'Offer',
            price: item.price,
            priceCurrency: 'USD',
          },
        })),
      },
    ];
  });

  const menu: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: 'Menu',
    hasMenuSection: menuSections,
  };

  return [restaurant, faqPage, menu];
}

export function renderStructuredDataHtml(): string {
  return buildStructuredData()
    .map((block) => {
      const json = JSON.stringify(block, null, 2).replace(/</g, '\\u003c');
      return `<script type="application/ld+json">\n${json}\n    </script>`;
    })
    .join('\n    ');
}
