// Undivided Andhra Pradesh — 23 districts with sample mandals.
// CMS-ready structure; extend mandals per district over time.

export type Region = "Coastal Andhra" | "Rayalaseema" | "Telangana";

export interface District {
  id: string;
  name: string;
  region: Region;
  multiplier: number;
}

export interface Mandal {
  id: string;
  name: string;
  districtId: string;
}

export const districts: District[] = [
  // Coastal Andhra
  { id: "srikakulam",     name: "Srikakulam",     region: "Coastal Andhra", multiplier: 0.75 },
  { id: "vizianagaram",   name: "Vizianagaram",   region: "Coastal Andhra", multiplier: 0.80 },
  { id: "visakhapatnam",  name: "Visakhapatnam",  region: "Coastal Andhra", multiplier: 1.10 },
  { id: "east-godavari",  name: "East Godavari",  region: "Coastal Andhra", multiplier: 0.95 },
  { id: "west-godavari",  name: "West Godavari",  region: "Coastal Andhra", multiplier: 0.90 },
  { id: "krishna",        name: "Krishna",        region: "Coastal Andhra", multiplier: 1.00 },
  { id: "guntur",         name: "Guntur",         region: "Coastal Andhra", multiplier: 0.95 },
  { id: "prakasam",       name: "Prakasam",       region: "Coastal Andhra", multiplier: 0.80 },
  { id: "nellore",        name: "Nellore (SPSR)", region: "Coastal Andhra", multiplier: 0.90 },
  // Rayalaseema
  { id: "kurnool",        name: "Kurnool",        region: "Rayalaseema",    multiplier: 0.85 },
  { id: "kadapa",         name: "Kadapa (YSR)",   region: "Rayalaseema",    multiplier: 0.85 },
  { id: "anantapur",      name: "Anantapur",      region: "Rayalaseema",    multiplier: 0.85 },
  { id: "chittoor",       name: "Chittoor",       region: "Rayalaseema",    multiplier: 0.90 },
  // Telangana
  { id: "adilabad",       name: "Adilabad",       region: "Telangana",      multiplier: 0.80 },
  { id: "karimnagar",     name: "Karimnagar",     region: "Telangana",      multiplier: 0.85 },
  { id: "warangal",       name: "Warangal",       region: "Telangana",      multiplier: 0.90 },
  { id: "khammam",        name: "Khammam",        region: "Telangana",      multiplier: 0.85 },
  { id: "nizamabad",      name: "Nizamabad",      region: "Telangana",      multiplier: 0.85 },
  { id: "medak",          name: "Medak",          region: "Telangana",      multiplier: 0.85 },
  { id: "hyderabad",      name: "Hyderabad",      region: "Telangana",      multiplier: 1.20 },
  { id: "rangareddy",     name: "Rangareddy",     region: "Telangana",      multiplier: 1.05 },
  { id: "mahbubnagar",    name: "Mahbubnagar",    region: "Telangana",      multiplier: 0.80 },
  { id: "nalgonda",       name: "Nalgonda",       region: "Telangana",      multiplier: 0.80 },
];

