import { useCallback, useEffect, useRef, useState } from 'react';
import { GOOGLE_PLACE_ID, SITE } from '../data/site';
import {
  GUEST_PHOTOS,
  MORE_REVIEWS,
  PLATFORMS,
  RATING_BREAKDOWN,
  REVIEWS_CHECKED,
  REVIEWS_CHECKED_SHORT,
  SPOTLIGHT_REVIEWS,
  YELP_PHOTOS_URL,
  YELP_URL,
  type Review,
  type ReviewSource,
} from '../data/reviews';
import { cn } from '../lib/format';
import { Icon } from './Icon';
import { Lightbox, type LightboxItem } from './Lightbox';
import { Reveal } from './Reveal';

const SOURCE_CLASS: Record<ReviewSource, string> = {
  Google: 'google',
  Yelp: 'yelp',
  DoorDash: 'doordash',
  'Uber Eats': 'ubereats',
};

function initials(name: string): string {
  return name
    .replace(/[^A-Za-z .'-]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="star" size={size} className={i < value ? undefined : 'star--dim'} />
      ))}
    </span>
  );
}

function SourceBadge({ source }: { source: ReviewSource }) {
  return <span className={cn('review-src', `review-src--${SOURCE_CLASS[source]}`)}>{source}</span>;
}

