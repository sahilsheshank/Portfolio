import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, DownloadSimple, GithubLogo, LinkedinLogo, MapPin } from "@phosphor-icons/react";
import { SiLeetcode } from "react-icons/si";
import { HERO_CONTENT, HERO_ROLE, HERO_STATS, RESUME_URL, SOCIALS } from "../constants";
import propic from "../assets/propic2.jpg";
import { BlurLetters, EASE_OUT, Spotlight, Tilt, buttonStyles } from "./ui";

const socials = [
  { href: SOCIALS.github, label: "GitHub", icon: <GithubLogo size={20} aria-hidden="true" /> },
  { href: SOCIALS.linkedin, label: "LinkedIn", icon: <LinkedinLogo size={20} aria-hidden="true" /> },
  { href: SOCIALS.leetcode, label: "LeetCode", icon: <SiLeetcode size={18} aria-hidden="true" /> },
];

const Hero = () => {
  const reduce = useReducedMotion();
  // Staggered entrance (80ms apart), hardware accelerated transform strings
  const enter = (step) => ({
    initial: { opacity: 0, transform: reduce ? "translateY(0px)" : "translateY(24px)" },
    animate: { opacity: 1, transform: "translateY(0px)" },
    transition: { duration: 0.7, ease: EASE_OUT, delay: step * 0.08 },
  });

  return (
    <section id="top" aria-label="Introduction" className="relative pb-16 pt-24 lg:pb-24">
      {/* Hero glow and fading grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[720px]">
        <div className="hero-grid absolute inset-0" />
        <div
          className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(var(--glow-1), calc(var(--glow-a1) * 2.4)), rgba(var(--glow-2), var(--glow-a2)) 40%, transparent 70%)",
          }}
        />
      </div>

      <div className="mt-8 grid items-center gap-12 sm:mt-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            {...enter(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink-800/70 px-3 py-1 text-sm text-neutral-300 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[rgb(var(--accent-to))] opacity-50 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[rgb(var(--accent-to))]" />
            </span>
            Software Engineer at Centralogic Consultancy
          </motion.p>

          <BlurLetters
            as="h1"
            text="Sahil Sheshank"
            delay={0.1}
            className="max-w-[680px] pb-2 text-6xl font-semibold tracking-tighter sm:text-7xl lg:text-8xl"
          />

          <motion.p {...enter(2)} className="mt-4 text-2xl font-medium tracking-tight sm:text-3xl">
            <span className="text-gradient-accent">{HERO_ROLE}</span>
          </motion.p>

          <motion.p {...enter(3)} className="mt-6 max-w-[680px] text-lg text-neutral-400">
            {HERO_CONTENT}
          </motion.p>

          <motion.div {...enter(4)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className={`${buttonStyles.primary} text-base`}>
              Get in touch
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
            <a href={RESUME_URL} className={`${buttonStyles.secondary} text-base`}>
              Download resume
              <DownloadSimple size={18} weight="bold" aria-hidden="true" />
            </a>
            <ul className="ml-1 flex items-center gap-1" aria-label="Profiles">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="motion-press flex h-10 w-10 items-center justify-center rounded-full text-neutral-400 hover:bg-white/10 hover:text-white"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, transform: reduce ? "scale(1)" : "scale(0.95)" }}
          animate={{ opacity: 1, transform: "scale(1)" }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        >
          <Tilt max={5}>
            <figure className="relative rounded-3xl border-gradient p-px shadow-2xl shadow-black/60">
              <div className="rounded-[calc(1.5rem-1px)] bg-ink-800 p-2">
                <img
                  src={propic}
                  alt="Portrait of Sahil Sheshank"
                  width={1679}
                  height={2145}
                  className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                />
              </div>
              <figcaption className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-sm text-white backdrop-blur-md">
                <MapPin size={16} weight="fill" aria-hidden="true" />
                Pune, India
              </figcaption>
            </figure>
          </Tilt>
        </motion.div>
      </div>

      <motion.dl
        {...enter(5)}
        className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {HERO_STATS.map((stat) => (
          <Spotlight
            key={stat.label}
            className="motion-card flex flex-col gap-1 rounded-2xl border border-white/10 bg-ink-800/70 p-6 backdrop-blur-sm hover:border-white/20"
          >
            <dt className="order-2 text-sm text-neutral-500">{stat.label}</dt>
            <dd className="text-gradient order-1 font-mono text-3xl font-medium tracking-tight sm:text-4xl">
              {stat.value}
            </dd>
          </Spotlight>
        ))}
      </motion.dl>
    </section>
  );
};

export default Hero;
