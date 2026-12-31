import { useMemo, useState } from 'react';
import { GALLERY, GALLERY_FILTERS, type GalleryCategory } from '../data/gallery';
import { cn } from '../lib/format';
import { Icon } from './Icon';
import { Lightbox } from './Lightbox';
import { Reveal } from './Reveal';

type Filter = 'all' | GalleryCategory;

export function GallerySection() {
  const [filter, setFilter] = useState<Filter>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === 'all' ? GALLERY : GALLERY.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <section id="photos" className="section gallery" aria-labelledby="photos-title">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <p className="eyebrow">
              <Icon name="sparkle" size={13} /> 04 · The Vibe
            </p>
            <h2 className="section-title" id="photos-title">
              Good food.
              <br />
              <em>Good people.</em>
            </h2>
          </div>
          <p className="section-lede">
            Real plates, real rooms, real PhatCatz. Tap any photo to see it full screen — then come
            make a plate of your own.
          </p>
        </Reveal>

        <div className="gallery__filters" role="group" aria-label="Filter photos">
          {GALLERY_FILTERS.map((f) => (
            <button
              type="button"
              key={f.id}
              className={cn('chip', filter === f.id && 'is-active')}
              aria-pressed={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setLightbox(null);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="masonry">
          {items.map((item, index) => (
            <button
              type="button"
              className="g-item"
              key={item.id}
              onClick={() => setLightbox(index)}
              aria-label={`Open photo: ${item.caption}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                width={item.width}
                height={item.height}
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              />
              <span className="g-item__shade" aria-hidden="true" />
              <span className="g-item__cap">{item.caption}</span>
            </button>
          ))}
        </div>

        <p className="gallery__credit">
          Photos from PhatCatz’s Google Maps listing and public promos.
        </p>
      </div>

      {lightbox !== null && (
        <Lightbox
          items={items}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
          label="Photo viewer"
        />
      )}
    </section>
  );
}
