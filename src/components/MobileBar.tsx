import { SITE } from '../data/site';
import { useOrder } from '../context/OrderContext';
import { Icon } from './Icon';

export function MobileBar() {
  const { count, openTray } = useOrder();

  return (
    <nav className="mobile-bar" aria-label="Quick actions">
      <a href={SITE.phoneHref} className="mobile-bar__item">
        <Icon name="phone" size={20} />
        <span>Call</span>
      </a>
      <a href="#menu" className="mobile-bar__item">
        <Icon name="sparkle" size={20} />
        <span>Menu</span>
      </a>
      <a href={SITE.orderOnline} target="_blank" rel="noopener noreferrer" className="mobile-bar__item">
        <Icon name="arrowUpRight" size={20} />
        <span>Order</span>
      </a>
      <button type="button" className="mobile-bar__item mobile-bar__item--tray" onClick={openTray}>
        <span className="mobile-bar__icon-wrap">
          <Icon name="bag" size={20} />
          {count > 0 && <span className="mobile-bar__count">{count}</span>}
        </span>
        <span>Tray</span>
      </button>
    </nav>
  );
}
