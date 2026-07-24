import { useEffect, useState } from "react";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";

export interface GalleryItem {
  id: string;
  url: string;
  kind: "image" | "video";
  category: string;
  locationId: string;
  eventType: string;
  featured: boolean;
  createdAt: number;
}

const seed: GalleryItem[] = [
  { id: "G-101", url: g1, kind: "image", category: "Wedding", locationId: "vijayawada", eventType: "Luxury Wedding", featured: true, createdAt: Date.now() - 8.64e7 * 20 },
  { id: "G-102", url: g2, kind: "image", category: "Decoration", locationId: "vijayawada", eventType: "Sangeet", featured: false, createdAt: Date.now() - 8.64e7 * 18 },
  { id: "G-103", url: g3, kind: "image", category: "Dining", locationId: "vijayawada", eventType: "Reception", featured: true, createdAt: Date.now() - 8.64e7 * 15 },
  { id: "G-104", url: g4, kind: "image", category: "Stage", locationId: "machilipatnam", eventType: "Wedding", featured: false, createdAt: Date.now() - 8.64e7 * 10 },
  { id: "G-105", url: g5, kind: "image", category: "Wedding", locationId: "machilipatnam", eventType: "Reception", featured: true, createdAt: Date.now() - 8.64e7 * 6 },
  { id: "G-106", url: g6, kind: "image", category: "Corporate", locationId: "vijayawada", eventType: "Gala", featured: false, createdAt: Date.now() - 8.64e7 * 3 },
];

const KEY = "velora.gallery.v1";

function read(): GalleryItem[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as GalleryItem[]) : seed;
  } catch { return seed; }
}
function write(items: GalleryItem[]) {
  window.localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("velora:gallery"));
}

export function useGallery() {
  const [items, setItems] = useState<GalleryItem[]>(seed);
  useEffect(() => {
    setItems(read());
    const h = () => setItems(read());
    window.addEventListener("velora:gallery", h);
    return () => window.removeEventListener("velora:gallery", h);
  }, []);
  return {
    items,
    add: (partial: Omit<GalleryItem, "id" | "createdAt">) => {
      const cur = read();
      const id = `G-${200 + cur.length}`;
      write([{ ...partial, id, createdAt: Date.now() }, ...cur]);
    },
    update: (id: string, patch: Partial<GalleryItem>) => write(read().map((x) => (x.id === id ? { ...x, ...patch } : x))),
    remove: (id: string) => write(read().filter((x) => x.id !== id)),
  };
}