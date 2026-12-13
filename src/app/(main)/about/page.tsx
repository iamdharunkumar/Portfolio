"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { achievements, education, profile, stackGroups } from "@/lib/content";
import { Eyebrow, Reveal, SplitReveal, Wipe } from "@/components/site/motion";
import Footer from "@/components/site/footer";

function useAge() {
  const [age, setAge] = useState("");
  useEffect(() => {
    const born = new Date(profile.birthDate).getTime();
    const tick = () => setAge(((Date.now() - born) / (1000 * 60 * 60 * 24 * 365.25)).toFixed(9));
    tick();
    const id = setInterval(tick, 60);
    return () => clearInterval(id);
  }, []);
  return age;
}

export default function AboutPage() {
  const age = useAge();
  const photo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photo, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.25, 1.05, 1.15]);

  const facts = [
    ["Age", `${age} yrs`],
    ["Based in", profile.location],
    ["Currently", `${profile.role} @ ${profile.company}`],
    ["Degree", "B.Tech — Information Technology"],
    ["Email", profile.email],
    ["Website", "You're already here"],
  ];

  return (
    <>
      <section className="px-5 pb-20 pt-36 md:px-10 md:pt-44">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">( About )</p>
        <h1 className="mt-6 font-display text-[19vw] uppercase leading-[0.82] md:text-[13vw]">
          <SplitReveal text="More than" />
          <br />
          <SplitReveal text="the code" className="text-accent" delay={0.2} />
        </h1>
      </section>

      <section className="grid gap-12 px-5 pb-28 md:grid-cols-[1fr_1.3fr] md:gap-20 md:px-10">
        <div ref={photo} className="md:sticky md:top-28 md:self-start">
          <Wipe className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <motion.img
              src={profile.photo}
              alt={profile.name}
              style={{ y: imgY, scale: imgScale }}
              className="h-full w-full object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
              data-cursor="Hi!"
            />
            <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white mix-blend-difference">
              {profile.name} — {profile.location.split(",")[0]}
            </span>
          </Wipe>
        </div>

        <div className="space-y-16">
          <Reveal>
            <p className="text-3xl font-light leading-tight md:text-5xl">
              {profile.tagline} <span className="text-muted">☕</span>
            </p>
          </Reveal>
          <Reveal className="space-y-6 text-lg leading-relaxed text-foreground/75">
            <p>
              I&apos;m a <span className="text-foreground">Software Engineer at {profile.company}</span> in Bengaluru, where I move between
              Kotlin and Python services, GraphQL APIs, MySQL and an AWS toolbox of ECR, S3, Lambda and queues — plus the occasional Laravel
              codebase that still pays the bills.
            </p>
            <p>
              Before that I took a SaaS product from an empty repo to production at Botify, and started out automating Salesforce at Creation
              Technology. Somewhere along the way I solved 500+ DSA problems and fell for the boring, beautiful parts of engineering: schemas,
              queues, retries and deploys that just work.
            </p>
          </Reveal>

          <Reveal>
            <dl className="grid border-t border-line sm:grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k} className="border-b border-line py-5 sm:odd:pr-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{k}</dt>
                  <dd className="mt-2 break-words tabular-nums text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <Eyebrow index="01" label="Stack" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {stackGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.07} className="group bg-background p-6 transition-colors duration-500 hover:bg-[#0d0d0c]">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{g.title}</p>
              <ul className="mt-6 space-y-2">
                {g.items.map((it) => (
                  <li key={it} className="text-lg text-foreground/80 transition-transform duration-300 hover:translate-x-2 hover:text-foreground">
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grid gap-16 px-5 py-24 md:grid-cols-2 md:px-10">
        <div>
          <Eyebrow index="02" label="Education" />
          <Reveal className="mt-10">
            <p className="font-display text-5xl uppercase leading-[0.95] md:text-6xl">{education.degree}</p>
            <p className="mt-4 text-foreground/70">{education.school}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {education.period} · GPA {education.gpa}
            </p>
          </Reveal>
        </div>
        <div>
          <Eyebrow index="03" label="Recognition" />
          <ul className="mt-10">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <li className="border-b border-line py-6 first:pt-0">
                  <p className="text-xl text-foreground">{a.title}</p>
                  <p className="mt-2 text-foreground/60">{a.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </>
  );
}
