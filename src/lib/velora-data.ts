export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  startingPrice: number; // INR
  image: string;
};

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

import wedding from "@/assets/hero-wedding.jpg";
import birthday from "@/assets/cat-birthday.jpg";
import corporate from "@/assets/cat-corporate.jpg";
import baby from "@/assets/cat-baby.jpg";
import anniversary from "@/assets/cat-anniversary.jpg";
import house from "@/assets/cat-house.jpg";
import engagement from "@/assets/cat-engagement.jpg";

export const categories: Category[] = [
  { slug: "wedding", name: "Luxury Weddings", tagline: "Cinematic celebrations crafted for a lifetime.", description: "Full-service wedding design — venue, mandap, decor, catering, photography & guest management.", startingPrice: 350000, image: wedding },
  { slug: "temple-wedding", name: "Temple Weddings", tagline: "Sacred ceremonies, beautifully composed.", description: "Traditional temple muhurthams with floral mandap design, priest coordination and guest hospitality.", startingPrice: 175000, image: wedding },
  { slug: "destination-wedding", name: "Destination Weddings", tagline: "Wherever love calls.", description: "Goa, Jaipur, Udaipur, Bali — full destination production including travel, stay and logistics.", startingPrice: 850000, image: house },
  { slug: "engagement", name: "Engagements", tagline: "The first chapter, beautifully staged.", description: "Engagement stage design, ring ceremony coordination and cinematic coverage.", startingPrice: 125000, image: engagement },
  { slug: "haldi", name: "Haldi", tagline: "Sunlit joy, marigolds and laughter.", description: "Marigold-forward Haldi setups with floral seating, music and intimate styling.", startingPrice: 40000, image: baby },
  { slug: "mehendi", name: "Mehendi", tagline: "Henna, harmony, hospitality.", description: "Vibrant Mehendi mornings — artists, themed decor, refreshments and music.", startingPrice: 55000, image: anniversary },
  { slug: "sangeet", name: "Sangeet", tagline: "A night of music, choreography and spectacle.", description: "Sangeet production with stage, lighting, DJ, choreographers and live performances.", startingPrice: 150000, image: birthday },
  { slug: "reception", name: "Reception", tagline: "Where the celebration meets the world.", description: "Grand reception design with stage architecture, multi-cuisine catering and live entertainment.", startingPrice: 250000, image: engagement },
  { slug: "birthday", name: "Birthday Celebrations", tagline: "Milestone moments, cinematically produced.", description: "Themed birthday celebrations with bespoke decor, catering, entertainment and photography.", startingPrice: 75000, image: birthday },
  { slug: "baby-shower", name: "Baby Showers", tagline: "Soft, joyful & beautifully personal.", description: "Seemantham and baby shower setups with tender styling and tasteful detail.", startingPrice: 55000, image: baby },
  { slug: "house-warming", name: "House Warming (Gruhapravesam)", tagline: "A home, formally introduced.", description: "Pooja arrangements, traditional decor, catering and guest coordination.", startingPrice: 45000, image: house },
  { slug: "anniversary", name: "Anniversaries", tagline: "A toast to the years.", description: "Anniversary dinners and vow renewals with quiet luxury.", startingPrice: 65000, image: anniversary },
  { slug: "corporate", name: "Corporate Events", tagline: "Brand moments, elevated.", description: "Launches, galas, and conferences with broadcast-grade production.", startingPrice: 250000, image: corporate },
];

export type Plan = {
  name: "Silver" | "Gold" | "Platinum";
  price: number;
  tagline: string;
  highlight?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    name: "Silver",
    price: 150000,
    tagline: "Essential planning, elegantly executed.",
    features: ["Up to 100 guests", "Curated venue shortlist (Vijayawada)", "Standard decor package", "Catering coordination", "Day-of coordination", "Photography (4 hrs)"],
  },
  {
    name: "Gold",
    price: 450000,
    tagline: "Full-service design and styling.",
    highlight: true,
    features: ["Up to 300 guests", "Dedicated planner", "Premium decor, florals & mandap", "Photography + cinematic video", "Multi-cuisine live counters", "DJ & entertainment booking", "Guest hospitality desk"],
  },
  {
    name: "Platinum",
    price: 1200000,
    tagline: "Without compromise. Without limit.",
    features: ["Unlimited guests", "Creative director", "Bespoke stage & mandap build", "Luxury catering & bar", "Cinematic film + drone team", "Celebrity & artist liaison", "VIP guest concierge, travel & stay", "Multi-day production"],
  },
];

export type Venue = {
  id: string;
  name: string;
  area: string;
  capacity: string;
  rentalFrom: number; // INR
};

export const vijayawadaVenues: Venue[] = [
  { id: "swarna-palace", name: "Swarna Palace Convention", area: "M.G. Road", capacity: "Up to 500", rentalFrom: 75000 },
  { id: "a-convention", name: "A Convention", area: "Gollapudi", capacity: "Up to 1,500", rentalFrom: 150000 },
  { id: "manjeera", name: "Manjeera Convention Hall", area: "Benz Circle", capacity: "Up to 400", rentalFrom: 55000 },
  { id: "klr", name: "KLR Convention", area: "Auto Nagar", capacity: "Up to 600", rentalFrom: 60000 },
  { id: "gateway", name: "Gateway Hotel Banquet", area: "M.G. Road", capacity: "Up to 300", rentalFrom: 110000 },
  { id: "novotel", name: "Novotel Convention Centre", area: "Varadhi", capacity: "Up to 800", rentalFrom: 180000 },
  { id: "dv-manor", name: "DV Manor Banquet", area: "M.G. Road", capacity: "Up to 350", rentalFrom: 90000 },
  { id: "ilapuram", name: "Ilapuram Convention", area: "Governorpet", capacity: "Up to 450", rentalFrom: 50000 },
  { id: "fortune", name: "Fortune Murali Park Banquet", area: "M.G. Road", capacity: "Up to 250", rentalFrom: 95000 },
  { id: "client-venue", name: "Client's Own Venue / Farmhouse", area: "Anywhere", capacity: "Flexible", rentalFrom: 0 },
  { id: "destination", name: "Outdoor / Destination (we arrange)", area: "India-wide", capacity: "Flexible", rentalFrom: 200000 },
];

export const testimonials = [
  { name: "Aarav & Meera", role: "Wedding · Udaipur", quote: "Velora turned three days of celebration into a film we'll watch forever. Every detail was felt, never seen — until it was perfect." },
  { name: "Sophia Lin", role: "Corporate Launch · Singapore", quote: "Broadcast-grade production with the warmth of a private dinner. Our investors are still talking about the lighting." },
  { name: "The Patel Family", role: "Anniversary · Goa", quote: "Twenty-five years deserved twenty-five details. Velora delivered fifty. Quietly extraordinary." },
  { name: "James & Olivia", role: "Engagement · Tuscany", quote: "I asked for 'romantic'. They gave me a memory I'll keep my whole life." },
];

export const stats = [
  { label: "Events Organized", value: 500, suffix: "+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
  { label: "Vijayawada Venue Partners", value: 25, suffix: "+" },
];