type LightboxState = { items: LightboxItem[]; index: number };

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const [showAllMoreReviews, setShowAllMoreReviews] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [rail, setRail] = useState({ left: false, right: false });

  const review = SPOTLIGHT_REVIEWS[index];
  const photos = review.photos ?? [];
  const total = SITE.googleReviewCount;
  const hiddenMoreReviews = Math.max(0, MORE_REVIEWS.length - 6);

  const go = (delta: number) =>
    setIndex((i) => (i + delta + SPOTLIGHT_REVIEWS.length) % SPOTLIGHT_REVIEWS.length);

  const updateRail = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setRail({ left: el.scrollLeft > 4, right: max > 4 && el.scrollLeft < max - 4 });
  }, []);

  useEffect(() => {
    updateRail();
    const el = railRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateRail, { passive: true });
    window.addEventListener('resize', updateRail);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateRail) : null;
    observer?.observe(el);
    // Photos can change scrollWidth as they decode.
    el.addEventListener('load', updateRail, true);
    return () => {
      el.removeEventListener('scroll', updateRail);
      window.removeEventListener('resize', updateRail);
      observer?.disconnect();
      el.removeEventListener('load', updateRail, true);
    };
  }, [updateRail]);

  const nudgeRail = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.guest-shot');
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * step, behavior: reduce ? 'auto' : 'smooth' });
  };

  const openReviewPhotos = (item: Review, photoIndex: number) => {
    if (!item.photos?.length) return;
    setLightbox({
      index: photoIndex,
      items: item.photos.map((photo, i) => ({
        id: `${item.id}-${i}`,
        src: photo.src,
        alt: photo.alt,
        caption: photo.caption,
        credit: `Photo from ${item.name}’s ${item.source} review`,
        href: item.url,
        hrefLabel: `View on ${item.source}`,
      })),
    });
  };

  const openGuestPhoto = (photoIndex: number) => {
    setLightbox({
      index: photoIndex,
      items: GUEST_PHOTOS.map((photo) => ({
        id: photo.id,
        src: photo.src,
        alt: photo.alt,
        caption: photo.caption,
        credit: 'Guest photo from Yelp',
        href: photo.href,
        hrefLabel: 'View photo on Yelp',
      })),
    });
  };

  return (
    <section id="reviews" className="section reviews" aria-labelledby="reviews-title">
      <div className="container">
        <Reveal className="section-head section-head--split reviews__head">
          <div>
            <p className="eyebrow">
              <Icon name="sparkle" size={13} /> 05 · Word on the Street
            </p>
            <h2 className="section-title" id="reviews-title">
              Praise from the <em>plate.</em>
            </h2>
          </div>
          <div className="reviews__head-side">
            <p className="section-lede">
              Real reviews and real guest photos from Google, Yelp, DoorDash and Uber Eats. No
              stock quotes — just Buffalo talking back.
            </p>
            <p className="reviews__stamp">
              <span className="dot" aria-hidden="true" />
              Reviews &amp; photos checked {REVIEWS_CHECKED_SHORT}
            </p>
          </div>
        </Reveal>

        <div className="reviews__grid">
          <div className="reviews__side">
            <Reveal className="reviews__summary">
              <div className="reviews__score">
                <strong>{SITE.googleRating}</strong>
                <div>
                  <span className="stars stars--lg" aria-hidden="true">
                    <Icon name="star" size={18} />
                    <Icon name="star" size={18} />
                    <Icon name="star" size={18} />
                    <Icon name="star" size={18} />
                    <Icon name="star" size={18} className="star--dim" />
                  </span>
                  <p>
                    from <strong>{total}</strong> Google reviews
                  </p>
                </div>
              </div>

              <ul className="rating-bars" aria-label="Google rating breakdown">
                {RATING_BREAKDOWN.map((row) => {
                  const percent = Math.round((row.count / total) * 1000) / 10;
                  return (
                    <li key={row.stars}>
                      <span className="rating-bars__label">{row.stars}★</span>
                      <span className="rating-bars__track" aria-hidden="true">
                        <span style={{ width: `${percent}%` }} />
                      </span>
                      <span className="rating-bars__count">{row.count}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="platforms">
                {PLATFORMS.map((p) => (
                  <div className="platform" key={p.name}>
                    <span className="platform__name">{p.name}</span>
                    <strong>{p.score}★</strong>
                    <small>{p.count}</small>
                  </div>
                ))}
              </div>

              <p className="reviews__note">
                Public ratings checked {REVIEWS_CHECKED}.{' '}
                <a href={SITE.googleMaps} target="_blank" rel="noopener noreferrer">
                  Read reviews on Google <Icon name="arrowUpRight" size={13} />
                </a>
              </p>
            </Reveal>

            <Reveal className="reviews__invite">
              <p className="reviews__invite-eyebrow">
                <Icon name="star" size={12} /> Your turn
              </p>
              <div className="reviews__invite-body">
                <h3>
                  Been to PhatCatz? <em>Tell the next table.</em>
                </h3>
                <p>A quick review helps more Buffalo neighbors find the plate they have been craving.</p>
              </div>
              <div className="reviews__invite-links">
                <a
                  className="btn btn--gold btn--sm"
                  href={SITE.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Review on Google <Icon name="arrowUpRight" size={13} />
                </a>
                <a
                  className="btn btn--outline btn--sm"
                  href={YELP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Review on Yelp <Icon name="arrowUpRight" size={13} />
                </a>
                {GOOGLE_PLACE_ID.trim() !== '' && (
                  <a
                    className="btn btn--gold btn--sm"
                    href={`https://search.google.com/local/writereview?placeid=${encodeURIComponent(GOOGLE_PLACE_ID)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Write a Google review <Icon name="arrowUpRight" size={13} />
                  </a>
                )}
              </div>
            </Reveal>
          </div>

          <div
            className="reviews__spotlight"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured Google reviews"
          >
            <article
              className={cn('spotlight-card', photos.length === 0 && 'spotlight-card--text')}
              key={review.id}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${SPOTLIGHT_REVIEWS.length}: ${review.name}, ${review.source} review`}
              aria-live="polite"
            >
              {photos.length > 0 && (
                <div className="spotlight-card__media">
                  <div
                    className={cn(
                      'spotlight-card__media-grid',
                      photos.length > 1
                        ? 'spotlight-card__media-grid--multi'
                        : 'spotlight-card__media-grid--single',
                    )}
                  >
                    {photos.map((photo, photoIndex) => (
                      <button
                        type="button"
                        key={photo.src}
                        className={cn('spotlight-photo', `spotlight-photo--${photoIndex + 1}`)}
                        onClick={() => openReviewPhotos(review, photoIndex)}
                        aria-label={`Open photo ${photoIndex + 1} of ${photos.length}: ${photo.caption}`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    ))}
                  </div>
                  <span className="spotlight-card__media-credit">
                    <Icon name="camera" size={13} />
                    {photos.length === 1
                      ? `Photo from ${review.name}’s ${review.source} review`
                      : `${photos.length} photos from ${review.name}’s ${review.source} review`}
                  </span>
                  <span className="spotlight-card__media-expand" aria-hidden="true">
                    <Icon name="search" size={15} />
                  </span>
                </div>
              )}

              <div className="spotlight-card__body">
                <div className="spotlight-card__meta">
                  <SourceBadge source={review.source} />
                  {review.stars !== undefined && <Stars value={review.stars} size={14} />}
                  <span className="spotlight-card__date">{review.dateLabel}</span>
                </div>

                <blockquote className="spotlight-card__quote">“{review.quote}”</blockquote>

                <footer className="spotlight-card__foot">
                  <span className="spotlight-card__avatar" aria-hidden="true">
                    {initials(review.name)}
                  </span>
                  <span className="spotlight-card__who">
                    <strong>{review.name}</strong>
                    <small>{review.meta ?? `${review.source} review`}</small>
                  </span>
                  <a
                    className="spotlight-card__read"
                    href={review.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {review.urlLabel} <Icon name="arrowUpRight" size={13} />
                  </a>
                </footer>
              </div>
            </article>

            <div className="reviews__controls">
              <div className="reviews__dots" role="group" aria-label="Choose a featured review">
                {SPOTLIGHT_REVIEWS.map((r, i) => (
                  <button
                    type="button"
                    key={r.id}
                    className={cn('reviews__dot', i === index && 'is-active')}
                    aria-label={`Show review by ${r.name}`}
                    aria-current={i === index || undefined}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <div className="reviews__arrows">
                <span className="reviews__counter" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')} / {String(SPOTLIGHT_REVIEWS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => go(-1)}
                  aria-label="Previous featured review"
                >
                  <Icon name="chevronLeft" size={19} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => go(1)}
                  aria-label="Next featured review"
                >
                  <Icon name="chevronRight" size={19} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <Reveal className="guest" aria-labelledby="guest-photos-title">
          <div className="guest__head">
            <div className="guest__title-wrap">
              <p className="eyebrow">
                <Icon name="camera" size={13} /> Straight from the review feed
              </p>
              <h3 className="guest__title" id="guest-photos-title">
                Shot by the people who <em>ate it.</em>
              </h3>
              <p className="guest__sub">
                Real plates and pours posted by guests on Yelp. Tap any photo for a closer look.
              </p>
            </div>
            <div className="guest__tools">
              <a
                className="guest__more"
                href={YELP_PHOTOS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                300+ photos on Yelp <Icon name="arrowUpRight" size={13} />
              </a>
              <button
                type="button"
                className="icon-btn"
                onClick={() => nudgeRail(-1)}
                disabled={!rail.left}
                aria-label="Scroll guest photos left"
              >
                <Icon name="chevronLeft" size={19} />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => nudgeRail(1)}
                disabled={!rail.right}
                aria-label="Scroll guest photos right"
              >
                <Icon name="chevronRight" size={19} />
              </button>
            </div>
          </div>

          <div
            className="guest__rail"
            ref={railRef}
            role="group"
            aria-label="Guest photos from Yelp"
            tabIndex={0}
          >
            {GUEST_PHOTOS.map((photo, i) => (
              <figure className="guest-shot" key={photo.id}>
                <button
                  type="button"
                  className="guest-shot__btn"
                  onClick={() => openGuestPhoto(i)}
                  aria-label={`Open guest photo: ${photo.caption}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="guest-shot__tag">Yelp</span>
                  <span className="guest-shot__zoom" aria-hidden="true">
                    <Icon name="search" size={14} />
                  </span>
                </button>
                <figcaption>
                  <span className="guest-shot__cap">{photo.caption}</span>
                  <small>Guest photo · Yelp</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <Reveal className="more-reviews">
          <div className="more-reviews__head">
            <h3 className="more-reviews__title">
              More word on the <em>street.</em>
            </h3>
            <p className="more-reviews__note">
              More public reviews from Yelp, DoorDash and Uber Eats — spelling left as the reviewer
              wrote it.
            </p>
          </div>

          <div className="more-reviews__grid" id="more-reviews-list">
            {MORE_REVIEWS.map((item, i) => (
              <article
                className="review-mini"
                key={item.id}
                hidden={!showAllMoreReviews && i >= 6}
              >
                <div className="review-mini__top">
                  {item.stars !== undefined ? (
                    <Stars value={item.stars} size={12} />
                  ) : (
                    item.ratingLabel && <span className="review-mini__rating-pill">{item.ratingLabel}</span>
                  )}
                  <SourceBadge source={item.source} />
                </div>
                <blockquote className="review-mini__quote">“{item.quote}”</blockquote>
                <footer className="review-mini__foot">
                  <span className="review-mini__avatar" aria-hidden="true">
                    {initials(item.name)}
                  </span>
                  <span className="review-mini__who">
                    <strong>{item.name}</strong>
                    <small>
                      {item.dateLabel}
                      {item.meta ? ` · ${item.meta}` : ''}
                    </small>
                  </span>
                  <a
                    className="review-mini__link"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${item.name}’s review on ${item.source}`}
                  >
                    <Icon name="arrowUpRight" size={14} />
                  </a>
                </footer>
              </article>
            ))}
          </div>

          {!showAllMoreReviews && hiddenMoreReviews > 0 && (
            <div className="more-reviews__more">
              <button
                type="button"
                className="btn btn--outline"
                aria-expanded={showAllMoreReviews}
                aria-controls="more-reviews-list"
                onClick={() => setShowAllMoreReviews(true)}
              >
                Show {hiddenMoreReviews} more {hiddenMoreReviews === 1 ? 'review' : 'reviews'}
              </button>
            </div>
          )}

          <p className="reviews__credit">
            Reviews and photos were collected from public Google, Yelp, DoorDash and Uber Eats pages
            on {REVIEWS_CHECKED}. Quotes are shown as written; excerpts end with an ellipsis.
            Ratings and review counts can change — follow the source links for the latest.
          </p>
        </Reveal>
      </div>

      {lightbox && (
        <Lightbox
          items={lightbox.items}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={(next) =>
            setLightbox((current) => (current ? { ...current, index: next } : current))
          }
          label="Review photo viewer"
        />
      )}
    </section>
  );
}
