import { useMemo, useSyncExternalStore } from "react";
import { productFor, type BagLine } from "./catalogue";

const KEY = "cerro-alto-bag";
export const MAX_QTY = 12;

type Entry = { code: string; qty: number };
type State = { entries: Entry[]; notice: { text: string; id: number } | null };

const empty: State = { entries: [], notice: null };
let state: State | null = null;
let notices = 0;
const listeners = new Set<() => void>();

function read(): Entry[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((e): e is Entry => typeof e?.code === "string" && Number.isInteger(e?.qty) && e.qty > 0 && productFor(e.code) !== null)
      .map((e) => ({ code: e.code, qty: Math.min(e.qty, MAX_QTY) }));
  } catch {
    return [];
  }
}

const current = () => (state ??= { ...empty, entries: read() });

function update(change: Partial<State>, save = true) {
  state = { ...current(), ...change };
  if (change.entries && save) {
    try {
      localStorage.setItem(KEY, JSON.stringify(change.entries));
    } catch {
      // Private mode or a full disk: the bag still works until the tab closes.
    }
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const otherTab = (e: StorageEvent) => e.key === KEY && update({ entries: read() }, false);
  window.addEventListener("storage", otherTab);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", otherTab);
  };
}

export function addToBag(code: string, qty = 1) {
  const product = productFor(code);
  if (!product) return;
  const { entries } = current();
  const known = entries.find((e) => e.code === code);
  const full = known?.qty === MAX_QTY;
  const next = known ? entries.map((e) => (e === known ? { code, qty: Math.min(e.qty + qty, MAX_QTY) } : e)) : [...entries, { code, qty: Math.min(qty, MAX_QTY) }];
  update({ entries: next, notice: { id: ++notices, text: full ? `${product.name}: ${MAX_QTY} is the most we pack in one order` : `${product.name} is in your bag` } });
}

export const setQty = (code: string, qty: number) =>
  update({
    entries: current()
      .entries.map((e) => (e.code === code ? { code, qty: Math.min(qty, MAX_QTY) } : e))
      .filter((e) => e.qty > 0),
  });

export const emptyBag = () => update({ entries: [] });
export const dismissNotice = () => update({ notice: null });

/** Empty on the server and while hydrating, then the saved bag. */
export function useBag() {
  const { entries, notice } = useSyncExternalStore(subscribe, current, () => empty);
  const lines = useMemo(
    () =>
      entries.flatMap(({ code, qty }): BagLine[] => {
        const product = productFor(code);
        return product ? [{ code, qty, product }] : [];
      }),
    [entries],
  );
  return { lines, notice, count: entries.reduce((sum, e) => sum + e.qty, 0) };
}
