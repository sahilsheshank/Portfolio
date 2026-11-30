import {
  SiCheckmarx, SiCplusplus, SiCss3, SiDocker, SiExpress, SiFigma, SiFormik, SiGit, SiGithub,
  SiGithubactions, SiGraphql, SiHtml5, SiJavascript, SiJira, SiLinux, SiMongodb, SiNextdotjs,
  SiNodedotjs, SiPostgresql, SiPostman, SiReact, SiRedux, SiSonarqube, SiTailwindcss,
  SiTypescript, SiVitest, SiZod,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { ArrowsClockwise, Database, Code, CloudArrowUp, ShieldCheck, Wrench, Stack } from "@phosphor-icons/react";
import { CORE_STACK, SKILL_GROUPS } from "../constants";
import { Reveal, SectionHeading, Spotlight } from "./ui";

// Brand logos with their brand colours (Phosphor has no tech brand marks)
const BRANDS = {
  JavaScript: [SiJavascript, "#F7DF1E"],
  TypeScript: [SiTypescript, "#3178C6"],
  "C++": [SiCplusplus, "#659AD2"],
  HTML: [SiHtml5, "#E34F26"],
  CSS: [SiCss3, "#1572B6"],
  "React.js": [SiReact, "#61DAFB"],
  "Next.js": [SiNextdotjs, "rgb(var(--c-white))"],
  Redux: [SiRedux, "#9B6CE0"],
  "Tailwind CSS": [SiTailwindcss, "#38BDF8"],
  "Node.js": [SiNodedotjs, "#6CC24A"],
  "Express.js": [SiExpress, "rgb(var(--c-white))"],
  GraphQL: [SiGraphql, "#E535AB"],
  MongoDB: [SiMongodb, "#47A248"],
  PostgreSQL: [SiPostgresql, "#5B8DEF"],
  AWS: [FaAws, "#FF9900"],
  Docker: [SiDocker, "#2496ED"],
  "GitHub Actions": [SiGithubactions, "#2088FF"],
  Linux: [SiLinux, "#FCC624"],
  "CI/CD": [ArrowsClockwise, "rgb(var(--c-white))"],
  Vitest: [SiVitest, "#86B91A"],
  Zod: [SiZod, "#408AFF"],
  Formik: [SiFormik, "#3B82F6"],
  SonarQube: [SiSonarqube, "#4E9BCD"],
  Checkmarx: [SiCheckmarx, "#54B848"],
  Git: [SiGit, "#F05032"],
  GitHub: [SiGithub, "rgb(var(--c-white))"],
  Postman: [SiPostman, "#FF6C37"],
  Figma: [SiFigma, "#F24E1E"],
  Jira: [SiJira, "#2684FF"],
  SQL: [Database, "rgb(var(--c-white))"],
  "REST APIs": [ArrowsClockwise, "rgb(var(--c-white))"],
};

const GROUP_ICONS = {
  Languages: Code,
  Frontend: Stack,
  Backend: Stack,
  Databases: Database,
  "DevOps and cloud": CloudArrowUp,
  "Testing and quality": ShieldCheck,
  Tools: Wrench,
};

// Monochrome by default; the brand colour shows only while its own item is hovered
const Logo = ({ name, size = 18 }) => {
  const entry = BRANDS[name];
  if (!entry) return null;
  const [Icon, color] = entry;
  return (
    <Icon
      size={size}
      style={{ "--brand": color }}
      className="text-neutral-400 transition-colors duration-200 ease-standard group-hover/item:text-[color:var(--brand)]"
      aria-hidden="true"
    />
  );
};

/* ---------- Marquee: constant motion, so linear; pauses on hover ---------- */

const MARQUEE_TOP = ["React.js", "Next.js", "TypeScript", "Node.js", "GraphQL", "Tailwind CSS", "Redux", "Express.js", "MongoDB", "PostgreSQL"];
const MARQUEE_BOTTOM = ["AWS", "Docker", "GitHub Actions", "Linux", "Vitest", "Zod", "SonarQube", "Checkmarx", "Git", "Postman", "Figma", "Jira"];

const MarqueeRow = ({ items, reverse = false }) => (
  <div className="mask-fade-x group/marquee relative overflow-hidden">
    <ul
      className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"} group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none`}
    >
      {[...items, ...items].map((name, i) => (
        <li key={`${name}-${i}`} className="pr-3" aria-hidden={i >= items.length ? "true" : undefined}>
          <span className="group/item flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-ink-800/80 px-4 py-2 text-sm text-neutral-200 backdrop-blur-sm transition-colors duration-200 ease-standard hover:border-white/25">
            <Logo name={name} />
            {name}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

/* ---------- Core stack tiles: silver glow follows the mouse ---------- */

const CoreTile = ({ name, note, index }) => (
    <Reveal as="li" delay={index * 0.05} className="h-full">
      <Spotlight
        size={260}
        className="group/item motion-card flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-ink-700/80 p-4 hover:border-white/25"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-xl icon-tile ring-1 ring-white/10">
          <Logo name={name} size={24} />
        </span>
        <span>
          <span className="block font-semibold text-white">{name}</span>
          <span className="mt-1 block text-sm text-neutral-500">{note}</span>
        </span>
      </Spotlight>
    </Reveal>
);

/* ---------- Group cards ---------- */

const Chip = ({ name }) => (
  <li className="group/item motion-press flex items-center gap-2 rounded-xl border border-white/10 bg-ink-700/80 px-3 py-2 text-sm text-neutral-200 hover:border-white/25">
    <Logo name={name} size={16} />
    {name}
  </li>
);

const GroupCard = ({ title, items, className = "", delay = 0 }) => {
  const Icon = GROUP_ICONS[title] ?? Stack;
  return (
    <Reveal delay={delay} className={className}>
      <Spotlight className="motion-card h-full rounded-3xl border border-white/10 bg-ink-800/80 p-6 backdrop-blur-sm hover:border-white/20">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-[rgb(var(--accent-from))] ring-1 ring-white/10">
            <Icon size={16} aria-hidden="true" />
          </span>
          <h3 className="font-semibold text-white">{title}</h3>
          <span className="ml-auto font-mono text-xs text-neutral-500">{String(items.length).padStart(2, "0")}</span>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {items.map((item) => (
            <Chip key={item} name={item} />
          ))}
        </ul>
      </Spotlight>
    </Reveal>
  );
};

const Skills = () => {
  const groups = Object.fromEntries(SKILL_GROUPS.map((g) => [g.title, g.items]));
  const total = new Set(SKILL_GROUPS.flatMap((g) => g.items)).size;

  return (
    <section id="skills" className="border-t border-white/10 py-16 lg:py-24">
      <SectionHeading index="04" label="Skills" title="The stack I work in." accent="stack">
        {total} tools across the stack, from the UI layer to CI pipelines and code quality gates.
      </SectionHeading>

      {/* Scrolling logo rows */}
      <Reveal className="-mx-4 mb-12 space-y-3 sm:-mx-6 lg:mx-0">
        <MarqueeRow items={MARQUEE_TOP} />
        <MarqueeRow items={MARQUEE_BOTTOM} reverse />
      </Reveal>

      {/* Bento grid */}
      <div className="grid gap-6 lg:grid-cols-6">
        <Reveal className="lg:col-span-4 lg:row-span-2">
          <div className="h-full rounded-3xl border-gradient p-px">
            <div className="h-full rounded-[calc(1.5rem-1px)] bg-ink-800/90 p-6 backdrop-blur-sm">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-sm text-neutral-500">Core stack</p>
                  <h3 className="text-gradient mt-1 text-2xl font-semibold tracking-tight">What I ship with every day</h3>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-neutral-300">
                  Production tested
                </span>
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CORE_STACK.map((s, i) => (
                  <CoreTile key={s.name} {...s} index={i} />
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <GroupCard title="Databases" items={groups["Databases"]} className="lg:col-span-2" delay={0.06} />
        <GroupCard title="DevOps and cloud" items={groups["DevOps and cloud"]} className="lg:col-span-2" delay={0.12} />
        <GroupCard title="Languages" items={groups["Languages"]} className="lg:col-span-2" />
        <GroupCard title="Testing and quality" items={groups["Testing and quality"]} className="lg:col-span-2" delay={0.06} />
        <GroupCard title="Tools" items={groups["Tools"]} className="lg:col-span-2" delay={0.12} />
        <GroupCard title="Frontend" items={groups["Frontend"]} className="lg:col-span-3" />
        <GroupCard title="Backend" items={groups["Backend"]} className="lg:col-span-3" delay={0.06} />
      </div>
    </section>
  );
};

export default Skills;
