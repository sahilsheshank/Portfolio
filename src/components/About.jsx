import { GraduationCap } from "@phosphor-icons/react";
import { ABOUT_TEXT, EDUCATION } from "../constants";
import { Reveal, SectionHeading, Spotlight } from "./ui";

const About = () => {
  const paragraphs = ABOUT_TEXT.split("\n\n");

  return (
    <section id="about" className="border-t border-white/10 py-16 lg:py-24">
      <SectionHeading index="01" label="About" title="Engineer first, shipping always." accent="shipping" />

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08} as="p" className="text-lg text-neutral-300">
              {p}
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <Spotlight className="motion-card rounded-3xl border border-white/10 bg-ink-800/80 p-2 backdrop-blur-sm hover:border-white/20">
            <div className="rounded-2xl bg-ink-700/80 p-6">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl icon-tile text-white ring-1 ring-white/10">
                <GraduationCap size={24} aria-hidden="true" />
              </div>
              <p className="font-mono text-sm text-neutral-500">Education</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{EDUCATION.degree}</h3>
              <p className="mt-1 text-neutral-400">{EDUCATION.school}</p>
              <div className="mt-6 flex flex-wrap gap-2 font-mono text-sm">
                <span className="rounded-lg bg-ink-500 px-2 py-1 text-neutral-300">{EDUCATION.years}</span>
                <span className="rounded-lg bg-ink-500 px-2 py-1 text-neutral-300">{EDUCATION.grade}</span>
              </div>
            </div>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
