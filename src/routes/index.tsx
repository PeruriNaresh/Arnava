import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Sparkles, Star, ChevronRight, CalendarDays } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Counter } from "@/components/site/Counter";
import { BookingDialog } from "@/components/site/BookingDialog";
import { categories, plans, testimonials, stats, vijayawadaVenues, formatINR } from "@/lib/velora-data";
import hero from "@/assets/hero-wedding.jpg";
import heroHindu from "@/assets/hero-hindu-wedding.jpg";
import heroHaldi from "@/assets/hero-haldi.jpg";
import heroMehendi from "@/assets/hero-mehendi.jpg";
import heroSangeet from "@/assets/hero-sangeet.jpg";
import heroBirthday from "@/assets/cat-birthday.jpg";
import heroEngagement from "@/assets/cat-engagement.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Velora Events — Crafting Extraordinary Celebrations" },
      { name: "description", content: "Premium event planning for weddings, corporate galas, and intimate celebrations. Designed, produced, remembered." },
      { property: "og:title", content: "Velora Events — Crafting Extraordinary Celebrations" },
      { property: "og:description", content: "Premium event planning for weddings, corporate galas, and intimate celebrations." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <Stats />
      <Categories />
      <Gallery />
      <Testimonials />
      <CTA />
    </SiteLayout>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  const slides = [
    { src: hero, label: "Luxury Weddings" },
    { src: heroHaldi, label: "Haldi Ceremony" },
    { src: heroHindu, label: "Hindu Weddings" },
    { src: heroMehendi, label: "Mehendi Night" },
    { src: heroSangeet, label: "Sangeet" },
    { src: heroBirthday, label: "Birthdays" },
    { src: heroEngagement, label: "Engagements" },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section ref={ref} className="relative -mt-24 h-[100svh] min-h-[680px] w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        {slides.map((s, i) => (
          <motion.img
            key={s.src}
            src={s.src}
            alt=""
            initial={false}
            animate={{ opacity: i === idx ? 1 : 0, scale: i === idx ? 1 : 1.05 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/70" />
      </motion.div>
      <motion.div style={{ opacity }} className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-end px-6 pb-24 text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full glass-dark px-3.5 py-1.5 text-xs font-medium tracking-wide text-white"
        >
          <Sparkles className="h-3.5 w-3.5" /> {slides[idx].label.toUpperCase()} · VIJAYAWADA
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-5xl font-light leading-[1.02] tracking-tight md:text-7xl lg:text-8xl"
        >
          Crafting <em className="italic text-primary-tint">Extraordinary</em><br /> Celebrations
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-2xl text-base text-white/85 md:text-lg"
        >
          From intimate gatherings to grand weddings, Velora creates unforgettable experiences tailored to your vision.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/auth" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-foreground shadow-soft transition-transform hover:scale-105">
            Build Your Event <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/pricing" className="inline-flex items-center gap-2 rounded-full glass-dark px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105">
            View Packages
          </Link>
        </motion.div>
        <div className="mt-10 flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Show slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === idx ? "w-8 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70",
              )}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Stats() {
  return (
    <section className="mx-auto -mt-20 max-w-6xl px-6">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl glass shadow-elegant md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-2 bg-background/60 px-6 py-10 text-center">
            <Counter to={s.value} suffix={s.suffix} />
            <span className="text-sm font-medium text-muted-foreground">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-deep">{eyebrow}</span>
      <h2 className="mt-3 font-display text-4xl font-light tracking-tight md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-base text-muted-foreground">{sub}</p>}
    </motion.div>
  );
}

const builderSteps = ["Event Type", "Guests", "Venue", "Decoration", "Catering", "Photography", "Entertainment", "Hospitality", "Review"] as const;
type StepKey = (typeof builderSteps)[number];

function Builder() {
  const [mode, setMode] = useState<"custom" | "plans">("custom");
  const [step, setStep] = useState<StepKey>("Event Type");
  const [eventDate, setEventDate] = useState<string>("");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [config, setConfig] = useState({
    type: "Luxury Wedding",
    guests: 200,
    venue: "A Convention · Gollapudi",
    decoration: "Signature Florals & Mandap",
    catering: "Multi-cuisine Live Counters",
    photography: "Photo + Cinematic Video",
    entertainment: "DJ + Lighting",
    hospitality: "Guest Reception Desk",
  });

  const optionMap: Record<StepKey, { label: string; price: number }[]> = {
    "Event Type": [
      { label: "Luxury Wedding", price: 250000 },
      { label: "Temple Wedding", price: 150000 },
      { label: "Reception", price: 200000 },
      { label: "Sangeet", price: 90000 },
      { label: "Haldi", price: 30000 },
      { label: "Mehendi", price: 40000 },
      { label: "Engagement", price: 75000 },
      { label: "Birthday", price: 35000 },
      { label: "Baby Shower", price: 30000 },
      { label: "House Warming", price: 25000 },
      { label: "Anniversary", price: 40000 },
      { label: "Corporate", price: 150000 },
    ],
    Guests: [
      { label: "50", price: 0 }, { label: "100", price: 35000 }, { label: "150", price: 60000 }, { label: "250", price: 110000 }, { label: "500", price: 220000 },
    ],
    Venue: [
      { label: "None / Decide later", price: 0 },
      ...vijayawadaVenues.map((v) => ({ label: `${v.name} · ${v.area}`, price: v.rentalFrom })),
    ],
    Decoration: [
      { label: "None", price: 0 },
      { label: "Minimal Modern", price: 35000 },
      { label: "Signature Florals & Mandap", price: 95000 },
      { label: "Bespoke Stage Architecture", price: 200000 },
      { label: "Themed Set Design", price: 140000 },
    ],
    Catering: [
      { label: "None", price: 0 },
      { label: "Standard Buffet (Veg)", price: 60000 },
      { label: "Multi-cuisine Live Counters", price: 140000 },
      { label: "Premium Plated Dining", price: 220000 },
      { label: "Chef's Signature Tasting", price: 320000 },
    ],
    Photography: [
      { label: "None", price: 0 },
      { label: "Photo Only", price: 35000 },
      { label: "Photo + Cinematic Video", price: 85000 },
      { label: "Cinematic Film + Drone", price: 150000 },
      { label: "Editorial + Multi-day Coverage", price: 250000 },
    ],
    Entertainment: [
      { label: "None", price: 0 },
      { label: "DJ + Lighting", price: 40000 },
      { label: "Live Band", price: 90000 },
      { label: "Choreographers & Dancers", price: 75000 },
      { label: "Celebrity Artist Liaison", price: 350000 },
    ],
    Hospitality: [
      { label: "None", price: 0 },
      { label: "Guest Reception Desk", price: 25000 },
      { label: "VIP Concierge", price: 80000 },
      { label: "Travel + Stay Coordination", price: 150000 },
      { label: "Full Guest Management", price: 250000 },
    ],
    Review: [],
  };

  const subtotal =
    (optionMap["Event Type"].find((o) => o.label === config.type)?.price ?? 0) +
    (optionMap.Guests.find((o) => o.label === String(config.guests))?.price ?? config.guests * 800) +
    (optionMap.Venue.find((o) => o.label === config.venue)?.price ?? 0) +
    (optionMap.Decoration.find((o) => o.label === config.decoration)?.price ?? 0) +
    (optionMap.Catering.find((o) => o.label === config.catering)?.price ?? 0) +
    (optionMap.Photography.find((o) => o.label === config.photography)?.price ?? 0) +
    (optionMap.Entertainment.find((o) => o.label === config.entertainment)?.price ?? 0) +
    (optionMap.Hospitality.find((o) => o.label === config.hospitality)?.price ?? 0);

  const stepIndex = builderSteps.indexOf(step);

  return (
    <section className="mx-auto mt-32 max-w-6xl px-6">
      <SectionTitle eyebrow="Design Studio" title={<>Build your event, <em className="italic text-gradient">your way</em></>} sub="A live planner with transparent pricing. Switch to curated plans anytime." />
      <div className="mx-auto mt-10 flex justify-center">
        <div className="inline-flex rounded-full glass p-1 shadow-soft">
          {(["custom", "plans"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "relative rounded-full px-5 py-2 text-sm font-medium transition-colors",
                mode === m ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground",
              )}
            >
              {mode === m && (
                <motion.span layoutId="seg" className="absolute inset-0 rounded-full bg-gradient-hero shadow-soft" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
              )}
              <span className="relative capitalize">{m === "custom" ? "Custom Event" : "Plans"}</span>
            </button>
          ))}
        </div>
      </div>

      {mode === "custom" ? (
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant md:p-8">
            <div className="flex flex-wrap gap-2">
              {builderSteps.map((s, i) => (
                <button key={s} onClick={() => setStep(s)} className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  s === step ? "bg-foreground text-background" : i < stepIndex ? "bg-primary-tint text-primary-deep" : "bg-muted text-muted-foreground hover:bg-accent",
                )}>
                  {i < stepIndex && <Check className="mr-1 inline h-3 w-3" />}
                  {s}
                </button>
              ))}
            </div>
            <div className="mt-8 min-h-[260px]">
              <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h3 className="font-display text-2xl">{step}</h3>
                {step === "Review" ? (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {Object.entries(config).map(([k, v]) => (
                      <div key={k} className="rounded-2xl bg-primary-wash p-4">
                        <div className="text-xs uppercase tracking-wider text-muted-foreground">{k}</div>
                        <div className="mt-1 font-medium">{String(v)}</div>
                      </div>
                    ))}
                  </div>
                ) : step === "Guests" ? (
                  <div className="mt-6">
                    <input type="range" min={20} max={500} step={10} value={config.guests} onChange={(e) => setConfig({ ...config, guests: Number(e.target.value) })} className="w-full accent-[color:var(--primary)]" />
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-display text-4xl">{config.guests}</span>
                      <span className="text-sm text-muted-foreground">guests</span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {optionMap[step].map((o) => {
                      const key =
                        step === "Event Type" ? "type" :
                        step === "Venue" ? "venue" :
                        step === "Decoration" ? "decoration" :
                        step === "Catering" ? "catering" :
                        step === "Photography" ? "photography" :
                        step === "Entertainment" ? "entertainment" :
                        "hospitality";
                      const selected = (config as any)[key] === o.label;
                      return (
                        <button
                          key={o.label}
                          onClick={() => setConfig({ ...config, [key]: o.label })}
                          className={cn(
                            "group flex items-center justify-between rounded-2xl border p-4 text-left transition-all",
                            selected ? "border-primary bg-primary-wash shadow-soft" : "border-border hover:border-primary/40 hover:bg-primary-wash/40",
                          )}
                        >
                          <div>
                            <div className="font-medium">{o.label}</div>
                            <div className="text-xs text-muted-foreground">+ {formatINR(o.price)}</div>
                          </div>
                          <div className={cn("grid h-6 w-6 place-items-center rounded-full border transition-colors", selected ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
                            {selected && <Check className="h-3.5 w-3.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <button onClick={() => setStep(builderSteps[Math.max(0, stepIndex - 1)])} className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground" disabled={stepIndex === 0}>← Back</button>
              <button onClick={() => setStep(builderSteps[Math.min(builderSteps.length - 1, stepIndex + 1)])} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:scale-105">
                {stepIndex === builderSteps.length - 1 ? "Submit Inquiry" : "Continue"} <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <motion.aside layout className="rounded-3xl bg-gradient-hero p-6 text-primary-foreground shadow-glow md:p-8">
            <div className="text-xs uppercase tracking-[0.2em] opacity-80">Live estimate</div>
            <motion.div key={subtotal} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 font-display text-5xl font-light">
              {formatINR(subtotal)}
            </motion.div>
            <div className="mt-1 text-sm opacity-80">indicative · GST extra · venue rentals billed at-cost</div>
            <div className="mt-6 rounded-2xl bg-white/10 p-4 backdrop-blur">
              <label className="flex items-center gap-2 text-xs uppercase tracking-wider opacity-90">
                <CalendarDays className="h-3.5 w-3.5" /> Event date
              </label>
              <input
                type="date"
                value={eventDate}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setEventDate(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2.5 text-sm text-white placeholder-white/60 outline-none focus:border-white/60 [color-scheme:dark]"
              />
            </div>
            <div className="mt-8 space-y-3 text-sm">
              {Object.entries(config).map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-white/15 pb-2 last:border-0">
                  <span className="capitalize opacity-80">{k}</span>
                  <span className="font-medium">{String(v)}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                if (!eventDate) {
                  alert("Please select an event date to continue.");
                  return;
                }
                setBookingOpen(true);
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-foreground transition-transform hover:scale-[1.03]"
            >
              Book this event <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/contact" className="mt-2 flex items-center justify-center gap-2 rounded-full border border-white/30 py-2.5 text-xs font-medium text-white hover:bg-white/10">
              Or reserve a free consultation
            </Link>
          </motion.aside>
        </div>
      ) : (
        <PlanCards />
      )}
      <BookingDialog
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        title="Book your event"
        prefill={{
          type: config.type,
          date: eventDate,
          venue: config.venue,
          guests: config.guests,
          amount: subtotal,
          notes: `Decoration: ${config.decoration}\nCatering: ${config.catering}\nPhotography: ${config.photography}\nEntertainment: ${config.entertainment}\nHospitality: ${config.hospitality}`,
        }}
      />
    </section>
  );
}

function PlanCards() {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {plans.map((p, i) => (
        <motion.div
          key={p.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          whileHover={{ scale: 1.03 }}
          className={cn(
            "relative flex flex-col rounded-3xl border p-8 shadow-soft transition-shadow hover:shadow-elegant",
            p.highlight ? "border-transparent bg-foreground text-background" : "border-border bg-card",
          )}
        >
          {p.highlight && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-hero px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground shadow-glow">
              Most chosen
            </span>
          )}
          <div className="font-display text-2xl">{p.name}</div>
          <div className="mt-1 text-sm opacity-70">{p.tagline}</div>
          <div className="mt-6 flex items-baseline gap-1">
            <span className="font-display text-5xl font-light">{formatINR(p.price)}</span>
            <span className="text-sm opacity-60">/event</span>
          </div>
          <ul className="mt-6 flex-1 space-y-3 text-sm">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check className={cn("mt-0.5 h-4 w-4 shrink-0", p.highlight ? "text-primary-tint" : "text-primary")} />
                <span className="opacity-90">{f}</span>
              </li>
            ))}
          </ul>
          <Link to="/contact" className={cn(
            "mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.04]",
            p.highlight ? "bg-white text-foreground" : "bg-foreground text-background",
          )}>
            Choose {p.name} <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

function Categories() {
  return (
    <section className="mx-auto mt-32 max-w-6xl px-6">
      <SectionTitle eyebrow="Experiences" title={<>For every <em className="italic text-gradient">milestone</em></>} sub="A discipline for each occasion. Curated by stylists, produced by veterans." />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            whileHover={{ scale: 1.03 }}
            className="group relative h-[420px] overflow-hidden rounded-3xl shadow-soft"
          >
            <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl glass-dark p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-xl">{c.name}</h3>
                  <p className="mt-0.5 text-xs opacity-80">{c.tagline}</p>
                </div>
                <span className="text-xs opacity-80">from {formatINR(c.startingPrice)}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section className="mx-auto mt-32 max-w-6xl px-6">
      <SectionTitle eyebrow="Packages" title={<>Three plans. <em className="italic text-gradient">One promise.</em></>} sub="Transparent pricing — every plan includes a creative director." />
      <PlanCards />
    </section>
  );
}

function Gallery() {
  const images = [g1, g2, g3, g4, g5, g6];
  return (
    <section className="mx-auto mt-32 max-w-6xl px-6">
      <SectionTitle eyebrow="Gallery" title={<>A record of <em className="italic text-gradient">extraordinary nights</em></>} />
      <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {images.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            whileHover={{ scale: 1.02 }}
            className="w-full break-inside-avoid rounded-3xl object-cover shadow-soft"
          />
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  return (
    <section className="mx-auto mt-32 max-w-6xl px-6">
      <SectionTitle eyebrow="Said about us" title={<>Words from <em className="italic text-gradient">our hosts</em></>} />
      <div className="relative mt-12 overflow-hidden rounded-[2rem] bg-foreground p-8 text-background shadow-elegant md:p-14">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          <div className="flex gap-1 text-primary-tint">
            {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
          </div>
          <motion.blockquote key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-6 font-display text-2xl font-light leading-snug md:text-4xl">
            "{testimonials[i].quote}"
          </motion.blockquote>
          <div className="mt-8 flex items-center justify-between">
            <div>
              <div className="font-medium">{testimonials[i].name}</div>
              <div className="text-sm opacity-70">{testimonials[i].role}</div>
            </div>
            <div className="flex gap-2">
              {testimonials.map((_, k) => (
                <button key={k} onClick={() => setI(k)} className={cn("h-1.5 rounded-full transition-all", k === i ? "w-8 bg-primary" : "w-4 bg-white/30")} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto mt-32 max-w-6xl px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-hero p-12 text-center text-primary-foreground shadow-glow md:p-20">
        <div className="absolute inset-0 bg-gradient-glow opacity-60" />
        <div className="relative">
          <h2 className="font-display text-4xl font-light tracking-tight md:text-6xl">Book your free consultation</h2>
          <p className="mx-auto mt-4 max-w-xl text-base opacity-90">A 30-minute conversation with a Velora creative director. No pressure, no obligation — just possibilities.</p>
          <Link to="/auth" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-foreground transition-transform hover:scale-105">
            Start Planning <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
