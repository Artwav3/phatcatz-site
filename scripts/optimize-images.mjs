// Converts the collected PhatCatz photos into optimized WebP assets in public/images.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const src = (p) => path.join(root, '_research', p);
const outDir = path.join(root, 'public', 'images');
await mkdir(outDir, { recursive: true });

const assets = [
  { in: 'gmaps/owner.jpg', out: 'hero-chef.webp', width: 1400, quality: 84 },
  { in: 'photos/here-thumb.jpg', out: 'chef-ribs.webp', width: 1000, quality: 84 },
  { in: 'gmaps/fishplate.jpg', out: 'fish-dinner.webp', width: 1400, quality: 82 },
  { in: 'gmaps/food7.jpg', out: 'shrimp-fries.webp', width: 1300, quality: 82 },
  { in: 'gmaps/promo2.jpg', out: 'chicken-waffles.webp', width: 1200, quality: 84 },
  { in: 'gmaps/cocktail.jpg', out: 'waffles-table.webp', width: 800, quality: 82 },
  { in: 'gmaps/waffles.jpg', out: 'yellow-cocktail.webp', width: 800, quality: 82 },
  { in: 'gmaps/food6.jpg', out: 'interior-bar.webp', width: 1500, quality: 82 },
  { in: 'photos/here-6.jpg', out: 'wings.webp', width: 900, quality: 84 },
  { in: 'photos/here-4.jpg', out: 'fish-sandwich.webp', width: 800, quality: 84 },
  { in: 'photos/here-9.jpg', out: 'greens-mac.webp', width: 900, quality: 84 },
  { in: 'photos/here-8.jpg', out: 'fish-dinner-plate.webp', width: 900, quality: 84 },
  { in: 'photos/here-3.jpg', out: 'bar-shelves.webp', width: 800, quality: 84 },
  { in: 'gmaps/promo1.jpg', out: 'shrimp-promo.webp', width: 800, quality: 84 },
  // Google review photos (collected Dec 31, 2026)
  { in: 'live/gmaps/rob_0.jpg', out: 'review-rob-chicken.webp', width: 1200, quality: 82 },
  { in: 'live/gmaps/jasmine_1.jpg', out: 'review-jasmine-plate.webp', width: 900, quality: 82 },
  { in: 'live/gmaps/jasmine_4.jpg', out: 'review-jasmine-shrimp.webp', width: 900, quality: 82 },
  { in: 'live/gmaps/jasmine_3.jpg', out: 'review-jasmine-mac.webp', width: 900, quality: 82 },
  { in: 'live/gmaps/jasmine_5.jpg', out: 'review-jasmine-cocktail.webp', width: 900, quality: 82 },
  // Yelp guest photos (collected Dec 31, 2026)
  { in: 'live/yelp/NnsjAVnbe0fgA4gB2MQ8CQ_o.jpg', out: 'guest-mimosa.webp', width: 750, quality: 82 },
  { in: 'live/yelp/Yaq03yiMd9Ed40vxF8wGXA_o.jpg', out: 'guest-pancakes.webp', width: 1000, quality: 82 },
  { in: 'live/yelp/h7P9tzPXOGKgHxj8MucS6g_o.jpg', out: 'guest-haddock-breakfast.webp', width: 900, quality: 82 },
  { in: 'live/yelp/0DOPSH18PrPKQJ5P_8wsZQ_o.jpg', out: 'guest-catfish-plate.webp', width: 750, quality: 82 },
  { in: 'live/yelp/tzbCCQAxcywpLDYDKSF7KA_o.jpg', out: 'guest-shrimp-haddock.webp', width: 1000, quality: 82 },
  { in: 'live/yelp/7bm94LrSQW_QVVNvyVovlQ_o.jpg', out: 'guest-fried-chicken.webp', width: 750, quality: 82 },
  { in: 'live/yelp/EO1gRc_f8A0CG4-XTtJkjw_o.jpg', out: 'guest-cajun-shrimp.webp', width: 1000, quality: 82 },
  { in: 'live/yelp/mhlB1-K-pZd4pRxSJBHl0A_o.jpg', out: 'guest-cajun-wings.webp', width: 900, quality: 82 },
];

for (const a of assets) {
  const dest = path.join(outDir, a.out);
  const info = await sharp(src(a.in))
    .rotate()
    .resize({ width: a.width, withoutEnlargement: true })
    .webp({ quality: a.quality, effort: 5 })
    .toFile(dest);
  console.log(`${a.out.padEnd(26)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
