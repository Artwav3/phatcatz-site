import { useState } from 'react';
import { CATEGORY_LABEL, type MenuItem, type OptionGroup } from '../data/menu';
import { useOrder } from '../context/OrderContext';
import { useBodyLock, useDialogFocus, useEscape } from '../lib/hooks';
import { cn, formatMoney, formatPrice } from '../lib/format';
import { Icon } from './Icon';

type ItemModalProps = {
  item: MenuItem;
  onClose: () => void;
};

export function ItemModal({ item, onClose }: ItemModalProps) {
  const { addItem } = useOrder();
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const dialogRef = useDialogFocus<HTMLDivElement>(true);

  useBodyLock(true);
  useEscape(true, onClose);

  const groups = item.options ?? [];

  const toggle = (group: OptionGroup, choiceId: string) => {
    setSelections((prev) => {
      const current = prev[group.id] ?? [];
      if (group.type === 'single') {
        return { ...prev, [group.id]: [choiceId] };
      }
      if (current.includes(choiceId)) {
        return { ...prev, [group.id]: current.filter((id) => id !== choiceId) };
      }
      const max = group.max ?? 99;
      if (current.length >= max) return prev;
      return { ...prev, [group.id]: [...current, choiceId] };
    });
  };

  const valid = groups.every((group) => !group.required || (selections[group.id]?.length ?? 0) > 0);

  const handleAdd = () => {
    if (!valid) return;
    addItem(item, selections, qty, note);
    onClose();
  };

  return (
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-modal-title"
      >
        {item.image && (
          <div className="modal__hero">
            <img src={`/images/${item.image}`} alt={item.imageAlt ?? item.name} />
          </div>
        )}

        <button
          type="button"
          className={cn('icon-btn modal__close', item.image && 'modal__close--over')}
          aria-label="Close item options"
          onClick={onClose}
        >
          <Icon name="x" size={19} />
        </button>

        <div className="modal__body">
          <div className="modal__eyebrow">
            <span>{CATEGORY_LABEL[item.cat]}</span>
            {item.badge && <span className="badge badge--gold">{item.badge}</span>}
          </div>

          <div className="modal__head">
            <h3 id="item-modal-title">{item.name}</h3>
            <span className="modal__price">{formatPrice(item.price)}</span>
          </div>

          <p className="modal__desc">{item.description}</p>

          {groups.map((group) => {
            const picked = selections[group.id] ?? [];
            const max = group.max ?? 99;
            return (
              <fieldset className="opt-group" key={group.id}>
                <legend className="opt-group__label">
                  {group.label}
                  <span>
                    {group.required ? (group.type === 'multi' ? `Choose 1–${max}` : 'Required') : 'Optional'}
                  </span>
                </legend>
                <div className="opt-chips">
                  {group.choices.map((choice) => {
                    const active = picked.includes(choice.id);
                    const disabled = group.type === 'multi' && !active && picked.length >= max;
                    return (
                      <button
                        type="button"
                        key={choice.id}
                        className={cn('opt-chip', active && 'is-active')}
                        aria-pressed={active}
                        disabled={disabled}
                        onClick={() => toggle(group, choice.id)}
                      >
                        {active && <Icon name="check" size={13} strokeWidth={2.6} />}
                        {choice.label}
                      </button>
                    );
                  })}
                </div>
                {group.note && <p className="opt-group__note">{group.note}</p>}
              </fieldset>
            );
          })}

          <div className="modal__note">
            <label htmlFor="item-note">
              Special requests <span>Optional</span>
            </label>
            <input
              id="item-note"
              type="text"
              maxLength={140}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., sauce on the side, no onions"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="modal__foot">
          <div className="qty-stepper" role="group" aria-label="Quantity">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
            >
              <Icon name="minus" size={15} />
            </button>
            <span aria-live="polite">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(99, q + 1))}
              disabled={qty >= 99}
              aria-label="Increase quantity"
            >
              <Icon name="plus" size={15} />
            </button>
          </div>
          <button
            type="button"
            className="btn btn--gold modal__add"
            disabled={!valid}
            onClick={handleAdd}
          >
            {valid ? (
              <>
                Add to tray <span className="modal__add-dot">·</span> {formatMoney(item.price * qty)}
              </>
            ) : (
              'Choose an option to continue'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
