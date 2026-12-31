import { useMemo, useState } from 'react';
import {
  CATEGORIES,
  CATEGORY_LABEL,
  MENU_BY_ID,
  MENU_ITEMS,
  PICKS,
  itemSearchText,
  type MenuCategory,
  type MenuCategoryId,
  type MenuItem,
} from '../data/menu';
import { ORDER_LINKS } from '../data/site';
import { useOrder } from '../context/OrderContext';
import { cn, formatPrice } from '../lib/format';
import { Icon } from './Icon';
import { ItemModal } from './ItemModal';
import { Reveal } from './Reveal';

type Quick = 'all' | 'liked' | 'under20';

const QUICK_FILTERS: { id: Quick; label: string }[] = [
  { id: 'all', label: 'All prices' },
  { id: 'liked', label: 'Most liked' },
  { id: 'under20', label: 'Under $20' },
];

type MenuGroup = { category: MenuCategory; items: MenuItem[] };

function DishCard({ item, onSelect }: { item: MenuItem; onSelect: (item: MenuItem) => void }) {
  const hasOptions = !!item.options?.length;
  return (
    <article className={cn('dish', item.image && 'dish--photo')}>
      {item.image && (
        <div className="dish__thumb" aria-hidden="true">
          <img src={`/images/${item.image}`} alt="" loading="lazy" />
        </div>
      )}
      <div className="dish__body">
        <div className="dish__top">
          <h4 className="dish__name">{item.name}</h4>
          <span className="dish__dots" aria-hidden="true" />
          <span className="dish__price">{formatPrice(item.price)}</span>
        </div>
        <p className="dish__desc">{item.description}</p>
        <div className="dish__foot">
          {item.badge && <span className="badge">{item.badge}</span>}
          <button
            type="button"
            className="dish__add"
            onClick={() => onSelect(item)}
            aria-label={`${hasOptions ? 'Customize' : 'Add'} ${item.name} — ${formatPrice(item.price)}`}
          >
            {hasOptions ? 'Customize' : 'Add'}
            <Icon name={hasOptions ? 'chevronRight' : 'plus'} size={14} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function MenuSection() {
  const { addItem } = useOrder();
  const [cat, setCat] = useState<MenuCategoryId>('entrees');
  const [query, setQuery] = useState('');
  const [quick, setQuick] = useState<Quick>('all');
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);

  const trimmed = query.trim();
  const searching = trimmed.length > 0 || quick !== 'all';

  const groups = useMemo<MenuGroup[]>(() => {
    const tokens = trimmed.toLowerCase().split(/\s+/).filter(Boolean);
    if (!searching) {
      const category = CATEGORIES.find((c) => c.id === cat) ?? CATEGORIES[0];
      return [{ category, items: MENU_ITEMS.filter((i) => i.cat === cat) }];
    }
    return CATEGORIES.map((category) => ({
      category,
      items: MENU_ITEMS.filter((item) => {
        if (item.cat !== category.id) return false;
        if (quick === 'liked' && !item.liked) return false;
        if (quick === 'under20' && item.price >= 20) return false;
        if (tokens.length) {
          const text = itemSearchText(item);
          return tokens.every((t) => text.includes(t));
        }
        return true;
      }),
    })).filter((g) => g.items.length > 0);
  }, [cat, quick, searching, trimmed]);

  const resultCount = groups.reduce((sum, g) => sum + g.items.length, 0);

  const resetView = () => {
    setCat('entrees');
    setQuery('');
    setQuick('all');
  };

  const handleSelect = (item: MenuItem) => {
    if (item.options?.length) setModalItem(item);
    else addItem(item);
  };

  return (
    <section id="menu" className="section menu-section" aria-labelledby="menu-title">
      <div className="container">
        <Reveal className="menu__top">
          <div>
            <p className="eyebrow">
              <Icon name="sparkle" size={13} /> 01 · The Menu
            </p>
            <h2 className="section-title" id="menu-title">
              Soulful plates.
              <br />
              <em>Real prices.</em>
            </h2>
          </div>
          <aside className="menu__price-card">
            <span className="menu__price-icon" aria-hidden="true">
              <Icon name="info" size={19} />
            </span>
            <div>
              <strong>Menu prices, straight up.</strong>
              <p>
                Every price below matches PhatCatz’s online ordering menu (checked Dec 31, 2026).
                Extras and tax are confirmed when you order.
              </p>
            </div>
          </aside>
        </Reveal>

        <Reveal className="picks" delay={80}>
          {PICKS.map(({ itemId, line }) => {
            const item = MENU_BY_ID[itemId];
            if (!item) return null;
            const hasOptions = !!item.options?.length;
            return (
              <button
                type="button"
                key={itemId}
                className="pick"
                onClick={() => handleSelect(item)}
                aria-label={`${hasOptions ? 'Customize' : 'Add'} ${item.name} — ${formatPrice(item.price)}`}
              >
                {item.image && (
                  <img
                    className="pick__img"
                    src={`/images/${item.image}`}
                    alt=""
                    loading="lazy"
                    width={900}
                    height={700}
                  />
                )}
                <span className="pick__shade" aria-hidden="true" />
                {item.badge && <span className="pick__badge">{item.badge}</span>}
                <span className="pick__body">
                  <span className="pick__name">{item.name}</span>
                  <span className="pick__line">{line}</span>
                  <span className="pick__row">
                    <span className="pick__price">{formatPrice(item.price)}</span>
                    <span className="pick__cta">
                      {hasOptions ? 'Customize' : 'Add'} <Icon name="plus" size={15} strokeWidth={2.4} />
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </Reveal>

        <div className="menu-controls">
          <div className="menu-controls__row">
            <label className="search-box">
              <Icon name="search" size={18} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the menu — catfish, wings, mac…"
                aria-label="Search the menu"
              />
              {query && (
                <button
                  type="button"
                  className="search-box__clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <Icon name="x" size={14} />
                </button>
              )}
            </label>

            <div className="filter-chips" role="group" aria-label="Quick filters">
              {QUICK_FILTERS.map((q) => (
                <button
                  type="button"
                  key={q.id}
                  className={cn('chip', quick === q.id && 'is-active')}
                  aria-pressed={quick === q.id}
                  onClick={() => setQuick(q.id)}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          <div className="menu-tabs" role="group" aria-label="Menu categories">
            {CATEGORIES.map((c) => {
              const active = !searching && cat === c.id;
              return (
                <button
                  type="button"
                  key={c.id}
                  className={cn('menu-tab', active && 'is-active')}
                  aria-pressed={active}
                  onClick={() => {
                    setCat(c.id);
                    setQuery('');
                    setQuick('all');
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <div className="menu-meta">
            <p aria-live="polite">
              {searching
                ? `Showing ${resultCount} ${resultCount === 1 ? 'dish' : 'dishes'}${
                    trimmed ? ` for “${trimmed}”` : quick === 'liked' ? ' · most liked' : ' · under $20'
                  }`
                : `${CATEGORY_LABEL[cat]} · ${resultCount} items`}
            </p>
            {(searching || cat !== 'entrees') && (
              <button type="button" className="text-btn" onClick={resetView}>
                Reset view
              </button>
            )}
          </div>
        </div>

        <div className="menu-results">
          {groups.length === 0 ? (
            <div className="menu-empty">
              <span className="menu-empty__mark" aria-hidden="true">
                ★
              </span>
              <h3>No dishes match that search.</h3>
              <p>
                Try a dish like “catfish,” “honey cajun,” “wings,” or “mac.” Or clear the filters to see
                the whole menu.
              </p>
              <button type="button" className="btn btn--gold" onClick={resetView}>
                Show the full menu
              </button>
            </div>
          ) : (
            groups.map((group) => (
              <section
                className="menu-group"
                key={group.category.id}
                aria-labelledby={`cat-title-${group.category.id}`}
              >
                <header className="menu-group__head">
                  <div>
                    <h3 id={`cat-title-${group.category.id}`}>{group.category.title}</h3>
                    {!searching && <p>{group.category.blurb}</p>}
                  </div>
                  <span className="menu-group__count">
                    {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                  </span>
                </header>
                <div className="dishes">
                  {group.items.map((item) => (
                    <DishCard key={item.id} item={item} onSelect={handleSelect} />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        <p className="menu-drinks-note">Ask for the full drink list.</p>

        <div className="menu-footnote">
          <p>
            <strong>How pricing works:</strong> menu prices come from PhatCatz’s online ordering menu
            (order.online, checked Dec 31, 2026). Third-party delivery apps may charge more. Ask about
            any extra charges for specialty flavors, beer batter, or add-ons when you order.
          </p>
          <div className="menu-footnote__links">
            {ORDER_LINKS.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <Icon name="arrowUpRight" size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {modalItem && <ItemModal key={modalItem.id} item={modalItem} onClose={() => setModalItem(null)} />}
    </section>
  );
}
