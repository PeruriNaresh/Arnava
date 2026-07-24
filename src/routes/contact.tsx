import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Mail, Phone, Send, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { vijayawadaVenues, categories, formatINR } from "@/lib/velora-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Velora Events" },
      { name: "description", content: "Book a free consultation with a Velora creative director." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [venue, setVenue] = useState(vijayawadaVenues[0].id);
  const [eventType, setEventType] = useState(categories[0].slug);
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-deep">Contact</span>
        <h1 className="mt-3 font-display text-5xl font-light tracking-tight md:text-7xl">Tell us about the event you're imagining.</h1>
      </section>
      <section className="mx-auto mt-14 grid max-w-6xl gap-8 px-6 lg:grid-cols-[1fr_400px]">
        <motion.form
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-3xl border border-border bg-card p-8 shadow-elegant md:p-10"
        >
          {sent ? (
            <div className="grid place-items-center gap-3 py-16 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-primary-tint text-primary-deep"><Check className="h-6 w-6" /></div>
              <h3 className="font-display text-2xl">Inquiry received.</h3>
              <p className="max-w-sm text-sm text-muted-foreground">A creative director will reach out within one business day to schedule your consultation.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" placeholder="Jane Doe" />
              <Field label="Phone (WhatsApp)" type="tel" placeholder="+91 98765 43210" />
              <Field label="Email" type="email" placeholder="you@example.com" />
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Event type</label>
                <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary">
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Preferred venue · Vijayawada</label>
                <select value={venue} onChange={(e) => setVenue(e.target.value)} className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary">
                  {vijayawadaVenues.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} — {v.area} · {v.capacity} · from {formatINR(v.rentalFrom)}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-muted-foreground">Not sure? Pick "Outdoor / Destination" and our planner will shortlist halls for you.</p>
              </div>
              <Field label="Estimated guests" type="number" placeholder="200" />
              <Field label="Preferred date" type="date" />
              <Field label="Indicative budget (₹)" type="number" placeholder="500000" className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Vision</label>
                <textarea rows={5} placeholder="Tell us about the feeling you want guests to leave with, traditions to include, food preferences (veg / non-veg / Jain), entertainment ideas…" className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" />
              </div>
              <button className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-hero px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]">
                Send inquiry <Send className="h-4 w-4" />
              </button>
            </div>
          )}
        </motion.form>
        <aside className="space-y-4">
          {[
            { Icon: Mail, label: "Email", value: "hello@veloraevents.in" },
            { Icon: Phone, label: "Call / WhatsApp", value: "+91 88855 52388" },
            { Icon: MapPin, label: "Studio", value: "M.G. Road, Benz Circle, Vijayawada 520010" },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-primary-wash text-primary-deep"><Icon className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
                <div className="font-medium">{value}</div>
              </div>
            </div>
          ))}
          <div className="rounded-3xl bg-gradient-hero p-6 text-primary-foreground shadow-glow">
            <h3 className="font-display text-xl">Free 30-minute consultation</h3>
            <p className="mt-2 text-sm opacity-90">No pressure, no obligation. Just a conversation with a senior producer.</p>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}

function Field({ label, className = "", ...props }: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input {...props} className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" />
    </div>
  );
}