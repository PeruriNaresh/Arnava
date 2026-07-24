import type { HospitalityService } from "@/types/planner";

export const hospitality: HospitalityService[] = [
  { id: "welcome", label: "Welcome Desk", price: 15000, description: "Branded welcome desk with attendants." },
  { id: "reception", label: "Guest Reception", price: 25000, description: "Traditional guest reception with tilak & garland." },
  { id: "valet", label: "Valet Parking", price: 20000, description: "Full valet team & parking coordination." },
  { id: "accommodation", label: "Guest Accommodation", price: 120000, description: "Hotel rooms, transfers, & concierge for outstation guests." },
  { id: "helpdesk", label: "Help Desk & Concierge", price: 18000, description: "On-site multilingual help desk throughout event." },
];