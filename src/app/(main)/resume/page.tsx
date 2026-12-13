"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { achievements, education, experience, profile, projects, stackGroups } from "@/lib/content";
import { Magnetic, Reveal, SplitReveal } from "@/components/site/motion";
import Footer from "@/components/site/footer";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-8 border-t border-line py-16 md:grid-cols-[260px_1fr] md:py-20">
      <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-muted md:sticky md:top-28 md:self-start">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function ResumePage() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <div className="px-5 pt-36 md:px-10 md:pt-44">
        <div className="flex flex-col justify-between gap-10 pb-20 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">( Résumé — updated Dec 2026 )</p>
            <h1 className="mt-6 font-display text-[19vw] uppercase leading-[0.82] md:text-[12vw]">
              <SplitReveal text="The short" />
              <br />
              <SplitReveal text="version" className="text-accent" delay={0.2} />
            </h1>
          </div>
          <Magnetic strength={0.4}>
            <a
              href={profile.resume}
              download="Dharun-Resume.pdf"
              data-cursor="PDF"
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-line px-8 py-5 font-mono text-xs uppercase tracking-[0.25em]"
            >
              <span className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
              <span className="relative transition-colors duration-500 group-hover:text-black">Download PDF ↓</span>
            </a>
          </Magnetic>
        </div>

        <Row label="Experience">
          <div>
            {experience.map((job, i) => {
              const isOpen = open === i;
              return (
                <div key={job.company} className="border-b border-line">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    data-cursor={isOpen ? "Close" : "Open"}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <div>
                      <p className="font-display text-4xl uppercase leading-none transition-colors group-hover:text-accent md:text-6xl">
                        {job.company}
                      </p>
                      <p className="mt-3 text-foreground/70">
                        {job.role} · <span className="text-muted">{job.location}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-muted md:block">{job.period}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="text-3xl font-extralight text-accent"
                      >
                        +
                      </motion.span>
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-10">
                          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:hidden">{job.period}</p>
                          <ul className="mt-4 space-y-3 text-foreground/80">
                            {job.points.map((p) => (
                              <li key={p} className="flex gap-3">
                                <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                                {p}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{job.stack.join(" · ")}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Row>

        <Row label="Projects">
          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06} className="bg-background p-6 md:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{p.kind}</p>
                <p className="mt-4 font-display text-3xl uppercase">{p.name}</p>
                <p className="mt-3 text-foreground/65">{p.blurb}</p>
                <p className="mt-5 text-foreground">{p.metric}</p>
              </Reveal>
            ))}
          </div>
        </Row>

        <Row label="Skills">
          <div className="space-y-6">
            {stackGroups.map((g) => (
              <Reveal key={g.title} className="flex flex-col gap-2 md:flex-row md:gap-10">
                <p className="w-40 shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-muted">{g.title}</p>
                <p className="text-lg text-foreground/85">{g.items.join(", ")}</p>
              </Reveal>
            ))}
          </div>
        </Row>

        <Row label="Education">
          <Reveal>
            <p className="font-display text-4xl uppercase md:text-5xl">{education.degree}</p>
            <p className="mt-3 text-foreground/70">{education.school}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {education.period} · GPA {education.gpa}
            </p>
          </Reveal>
        </Row>

        <Row label="Achievements">
          <ul className="space-y-6">
            {achievements.map((a) => (
              <Reveal key={a.title}>
                <li>
                  <p className="text-xl">{a.title}</p>
                  <p className="mt-1 text-foreground/60">{a.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Row>
      </div>
      <Footer />
    </>
  );
}
