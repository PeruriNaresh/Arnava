import type { EntertainmentOption } from "@/types/planner";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import sangeet from "@/assets/hero-sangeet.jpg";
import wedding from "@/assets/hero-wedding.jpg";

export const entertainment: EntertainmentOption[] = [
  { id: "dj", label: "DJ", price: 35000, preview: sangeet, description: "Professional DJ with premium sound system." },
  { id: "live-band", label: "Live Band", price: 90000, preview: g5, description: "5-piece live band with vocalist." },
  { id: "dance-floor", label: "Dance Floor", price: 25000, preview: g2, description: "LED interactive dance floor." },
  { id: "led-wall", label: "LED Wall", price: 55000, preview: g6, description: "Panoramic LED wall for visuals." },
  { id: "lighting", label: "Ambient Lighting", price: 40000, preview: g4, description: "Intelligent lighting, moving heads, uplights." },
  { id: "fireworks", label: "Fireworks / Cold Sparkles", price: 60000, preview: wedding, description: "Cold sparkle fountains & pyro effects." },
  { id: "choreo", label: "Choreographers", price: 45000, preview: g3, description: "Choreographers for sangeet & family dances." },
  { id: "celeb", label: "Celebrity Artist Liaison", price: 350000, preview: g1, description: "Book playback singers and celebrity performers." },
];