"use client";

import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { stackRows } from "@/lib/content";
import { Eyebrow } from "@/components/site/motion";

/** Two counter-running marquees that skew with scroll velocity. */
export default function Stack() {
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  const skew = useTransform(v, [-3000, 0, 3000], [-10, 0, 10], { clamp: true });

  return (
    <section className="overflow-hidden py-24 md:py-36">
      <div className="px-5 md:px-10">
        <Eyebrow index="03" label="Toolbox" />
      </div>
      <motion.div style={{ skewX: skew }} className="mt-14 space-y-2 md:space-y-4">
        {stackRows.map((row, r) => (
          <div key={r} className="flex overflow-hidden">
            <div className={`marquee ${r % 2 ? "reverse" : ""}`} style={{ "--speed": `${45 + r * 10}s` } as React.CSSProperties}>
              {[...row, ...row].map((item, i) => (
                <span
                  key={i}
                  className={`group flex items-center whitespace-nowrap px-4 font-display text-[16vw] uppercase leading-none md:px-8 md:text-[8vw] ${
                    i % 2 ? "outline-text" : "text-foreground"
                  }`}
                >
                  <span className="transition-colors duration-300 group-hover:text-accent">{item}</span>
                  <span className="ml-8 inline-block h-[0.12em] w-[0.12em] rotate-45 bg-accent md:ml-16" />
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
