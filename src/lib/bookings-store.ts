import { useEffect, useState } from "react";

export type Booking = {
  id: string;
  client: string;
  phone: string;
  email?: string;
  type: string;
  functions?: string[];
  date: string; // ISO yyyy-mm-dd
  locationId?: string;
  venue?: string;
  guests?: number;
  amount: number;
  status: "Pending" | "Confirmed" | "In Production" | "Completed";
  paymentStatus?: "Unpaid" | "Advance Paid" | "Partial" | "Paid";
  assignedVendorIds?: string[];
  notes?: string;
  createdAt: number;
};

const KEY = "velora.bookings.v1";

const seed: Booking[] = [
  { id: "VE-1042", client: "Aarav & Meera", phone: "+91 98480 11111", type: "Luxury Wedding", functions: ["Sangeet", "Wedding", "Reception"], date: "2026-03-14", locationId: "vijayawada", venue: "A Convention · Gollapudi", guests: 450, amount: 1250000, status: "Confirmed", paymentStatus: "Advance Paid", assignedVendorIds: ["V-101", "V-103"], createdAt: Date.now() - 86400000 * 12 },
  { id: "VE-1041", client: "Sruthi & Karthik", phone: "+91 98480 22222", type: "Temple Wedding", date: "2026-03-11", locationId: "vijayawada", venue: "Kanaka Durga Temple Hall", guests: 200, amount: 685000, status: "In Production", paymentStatus: "Partial", assignedVendorIds: ["V-102"], createdAt: Date.now() - 86400000 * 10 },
  { id: "VE-1040", client: "The Patel Family", phone: "+91 98480 33333", type: "Reception", date: "2026-03-09", locationId: "vijayawada", venue: "Swarna Palace", guests: 350, amount: 540000, status: "Confirmed", paymentStatus: "Advance Paid", createdAt: Date.now() - 86400000 * 8 },
  { id: "VE-1039", client: "Riya & Aditya", phone: "+91 98480 44444", type: "Sangeet", date: "2026-03-06", locationId: "vijayawada", venue: "Novotel Vijayawada", guests: 180, amount: 320000, status: "Pending", paymentStatus: "Unpaid", createdAt: Date.now() - 86400000 * 6 },
  { id: "VE-1038", client: "Sneha Vikram", phone: "+91 98480 55555", type: "Birthday", date: "2026-03-04", locationId: "machilipatnam", venue: "Manginapudi Beach Resort", guests: 80, amount: 95000, status: "Confirmed", paymentStatus: "Paid", createdAt: Date.now() - 86400000 * 4 },
  { id: "VE-1037", client: "Atelier Co.", phone: "+91 98480 66666", type: "Corporate Launch", date: "2026-03-01", locationId: "vijayawada", venue: "Gateway Hotel", guests: 250, amount: 1640000, status: "Completed", paymentStatus: "Paid", createdAt: Date.now() - 86400000 * 2 },
];

function read(): Booking[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return seed;
    return JSON.parse(raw) as Booking[];
  } catch {
    return seed;
  }
}

function write(b: Booking[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(b));
  window.dispatchEvent(new Event("velora:bookings"));
}

export function nextBookingId(existing: Booking[]) {
  const max = existing.reduce((m, b) => {
    const n = Number(b.id.replace(/[^0-9]/g, ""));
    return Number.isFinite(n) ? Math.max(m, n) : m;
  }, 1042);
  return `VE-${max + 1}`;
}

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>(seed);
  useEffect(() => {
    setBookings(read());
    const h = () => setBookings(read());
    window.addEventListener("velora:bookings", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("velora:bookings", h);
      window.removeEventListener("storage", h);
    };
  }, []);
  return {
    bookings,
    add: (b: Omit<Booking, "id" | "createdAt">) => {
      const cur = read();
      const created: Booking = { ...b, id: nextBookingId(cur), createdAt: Date.now() };
      write([created, ...cur]);
      return created;
    },
    update: (id: string, patch: Partial<Booking>) => {
      write(read().map((x) => (x.id === id ? { ...x, ...patch } : x)));
    },
    remove: (id: string) => write(read().filter((x) => x.id !== id)),
  };
}