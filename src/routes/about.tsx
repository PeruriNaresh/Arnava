import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Counter } from "@/components/site/Counter";
import { stats } from "@/lib/velora-data";
import hero from "@/assets/hero-wedding.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Velora Events" },
      { name: "description", content: "A studio of producers, stylists, and quiet perfectionists." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-deep">Studio</span>
        <h1 className="mt-3 font-display text-5xl font-light tracking-tight md:text-7xl">We build memories with the same care a tailor builds a suit.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">Velora is a small studio of producers, stylists, and quiet perfectionists. We believe celebration is a craft — and that craft deserves a certain restraint.</p>
      </section>
      <motion.img
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        src={hero}
        alt=""
        className="mx-auto mt-16 h-[60vh] w-full max-w-6xl rounded-[2rem] object-cover px-6 shadow-elegant"
      />
      <section className="mx-auto mt-20 grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Our practice</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">Founded in 2014, Velora has produced over 500 events across 12 cities. Our discipline is deliberate: a senior producer on every project, no junior handoffs, and a refusal to be everywhere at once.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">We take a limited number of events each year. It's the only way we know how to deliver the precision our clients expect.</p>
        </div>
        <div>
          <h2 className="font-display text-3xl">Our promise</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">A creative director from inquiry through encore. Transparent pricing. No hidden line items. Every supplier vetted, every contract negotiated on your behalf.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">If at any point we don't believe we're the right studio for your event, we'll say so — and recommend someone who is.</p>
        </div>
      </section>
      <section className="mx-auto mt-24 grid max-w-6xl grid-cols-1 gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-2 bg-primary-wash px-6 py-12 text-center">
            <Counter to={s.value} suffix={s.suffix} />
            <span className="text-sm font-medium text-muted-foreground">{s.label}</span>
          </div>
        ))}
      </section>
      <section className="mx-auto mt-24 max-w-4xl px-6 text-center">
        <h2 className="font-display text-4xl">Let's begin a conversation.</h2>
        <Link to="/contact" className="mt-6 inline-flex rounded-full bg-gradient-hero px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105">Book a consultation</Link>
      </section>
    </SiteLayout>
  );
}