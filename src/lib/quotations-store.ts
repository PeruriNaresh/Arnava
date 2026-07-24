import { useEffect, useState } from "react";
import type { SavedQuotation } from "@/types/planner";

const KEY = "velora.quotations.v1";

function read(): SavedQuotation[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as SavedQuotation[];
  } catch {
    return [];
  }
}
function write(q: SavedQuotation[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(q));
  window.dispatchEvent(new Event("velora:quotations"));
}

export function useQuotations() {
  const [items, setItems] = useState<SavedQuotation[]>([]);
  useEffect(() => {
    setItems(read());
    const h = () => setItems(read());
    window.addEventListener("velora:quotations", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("velora:quotations", h);
      window.removeEventListener("storage", h);
    };
  }, []);
  return {
    quotations: items,
    save: (q: Omit<SavedQuotation, "id" | "createdAt">) => {
      const cur = read();
      const created: SavedQuotation = { ...q, id: `VQ-${1000 + cur.length + 1}`, createdAt: Date.now() };
      write([created, ...cur]);
      return created;
    },
    remove: (id: string) => write(read().filter((x) => x.id !== id)),
  };
}