// Sample mandals per district. Extend as needed.
export const mandalsByDistrict: Record<string, Mandal[]> = {
  srikakulam: [
    { id: "srikakulam-town", name: "Srikakulam", districtId: "srikakulam" },
    { id: "amadalavalasa", name: "Amadalavalasa", districtId: "srikakulam" },
    { id: "palasa", name: "Palasa", districtId: "srikakulam" },
  ],
  vizianagaram: [
    { id: "vizianagaram-town", name: "Vizianagaram", districtId: "vizianagaram" },
    { id: "bobbili", name: "Bobbili", districtId: "vizianagaram" },
    { id: "parvathipuram", name: "Parvathipuram", districtId: "vizianagaram" },
  ],
  visakhapatnam: [
    { id: "vizag-city", name: "Visakhapatnam City", districtId: "visakhapatnam" },
    { id: "gajuwaka", name: "Gajuwaka", districtId: "visakhapatnam" },
    { id: "anakapalle", name: "Anakapalle", districtId: "visakhapatnam" },
    { id: "bheemunipatnam", name: "Bheemunipatnam", districtId: "visakhapatnam" },
  ],
  "east-godavari": [
    { id: "kakinada", name: "Kakinada", districtId: "east-godavari" },
    { id: "rajahmundry", name: "Rajahmundry", districtId: "east-godavari" },
    { id: "amalapuram", name: "Amalapuram", districtId: "east-godavari" },
    { id: "peddapuram", name: "Peddapuram", districtId: "east-godavari" },
    { id: "ramachandrapuram", name: "Ramachandrapuram", districtId: "east-godavari" },
  ],
  "west-godavari": [
    { id: "eluru", name: "Eluru", districtId: "west-godavari" },
    { id: "bhimavaram", name: "Bhimavaram", districtId: "west-godavari" },
    { id: "tadepalligudem", name: "Tadepalligudem", districtId: "west-godavari" },
    { id: "narsapuram", name: "Narsapuram", districtId: "west-godavari" },
  ],
  krishna: [
    { id: "vijayawada", name: "Vijayawada", districtId: "krishna" },
    { id: "machilipatnam", name: "Machilipatnam", districtId: "krishna" },
    { id: "gudivada", name: "Gudivada", districtId: "krishna" },
    { id: "nuzvid", name: "Nuzvid", districtId: "krishna" },
    { id: "jaggayyapeta", name: "Jaggayyapeta", districtId: "krishna" },
  ],
  guntur: [
    { id: "guntur-city", name: "Guntur", districtId: "guntur" },
    { id: "tenali", name: "Tenali", districtId: "guntur" },
    { id: "narasaraopet", name: "Narasaraopet", districtId: "guntur" },
    { id: "mangalagiri", name: "Mangalagiri", districtId: "guntur" },
  ],
  prakasam: [
    { id: "ongole", name: "Ongole", districtId: "prakasam" },
    { id: "chirala", name: "Chirala", districtId: "prakasam" },
    { id: "markapur", name: "Markapur", districtId: "prakasam" },
  ],
  nellore: [
    { id: "nellore-city", name: "Nellore", districtId: "nellore" },
    { id: "kavali", name: "Kavali", districtId: "nellore" },
    { id: "gudur", name: "Gudur", districtId: "nellore" },
  ],
  kurnool: [
    { id: "kurnool-city", name: "Kurnool", districtId: "kurnool" },
    { id: "nandyal", name: "Nandyal", districtId: "kurnool" },
    { id: "adoni", name: "Adoni", districtId: "kurnool" },
  ],
  kadapa: [
    { id: "kadapa-city", name: "Kadapa", districtId: "kadapa" },
    { id: "proddatur", name: "Proddatur", districtId: "kadapa" },
    { id: "pulivendula", name: "Pulivendula", districtId: "kadapa" },
  ],
  anantapur: [
    { id: "anantapur-city", name: "Anantapur", districtId: "anantapur" },
    { id: "hindupur", name: "Hindupur", districtId: "anantapur" },
    { id: "dharmavaram", name: "Dharmavaram", districtId: "anantapur" },
  ],
  chittoor: [
    { id: "chittoor-city", name: "Chittoor", districtId: "chittoor" },
    { id: "tirupati", name: "Tirupati", districtId: "chittoor" },
    { id: "madanapalle", name: "Madanapalle", districtId: "chittoor" },
  ],
  adilabad: [
    { id: "adilabad-town", name: "Adilabad", districtId: "adilabad" },
    { id: "nirmal", name: "Nirmal", districtId: "adilabad" },
    { id: "mancherial", name: "Mancherial", districtId: "adilabad" },
  ],
  karimnagar: [
    { id: "karimnagar-town", name: "Karimnagar", districtId: "karimnagar" },
    { id: "jagtial", name: "Jagtial", districtId: "karimnagar" },
    { id: "sircilla", name: "Sircilla", districtId: "karimnagar" },
  ],
  warangal: [
    { id: "warangal-city", name: "Warangal", districtId: "warangal" },
    { id: "hanamkonda", name: "Hanamkonda", districtId: "warangal" },
    { id: "mahbubabad", name: "Mahbubabad", districtId: "warangal" },
  ],
  khammam: [
    { id: "khammam-town", name: "Khammam", districtId: "khammam" },
    { id: "kothagudem", name: "Kothagudem", districtId: "khammam" },
    { id: "palvancha", name: "Palvancha", districtId: "khammam" },
  ],
  nizamabad: [
    { id: "nizamabad-town", name: "Nizamabad", districtId: "nizamabad" },
    { id: "bodhan", name: "Bodhan", districtId: "nizamabad" },
    { id: "armoor", name: "Armoor", districtId: "nizamabad" },
  ],
  medak: [
    { id: "sangareddy", name: "Sangareddy", districtId: "medak" },
    { id: "siddipet", name: "Siddipet", districtId: "medak" },
    { id: "medak-town", name: "Medak", districtId: "medak" },
  ],
  hyderabad: [
    { id: "banjara-hills", name: "Banjara Hills", districtId: "hyderabad" },
    { id: "jubilee-hills", name: "Jubilee Hills", districtId: "hyderabad" },
    { id: "hitec-city", name: "HITEC City", districtId: "hyderabad" },
    { id: "secunderabad", name: "Secunderabad", districtId: "hyderabad" },
    { id: "begumpet", name: "Begumpet", districtId: "hyderabad" },
  ],
  rangareddy: [
    { id: "gachibowli", name: "Gachibowli", districtId: "rangareddy" },
    { id: "shamshabad", name: "Shamshabad", districtId: "rangareddy" },
    { id: "kondapur", name: "Kondapur", districtId: "rangareddy" },
  ],
  mahbubnagar: [
    { id: "mahbubnagar-town", name: "Mahbubnagar", districtId: "mahbubnagar" },
    { id: "wanaparthy", name: "Wanaparthy", districtId: "mahbubnagar" },
    { id: "gadwal", name: "Gadwal", districtId: "mahbubnagar" },
  ],
  nalgonda: [
    { id: "nalgonda-town", name: "Nalgonda", districtId: "nalgonda" },
    { id: "suryapet", name: "Suryapet", districtId: "nalgonda" },
    { id: "miryalaguda", name: "Miryalaguda", districtId: "nalgonda" },
  ],
};

export function findDistrict(id: string | null | undefined): District | undefined {
  return districts.find((d) => d.id === id);
}
export function findMandal(id: string | null | undefined): Mandal | undefined {
  if (!id) return undefined;
  for (const list of Object.values(mandalsByDistrict)) {
    const m = list.find((x) => x.id === id);
    if (m) return m;
  }
  return undefined;
}

export const districtsByRegion: Record<Region, District[]> = {
  "Coastal Andhra": districts.filter((d) => d.region === "Coastal Andhra"),
  Rayalaseema: districts.filter((d) => d.region === "Rayalaseema"),
  Telangana: districts.filter((d) => d.region === "Telangana"),
};