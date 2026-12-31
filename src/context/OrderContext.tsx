import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { MenuItem, OptionGroup } from '../data/menu';

export type TrayOption = { label: string; values: string[] };

export type TrayLine = {
  key: string;
  itemId: string;
  name: string;
  unitPrice: number;
  qty: number;
  options: TrayOption[];
  note?: string;
};

export type ToastState = { id: number; message: string } | null;

type OrderContextValue = {
  lines: TrayLine[];
  count: number;
  subtotal: number;
  trayOpen: boolean;
  openTray: () => void;
  closeTray: () => void;
  addItem: (item: MenuItem, selections?: Record<string, string[]>, qty?: number, note?: string) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearTray: () => void;
  toast: ToastState;
  dismissToast: () => void;
  customerName: string;
  setCustomerName: (value: string) => void;
};

const LINES_KEY = 'phatcatz-tray-v2';
const NAME_KEY = 'phatcatz-tray-name-v1';

const OrderContext = createContext<OrderContextValue | null>(null);

function isTrayOption(value: unknown): value is TrayOption {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<TrayOption>;
  return (
    typeof v.label === 'string' &&
    Array.isArray(v.values) &&
    v.values.every((item) => typeof item === 'string')
  );
}

function isTrayLine(value: unknown): value is TrayLine {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<TrayLine>;
  return (
    typeof v.key === 'string' &&
    typeof v.itemId === 'string' &&
    typeof v.name === 'string' &&
    typeof v.unitPrice === 'number' &&
    Number.isFinite(v.unitPrice) &&
    v.unitPrice >= 0 &&
    typeof v.qty === 'number' &&
    Number.isFinite(v.qty) &&
    Array.isArray(v.options) &&
    v.options.every(isTrayOption) &&
    (v.note === undefined || typeof v.note === 'string')
  );
}

function loadLines(): TrayLine[] {
  try {
    const raw = window.localStorage.getItem(LINES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTrayLine).map((l) => ({ ...l, qty: Math.max(1, Math.min(99, Math.floor(l.qty))) }));
  } catch {
    return [];
  }
}

function loadName(): string {
  try {
    return window.localStorage.getItem(NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function buildOptionSummary(
  groups: OptionGroup[] | undefined,
  selections: Record<string, string[]> | undefined,
): TrayOption[] {
  if (!groups || !selections) return [];
  const summary: TrayOption[] = [];
  for (const group of groups) {
    const picked = selections[group.id] ?? [];
    if (!picked.length) continue;
    const values = group.choices.filter((c) => picked.includes(c.id)).map((c) => c.label);
    if (values.length) summary.push({ label: group.label, values });
  }
  return summary;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<TrayLine[]>(loadLines);
  const [trayOpen, setTrayOpen] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const [customerName, setCustomerName] = useState<string>(loadName);

  useEffect(() => {
    try {
      window.localStorage.setItem(LINES_KEY, JSON.stringify(lines));
    } catch {
      // storage can be full or blocked; the tray still works for this session
    }
  }, [lines]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NAME_KEY, customerName);
    } catch {
      // ignore
    }
  }, [customerName]);

  const addItem = useCallback(
    (item: MenuItem, selections?: Record<string, string[]>, qty = 1, note = '') => {
      const cleanNote = note.trim().replace(/\s+/g, ' ').slice(0, 160);
      const options = buildOptionSummary(item.options, selections);
      const key = `${item.id}|${JSON.stringify(options)}|${cleanNote.toLowerCase()}`;
      const amount = Math.max(1, Math.min(99, Math.floor(qty)));
      setLines((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + amount) } : l));
        }
        return [...prev, { key, itemId: item.id, name: item.name, unitPrice: item.price, qty: amount, options, note: cleanNote || undefined }];
      });
      setToast({ id: Date.now(), message: `${amount > 1 ? `${amount} × ` : ''}${item.name} added to your tray` });
    },
    [],
  );

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l)),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const clearTray = useCallback(() => setLines([]), []);
  const openTray = useCallback(() => setTrayOpen(true), []);
  const closeTray = useCallback(() => setTrayOpen(false), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const value = useMemo<OrderContextValue>(() => {
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
    return {
      lines,
      count,
      subtotal,
      trayOpen,
      openTray,
      closeTray,
      addItem,
      setQty,
      removeLine,
      clearTray,
      toast,
      dismissToast,
      customerName,
      setCustomerName,
    };
  }, [lines, trayOpen, openTray, closeTray, addItem, setQty, removeLine, clearTray, toast, dismissToast, customerName]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used inside OrderProvider');
  return ctx;
}
