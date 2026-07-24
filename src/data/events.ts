import type { EventCategory, StepKey } from "@/types/planner";
import wedding from "@/assets/hero-wedding.jpg";
import birthday from "@/assets/cat-birthday.jpg";
import corporate from "@/assets/cat-corporate.jpg";
import baby from "@/assets/cat-baby.jpg";
import anniversary from "@/assets/cat-anniversary.jpg";
import house from "@/assets/cat-house.jpg";
import engagement from "@/assets/cat-engagement.jpg";
import haldi from "@/assets/hero-haldi.jpg";
import mehendi from "@/assets/hero-mehendi.jpg";
import sangeet from "@/assets/hero-sangeet.jpg";
import hindu from "@/assets/hero-hindu-wedding.jpg";

const FULL: StepKey[] = [
  "date",
  "location",
  "category",
  "functions",
  "guests",
  "venue",
  "decoration",
  "catering",
  "photography",
  "entertainment",
  "hospitality",
  "review",
];

const NO_FUNCTIONS: StepKey[] = FULL.filter((s) => s !== "functions");

export const eventCategories: EventCategory[] = [
  {
    slug: "luxury-wedding",
    name: "Luxury Wedding",
    tagline: "Cinematic celebrations crafted for a lifetime.",
    basePrice: 350000,
    image: wedding,
    steps: FULL,
    functions: [
      { id: "engagement", label: "Engagement", price: 125000, images: [engagement] },
      { id: "haldi", label: "Haldi", price: 40000, images: [haldi] },
      { id: "mehendi", label: "Mehendi", price: 55000, images: [mehendi] },
      { id: "sangeet", label: "Sangeet", price: 150000, images: [sangeet] },
      { id: "wedding", label: "Wedding Ceremony", price: 350000, images: [hindu] },
      { id: "reception", label: "Reception", price: 250000, images: [wedding] },
    ],
  },
  {
    slug: "birthday",
    name: "Birthday Celebration",
    tagline: "Milestone moments, cinematically produced.",
    basePrice: 75000,
    image: birthday,
    steps: FULL,
    functions: [
      { id: "cake", label: "Cake Ceremony", price: 15000, images: [birthday] },
      { id: "theme", label: "Themed Decor & Games", price: 45000, images: [baby] },
      { id: "entertainment", label: "Live Entertainment", price: 60000, images: [sangeet] },
      { id: "dinner", label: "Dinner & Reception", price: 90000, images: [wedding] },
    ],
  },
  {
    slug: "corporate",
    name: "Corporate Event",
    tagline: "Brand moments, elevated.",
    basePrice: 250000,
    image: corporate,
    steps: FULL,
    functions: [
      { id: "launch", label: "Product Launch Stage", price: 180000, images: [corporate] },
      { id: "gala", label: "Awards Gala Dinner", price: 220000, images: [wedding] },
      { id: "conference", label: "Conference Setup", price: 150000, images: [corporate] },
      { id: "team", label: "Team Offsite / Outing", price: 120000, images: [engagement] },
    ],
  },
  {
    slug: "engagement",
    name: "Engagement",
    tagline: "The first chapter, beautifully staged.",
    basePrice: 125000,
    image: engagement,
    steps: NO_FUNCTIONS,
  },
  {
    slug: "baby-shower",
    name: "Baby Shower",
    tagline: "Soft, joyful & beautifully personal.",
    basePrice: 55000,
    image: baby,
    steps: NO_FUNCTIONS,
  },
  {
    slug: "house-warming",
    name: "House Warming (Gruhapravesam)",
    tagline: "A home, formally introduced.",
    basePrice: 45000,
    image: house,
    steps: NO_FUNCTIONS,
  },
  {
    slug: "anniversary",
    name: "Anniversary",
    tagline: "A toast to the years.",
    basePrice: 65000,
    image: anniversary,
    steps: NO_FUNCTIONS,
  },
];

export function findCategory(slug: string) {
  return eventCategories.find((c) => c.slug === slug) ?? eventCategories[0];
}