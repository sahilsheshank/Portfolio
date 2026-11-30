import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { MapPin } from "@phosphor-icons/react";
import { EXPERIENCES } from "../constants";
import { Reveal, SectionHeading, Spotlight, Tag } from "./ui";

// "1 yr 4 mos" from "YYYY-MM" start and end (inclusive); a null end means present
const duration = (start, end) => {
  if (!start) return "";
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = (ey - sy) * 12 + (em - sm) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
};

const initials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

// Highlight figures such as "85%+", "40%", "4 engineers" inside bullet text
const NUMBER = /(~?\d+(?:\.\d+)?%?\+?)/g;
const emphasize = (text) =>
  text.split(NUMBER).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-gradient-accent font-semibold">
        {part}
      </span>
    ) : (
      part
    )
  );

const Role = ({ exp, index }) => {
  const ref = useRef(null);
  const active = useInView(ref, { once: true, margin: "-35% 0px -35% 0px" });
  const current = !exp.end;

  return (
    <li ref={ref} className="relative pl-12 sm:pl-16">
      {/* Timeline marker: lights up when the card reaches the middle of the screen */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-8 flex h-8 w-8 items-center justify-center rounded-full border bg-black transition-colors duration-500 ease-standard ${
          active ? "border-[rgb(var(--accent-via))]" : "border-white/15"
        }`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full transition-[opacity,transform] duration-500 ease-out ${
            active ? "scale-100 bg-[rgb(var(--accent-via))] opacity-100" : "scale-50 bg-neutral-500 opacity-60"
          }`}
          style={active ? { boxShadow: "0 0 18px 4px rgba(var(--accent-via), 0.55)" } : undefined}
        />
      </span>

      <Reveal delay={index * 0.05}>
        <Spotlight
          as="article"
          className="motion-card group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-800/80 p-6 backdrop-blur-sm hover:border-white/20 sm:p-8"
        >
          {/* Accent hairline that grows across the top on hover */}
          <span
            aria-hidden="true"
            className="accent-line absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
          />

          <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="border-gradient flex-shrink-0 rounded-2xl p-px">
                <span className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-ink-700 font-semibold text-white">
                  {initials(exp.company)}
                </span>
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{exp.role}</h3>
                <p className="mt-1 text-neutral-300">{exp.company}</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
                  <MapPin size={14} aria-hidden="true" />
                  {exp.location}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
              <span className="font-mono text-sm text-neutral-400">{exp.year}</span>
              <span className="flex items-center gap-2">
                {current && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--accent-via))]" aria-hidden="true" />
                    Present
                  </span>
                )}
                <span className="font-mono text-[11px] text-neutral-500">{duration(exp.start, exp.end)}</span>
              </span>
            </div>
          </header>

          {exp.metrics?.length > 0 && (
            <dl className={`mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 ${exp.metrics.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
              {exp.metrics.map((m) => (
                <div key={m.label} className="min-w-0 bg-ink-800 px-3 py-4 sm:px-4">
                  <dd className="text-gradient-accent text-2xl font-semibold tracking-tight sm:text-3xl">{m.value}</dd>
                  <dt className="mt-1 text-[11px] leading-tight text-neutral-500 sm:text-sm">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}

          <ul className="mt-6 space-y-3">
            {exp.bullets.map((bullet, i) => (
              <li key={i} className="flex gap-3 text-neutral-400">
                <span
                  className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-600 transition-colors duration-200 ease-standard group-hover:bg-[rgb(var(--accent-via))]"
                  aria-hidden="true"
                />
                <span>{emphasize(bullet)}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {exp.technologies.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </Spotlight>
      </Reveal>
    </li>
  );
};

const Experience = () => {
  const listRef = useRef(null);
  const reduce = useReducedMotion();
  // The amber line fills as the timeline scrolls past the middle of the screen
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="experience" className="border-t border-white/10 py-16 lg:py-24">
      <SectionHeading index="02" label="Experience" title="Where I've shipped." accent="shipped">
        Production work across enterprise products, from squad lead to intern.
      </SectionHeading>

      <div ref={listRef} className="relative">
        {/* Track and scroll linked fill */}
        <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-8 w-px bg-white/10" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-0 left-[15px] top-8 w-px origin-top"
          style={{
            scaleY: reduce ? 1 : progress,
            backgroundImage: "linear-gradient(to bottom, rgb(var(--accent-from)), rgb(var(--accent-to)))",
          }}
        />
        <ol className="space-y-10">
          {EXPERIENCES.map((exp, index) => (
            <Role key={exp.company} exp={exp} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
