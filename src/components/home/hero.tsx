"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/content";
import { EASE } from "@/components/site/motion";
import { usePageTransition } from "@/components/site/transition";
import ParticleName from "./particle-name";

const NAME_LINES = [profile.first, profile.last];
const ROLES = ["scalable APIs", "event-driven systems", "GraphQL services", "serverless pipelines", "things that don't break"];

/** Slot-machine word swap. */
function RoleTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom text-accent">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ROLES[i]}
          initial={{ y: "100%", filter: "blur(6px)" }}
          animate={{ y: "0%", filter: "blur(0px)" }}
          exit={{ y: "-100%", filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="inline-block whitespace-nowrap italic"
        >
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Pinned for an extra screen of scroll: the particle name assembles on load,
 * reacts to the pointer, and is blown apart as you scroll through.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const explode = useRef(0);
  const { ready } = usePageTransition();

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    explode.current = Math.min(1, Math.max(0, (v - 0.05) / 0.45));
  });
  const uiOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const uiY = useTransform(scrollYProgress, [0, 0.25], [0, -40]);
  const ringScale = useTransform(scrollYProgress, [0, 0.5], [0.6, 2.4]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.15, 0.5], [0, 0.5, 0]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={section} className="relative h-[200svh]">
      <h1 className="sr-only">
        {profile.name} — {profile.role} at {profile.company}
      </h1>
      <div className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden">
        {/* soft radial glow behind the name */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_55%,rgba(203,246,94,0.07),transparent_70%)]" />
        <motion.div
          style={{ scale: ringScale, opacity: ringOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/40"
        />

        <div className="absolute inset-0">
          <ParticleName lines={NAME_LINES} explode={explode} start={ready} />
        </div>

        <motion.div
          style={{ opacity: uiOpacity, y: uiY }}
          className="pointer-events-none absolute inset-0 flex flex-col justify-between px-5 pb-8 pt-24 md:px-10 md:pb-10 md:pt-28"
        >
          <div className="grid grid-cols-2 gap-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted md:grid-cols-3">
            <motion.p {...fade(0.8)}>( Portfolio ©{new Date().getFullYear()} )</motion.p>
            <motion.p {...fade(0.9)} className="hidden text-center md:block">
              {profile.role} — {profile.location.split(",")[0]}
            </motion.p>
            <motion.p {...fade(1)} className="text-right">
              <span className="hidden md:inline">Move · Click · Scroll</span>
              <span className="md:hidden">Tap · Scroll</span>
            </motion.p>
          </div>

          <div className="flex items-end justify-between gap-6">
            <motion.p {...fade(1.2)} className="max-w-xl text-xl font-light leading-snug text-foreground/85 md:text-3xl">
              Software engineer at {profile.company}.
              <br />I build <RoleTicker />
            </motion.p>
            <motion.div {...fade(1.4)} className="flex shrink-0 flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
              <span className="[writing-mode:vertical-rl]">Scroll</span>
              <span className="relative h-14 w-px overflow-hidden bg-line">
                <motion.span
                  className="absolute inset-x-0 top-0 h-1/2 bg-accent"
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
