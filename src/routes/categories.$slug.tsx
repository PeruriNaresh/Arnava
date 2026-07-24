import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { categories, formatINR } from "@/lib/velora-data";

export const Route = createFileRoute("/categories/$slug")({
  head: ({ params }) => {
    const c = categories.find((x) => x.slug === params.slug);
    return {
      meta: [
        { title: `${c?.name ?? "Event"} — Velora Events` },
        { name: "description", content: c?.description ?? "Velora event experience." },
        { property: "og:image", content: c?.image },
      ],
    };
  },
  loader: ({ params }) => {
    const c = categories.find((x) => x.slug === params.slug);
    if (!c) throw notFound();
    return c;
  },
  component: Detail,
  notFoundComponent: () => (
    <SiteLayout><div className="mx-auto max-w-4xl px-6 py-24 text-center"><h1 className="font-display text-4xl">Category not found</h1></div></SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout><div className="mx-auto max-w-4xl px-6 py-24 text-center"><h1 className="font-display text-4xl">Something went wrong</h1><p className="mt-2 text-muted-foreground">{error.message}</p></div></SiteLayout>
  ),
});

function Detail() {
  const c = Route.useLoaderData();
  const inclusions = [
    "Dedicated event producer",
    "Venue scouting & contracts",
    "Signature styling & florals",
    "Catering & beverage curation",
    "Photography & cinematography",
    "Day-of orchestration",
  ];
  return (
    <SiteLayout>
      <section className="relative -mt-24 h-[70vh] min-h-[480px] overflow-hidden">
        <motion.img initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} src={c.image} alt={c.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70" />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-start justify-end px-6 pb-16 text-white">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] opacity-90">{c.tagline}</span>
          <h1 className="mt-2 font-display text-5xl font-light tracking-tight md:text-7xl">{c.name}</h1>
        </div>
      </section>
      <section className="mx-auto mt-16 grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="font-display text-3xl">The Velora approach</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{c.description}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Every {c.name.toLowerCase().slice(0, -1)} we produce begins with a quiet conversation. We listen for the moments you want to remember — then we engineer everything around them. The result is a celebration that feels effortless because every detail was relentlessly considered.</p>
          <h3 className="mt-12 font-display text-2xl">What's included</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {inclusions.map((i) => (
              <li key={i} className="flex items-start gap-2 rounded-2xl bg-primary-wash p-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm">{i}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="h-fit rounded-3xl border border-border bg-card p-8 shadow-elegant">
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Starting at</div>
          <div className="mt-2 font-display text-5xl font-light">{formatINR(c.startingPrice)}</div>
          <p className="mt-2 text-sm text-muted-foreground">Inclusive of design, production, and on-site coordination.</p>
          <Link to="/contact" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-hero py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]">
            Plan this event <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/pricing" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-muted py-3 text-sm font-medium hover:bg-accent">View plans</Link>
        </aside>
      </section>
    </SiteLayout>
  );
}