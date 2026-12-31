import { useEffect } from 'react';
import { useOrder } from '../context/OrderContext';
import { Icon } from './Icon';

export function Toast() {
  const { toast, dismissToast, openTray } = useOrder();

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => dismissToast(), 4200);
    return () => window.clearTimeout(id);
  }, [toast, dismissToast]);

  if (!toast) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__icon" aria-hidden="true">
        <Icon name="check" size={15} strokeWidth={2.4} />
      </span>
      <span className="toast__msg">{toast.message}</span>
      <button
        type="button"
        className="toast__action"
        onClick={() => {
          dismissToast();
          openTray();
        }}
      >
        View tray
      </button>
      <button type="button" className="toast__close" aria-label="Dismiss notification" onClick={dismissToast}>
        <Icon name="x" size={15} />
      </button>
    </div>
  );
}
