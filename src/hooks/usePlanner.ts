import { useEffect, useMemo, useState, useCallback } from "react";
import type { PlannerSelection } from "@/types/planner";
import { eventCategories, findCategory } from "@/data/events";
import { venues, decorations, photography, entertainment, catering, hospitality } from "@/data";

const KEY = "velora.planner.v1";

const initial: PlannerSelection = {
  categorySlug: eventCategories[0].slug,
  functionIds: [],
  date: "",
  guests: 200,
  venueId: null,
  decorationId: null,
  photographyIds: [],
  entertainmentIds: [],
  cateringId: null,
  hospitalityIds: [],
  locationId: "vijayawada",
};

function read(): PlannerSelection {
  if (typeof window === "undefined") return initial;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...initial, ...(JSON.parse(raw) as PlannerSelection) } : initial;
  } catch {
    return initial;
  }
}

export function usePlanner() {
  const [selection, setSelection] = useState<PlannerSelection>(initial);
  useEffect(() => setSelection(read()), []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(KEY, JSON.stringify(selection));
  }, [selection]);

  const patch = useCallback((p: Partial<PlannerSelection>) => setSelection((s) => ({ ...s, ...p })), []);
  const reset = useCallback(() => setSelection(initial), []);

  const category = useMemo(() => findCategory(selection.categorySlug), [selection.categorySlug]);

  const pricing = useMemo(() => {
    const base = category.basePrice;
    const fns = (category.functions ?? []).filter((f) => selection.functionIds.includes(f.id)).reduce((s, f) => s + f.price, 0);
    // guest-scaled per-plate for catering, plus fixed per-plate cost
    const cat = catering.find((c) => c.id === selection.cateringId);
    const cateringTotal = cat ? cat.price + cat.perPlate * selection.guests : 0;
    const venue = venues.find((v) => v.id === selection.venueId)?.price ?? 0;
    const dec = decorations.find((d) => d.id === selection.decorationId)?.price ?? 0;
    const ph = photography.filter((p) => selection.photographyIds.includes(p.id)).reduce((s, p) => s + p.price, 0);
    const ent = entertainment.filter((e) => selection.entertainmentIds.includes(e.id)).reduce((s, e) => s + e.price, 0);
    const hos = hospitality.filter((h) => selection.hospitalityIds.includes(h.id)).reduce((s, h) => s + h.price, 0);
    // small guest-scale for base experience
    const scale = Math.max(0, Math.round((selection.guests - 100) / 100)) * 15000;
    const subtotal = base + fns + venue + dec + ph + ent + hos + cateringTotal + scale;
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + gst;
    return { base, functions: fns, venue, decoration: dec, photography: ph, entertainment: ent, hospitality: hos, catering: cateringTotal, scale, subtotal, gst, total };
  }, [category, selection]);

  return { selection, patch, reset, category, pricing };
}