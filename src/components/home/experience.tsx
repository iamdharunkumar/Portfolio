"use client";

import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import { experience, type Job } from "@/lib/content";
import { Eyebrow, Reveal } from "@/components/site/motion";

function JobCard({ job, index }: { job: Job; index: number }) {
  return (
    <article
      data-cursor={job.current ? "Now" : undefined}
      className="group relative flex w-full shrink-0 flex-col justify-between border-line md:h-[72vh] md:w-[min(78vw,760px)] md:border-l md:px-12"
    >
      <div>
        <div className="flex items-start justify-between gap-6">
          <span className="outline-text font-display text-[28vw] leading-[0.8] transition-colors duration-700 group-hover:text-accent/90 md:text-[11rem]">
            0{index + 1}
          </span>
          <div className="pt-2 text-right font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <p className="text-foreground">{job.period}</p>
            <p className="mt-1">{job.location}</p>
            {job.current && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-accent">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> Current
              </p>
            )}
          </div>
        </div>
        <h3 className="mt-6 font-display text-5xl uppercase leading-[0.9] md:text-7xl">{job.company}</h3>
        <p className="mt-3 text-lg text-accent">{job.role}</p>
        <p className="mt-5 max-w-xl text-foreground/70">{job.summary}</p>
      </div>

      <div className="mt-8">
        <ul className="space-y-3 text-sm text-foreground/85 md:text-[15px]">
          {job.points.map((p) => (
            <li key={p} className="flex gap-3">
              <span className="mt-2 h-px w-4 shrink-0 bg-accent" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {job.stack.map((s) => (
            <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted transition-colors hover:border-accent hover:text-accent">
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/** Desktop: vertical scroll drives a horizontal track. Mobile: a plain stack. */
export default function Experience() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      setDesktop(isDesktop);
      if (isDesktop && track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
      else setDistance(0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], [0, 1]);
  // The track leans into the direction of travel, harder the faster you scroll.
  const velocity = useSpring(useVelocity(x), { stiffness: 200, damping: 40 });
  const skew = useTransform(velocity, [-2500, 0, 2500], [5, 0, -5], { clamp: true });

  return (
    <section
      id="work"
      ref={section}
      className="relative"
      style={{ height: desktop ? `calc(100vh + ${distance}px)` : "auto" }}
    >
      <div className={desktop ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        <div className="px-5 md:px-10">
          <Eyebrow index="02" label="Experience — 2025 → Now" />
        </div>

        <motion.div
          ref={track}
          style={desktop ? { x, skewX: skew } : undefined}
          className="mt-10 flex flex-col gap-20 px-5 will-change-transform md:mt-12 md:w-max md:flex-row md:gap-0 md:px-10"
        >
          <div className="flex shrink-0 flex-col justify-end md:h-[72vh] md:w-[38vw] md:pr-12">
            <Reveal>
              <h2 className="font-display text-[20vw] uppercase leading-[0.82] md:text-[9vw]">
                Where
                <br />
                I&apos;ve <span className="text-accent">shipped</span>
              </h2>
            </Reveal>
            <p className="mt-8 max-w-sm text-foreground/60">
              Three teams, three very different stacks. Keep scrolling — the timeline moves sideways.
            </p>
          </div>
          {experience.map((job, i) => (
            <JobCard key={job.company} job={job} index={i} />
          ))}
          <div className="hidden w-[20vw] shrink-0 md:block" />
        </motion.div>

        {desktop && (
          <div className="mx-10 mt-10 h-px bg-line">
            <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-accent" />
          </div>
        )}
      </div>
    </section>
  );
}
