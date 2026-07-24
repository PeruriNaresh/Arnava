# Sprint 2 — Customer Portal & Client Dashboard Refactor

Preserving the existing premium green minimal UI, spacing, typography, and animations. Architectural + functional work only.

## 1. Data Layer (CMS-ready JSON)

Extend `src/data/` with location-aware structures and add new datasets:

- `locations.ts` — `{ id, name, slug, active }` for Vijayawada + Machilipatnam.
- `venues.ts` — add `locationId`, `availableDates?: string[]` (blocked dates), region-scoped pricing multiplier.
- `decorations.ts`, `photography.ts`, `entertainment.ts`, `hospitality.ts` — add `locationId?` (null = all) and richer preview fields already present.
- `catering.ts` — restructure to `{ id, label, basePrice, perPlate, veg: MenuGroup[], nonVeg: MenuGroup[] }` where `MenuGroup = { title, items }` (Starters / Main / Rice / Curries / Desserts / Live Counters, plus Chicken / Mutton / Fish / Seafood / Biryani / Desserts).
- `photography.ts` — restructure into individually selectable services: Traditional, Candid, Cinematic Video, Drone, Live Streaming, Pre-Wedding, Post-Wedding, each with portfolio images.
- `vendors.ts` — new: name, category, location, availableDates, phone, email, portfolio images, docs, status.
- `events.ts` — already supports functions; add `locationMultiplier` handling in pricing hook.

Add `src/constants/` for enums (statuses, categories) and `src/services/` for booking/quotation/availability helpers.

## 2. Marketing Site

- Homepage: add a **Location** selector chip row (Vijayawada / Machilipatnam) above categories; persist via `useLocation` hook → `localStorage("velora.location")`. Selection filters categories/venues shown and flows into the builder.
- Keep hero, categories, gallery, testimonials, about, contact. Event Builder stays out.

## 3. Customer Portal (already at `/customer`)

- New route aliases: `/customer/login` (re-uses `/auth`), `/customer/dashboard` (redirects to `/customer`).
- **Rewrite booking flow order** in `EventBuilder`:
  1. Date → 2. Location check → 3. Event Type → 4. Functions → 5. Guests → 6. Venue → 7. Decoration → 8. Catering → 9. Photography → 10. Entertainment → 11. Hospitality → 12. Review.
- **Date step**: shadcn Calendar; on select, compute availability of venues/decorations/vendors from `availableDates`, mark unavailable options as disabled downstream.
- **Guests**: numeric input 50–50000 (already numeric — enforce bounds + live label).
- **Catering**: Veg / Non-Veg tabs → expandable menu groups (Accordion) with per-plate + base pricing.
- **Photography**: multi-select service list with portfolio carousel per item.
- **Entertainment / Hospitality**: multi-select cards with previews (already present, expand list).
- **Review**: full breakdown + [Book Event] [Reserve Consultation] [Download PDF].

## 4. Client Portal (new, independent)

Create `/client/login` (email + password, local-only stub) and `/client/dashboard` layout with `<Outlet />` and sidebar tabs implemented as sub-routes:

```
src/routes/client.tsx              (layout — email/password gate)
src/routes/client.login.tsx
src/routes/client.dashboard.tsx    (KPIs)
src/routes/client.leads.tsx
src/routes/client.customers.tsx
src/routes/client.bookings.tsx     (Customer / Location / Date / Event / Functions / Status / Vendors / Payment / actions)
src/routes/client.vendors.tsx      (CRUD via localStorage store)
src/routes/client.gallery.tsx      (upload w/ drag-drop, category/location/event tags, featured flag, filters)
src/routes/client.payments.tsx
src/routes/client.reports.tsx
src/routes/client.employees.tsx
src/routes/client.settings.tsx
```

Auth stored in `localStorage("velora.client.auth")`, seeded credential `admin@velora.in / velora@2026`. Kept **completely separate** from the customer auth hook.

New stores (localStorage-backed, ready to swap to Supabase):
- `src/lib/vendors-store.ts`
- `src/lib/gallery-store.ts`
- `src/lib/leads-store.ts`
- extend `bookings-store.ts` with `location`, `functions`, `assignedVendorIds`, `paymentStatus`.

## 5. Pricing Engine

Move calculation out of `usePlanner` into `src/services/pricing.ts`:

```
computeQuote({ location, category, functionIds, guests, venueId,
               decorationId, cateringId, photographyIds[],
               entertainmentIds, hospitalityIds }) → PriceBreakdown
```

Applies per-location multiplier, guest-scaled catering, GST 18%.

## 6. Code Organization

```
src/
  components/  (unchanged visual system)
  constants/   status, categories, tax
  data/        cms-ready json modules
  hooks/       useAuth, useClientAuth, useLocation, usePlanner, useAvailability
  services/    pricing, availability, quotation
  lib/         stores (bookings, vendors, gallery, leads, quotations)
  types/       planner, client
```

## 7. Out of scope (this sprint)

- Real SMS/OTP, real payments, Supabase wiring, video upload storage — stubbed with localStorage + object URLs so the flows are demoable and swap-ready.

Rough size: ~25 new files, ~10 edits. UI reuses existing SelectCard, MediaCarousel, Accordion, Calendar, Tabs.
