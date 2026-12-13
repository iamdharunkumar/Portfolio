"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { profile, socials } from "@/lib/content";
import { Clock, Magnetic, Reveal, Roll, SplitReveal } from "@/components/site/motion";
import Footer from "@/components/site/footer";

type Form = { name: string; email: string; subject: string; message: string };
type Status = { type: "idle" | "loading" | "success" | "error"; message: string };

const empty: Form = { name: "", email: "", subject: "", message: "" };

function validate(f: Form) {
  if (!f.name.trim()) return "Name is required";
  if (!f.email.trim()) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return "Please enter a valid email address";
  if (!f.subject.trim()) return "Subject is required";
  if (!f.message.trim()) return "Message is required";
  return null;
}

export default function ContactPage() {
  const [form, setForm] = useState<Form>(empty);
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (status.type === "error") setStatus({ type: "idle", message: "" });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(form);
    if (err) return setStatus({ type: "error", message: err });
    setStatus({ type: "loading", message: "Sending…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: "Message sent — I'll get back to you soon." });
        setForm(empty);
      } else {
        setStatus({ type: "error", message: result.error || "Failed to send message. Please try again." });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please check your connection and try again." });
    }
  };

  const fields: { k: keyof Form; label: string; type?: string; area?: boolean }[] = [
    { k: "name", label: "What's your name?" },
    { k: "email", label: "Your email", type: "email" },
    { k: "subject", label: "What's it about?" },
    { k: "message", label: "Tell me everything", area: true },
  ];

  return (
    <>
      <section className="px-5 pb-16 pt-36 md:px-10 md:pt-44">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">( Contact )</p>
        <h1 className="mt-6 font-display text-[19vw] uppercase leading-[0.82] md:text-[12vw]">
          <SplitReveal text="Let's make" />
          <br />
          <SplitReveal text="it loud" className="text-accent" delay={0.2} />
        </h1>
      </section>

      <section className="grid gap-16 px-5 pb-32 md:grid-cols-[1fr_1.4fr] md:gap-24 md:px-10">
        <Reveal className="space-y-12">
          <p className="max-w-sm text-xl leading-snug text-foreground/75">
            Open to interesting backend problems, collaborations and good conversations. Drop a line — I read everything.
          </p>
          <div className="space-y-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <div>
              <p>Email</p>
              <a href={`mailto:${profile.email}`} className="roll-host mt-2 block normal-case tracking-normal text-foreground">
                <Roll text={profile.email} className="text-lg" />
              </a>
            </div>
            <div>
              <p>Location</p>
              <p className="mt-2 text-foreground">{profile.location}</p>
              <p className="mt-1 text-foreground/60">
                <Clock />
              </p>
            </div>
            <div>
              <p>Elsewhere</p>
              <ul className="mt-2 space-y-1">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="roll-host text-foreground">
                      <Roll text={`${s.label} ↗`} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <form onSubmit={submit} noValidate className="space-y-10">
          {fields.map((f, i) => (
            <Reveal key={f.k} delay={i * 0.08}>
              <label className="field block pb-3">
                <span className="flex gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  <span className="text-accent">0{i + 1}</span>
                  {f.label}
                </span>
                {f.area ? (
                  <textarea
                    rows={4}
                    value={form[f.k]}
                    onChange={set(f.k)}
                    disabled={status.type === "loading"}
                    className="mt-4 w-full resize-none bg-transparent text-2xl font-light text-foreground outline-none placeholder:text-foreground/20 md:text-3xl"
                    placeholder="Hello Dharun, …"
                  />
                ) : (
                  <input
                    type={f.type ?? "text"}
                    value={form[f.k]}
                    onChange={set(f.k)}
                    disabled={status.type === "loading"}
                    className="mt-4 w-full bg-transparent text-2xl font-light text-foreground outline-none placeholder:text-foreground/20 md:text-3xl"
                    placeholder={f.k === "email" ? "you@company.com" : "…"}
                  />
                )}
              </label>
            </Reveal>
          ))}

          <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center">
            <AnimatePresence mode="wait">
              {status.message && (
                <motion.p
                  key={status.message}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  role="status"
                  className={`font-mono text-xs uppercase tracking-[0.15em] ${
                    status.type === "error" ? "text-red-400" : status.type === "success" ? "text-accent" : "text-muted"
                  }`}
                >
                  {status.message}
                </motion.p>
              )}
            </AnimatePresence>
            <Magnetic strength={0.5} className="ml-auto">
              <button
                type="submit"
                disabled={status.type === "loading"}
                data-cursor="Send"
                className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-accent text-black disabled:opacity-60 md:h-44 md:w-44"
              >
                <span className="absolute inset-0 scale-0 rounded-full bg-foreground transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100" />
                <span className="relative font-mono text-xs uppercase tracking-[0.25em]">
                  {status.type === "loading" ? "Sending" : "Send →"}
                </span>
              </button>
            </Magnetic>
          </div>
        </form>
      </section>

      <Footer cta={false} />
    </>
  );
}
