"use client";

import { useEffect, useRef, type MutableRefObject } from "react";

type Props = {
  lines: string[];
  /** 0 → 1, how far the name has been blown apart by scrolling. */
  explode: MutableRefObject<number>;
  start: boolean;
};

type P = {
  x: number; y: number; vx: number; vy: number;
  tx: number; ty: number;
  ang: number; dist: number; delay: number; line: number;
};

const FG = "#e9e8e3";
const ACCENT = "#cbf65e";

/**
 * Renders text into an offscreen canvas, samples its pixels and turns each sample
 * into a spring-driven particle. Particles stream in on load, flee the pointer,
 * ripple on click and scatter as the page scrolls.
 */
export default function ParticleName({ lines, explode, start }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fontProbe = useRef<HTMLSpanElement>(null);
  const startRef = useRef(start);
  const startedAt = useRef<number | null>(null);
  startRef.current = start;

  useEffect(() => {
    const c = canvas.current;
    const probe = fontProbe.current;
    if (!c || !probe) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, size = 2;
    let parts: P[] = [];
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999, active: false };

    const build = async () => {
      const family = getComputedStyle(probe).fontFamily;
      try { await document.fonts.load(`400 100px ${family}`); } catch {}
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mobile = w < 768;
      const step = mobile ? 4 : w > 1600 ? 6 : 5;
      size = step - (mobile ? 1.2 : 1.6);

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d")!;
      const lineH = 0.96;
      let fs = Math.min((w * (mobile ? 0.94 : 0.9)) / 3.1, (h * (mobile ? 0.5 : 0.6)) / (lines.length * lineH));
      o.font = `400 ${fs}px ${family}`;
      const widest = Math.max(...lines.map((l) => o.measureText(l).width));
      fs *= Math.min(1, (w * (mobile ? 0.94 : 0.9)) / widest);
      o.font = `400 ${fs}px ${family}`;
      o.textBaseline = "alphabetic";
      o.textAlign = "center";

      const blockH = fs * lineH * lines.length;
      const top = (h - blockH) / 2 - h * 0.02;
      lines.forEach((l, i) => {
        o.fillStyle = `rgb(${i + 1},0,0)`;
        o.fillText(l, w / 2, top + fs * lineH * (i + 1) - fs * 0.06);
      });

      const data = o.getImageData(0, 0, w, h).data;
      const next: P[] = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4;
          if (data[i + 3] > 140) {
            const line = data[i] > 1 ? 1 : 0;
            const ang = Math.random() * Math.PI * 2;
            next.push({
              // Start scattered below the fold, sweep in left → right.
              x: x + (Math.random() - 0.5) * w * 0.6,
              y: h + Math.random() * h * 0.8,
              vx: 0, vy: 0,
              tx: x, ty: y,
              ang,
              dist: 0.4 + Math.random() * 1.2,
              delay: (x / w) * 0.9 + Math.random() * 0.35 + line * 0.15,
              line,
            });
          }
        }
      }
      // Keep current positions on resize so the name morphs instead of resetting.
      if (parts.length) {
        for (let i = 0; i < next.length; i++) {
          const prev = parts[i % parts.length];
          next[i].x = prev.x;
          next[i].y = prev.y;
          next[i].delay = 0;
        }
      }
      parts = next;
      if (reduce) parts.forEach((p) => { p.x = p.tx; p.y = p.ty; p.delay = 0; });
    };

    const fg: number[] = [];
    const ac: number[] = [];

    const loop = (now: number) => {
      if (startRef.current && startedAt.current === null) startedAt.current = now;
      const t = startedAt.current === null ? -1 : (now - startedAt.current) / 1000;
      const ex = explode.current;
      const R = Math.max(110, w * 0.09);
      fg.length = 0;
      ac.length = 0;

      for (const p of parts) {
        if (t < p.delay) continue;
        // Scroll scatter: each particle has its own escape vector.
        const sx = p.tx + Math.cos(p.ang) * p.dist * ex * w * 0.7;
        const sy = p.ty + Math.sin(p.ang) * p.dist * ex * h * 0.9 - ex * h * 0.25;
        let ax = (sx - p.x) * 0.045;
        let ay = (sy - p.y) * 0.045;
        let hot = false;
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * 6;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
            hot = true;
          }
        }
        p.vx = (p.vx + ax) * 0.82;
        p.vy = (p.vy + ay) * 0.82;
        p.x += p.vx;
        p.y += p.vy;
        if (!hot && p.vx * p.vx + p.vy * p.vy > 6) hot = true;
        // Line 0 is bone white, line 1 is accent; "hot" particles swap colours.
        ((p.line === 1) !== hot ? ac : fg).push(p.x, p.y);
      }

      ctx.clearRect(0, 0, w, h);
      const alpha = 1 - Math.min(1, ex * 1.1) * 0.85;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = FG;
      for (let i = 0; i < fg.length; i += 2) ctx.fillRect(fg[i], fg[i + 1], size, size);
      ctx.fillStyle = ACCENT;
      for (let i = 0; i < ac.length; i += 2) ctx.fillRect(ac[i], ac[i + 1], size, size);
      ctx.globalAlpha = 1;

      if (visible) raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = e.pointerType === "mouse" || e.pressure > 0;
    };
    const leave = () => { mouse.active = false; mouse.x = mouse.y = -9999; };
    const shock = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      for (const p of parts) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const f = Math.max(0, 1 - d / (w * 0.5)) * 38;
        p.vx += (dx / d) * f;
        p.vy += (dy / d) * f;
      }
    };

    let resizeT: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(resizeT); resizeT = setTimeout(build, 150); };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });

    build().then(() => {
      io.observe(c);
      raf = requestAnimationFrame(loop);
    });
    window.addEventListener("resize", onResize);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);
    c.addEventListener("pointerdown", shock);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeT);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerleave", leave);
      c.removeEventListener("pointerdown", shock);
    };
  }, [lines, explode]);

  return (
    <>
      <span ref={fontProbe} aria-hidden className="pointer-events-none absolute font-display opacity-0">
        A
      </span>
      <canvas ref={canvas} aria-hidden data-cursor="Click" className="absolute inset-0 h-full w-full touch-pan-y" />
    </>
  );
}
