import { useEffect, useMemo, useState } from "react";
import catalog from "../data/catalog.json";

const KEY = "bundle-builder:v1";
export const lineKey = (pid, vid) => `${pid}:${vid || "default"}`;

const load = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore corrupt or unavailable storage */ }
  return catalog.seed;
};

export function useBundle() {
  const [state, setState] = useState(load);
  const [savedAt, setSavedAt] = useState(null);

  const getActive = (p) => (p.variants.length ? state.active[p.id] || p.variants[0].id : null);
  const getQty = (pid, vid) => state.qty[lineKey(pid, vid)] || 0;

  const setQty = (pid, vid, next) =>
    setState((s) => ({ ...s, qty: { ...s.qty, [lineKey(pid, vid)]: Math.max(0, Math.min(99, next)) } }));
  const setActive = (pid, vid) => setState((s) => ({ ...s, active: { ...s.active, [pid]: vid } }));

  // Flatten every line with qty > 0 for the review panel
  const lines = useMemo(() => {
    const out = [];
    catalog.steps.forEach((step) =>
      step.products.forEach((p) => {
        const vs = p.variants.length ? p.variants : [null];
        vs.forEach((v) => {
          const qty = state.qty[lineKey(p.id, v?.id)] || 0;
          if (qty > 0) out.push({ product: p, variant: v, qty, group: step.reviewGroup });
        });
      })
    );
    return out;
  }, [state.qty]);

  const total = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
  const original = lines.reduce((n, l) => n + l.product.compareAt * l.qty, 0);

  const selectedCount = (step) =>
    step.products.filter((p) =>
      (p.variants.length ? p.variants : [null]).some((v) => getQty(p.id, v?.id) > 0)
    ).length;

  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); setSavedAt(new Date()); return true; }
    catch { return false; }
  };

  // Autosave on change so a reload restores exactly what was left
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }, [state]);

  return { steps: catalog.steps, groupOrder: catalog.reviewGroupOrder, lines, total, original,
    getActive, getQty, setQty, setActive, selectedCount, save, savedAt };
}
