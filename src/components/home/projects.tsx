"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/lib/content";
import { Eyebrow, Reveal } from "@/components/site/motion";

/** Index list. Hovering a row floats a generative preview card that follows the cursor. */
export default function Projects() {
  const area = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 150, damping: 18, mass: 0.5 });
  const rotate = useSpring(0, { stiffness: 120, damping: 12 });
  const last = useRef(0);

  const move = (e: React.MouseEvent) => {
    const r = area.current!.getBoundingClientRect();
    const nx = e.clientX - r.left;
    rotate.set(Math.max(-12, Math.min(12, (nx - last.current) * 0.6)));
    last.current = nx;
    x.set(nx);
    y.set(e.clientY - r.top);
  };

  return (
    <section className="px-5 py-24 md:px-10 md:py-36">
      <Eyebrow index="04" label="Selected builds" />

      <div ref={area} className="relative mt-14" onMouseMove={move} onMouseLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06} y={30}>
            <div
              onMouseEnter={() => setActive(i)}
              data-cursor="View"
              className="group relative grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-3 border-t border-line py-8 md:grid-cols-[80px_1fr_220px_80px] md:py-10"
            >
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <h3 className="font-display text-[11vw] uppercase leading-[0.9] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:text-accent md:text-[6vw] md:group-hover:translate-x-8">
                {p.name}
              </h3>
              <p className="col-span-2 font-mono text-xs uppercase tracking-[0.2em] text-muted md:col-span-1">{p.kind}</p>
              <p className="hidden font-mono text-xs text-muted md:block md:text-right">{p.year}</p>
              <p className="col-span-2 max-w-xl text-sm text-foreground/60 md:hidden">{p.blurb}</p>
            </div>
          </Reveal>
        ))}
        <div className="border-t border-line" />

        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              style={{ x: sx, y: sy, rotate }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
            >
              <div className="-translate-x-1/2 -translate-y-1/2">
                <ProjectCard index={active} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ProjectCard({ index }: { index: number }) {
  const p = projects[index];
  return (
    <div className="relative h-[300px] w-[400px] overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e0d] shadow-2xl">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={p.name}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-0 flex flex-col justify-between p-6"
          style={{
            background: `radial-gradient(120% 90% at 20% 0%, hsl(${p.hue} 85% 55% / 0.45), transparent 60%), radial-gradient(90% 80% at 100% 100%, hsl(${(p.hue + 60) % 360} 80% 50% / 0.35), transparent 60%), #0e0e0d`,
          }}
        >
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
            <span>{p.kind}</span>
            <span>{p.year}</span>
          </div>
          <div>
            <p className="font-display text-4xl uppercase leading-none text-white">{p.metric}</p>
            <p className="mt-3 text-sm leading-snug text-white/75">{p.blurb}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-white/80">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
