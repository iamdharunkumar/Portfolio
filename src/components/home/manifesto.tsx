"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { manifesto, stats } from "@/lib/content";
import { Eyebrow, Reveal } from "@/components/site/motion";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  const highlight = /Kotlin|AWS|secure,|resilient|excellent\./.test(word);
  return (
    <motion.span style={{ opacity, y }} className={`mr-[0.25em] inline-block ${highlight ? "text-accent italic" : ""}`}>
      {word}
    </motion.span>
  );
}

/** Words light up one by one as the paragraph is scrolled through. */
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = manifesto.split(" ");

  return (
    <section id="about" className="px-5 py-28 md:px-10 md:py-44">
      <Eyebrow index="01" label="Manifesto" />
      <p ref={ref} className="mt-14 max-w-[22ch] text-[9vw] font-light leading-[1.05] tracking-[-0.02em] md:max-w-[28ch] md:text-[4.6vw]">
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>

      <div className="mt-24 grid grid-cols-2 border-t border-line md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="border-b border-line py-8 pr-4 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
            <p className="font-display text-6xl text-foreground md:text-7xl">{s.value}</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
