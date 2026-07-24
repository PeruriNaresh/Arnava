import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { categories, formatINR } from "@/lib/velora-data";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Event Categories — Velora Events" },
      { name: "description", content: "Explore weddings, corporate events, birthdays, anniversaries and more — produced by Velora." },
    ],
  }),
  component: Categories,
});

function Categories() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-deep">Experiences</span>
        <h1 className="mt-3 font-display text-5xl font-light tracking-tight md:text-7xl">A discipline for every occasion.</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">From private dinners to flagship galas — choose a category and we'll tailor the rest.</p>
      </section>
      <section className="mx-auto mt-14 max-w-6xl space-y-4 px-6">
        {categories.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
          >
            <Link to="/categories/$slug" params={{ slug: c.slug }} className="group grid items-center gap-6 overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-soft transition-shadow hover:shadow-elegant md:grid-cols-[280px_1fr_auto] md:p-4">
              <div className="h-44 overflow-hidden rounded-2xl md:h-32">
                <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="min-w-0 px-2">
                <div className="flex items-baseline gap-3">
                  <h2 className="font-display text-2xl">{c.name}</h2>
                  <span className="text-xs text-muted-foreground">from {formatINR(c.startingPrice)}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
              </div>
              <div className="mr-3 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform group-hover:scale-110">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </Link>
          </motion.div>
        ))}
      </section>
    </SiteLayout>
  );
}