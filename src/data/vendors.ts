import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g5 from "@/assets/g5.jpg";

export type VendorCategory = "Decoration" | "Catering" | "Photography" | "Entertainment" | "Production" | "Hospitality" | "Transport";
export type VendorStatus = "Active" | "On Hold" | "Inactive";

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  locationId: string;
  phone: string;
  email: string;
  portfolio: string[];
  documents: { name: string; url: string }[];
  availableDates: string[];
  status: VendorStatus;
  createdAt: number;
}

export const vendorSeed: Vendor[] = [
  { id: "V-101", name: "Bloom & Co Florals", category: "Decoration", locationId: "vijayawada", phone: "+91 90000 11111", email: "hello@bloomco.in", portfolio: [g1, g2], documents: [], availableDates: [], status: "Active", createdAt: Date.now() - 8.64e7 * 90 },
  { id: "V-102", name: "Aroma Banquets", category: "Catering", locationId: "vijayawada", phone: "+91 90000 22222", email: "book@aroma.in", portfolio: [g3], documents: [], availableDates: [], status: "Active", createdAt: Date.now() - 8.64e7 * 60 },
  { id: "V-103", name: "Cinema Studio 47", category: "Photography", locationId: "vijayawada", phone: "+91 90000 33333", email: "hi@cs47.in", portfolio: [g5, g1], documents: [], availableDates: [], status: "Active", createdAt: Date.now() - 8.64e7 * 45 },
  { id: "V-104", name: "Dhol & Beats", category: "Entertainment", locationId: "vijayawada", phone: "+91 90000 44444", email: "gigs@dhol.in", portfolio: [], documents: [], availableDates: [], status: "Active", createdAt: Date.now() - 8.64e7 * 30 },
  { id: "V-201", name: "Coastal Curries", category: "Catering", locationId: "machilipatnam", phone: "+91 90000 55555", email: "book@coastal.in", portfolio: [g2], documents: [], availableDates: [], status: "Active", createdAt: Date.now() - 8.64e7 * 20 },
  { id: "V-202", name: "Bay Portraits", category: "Photography", locationId: "machilipatnam", phone: "+91 90000 66666", email: "hi@bayp.in", portfolio: [g1], documents: [], availableDates: [], status: "On Hold", createdAt: Date.now() - 8.64e7 * 10 },
];