export interface Location {
  id: string;
  name: string;
  slug: string;
  region: string;
  multiplier: number; // pricing multiplier vs baseline
  active: boolean;
}

export const locations: Location[] = [
  { id: "vijayawada", name: "Vijayawada", slug: "vijayawada", region: "Andhra Pradesh", multiplier: 1, active: true },
  { id: "machilipatnam", name: "Machilipatnam", slug: "machilipatnam", region: "Andhra Pradesh", multiplier: 0.85, active: true },
];

export function findLocation(id: string | null | undefined) {
  return locations.find((l) => l.id === id) ?? locations[0];
}