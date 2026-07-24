import { useEffect, useState } from "react";
import { vendorSeed, type Vendor } from "@/data/vendors";

const KEY = "velora.vendors.v1";

function read(): Vendor[] {
  if (typeof window === "undefined") return vendorSeed;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Vendor[]) : vendorSeed;
  } catch { return vendorSeed; }
}
function write(v: Vendor[]) {
  window.localStorage.setItem(KEY, JSON.stringify(v));
  window.dispatchEvent(new Event("velora:vendors"));
}

export function useVendors() {
  const [vendors, setVendors] = useState<Vendor[]>(vendorSeed);
  useEffect(() => {
    setVendors(read());
    const h = () => setVendors(read());
    window.addEventListener("velora:vendors", h);
    return () => window.removeEventListener("velora:vendors", h);
  }, []);
  return {
    vendors,
    add: (v: Omit<Vendor, "id" | "createdAt">) => {
      const cur = read();
      const id = `V-${300 + cur.length}`;
      write([{ ...v, id, createdAt: Date.now() }, ...cur]);
    },
    update: (id: string, patch: Partial<Vendor>) => write(read().map((x) => (x.id === id ? { ...x, ...patch } : x))),
    remove: (id: string) => write(read().filter((x) => x.id !== id)),
  };
}