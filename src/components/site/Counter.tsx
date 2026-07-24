import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.floor(v).toLocaleString());
  useEffect(() => {
    if (inView) animate(count, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
  }, [inView, to, count]);
  return (
    <span ref={ref} className="font-display text-5xl font-semibold tracking-tight md:text-6xl">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}