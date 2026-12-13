"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, profile, socials } from "@/lib/content";
import { Clock, EASE, Roll } from "./motion";
import { TLink } from "./transition";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="nav-blend fixed inset-x-0 top-0 z-[80] flex items-center justify-between px-5 py-5 text-white mix-blend-difference md:px-10 md:py-7">
        <TLink href="/" className="font-display text-2xl tracking-wide" data-cursor="Home">
          DK<sup className="ml-0.5 align-super font-sans text-[10px]">©</sup>
        </TLink>

        <div className="hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] lg:flex">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#cbf65e]" />
          <span>@ {profile.company}</span>
          <span className="opacity-40">/</span>
          <Clock />
        </div>

        <nav className="hidden gap-8 md:flex">
          {navLinks.map((l) => (
            <TLink key={l.href} href={l.href} className="roll-host flex items-center gap-2 text-sm uppercase tracking-[0.15em]">
              <span
                className="h-1 w-1 rounded-full bg-white transition-transform duration-500"
                style={{ transform: `scale(${pathname === l.href ? 1 : 0})` }}
              />
              <Roll text={l.label} />
            </TLink>
          ))}
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className="font-mono text-xs uppercase tracking-[0.25em] md:hidden"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0b0b0a] px-5 pb-8 pt-28 md:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.07 }}
                  >
                    <TLink
                      href={l.href}
                      className={`flex items-baseline gap-4 font-display text-[18vw] uppercase leading-[0.95] ${
                        pathname === l.href ? "text-accent" : "text-foreground"
                      }`}
                    >
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                      {l.label}
                    </TLink>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
