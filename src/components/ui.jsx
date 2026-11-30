import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "framer-motion";

// Strong ease-out for things entering or leaving the screen
export const EASE_OUT = [0.23, 1, 0.32, 1];
// Strong ease-in-out for movement that happens on screen
export const EASE_IN_OUT = [0.77, 0, 0.175, 1];

/** True on devices with a real mouse (hover capable, fine pointer). */
export const useFinePointer = () => {
  const [fine, setFine] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onChange = () => setFine(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return fine;
};

/**
 * Rises and fades in once when it enters the viewport.
 * Uses full transform strings so the animation stays hardware accelerated.
 */
export const Reveal = ({ children, delay = 0, className = "", as = "div", ...rest }) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, transform: reduce ? "translateY(0px)" : "translateY(24px)" }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/**
 * Card with a soft radial glow that follows the mouse.
 * The gradient is written straight to one element's style (no inherited CSS variables).
 */
export const Spotlight = ({ children, className = "", color = "var(--spot)", size = 420, as = "div", ...rest }) => {
  const glow = useRef(null);
  const Tag = as;
  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse" || !glow.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    glow.current.style.background = `radial-gradient(${size}px circle at ${e.clientX - r.left}px ${
      e.clientY - r.top
    }px, rgba(${color}, var(--spot-a)), transparent 70%)`;
  };
  return (
    <Tag className={`group/spot relative isolate ${className}`} onPointerMove={onPointerMove} {...rest}>
      <div
        ref={glow}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 ease-standard group-hover/spot:opacity-100"
      />
      {children}
    </Tag>
  );
};

/** Decorative spring tilt that follows the mouse. Off for touch and reduced motion. */
export const Tilt = ({ children, className = "", max = 6 }) => {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const spring = { stiffness: 150, damping: 18, mass: 0.6 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const enabled = fine && !reduce;

  const onPointerMove = (e) => {
    if (!enabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(px * max * 2);
    rotateX.set(-py * max * 2);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
};

/** Crossfades between two pieces of content with a slight blur to bridge the change. */
export const BlurSwap = ({ swapKey, children, className = "" }) => (
  <AnimatePresence mode="popLayout" initial={false}>
    <motion.span
      key={swapKey}
      className={`inline-flex items-center gap-2 ${className}`}
      initial={{ opacity: 0, filter: "blur(2px)", transform: "scale(0.95)" }}
      animate={{ opacity: 1, filter: "blur(0px)", transform: "scale(1)" }}
      exit={{ opacity: 0, filter: "blur(2px)", transform: "scale(0.95)" }}
      transition={{ duration: 0.18, ease: EASE_OUT }}
    >
      {children}
    </motion.span>
  </AnimatePresence>
);

/**
 * Name that resolves letter by letter from a soft blur (CSS animation, off the main thread).
 * Each letter gets its own shade along the heading gradient, so the gradient survives
 * per letter animation (background-clip text breaks on animated children).
 */
export const BlurLetters = ({ text, as: Tag = "h1", className = "", delay = 0 }) => {
  const letters = [...text];
  const last = Math.max(letters.length - 1, 1);
  let index = 0;
  return (
    <Tag className={className} aria-label={text}>
      {text.split(" ").map((word, w, words) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden="true">
          {[...word].map((ch) => {
            const i = index++;
            const pct = Math.round((i / last) * 100);
            return (
              <span
                key={i}
                className="blur-letter"
                style={{
                  "--i": i,
                  "--d": `${delay}s`,
                  color: `color-mix(in srgb, var(--heading-to) ${pct}%, var(--heading-from))`,
                }}
              >
                {ch}
              </span>
            );
          })}
          {w < words.length - 1 && (index++, " ")}
        </span>
      ))}
    </Tag>
  );
};

/** Section title that sharpens word by word when it scrolls in; `accent` word gets the palette gradient. */
const BlurWords = ({ text, accent }) => {
  const reduce = useReducedMotion();
  const clean = (w) => w.replace(/[^\w']/g, "").toLowerCase();
  const words = text.split(" ");
  return (
    <motion.span
      className="inline"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.06 }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <motion.span
            className={`inline-block ${accent && clean(word) === clean(accent) ? "text-gradient-accent" : ""}`}
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(8px)", transform: "translateY(6px)" },
              shown: { opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" },
            }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </motion.span>
  );
};

export const SectionHeading = ({ index, label, title, accent, children }) => (
  <Reveal className="mb-12 max-w-[680px]">
    <p className="mb-4 flex items-center gap-3 font-mono text-sm text-neutral-500">
      <span className="text-gradient-accent font-medium">{index}</span>
      <span className="h-px w-8 accent-line" aria-hidden="true" />
      {label}
    </p>
    <h2 className="pb-1 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
      <BlurWords text={title} accent={accent} />
    </h2>
    {children && <p className="mt-4 text-lg text-neutral-400">{children}</p>}
  </Reveal>
);

export const Tag = ({ children }) => (
  <span className="rounded-lg border border-white/10 bg-ink-700 px-2 py-1 font-mono text-xs text-neutral-300">
    {children}
  </span>
);

const base =
  "motion-press inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 font-semibold disabled:pointer-events-none disabled:opacity-50";

export const buttonStyles = {
  primary: `${base} bg-white text-black hover:bg-neutral-200`,
  secondary: `${base} border border-white/15 bg-ink-800/80 text-white backdrop-blur-sm hover:border-white/30 hover:bg-ink-700`,
};
