import type { PhotographyPackage } from "@/types/planner";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import wedding from "@/assets/hero-wedding.jpg";
import engagement from "@/assets/cat-engagement.jpg";

const portfolio = [g1, g2, g3, g4, g5, g6, wedding, engagement];

export const photography: PhotographyPackage[] = [
  { id: "none", label: "None", price: 0, portfolio, album: [], cinematic: [], drone: [], preWedding: [] },
  { id: "photo", label: "Photo Only", price: 35000, portfolio, album: [g1, g2, g3], cinematic: [], drone: [], preWedding: [] },
  { id: "photo-cinema", label: "Photo + Cinematic Video", price: 85000, portfolio, album: [g1, g2, g3, g4], cinematic: [wedding, engagement], drone: [], preWedding: [engagement, g5] },
  { id: "cinema-drone", label: "Cinematic Film + Drone", price: 150000, portfolio, album: [g1, g2, g3, g4, g5], cinematic: [wedding, engagement, g6], drone: [g4, g6, g1], preWedding: [engagement, g5, g2] },
  { id: "editorial", label: "Editorial + Multi-day Coverage", price: 250000, portfolio, album: portfolio, cinematic: [wedding, engagement, g6, g3], drone: [g4, g6, g1, g2], preWedding: [engagement, g5, g2, wedding] },
];