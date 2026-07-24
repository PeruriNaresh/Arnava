export interface PricedOption {
  id: string;
  label: string;
  price: number;
  description?: string;
  images?: string[];
}

export interface EventFunction extends PricedOption {}

export type StepKey =
  | "category"
  | "functions"
  | "date"
  | "guests"
  | "location"
  | "venue"
  | "decoration"
  | "photography"
  | "entertainment"
  | "catering"
  | "hospitality"
  | "review";

export interface EventCategory {
  slug: string;
  name: string;
  tagline: string;
  basePrice: number;
  image: string;
  /** Sub-events (e.g. wedding functions). If provided, the functions step is used. */
  functions?: EventFunction[];
  /** Custom workflow (defaults to full flow). */
  steps?: StepKey[];
}

export interface VenueGallery {
  exterior: string[];
  interior: string[];
  stage: string[];
  dining: string[];
  parking: string[];
}

export interface Venue extends PricedOption {
  area: string;
  capacity: string;
  gallery: VenueGallery;
  locationId?: string | null;
  districtId?: string | null;
  mandalId?: string | null;
  blockedDates?: string[];
}

export interface DecorationPackage extends PricedOption {
  theme: string;
  floralStyle: string;
  stagePreview: string;
  included: string[];
  gallery: string[];
}

export interface PhotographyPackage extends PricedOption {
  portfolio: string[];
  album: string[];
  cinematic: string[];
  drone: string[];
  preWedding: string[];
}

export interface EntertainmentOption extends PricedOption {
  preview: string;
}

export interface MenuItem {
  name: string;
}
export interface MenuSection {
  title: string;
  items: MenuItem[];
}
export interface CateringPackage extends PricedOption {
  perPlate: number;
  sections: MenuSection[];
  veg?: MenuSection[];
  nonVeg?: MenuSection[];
}

export interface HospitalityService extends PricedOption {}

export interface PlannerSelection {
  categorySlug: string;
  functionIds: string[];
  date: string;
  guests: number;
  venueId: string | null;
  decorationId: string | null;
  photographyIds: string[];
  entertainmentIds: string[];
  cateringId: string | null;
  hospitalityIds: string[];
  locationId: string;
  districtId?: string | null;
  mandalId?: string | null;
}

export interface SavedQuotation {
  id: string;
  createdAt: number;
  selection: PlannerSelection;
  subtotal: number;
  gst: number;
  total: number;
  summary: string;
}