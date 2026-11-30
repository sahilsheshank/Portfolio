import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle, GithubLogo } from "@phosphor-icons/react";
import { PROJECTS, SOCIALS } from "../constants";
import { Reveal, SectionHeading, Tag, Tilt, buttonStyles } from "./ui";

/** Screenshot that uncovers itself from the bottom (clip-path) when scrolled into view. */
const RevealImage = ({ src, alt }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduce = useReducedMotion();
  const shown = inView || reduce;

  return (
    // Observe the unclipped wrapper: a fully clipped element can report no intersection
    <div ref={ref} className="aspect-[2/1] bg-ink-700">
      <div
        className="h-full w-full overflow-hidden"
        style={{
          clipPath: shown ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transition: "clip-path 900ms var(--ease-in-out)",
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          style={{ transform: shown ? undefined : "scale(1.08)" }}
        />
      </div>
    </div>
  );
};

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
};

/** Browser framed screenshot floating over a palette glow; tilts with the mouse. */
const Showcase = ({ project }) => (
  <div className="group relative">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] opacity-70 transition-opacity duration-500 ease-standard group-hover:opacity-100"
      style={{
        background:
          "radial-gradient(60% 60% at 30% 30%, rgba(var(--accent-via), 0.28), transparent 70%), radial-gradient(50% 50% at 80% 80%, rgba(var(--accent-to), 0.22), transparent 70%)",
      }}
    />
    <Tilt max={4}>
      <div className="border-gradient rounded-2xl p-px shadow-2xl shadow-black/40">
        <div className="overflow-hidden rounded-[15px] bg-ink-800">
          <div className="flex h-9 items-center gap-2 border-b border-white/10 px-4" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="mx-auto flex max-w-[70%] items-center gap-2 truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-[11px] text-neutral-500">
              {hostOf(project.liveUrl || project.github)}
            </span>
          </div>
          <RevealImage src={project.image} alt={`Screenshot of ${project.title}`} />
        </div>
      </div>
    </Tilt>
    {project.liveUrl && (
      <span className="absolute -bottom-4 left-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/80 px-3 py-1 text-xs text-neutral-200 shadow-lg backdrop-blur-md">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[rgb(var(--accent-via))] opacity-60 motion-reduce:animate-none" />
          <span className="relative h-2 w-2 rounded-full bg-[rgb(var(--accent-via))]" />
        </span>
        Live
      </span>
    )}
  </div>
);

const ProjectRow = ({ project, index }) => {
  const { title, category, description, highlights = [], technologies, liveUrl, github } = project;
  const flip = index % 2 === 1;

  return (
    <article className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <Showcase project={project} />
      </Reveal>

      <Reveal delay={0.08} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex items-end gap-4">
          <span className="text-gradient-accent text-6xl font-semibold leading-none tracking-tighter sm:text-7xl">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="mb-2 font-mono text-xs uppercase tracking-wider text-neutral-500">{category}</span>
        </div>
        <h3 className="mt-5 text-3xl font-semibold tracking-tight text-white">{title}</h3>
        <p className="mt-3 text-neutral-400">{description}</p>

        {highlights.length > 0 && (
          <ul className="mt-6 space-y-2">
            {highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-neutral-300">
                <CheckCircle size={18} weight="fill" className="mt-0.5 flex-shrink-0 text-[rgb(var(--accent-via))]" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {technologies.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles.primary} text-sm`}
              aria-label={`Open the live demo of ${title}`}
            >
              Live demo
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>
          )}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonStyles.secondary} text-sm`}
            aria-label={`View the source code of ${title} on GitHub`}
          >
            <GithubLogo size={16} weight="bold" aria-hidden="true" />
            Source code
          </a>
        </div>
      </Reveal>
    </article>
  );
};

const Projects = () => (
  <section id="projects" className="border-t border-white/10 py-16 lg:py-24">
    <SectionHeading index="03" label="Projects" title="Things I've built." accent="built">
      Full stack apps with real authentication, real data and live deployments.
    </SectionHeading>

    <div className="space-y-24 lg:space-y-32">
      {PROJECTS.map((project, index) => (
        <ProjectRow key={project.title} project={project} index={index} />
      ))}
    </div>

    <Reveal className="mt-20 flex justify-center">
      <a
        href={SOCIALS.github}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonStyles.secondary} text-base`}
      >
        <GithubLogo size={18} weight="bold" aria-hidden="true" />
        More on GitHub
        <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
      </a>
    </Reveal>
  </section>
);

export default Projects;
