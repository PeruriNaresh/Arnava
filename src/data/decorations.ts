import type { DecorationPackage } from "@/types/planner";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import wedding from "@/assets/hero-wedding.jpg";

export const decorations: DecorationPackage[] = [
  { id: "none", label: "None", price: 0, theme: "—", floralStyle: "—", stagePreview: g1, included: [], gallery: [g1] },
  {
    id: "minimal",
    label: "Minimal Modern",
    price: 35000,
    theme: "Whites, soft greens, muted brass",
    floralStyle: "Sparse orchids & eucalyptus",
    stagePreview: g2,
    included: ["Stage backdrop", "Aisle florals", "Entrance arch", "Table centrepieces"],
    gallery: [g2, g3, g5],
  },
  {
    id: "signature",
    label: "Signature Florals & Mandap",
    price: 95000,
    theme: "Ivory, blush, gold",
    floralStyle: "Roses, lilies, jasmine cascades",
    stagePreview: wedding,
    included: ["Floral mandap", "Pillar arrangements", "Ceiling drapes", "Photo wall", "Entrance pathway"],
    gallery: [wedding, g5, g6, g3],
  },
  {
    id: "bespoke",
    label: "Bespoke Stage Architecture",
    price: 200000,
    theme: "Custom palette, sculptural build",
    floralStyle: "Curated florals & installations",
    stagePreview: g6,
    included: ["Custom stage build", "Sculpted floral installations", "Custom lighting design", "Themed lounge zones", "Bespoke props"],
    gallery: [g6, g5, wedding, g2],
  },
  {
    id: "themed",
    label: "Themed Set Design",
    price: 140000,
    theme: "Client-selected concept",
    floralStyle: "Theme-led floral & prop mix",
    stagePreview: g5,
    included: ["Concept development", "Themed props", "Custom signage", "Lighting effects", "Costumed hosts"],
    gallery: [g5, g3, g1, wedding],
  },
];