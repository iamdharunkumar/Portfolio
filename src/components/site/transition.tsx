"use client";

import { motion, type Variants } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

type Phase = "intro" | "cover" | "reveal" | "idle";

const TransitionCtx = createContext<{ navigate: (href: string) => void; ready: boolean }>({
  navigate: () => {},
  ready: true,
});

export const usePageTransition = () => useContext(TransitionCtx);

const COLS = 6;
const EASE = [0.76, 0, 0.24, 1] as const;

const LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/resume": "Resume",
  "/contact": "Contact",
};

// Two stacked sets of columns: an accent set and a black set. On cover the accent
// set sweeps in first and the black set chases it; on reveal the order flips, so a
// sliver of accent flashes between pages.
const col = (lead: boolean): Variants => ({
  intro: { scaleY: 1, transition: { duration: 0 } },
  idle: { scaleY: 0, transition: { duration: 0 } },
  cover: (i: number) => ({
    scaleY: 1,
    transition: { duration: 0.7, ease: EASE, delay: i * 0.05 + (lead ? 0 : 0.1) },
  }),
  reveal: (i: number) => ({
    scaleY: 0,
    transition: { duration: 0.75, ease: EASE, delay: i * 0.05 + (lead ? 0.1 : 0) },
  }),
});
const accentCol = col(true);
const inkCol = col(false);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("intro");
  const [label, setLabel] = useState("");
  const [count, setCount] = useState(0);
  const [labelKey, setLabelKey] = useState(0);
  const pending = useRef<string | null>(null);
  const phaseRef = useRef<Phase>("intro");
  phaseRef.current = phase;

  // Intro counter 000 → 100, then lift the curtain.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 200 : 1700;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setPhase("reveal"), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // When the route actually changes under the curtain, reveal the new page.
  useEffect(() => {
    if (phaseRef.current === "cover" && pending.current) {
      pending.current = null;
      window.scrollTo(0, 0);
      const t = setTimeout(() => setPhase("reveal"), 120);
      return () => clearTimeout(t);
    }
  }, [pathname]);

  const navigate = useCallback(
    (href: string) => {
      if (phaseRef.current !== "idle") return;
      const path = href.split("#")[0] || "/";
      if (path === pathname) {
        const hash = href.split("#")[1];
        if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      router.prefetch(path);
      pending.current = href;
      setLabel(LABELS[path] ?? path.replace("/", ""));
      setLabelKey((k) => k + 1);
      setPhase("cover");
    },
    [pathname, router]
  );

  const onColDone = (definition: unknown) => {
    if (definition === "cover" && pending.current) router.push(pending.current);
    if (definition === "reveal") setPhase("idle");
  };

  const ready = phase === "reveal" || phase === "idle";

  return (
    <TransitionCtx.Provider value={{ navigate, ready }}>
      {children}

      <div
        aria-hidden
        className="fixed inset-0 z-[100] flex"
        style={{ pointerEvents: phase === "idle" ? "none" : "auto" }}
      >
        {Array.from({ length: COLS }).map((_, i) => (
          <div key={i} className="relative h-full flex-1">
            <motion.div
              custom={i}
              variants={accentCol}
              initial="intro"
              animate={phase}
              onAnimationComplete={i === COLS - 1 ? onColDone : undefined}
              className="absolute inset-0 bg-accent"
              style={{ transformOrigin: phase === "cover" ? "bottom" : "top" }}
            />
            <motion.div
              custom={i}
              variants={inkCol}
              initial="intro"
              animate={phase}
              className="absolute inset-[-1px] bg-[#0b0b0a]"
              style={{ transformOrigin: phase === "cover" ? "bottom" : "top" }}
            />
          </div>
        ))}

        {/* Center label */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ visibility: phase === "idle" ? "hidden" : "visible" }}
        >
          {/* Clip box sized to the text, so sliding by ±110% fully hides it */}
          <div className="overflow-hidden">
          <motion.div
            key={labelKey}
            initial={{ y: "110%" }}
            animate={
              phase === "cover" || phase === "intro"
                ? { y: "0%", transition: { duration: 0.8, ease: EASE, delay: phase === "intro" ? 0.1 : 0.35 } }
                : { y: "-110%", transition: { duration: 0.6, ease: EASE } }
            }
            className="font-display text-[18vw] leading-none uppercase text-foreground md:text-[12vw]"
          >
            {labelKey === 0 ? "Dharun" : label}
          </motion.div>
          </div>
        </div>

        {/* Intro meta */}
        <motion.div
          animate={{ opacity: phase === "intro" ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-6 font-mono text-xs uppercase tracking-[0.2em] text-muted md:p-10"
        >
          <span>Software Engineer · Bengaluru</span>
          <span className="font-display text-7xl tracking-normal text-foreground md:text-9xl">
            {String(count).padStart(3, "0")}
          </span>
        </motion.div>
      </div>
    </TransitionCtx.Provider>
  );
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function TLink({ href, onClick, children, ...rest }: LinkProps) {
  const { navigate } = usePageTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
