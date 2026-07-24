import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Check, Download, CalendarCheck2, MessageCircle, Sparkles, Users, MapPin, Camera, Music2, UtensilsCrossed, Flower2, Handshake, ClipboardList, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/velora-data";
import { eventCategories } from "@/data/events";
import { venues, decorations, photography, entertainment, catering, hospitality } from "@/data";
import type { StepKey } from "@/types/planner";
import { districts, districtsByRegion, mandalsByDistrict, findDistrict, findMandal } from "@/data/ap-districts";
import { usePlanner } from "@/hooks/usePlanner";
import { useQuotations } from "@/lib/quotations-store";
import { downloadQuotationPdf } from "@/lib/quotation-pdf";
import { useAuth } from "@/hooks/useAuth";
import { BookingDialog } from "@/components/site/BookingDialog";
import { SelectCard } from "./SelectCard";
import { MediaCarousel } from "./MediaCarousel";

const STEP_META: Record<StepKey, { label: string; icon: any }> = {
  category: { label: "Event", icon: Sparkles },
  functions: { label: "Functions", icon: ClipboardList },
  date: { label: "Date", icon: CalendarCheck2 },
  guests: { label: "Guests", icon: Users },
  location: { label: "Location", icon: Building2 },
  venue: { label: "Venue", icon: MapPin },
  decoration: { label: "Decoration", icon: Flower2 },
  photography: { label: "Photography", icon: Camera },
  entertainment: { label: "Entertainment", icon: Music2 },
  catering: { label: "Catering", icon: UtensilsCrossed },
  hospitality: { label: "Hospitality", icon: Handshake },
  review: { label: "Review", icon: Check },
};

export function EventBuilder() {
  const { selection, patch, category, pricing } = usePlanner();
  const { save } = useQuotations();
  const { user } = useAuth();
  const [stepIndex, setStepIndex] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

  const steps = useMemo<StepKey[]>(() => {
    const base = category.steps ?? ["date", "category", "guests", "location", "venue", "decoration", "catering", "photography", "entertainment", "hospitality", "review"];
    // Functions are now selected inline under the category step — always drop the standalone step.
    return base.filter((s) => s !== "functions");
  }, [category]);

  const step = steps[Math.min(stepIndex, steps.length - 1)];
  const canBack = stepIndex > 0;
  const canNext = stepIndex < steps.length - 1;

  const handleReset = () => setStepIndex(0);
  // reset step index when category changes and functions step disappears/appears
  useMemo(() => { if (stepIndex >= steps.length) setStepIndex(steps.length - 1); }, [steps, stepIndex]);

  const saveQuotation = () => {
    const q = save({
      selection,
      subtotal: pricing.subtotal,
      gst: pricing.gst,
      total: pricing.total,
      summary: `${category.name} · ${selection.guests} guests${selection.date ? ` · ${selection.date}` : ""}`,
    });
    downloadQuotationPdf(q, user?.name ?? "Valued Client");
  };

  return (
    <>
      <div className="rounded-3xl border border-border bg-card shadow-elegant">
        {/* Progress rail */}
        <div className="border-b border-border p-4 md:p-5">
          <div className="flex flex-wrap items-center gap-2">
            {steps.map((s, i) => {
              const Meta = STEP_META[s];
              const done = i < stepIndex;
              const active = i === stepIndex;
              return (
                <button
                  key={s}
                  onClick={() => setStepIndex(i)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    active ? "bg-foreground text-background" : done ? "bg-primary-tint text-primary-deep" : "bg-muted text-muted-foreground hover:bg-accent",
                  )}
                >
                  {done ? <Check className="h-3 w-3" /> : <Meta.icon className="h-3 w-3" />}
                  {Meta.label}
                </button>
              );
            })}
          </div>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-gradient-hero"
              initial={false}
              animate={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        <div className="grid gap-6 p-6 md:p-8 lg:grid-cols-[1fr_380px]">
          {/* Step body */}
          <div className="min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <StepBody step={step} selection={selection} patch={patch} category={category} onBook={() => setBookingOpen(true)} onDownload={saveQuotation} />
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <button onClick={() => canBack && setStepIndex(stepIndex - 1)} disabled={!canBack} className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground disabled:opacity-40 hover:text-foreground">
                <ChevronLeft className="h-4 w-4" /> Back
              </button>
              {canNext ? (
                <button onClick={() => setStepIndex(stepIndex + 1)} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:scale-105">
                  Continue <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button onClick={handleReset} className="text-xs font-medium text-muted-foreground hover:text-foreground">Start over</button>
              )}
            </div>
          </div>

          {/* Live preview panel */}
          <PreviewPanel step={step} selection={selection} pricing={pricing} onBook={() => setBookingOpen(true)} onDownload={saveQuotation} />
        </div>
      </div>

      <BookingDialog
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        title="Book this event"
        prefill={{
          client: user?.name,
          phone: user?.mobile,
          email: user?.email,
          type: category.name,
          date: selection.date,
          venue: venues.find((v) => v.id === selection.venueId)?.label,
          guests: selection.guests,
          amount: pricing.total,
          notes: buildNotes(selection),
        }}
      />
    </>
  );
}

