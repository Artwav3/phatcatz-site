import { PRESS } from '../data/site';
import { Icon } from './Icon';
import { CatMark } from './Logo';
import { Reveal } from './Reveal';

const FACTS = [
  { icon: 'sparkle' as const, label: 'Owner & head chef', value: 'Kim Collins-Jones' },
  { icon: 'quote' as const, label: 'Cooked to order', value: 'Recipes from her mama' },
  { icon: 'users' as const, label: 'Full bar', value: 'Cocktails, beer & wine' },
  { icon: 'clock' as const, label: 'Sunday brunch', value: '12–3:30 PM every Sunday' },
];

export function StorySection() {
  return (
    <section id="story" className="section story" aria-labelledby="story-title">
      <div className="container story__grid">
        <Reveal className="story__collage">
          <div className="story__frame-back" aria-hidden="true" />
          <figure className="story__photo story__photo--main">
            <img
              src="/images/chef-ribs.webp"
              alt="Chef Kim Collins-Jones holding a platter of BBQ ribs inside PhatCatz"
              loading="lazy"
              width={800}
              height={541}
            />
          </figure>
          <figure className="story__photo story__photo--small">
            <img
              src="/images/wings.webp"
              alt="PhatCatz Restaurant & Bar storefront with a NOW OPEN sign on Kensington Ave"
              loading="lazy"
              width={563}
              height={422}
            />
          </figure>
          <div className="story__badge">
            <CatMark size={28} />
            <span>
              Black-owned
              <br />
              Family-run
            </span>
          </div>
        </Reveal>

        <Reveal className="story__copy" delay={100}>
          <p className="eyebrow">
            <Icon name="sparkle" size={13} /> 03 · Our Story
          </p>
          <h2 className="section-title" id="story-title">
            From her mama’s kitchen
            <br />
            to <em>Kensington Ave.</em>
          </h2>

          <p className="story__lead">
            Chef Kim Collins-Jones and her husband bought an old building on Kensington Avenue and
            turned it into PhatCatz Restaurant &amp; Bar. Kim runs the kitchen as owner, operator, and
            head chef — and she learned to cook at her mother’s side, as a little girl.
          </p>
          <p>
            The recipes live in her head, not in a book. Southern fried chicken, hand-breaded fish fry,
            ribs from the pit, slow-simmered greens, and baked mac-n-cheese come out of the kitchen
            cooked to order and plated with plenty.
          </p>

          <blockquote className="story__quote">
            <p>“My cooking definitely comes from my mom, the heart and soul comes from my mom.”</p>
            <cite>
              Kim Collins-Jones <span>Owner &amp; head chef, to WKBW</span>
            </cite>
          </blockquote>

          <p>
            You’ll find PhatCatz on Kensington Ave in Buffalo — a family-owned, Black-owned neighborhood
            spot with a full bar, Sunday brunch, and a dining room that fills up with regulars,
            out-of-towners, and the occasional Buffalo Bill. In 2025, the restaurant was chosen for the
            East Side Building Fund, which will help upgrade the exterior and interior.
          </p>

          <ul className="story__facts">
            {FACTS.map((fact) => (
              <li key={fact.label}>
                <span className="story__fact-icon" aria-hidden="true">
                  <Icon name={fact.icon} size={18} />
                </span>
                <span>
                  <small>{fact.label}</small>
                  <strong>{fact.value}</strong>
                </span>
              </li>
            ))}
          </ul>

          <div className="story__press">
            <p className="mini-label">In the spotlight</p>
            <ul>
              {PRESS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    <span className="story__press-outlet">{item.outlet}</span>
                    <span className="story__press-title">{item.title}</span>
                    <Icon name="arrowUpRight" size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
