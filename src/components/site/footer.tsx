"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { profile, socials } from "@/lib/content";
import { Clock, Magnetic, Roll, SplitReveal } from "./motion";
import { TLink } from "./transition";

export default function Footer({ cta = true }: { cta?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line">
      <motion.div style={{ y }} className="px-5 pb-8 pt-24 md:px-10 md:pt-36">
        {cta && (
          <div className="mb-24 flex flex-col items-start justify-between gap-12 md:mb-36 md:flex-row md:items-end">
            <h2 className="font-display text-[17vw] uppercase leading-[0.85] md:text-[11vw]">
              <SplitReveal text="Got an" />
              <br />
              <SplitReveal text="idea?" className="text-accent" delay={0.15} />
            </h2>
            <Magnetic strength={0.5}>
              <TLink
                href="/contact"
                data-cursor="Talk"
                className="group relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border border-line md:h-56 md:w-56"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="relative font-mono text-xs uppercase tracking-[0.25em] transition-colors duration-500 group-hover:text-black">
                  Let&apos;s talk →
                </span>
              </TLink>
            </Magnetic>
          </div>
        )}

        <div className="grid gap-10 font-mono text-xs uppercase tracking-[0.2em] text-muted md:grid-cols-4">
          <div className="space-y-3">
            <p className="text-foreground/40">Email</p>
            <button onClick={copy} className="roll-host text-left normal-case tracking-normal text-foreground" data-cursor={copied ? "Copied" : "Copy"}>
              <Roll text={copied ? "Copied to clipboard ✓" : profile.email} className="text-base md:text-lg" />
            </button>
          </div>
          <div className="space-y-3">
            <p className="text-foreground/40">Socials</p>
            <ul className="space-y-1">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="roll-host text-foreground">
                    <Roll text={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-foreground/40">Local time</p>
            <p className="text-foreground">
              <Clock />
            </p>
            <p>{profile.location}</p>
          </div>
          <div className="space-y-3 md:text-right">
            <p className="text-foreground/40">Version</p>
            <p className="text-foreground">© {new Date().getFullYear()} {profile.name}</p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="roll-host text-foreground">
              <Roll text="Back to top ↑" />
            </button>
          </div>
        </div>

        <div className="mt-20 select-none overflow-hidden">
          <p className="outline-text whitespace-nowrap text-center font-display text-[23vw] uppercase leading-[0.8]">
            Dharunkumar
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