function buildNotes(s: ReturnType<typeof usePlanner>["selection"]) {
  const cat = eventCategories.find((c) => c.slug === s.categorySlug);
  const fns = (cat?.functions ?? []).filter((f) => s.functionIds.includes(f.id)).map((f) => f.label).join(", ");
  const ent = entertainment.filter((e) => s.entertainmentIds.includes(e.id)).map((e) => e.label).join(", ");
  const hos = hospitality.filter((h) => s.hospitalityIds.includes(h.id)).map((h) => h.label).join(", ");
  const ph = photography.filter((p) => s.photographyIds.includes(p.id)).map((p) => p.label).join(", ");
  return [
    fns && `Functions: ${fns}`,
    `Decoration: ${decorations.find((d) => d.id === s.decorationId)?.label ?? "None"}`,
    `Photography: ${ph || "None"}`,
    ent && `Entertainment: ${ent}`,
    `Catering: ${catering.find((c) => c.id === s.cateringId)?.label ?? "None"}`,
    hos && `Hospitality: ${hos}`,
  ].filter(Boolean).join("\n");
}

function StepBody({ step, selection, patch, category, onBook, onDownload }: any) {
  if (step === "category") {
    const fns = category.functions ?? [];
    const toggleFn = (id: string) =>
      patch({ functionIds: selection.functionIds.includes(id) ? selection.functionIds.filter((x: string) => x !== id) : [...selection.functionIds, id] });
    return (
      <div>
        <h3 className="font-display text-2xl">Choose your event</h3>
        <p className="mt-1 text-sm text-muted-foreground">We'll tailor the workflow based on your selection.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {eventCategories.map((c) => (
            <SelectCard
              key={c.slug}
              label={c.name}
              sub={c.tagline}
              price={c.basePrice}
              selected={selection.categorySlug === c.slug}
              onClick={() => patch({ categorySlug: c.slug, functionIds: [] })}
            />
          ))}
        </div>
        <AnimatePresence initial={false}>
          {fns.length > 0 && (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-3xl border border-border bg-primary-wash/40 p-5">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-primary-deep" />
                  <div className="font-medium">{category.name} — functions</div>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">Select one or many sub-events. Pricing updates for each.</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {fns.map((f: any) => (
                    <SelectCard key={f.id} label={f.label} price={f.price} selected={selection.functionIds.includes(f.id)} onClick={() => toggleFn(f.id)} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (step === "date") {
    return (
      <div>
        <h3 className="font-display text-2xl">Event date</h3>
        <p className="mt-1 text-sm text-muted-foreground">Pick your preferred date. Our team will confirm venue availability.</p>
        <input
          type="date"
          min={new Date().toISOString().slice(0, 10)}
          value={selection.date}
          onChange={(e) => patch({ date: e.target.value })}
          className="mt-6 w-full max-w-sm rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
        />
      </div>
    );
  }

  if (step === "guests") {
    const clamp = (n: number) => Math.max(50, Math.min(50000, Math.floor(n) || 50));
    return (
      <div>
        <h3 className="font-display text-2xl">Guest count</h3>
        <p className="mt-1 text-sm text-muted-foreground">Expected guests (50 – 50,000). Pricing scales with headcount.</p>
        <div className="mt-6 flex max-w-sm items-center gap-3">
          <input
            type="number"
            min={50}
            max={50000}
            value={selection.guests}
            onChange={(e) => patch({ guests: clamp(Number(e.target.value)) })}
            className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-base outline-none focus:border-primary"
          />
          <span className="text-sm text-muted-foreground">guests</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {[100, 250, 500, 1000, 2500].map((n) => (
            <button key={n} onClick={() => patch({ guests: n })} className={cn("rounded-full border px-3 py-1 text-xs", selection.guests === n ? "border-primary bg-primary-wash text-primary-deep" : "border-border text-muted-foreground hover:text-foreground")}>{n}</button>
          ))}
        </div>
      </div>
    );
  }

  if (step === "venue") {
    const filtered = venues.filter((v) => {
      // Always keep the "own venue" / "none" fallbacks
      if (!v.districtId) return true;
      if (selection.districtId && v.districtId !== selection.districtId) return false;
      if (selection.mandalId && v.mandalId !== selection.mandalId) return false;
      return true;
    });
    const dLabel = selection.districtId ? findDistrict(selection.districtId)?.name : null;
    const mLabel = selection.mandalId ? findMandal(selection.mandalId)?.name : null;
    return (
      <div>
        <h3 className="font-display text-2xl">Choose a venue</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {dLabel ? `Convention halls in ${mLabel ?? dLabel}${mLabel ? `, ${dLabel}` : ""}. ` : "Partner spaces across Andhra & Telangana. "}
          Preview live on the right.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {filtered.map((v) => (
            <SelectCard key={v.id} label={v.label} sub={`${v.area} · ${v.capacity}`} price={v.price} selected={selection.venueId === v.id} onClick={() => patch({ venueId: v.id })} />
          ))}
          {filtered.length <= 2 && (
            <div className="col-span-full rounded-2xl border border-dashed border-border p-4 text-xs text-muted-foreground">
              No pre-listed venues in this mandal yet — pick "Client's Own Venue" or contact us to source one.
            </div>
          )}
        </div>
      </div>
    );
  }

  if (step === "location") {
    const dist = selection.districtId ? findDistrict(selection.districtId) : null;
    const mandals = selection.districtId ? mandalsByDistrict[selection.districtId] ?? [] : [];
    return (
      <div>
        <h3 className="font-display text-2xl">Event location</h3>
        <p className="mt-1 text-sm text-muted-foreground">Pick a district, then a mandal. We'll show only venues in that area.</p>

        <div className="mt-6 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">District</div>
          <div className="grid gap-4 md:grid-cols-3">
            {(Object.entries(districtsByRegion) as [string, typeof districts][]).map(([region, list]) => (
              <div key={region} className="rounded-2xl border border-border bg-primary-wash/30 p-3">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-primary-deep">{region}</div>
                <div className="flex flex-wrap gap-1.5">
                  {list.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => patch({ districtId: d.id, mandalId: null, venueId: null })}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                        selection.districtId === d.id ? "bg-foreground text-background" : "bg-background text-foreground/70 hover:bg-muted",
                      )}
                    >
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {dist && (
            <motion.div
              key={dist.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-2xl border border-border bg-card p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mandal · {dist.name}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mandals.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => patch({ mandalId: m.id, venueId: null })}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-xs font-medium",
                        selection.mandalId === m.id
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground/70 hover:bg-muted",
                      )}
                    >
                      {m.name}
                    </button>
                  ))}
                  {mandals.length === 0 && <div className="text-xs text-muted-foreground">No mandals seeded yet.</div>}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (step === "decoration") {
    return (
      <div>
        <h3 className="font-display text-2xl">Decoration package</h3>
        <p className="mt-1 text-sm text-muted-foreground">Theme, florals and stage preview show on the right.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {decorations.map((d) => (
            <SelectCard key={d.id} label={d.label} sub={d.theme} price={d.price} selected={selection.decorationId === d.id} onClick={() => patch({ decorationId: d.id })} />
          ))}
        </div>
      </div>
    );
  }

  if (step === "photography") {
    const toggle = (id: string) => patch({ photographyIds: selection.photographyIds.includes(id) ? selection.photographyIds.filter((x: string) => x !== id) : [...selection.photographyIds, id] });
    return (
      <div>
        <h3 className="font-display text-2xl">Photography</h3>
        <p className="mt-1 text-sm text-muted-foreground">Select one or many services. Portfolio previews on the right.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {photography.map((p) => (
            <SelectCard key={p.id} label={p.label} price={p.price} selected={selection.photographyIds.includes(p.id)} onClick={() => toggle(p.id)} />
          ))}
        </div>
      </div>
    );
  }

  if (step === "entertainment") {
    const toggle = (id: string) => patch({ entertainmentIds: selection.entertainmentIds.includes(id) ? selection.entertainmentIds.filter((x: string) => x !== id) : [...selection.entertainmentIds, id] });
    return (
      <div>
        <h3 className="font-display text-2xl">Entertainment</h3>
        <p className="mt-1 text-sm text-muted-foreground">Combine DJ, live band, lighting and more.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {entertainment.map((e) => (
            <SelectCard key={e.id} label={e.label} sub={e.description} price={e.price} selected={selection.entertainmentIds.includes(e.id)} onClick={() => toggle(e.id)} />
          ))}
        </div>
      </div>
    );
  }

  if (step === "catering") {
    return (
      <div>
        <h3 className="font-display text-2xl">Catering</h3>
        <p className="mt-1 text-sm text-muted-foreground">Expand any buffet to see the full menu.</p>
        <div className="mt-6 space-y-3">
          {catering.map((c) => (
            <CateringItem
              key={c.id}
              pkg={c}
              selected={selection.cateringId === c.id}
              onSelect={() => patch({ cateringId: c.id })}
              guests={selection.guests}
            />
          ))}
        </div>
      </div>
    );
  }

  if (step === "hospitality") {
    const toggle = (id: string) => patch({ hospitalityIds: selection.hospitalityIds.includes(id) ? selection.hospitalityIds.filter((x: string) => x !== id) : [...selection.hospitalityIds, id] });
    return (
      <div>
        <h3 className="font-display text-2xl">Hospitality</h3>
        <p className="mt-1 text-sm text-muted-foreground">Guest welcome, valet, accommodation and concierge services.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {hospitality.map((h) => (
            <SelectCard key={h.id} label={h.label} sub={h.description} price={h.price} selected={selection.hospitalityIds.includes(h.id)} onClick={() => toggle(h.id)} />
          ))}
        </div>
      </div>
    );
  }

  // review
  return <ReviewStep selection={selection} category={category} onBook={onBook} onDownload={onDownload} />;
}

function CateringItem({ pkg, selected, onSelect, guests }: { pkg: (typeof catering)[number]; selected: boolean; onSelect: () => void; guests: number }) {
  const [open, setOpen] = useState(false);
  const [menuTab, setMenuTab] = useState<"veg" | "nonveg">("veg");
  const total = pkg.price + pkg.perPlate * guests;
  const hasVeg = !!(pkg.veg && pkg.veg.length);
  const hasNonVeg = !!(pkg.nonVeg && pkg.nonVeg.length);
  const active = menuTab === "veg" ? pkg.veg ?? [] : pkg.nonVeg ?? [];
  const showTabs = hasVeg || hasNonVeg;
  return (
    <div className={cn("rounded-2xl border p-4 transition-all", selected ? "border-primary bg-primary-wash" : "border-border")}> 
      <div className="flex items-start justify-between gap-3">
        <button type="button" onClick={onSelect} className="flex-1 text-left">
          <div className="flex items-center gap-2">
            <div className={cn("grid h-5 w-5 place-items-center rounded-full border", selected ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
              {selected && <Check className="h-3 w-3" />}
            </div>
            <div className="font-medium">{pkg.label}</div>
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {pkg.perPlate > 0 ? `${formatINR(pkg.perPlate)} / plate · ${formatINR(total)} for ${guests} guests` : "No catering"}
          </div>
        </button>
        {(showTabs || pkg.sections.length > 0) && (
          <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-full bg-muted px-3 py-1 text-xs font-medium hover:bg-accent">
            {open ? "Hide menu" : "View menu"}
          </button>
        )}
      </div>
      <AnimatePresence>
        {open && (showTabs || pkg.sections.length > 0) && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            {showTabs && (
              <div className="mt-4 inline-flex rounded-full bg-muted p-1 text-xs font-medium">
                {hasVeg && (
                  <button type="button" onClick={() => setMenuTab("veg")} className={cn("rounded-full px-3 py-1", menuTab === "veg" ? "bg-foreground text-background" : "text-muted-foreground")}>Veg</button>
                )}
                {hasNonVeg && (
                  <button type="button" onClick={() => setMenuTab("nonveg")} className={cn("rounded-full px-3 py-1", menuTab === "nonveg" ? "bg-foreground text-background" : "text-muted-foreground")}>Non Veg</button>
                )}
              </div>
            )}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {(showTabs ? active : pkg.sections).map((s) => (
                <div key={s.title} className="rounded-xl bg-background/60 p-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary-deep">{s.title}</div>
                  <ul className="mt-2 space-y-1 text-sm text-foreground/80">
                    {s.items.map((i) => <li key={i.name}>• {i.name}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ReviewStep({ selection, category, onBook, onDownload }: any) {
  const fns = (category.functions ?? []).filter((f: any) => selection.functionIds.includes(f.id)).map((f: any) => f.label);
  const rows: [string, string][] = [
    ["Event", category.name],
    ["Functions", fns.length ? fns.join(", ") : "—"],
    ["Date", selection.date || "—"],
    ["Guests", String(selection.guests)],
    ["Venue", venues.find((v) => v.id === selection.venueId)?.label ?? "—"],
    ["Decoration", decorations.find((d) => d.id === selection.decorationId)?.label ?? "—"],
    ["Photography", photography.filter((p) => selection.photographyIds.includes(p.id)).map((p) => p.label).join(", ") || "—"],
    ["Entertainment", entertainment.filter((e) => selection.entertainmentIds.includes(e.id)).map((e) => e.label).join(", ") || "—"],
    ["Catering", catering.find((c) => c.id === selection.cateringId)?.label ?? "—"],
    ["Hospitality", hospitality.filter((h) => selection.hospitalityIds.includes(h.id)).map((h) => h.label).join(", ") || "—"],
  ];
  return (
    <div>
      <h3 className="font-display text-2xl">Review your event</h3>
      <p className="mt-1 text-sm text-muted-foreground">Confirm the summary — download a PDF quotation or reserve now.</p>
      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-primary-wash p-4">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
            <div className="mt-1 text-sm font-medium">{v}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button onClick={onBook} className="inline-flex items-center gap-2 rounded-full bg-gradient-hero px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]">
          <CalendarCheck2 className="h-4 w-4" /> Book event
        </button>
        <button onClick={onDownload} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.03]">
          <Download className="h-4 w-4" /> Download quotation PDF
        </button>
        <a href="https://wa.me/916309767496?text=I%20want%20to%20reserve%20a%20consultation" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:bg-muted">
          <MessageCircle className="h-4 w-4" /> Reserve consultation
        </a>
      </div>
    </div>
  );
}

function PreviewPanel({ step, selection, pricing, onBook, onDownload }: any) {
  return (
    <aside className="space-y-4">
      <div className="overflow-hidden rounded-3xl border border-border bg-card">
        <PreviewMedia step={step} selection={selection} />
      </div>
      <div className="rounded-3xl bg-gradient-hero p-6 text-primary-foreground shadow-glow">
        <div className="text-xs uppercase tracking-[0.2em] opacity-80">Live estimate</div>
        <motion.div key={pricing.total} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 font-display text-4xl font-light">
          {formatINR(pricing.total)}
        </motion.div>
        <div className="mt-1 text-xs opacity-80">Subtotal {formatINR(pricing.subtotal)} + GST {formatINR(pricing.gst)}</div>
        <div className="mt-5 space-y-1.5 text-xs">
          {[
            ["Base", pricing.base + pricing.scale],
            ["Functions", pricing.functions],
            ["Venue", pricing.venue],
            ["Decoration", pricing.decoration],
            ["Photography", pricing.photography],
            ["Entertainment", pricing.entertainment],
            ["Catering", pricing.catering],
            ["Hospitality", pricing.hospitality],
          ].map(([k, v]) => (
            <div key={k as string} className="flex items-center justify-between border-b border-white/15 pb-1 last:border-0">
              <span className="opacity-80">{k}</span>
              <span>{formatINR(v as number)}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-2">
          <button onClick={onBook} className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-sm font-semibold text-foreground transition-transform hover:scale-[1.03]">
            <CalendarCheck2 className="h-4 w-4" /> Book event
          </button>
          <button onClick={onDownload} className="flex w-full items-center justify-center gap-1.5 rounded-full border border-white/40 py-2.5 text-xs font-medium hover:bg-white/10">
            <Download className="h-3.5 w-3.5" /> Download PDF quotation
          </button>
        </div>
      </div>
    </aside>
  );
}

function PreviewMedia({ step, selection }: any) {
  if (step === "venue") {
    const v = venues.find((x) => x.id === selection.venueId);
    if (!v) return <PreviewEmpty label="Select a venue to preview" />;
    return <VenueGallery venue={v} />;
  }
  if (step === "decoration") {
    const d = decorations.find((x) => x.id === selection.decorationId);
    if (!d) return <PreviewEmpty label="Select a decoration package" />;
    return (
      <div>
        <MediaCarousel images={d.gallery} caption="Theme preview" />
        <div className="space-y-3 p-4 text-sm">
          <Row k="Theme" v={d.theme} />
          <Row k="Floral" v={d.floralStyle} />
          {d.included.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Included</div>
              <ul className="mt-1 space-y-0.5">{d.included.map((x) => <li key={x} className="text-xs">• {x}</li>)}</ul>
            </div>
          )}
        </div>
      </div>
    );
  }
  if (step === "photography") {
    const items = photography.filter((x) => selection.photographyIds.includes(x.id));
    if (!items.length) return <PreviewEmpty label="Select photography services" />;
    const merged = items.flatMap((p) => p.portfolio);
    return <MediaCarousel images={merged} caption={items.map((i) => i.label).join(" · ")} />;
  }
  if (step === "entertainment") {
    const items = entertainment.filter((e) => selection.entertainmentIds.includes(e.id));
    if (!items.length) return <PreviewEmpty label="Select entertainment options" />;
    return <MediaCarousel images={items.map((i) => i.preview)} caption={items.map((i) => i.label).join(" · ")} />;
  }
  if (step === "functions") {
    const cat = eventCategories.find((c) => c.slug === selection.categorySlug);
    const imgs = (cat?.functions ?? []).filter((f) => selection.functionIds.includes(f.id)).flatMap((f) => f.images ?? []);
    if (!imgs.length) return <PreviewEmpty label="Select functions to preview" />;
    return <MediaCarousel images={imgs} caption="Selected functions" />;
  }
  if (step === "category") {
    const cat = eventCategories.find((c) => c.slug === selection.categorySlug);
    return <MediaCarousel images={[cat?.image ?? ""]} caption={cat?.name} />;
  }
  return <PreviewEmpty label="Preview updates as you build" />;
}

function PhotographyTabs({ pkg }: { pkg: (typeof photography)[number] }) {
  const tabs = [
    { key: "portfolio", label: "Portfolio", images: pkg.portfolio },
    { key: "album", label: "Album", images: pkg.album },
    { key: "cinematic", label: "Cinematic", images: pkg.cinematic },
    { key: "drone", label: "Drone", images: pkg.drone },
    { key: "pre", label: "Pre-Wedding", images: pkg.preWedding },
  ].filter((t) => t.images.length);
  const [t, setT] = useState(tabs[0]?.key ?? "portfolio");
  const active = tabs.find((x) => x.key === t) ?? tabs[0];
  if (!active) return <PreviewEmpty label="Select a package with samples" />;
  return (
    <div>
      <MediaCarousel images={active.images} caption={active.label} />
      <div className="flex flex-wrap gap-1.5 p-3">
        {tabs.map((x) => (
          <button key={x.key} onClick={() => setT(x.key)} className={cn("rounded-full px-3 py-1 text-xs font-medium", t === x.key ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:bg-accent")}>{x.label}</button>
        ))}
      </div>
    </div>
  );
}

function VenueGallery({ venue }: { venue: (typeof venues)[number] }) {
  const tabs = [
    { key: "exterior", label: "Exterior", images: venue.gallery.exterior },
    { key: "interior", label: "Interior", images: venue.gallery.interior },
    { key: "stage", label: "Stage", images: venue.gallery.stage },
    { key: "dining", label: "Dining", images: venue.gallery.dining },
    { key: "parking", label: "Parking", images: venue.gallery.parking },
  ];
  const [t, setT] = useState(tabs[0].key);
  const active = tabs.find((x) => x.key === t)!;
  return (
    <div>
      <MediaCarousel images={active.images} caption={`${venue.label} · ${active.label}`} />
      <div className="flex flex-wrap gap-1.5 p-3">
        {tabs.map((x) => (
          <button key={x.key} onClick={() => setT(x.key)} className={cn("rounded-full px-3 py-1 text-xs font-medium", t === x.key ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:bg-accent")}>{x.label}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 px-3 pb-3 text-xs text-muted-foreground">
        <div><span className="text-foreground">Area:</span> {venue.area}</div>
        <div><span className="text-foreground">Capacity:</span> {venue.capacity}</div>
      </div>
    </div>
  );
}

function PreviewEmpty({ label }: { label: string }) {
  return (
    <div className="grid h-64 place-items-center bg-muted/50 p-6 text-center text-xs text-muted-foreground">
      {label}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{k}</span>
      <span className="text-right text-xs">{v}</span>
    </div>
  );
}