const ITEMS = [
  'Fried Chicken',
  'Southern Fish Fry',
  'Honey Cajun Wings',
  'BBQ Ribs',
  'Mac-n-Cheese',
  'Collard Greens',
  'Cornbread',
  'Cocktails',
  'Sunday Brunch',
];

function TickerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ticker__group" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <span className="ticker__item" key={item}>
          {item}
          <span className="ticker__star" aria-hidden="true">
            ★
          </span>
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="ticker" aria-label="PhatCatz favorites: fried chicken, fish fry, wings, ribs, and more">
      <div className="ticker__track">
        <TickerGroup />
        <TickerGroup hidden />
      </div>
    </div>
  );
}
