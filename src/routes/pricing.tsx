import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { plans, formatINR } from "@/lib/velora-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Plans & Pricing — Velora Events" },
      { name: "description", content: "Silver, Gold, and Platinum packages. Transparent pricing with a creative director on every plan." },
    ],
  }),
  component: Pricing,
});

function Pricing() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-deep">Plans</span>
        <h1 className="mt-3 font-display text-5xl font-light tracking-tight md:text-7xl">Designed to <em className="italic text-gradient">scale with you</em>.</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Choose a starting point. We tailor everything else.</p>
      </section>
      <section className="mx-auto mt-16 grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className={cn("relative flex flex-col rounded-3xl border p-8 shadow-soft", p.highlight ? "border-transparent bg-foreground text-background" : "border-border bg-card")}
          >
            {p.highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-hero px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground shadow-glow">Most chosen</span>}
            <div className="font-display text-2xl">{p.name}</div>
            <div className="mt-1 text-sm opacity-70">{p.tagline}</div>
            <div className="mt-6 flex items-baseline gap-1"><span className="font-display text-5xl font-light">{formatINR(p.price)}</span><span className="text-sm opacity-60">/event</span></div>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2"><Check className={cn("mt-0.5 h-4 w-4 shrink-0", p.highlight ? "text-primary-tint" : "text-primary")} /><span className="opacity-90">{f}</span></li>
              ))}
            </ul>
            <Link to="/contact" className={cn("mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.04]", p.highlight ? "bg-white text-foreground" : "bg-foreground text-background")}>Choose {p.name} <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
        ))}
      </section>
      <section className="mx-auto mt-24 max-w-4xl px-6">
        <h2 className="font-display text-3xl">Frequently asked</h2>
        <div className="mt-8 divide-y divide-border rounded-3xl border border-border bg-card">
          {[
            { q: "How early should I book?", a: "Most clients book 6–9 months ahead. Weddings and large galas typically secure 9–12 months out." },
            { q: "Do plans include venues?", a: "We include venue scouting and contract negotiation. Venue cost is billed at-cost with full transparency." },
            { q: "Can I customise a plan?", a: "Always. Plans are a starting point — your producer will tailor every line item to your vision." },
            { q: "Do you travel?", a: "Yes. Velora produces events in 12 cities with destination capability worldwide." },
          ].map((f) => (
            <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between font-medium">{f.q}<span className="text-muted-foreground transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}