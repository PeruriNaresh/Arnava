import type { Venue } from "@/types/planner";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import wedding from "@/assets/hero-wedding.jpg";
import hindu from "@/assets/hero-hindu-wedding.jpg";

const galleryFor = (): Venue["gallery"] => ({
  exterior: [g1, g4],
  interior: [g2, g5],
  stage: [wedding, hindu],
  dining: [g3, g6],
  parking: [g4, g1],
});

export const venues: Venue[] = [
  { id: "swarna-palace", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "Swarna Palace Convention", area: "M.G. Road", capacity: "Up to 500", price: 75000, gallery: galleryFor(), blockedDates: ["2026-04-14", "2026-04-15"] },
  { id: "a-convention", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "A Convention", area: "Gollapudi", capacity: "Up to 1,500", price: 150000, gallery: galleryFor() },
  { id: "manjeera", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "Manjeera Convention Hall", area: "Benz Circle", capacity: "Up to 400", price: 55000, gallery: galleryFor() },
  { id: "klr", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "KLR Convention", area: "Auto Nagar", capacity: "Up to 600", price: 60000, gallery: galleryFor() },
  { id: "gateway", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "Gateway Hotel Banquet", area: "M.G. Road", capacity: "Up to 300", price: 110000, gallery: galleryFor() },
  { id: "novotel", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "Novotel Convention Centre", area: "Varadhi", capacity: "Up to 800", price: 180000, gallery: galleryFor() },
  { id: "dv-manor", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "DV Manor Banquet", area: "M.G. Road", capacity: "Up to 350", price: 90000, gallery: galleryFor() },
  { id: "ilapuram", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "Ilapuram Convention", area: "Governorpet", capacity: "Up to 450", price: 50000, gallery: galleryFor() },
  { id: "fortune", locationId: "vijayawada", districtId: "krishna", mandalId: "vijayawada", label: "Fortune Murali Park Banquet", area: "M.G. Road", capacity: "Up to 250", price: 95000, gallery: galleryFor() },
  { id: "mpm-beach", locationId: "machilipatnam", districtId: "krishna", mandalId: "machilipatnam", label: "Manginapudi Beach Resort", area: "Manginapudi", capacity: "Up to 600", price: 85000, gallery: galleryFor() },
  { id: "mpm-heritage", locationId: "machilipatnam", districtId: "krishna", mandalId: "machilipatnam", label: "Heritage Convention Hall", area: "Main Road", capacity: "Up to 400", price: 45000, gallery: galleryFor() },
  { id: "mpm-royal", locationId: "machilipatnam", districtId: "krishna", mandalId: "machilipatnam", label: "Royal Banquet & Gardens", area: "Robertsonpet", capacity: "Up to 500", price: 55000, gallery: galleryFor(), blockedDates: ["2026-05-01"] },
  { id: "vizag-grand", locationId: null, districtId: "visakhapatnam", mandalId: "vizag-city", label: "The Grand Bay Convention", area: "Beach Road", capacity: "Up to 800", price: 195000, gallery: galleryFor() },
  { id: "vizag-park", locationId: null, districtId: "visakhapatnam", mandalId: "vizag-city", label: "Park Hyatt Banquet", area: "Waltair Uplands", capacity: "Up to 400", price: 220000, gallery: galleryFor() },
  { id: "kakinada-royal", locationId: null, districtId: "east-godavari", mandalId: "kakinada", label: "Royal Coastal Palace", area: "Beach Road", capacity: "Up to 700", price: 120000, gallery: galleryFor() },
  { id: "rajahmundry-hall", locationId: null, districtId: "east-godavari", mandalId: "rajahmundry", label: "Godavari Grand Convention", area: "Danavaipeta", capacity: "Up to 600", price: 95000, gallery: galleryFor() },
  { id: "guntur-imperial", locationId: null, districtId: "guntur", mandalId: "guntur-city", label: "Imperial Gardens", area: "Brodipet", capacity: "Up to 500", price: 85000, gallery: galleryFor() },
  { id: "hyd-taj", locationId: null, districtId: "hyderabad", mandalId: "banjara-hills", label: "Taj Krishna Banquet", area: "Banjara Hills", capacity: "Up to 700", price: 350000, gallery: galleryFor() },
  { id: "hyd-novotel", locationId: null, districtId: "hyderabad", mandalId: "hitec-city", label: "Novotel HICC", area: "HITEC City", capacity: "Up to 1,500", price: 425000, gallery: galleryFor() },
  { id: "hyd-jubilee", locationId: null, districtId: "hyderabad", mandalId: "jubilee-hills", label: "Jubilee Convention", area: "Road No. 36", capacity: "Up to 900", price: 285000, gallery: galleryFor() },
  { id: "tirupati-vaikuntam", locationId: null, districtId: "chittoor", mandalId: "tirupati", label: "Vaikuntam Convention", area: "Alipiri", capacity: "Up to 800", price: 145000, gallery: galleryFor() },
  { id: "warangal-heritage", locationId: null, districtId: "warangal", mandalId: "warangal-city", label: "Kakatiya Heritage Hall", area: "Hanamkonda Cross Roads", capacity: "Up to 500", price: 75000, gallery: galleryFor() },
  { id: "client-venue", locationId: null, districtId: null, mandalId: null, label: "Client's Own Venue / Farmhouse", area: "Anywhere", capacity: "Flexible", price: 0, gallery: galleryFor() },
  { id: "none", locationId: null, districtId: null, mandalId: null, label: "None / Decide later", area: "—", capacity: "—", price: 0, gallery: galleryFor() },
];