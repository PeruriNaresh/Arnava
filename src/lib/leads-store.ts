import { useEffect, useState } from "react";

export type LeadStatus = "New" | "Contacted" | "Qualified" | "Converted" | "Lost";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  date?: string;
  locationId: string;
  guests?: number;
  source: "Website" | "WhatsApp" | "Referral" | "Instagram" | "Walk-in";
  status: LeadStatus;
  notes?: string;
  createdAt: number;
}

const seed: Lead[] = [
  { id: "L-2001", name: "Priya Mohan", phone: "+91 90404 12121", eventType: "Luxury Wedding", date: "2026-05-18", locationId: "vijayawada", guests: 400, source: "Website", status: "New", createdAt: Date.now() - 3.6e6 * 6 },
  { id: "L-2002", name: "Kiran & Ananya", phone: "+91 90404 34343", eventType: "Reception", date: "2026-06-02", locationId: "vijayawada", guests: 250, source: "Instagram", status: "Contacted", createdAt: Date.now() - 8.64e7 * 2 },
  { id: "L-2003", name: "Deep Constructions", phone: "+91 90404 55555", eventType: "Corporate Gala", date: "2026-04-10", locationId: "machilipatnam", guests: 180, source: "Referral", status: "Qualified", createdAt: Date.now() - 8.64e7 * 5 },
];

const KEY = "velora.leads.v1";

function read(): Lead[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Lead[]) : seed;
  } catch { return seed; }
}
function write(leads: Lead[]) {
  window.localStorage.setItem(KEY, JSON.stringify(leads));
  window.dispatchEvent(new Event("velora:leads"));
}

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>(seed);
  useEffect(() => {
    setLeads(read());
    const h = () => setLeads(read());
    window.addEventListener("velora:leads", h);
    return () => window.removeEventListener("velora:leads", h);
  }, []);
  return {
    leads,
    add: (l: Omit<Lead, "id" | "createdAt">) => {
      const cur = read();
      const id = `L-${3000 + cur.length}`;
      write([{ ...l, id, createdAt: Date.now() }, ...cur]);
    },
    update: (id: string, patch: Partial<Lead>) => write(read().map((x) => (x.id === id ? { ...x, ...patch } : x))),
    remove: (id: string) => write(read().filter((x) => x.id !== id)),
  };
}