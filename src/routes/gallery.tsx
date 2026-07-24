import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/site/SiteLayout";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import hero from "@/assets/hero-wedding.jpg";
import b from "@/assets/cat-birthday.jpg";
import c from "@/assets/cat-corporate.jpg";
import a from "@/assets/cat-anniversary.jpg";
import h from "@/assets/cat-house.jpg";
import e from "@/assets/cat-engagement.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Velora Events" },
      { name: "description", content: "A visual record of the celebrations we've produced." },
      { property: "og:image", content: hero },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const images = [g1, g3, g6, hero, g4, b, g2, c, a, g5, h, e];
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-deep">Archive</span>
        <h1 className="mt-3 font-display text-5xl font-light tracking-tight md:text-7xl">A record of <em className="italic text-gradient">extraordinary nights</em></h1>
      </section>
      <section className="mx-auto mt-12 max-w-6xl columns-1 gap-5 px-6 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {images.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.06 }}
            whileHover={{ scale: 1.02 }}
            className="w-full break-inside-avoid rounded-3xl object-cover shadow-soft"
          />
        ))}
      </section>
    </SiteLayout>
  );
}