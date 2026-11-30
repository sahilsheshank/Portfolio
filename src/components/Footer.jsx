import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "@phosphor-icons/react";
import { RESUME_URL, SOCIALS } from "../constants";

const links = [
  { label: "GitHub", href: SOCIALS.github, external: true },
  { label: "LinkedIn", href: SOCIALS.linkedin, external: true },
  { label: "LeetCode", href: SOCIALS.leetcode, external: true },
  { label: "Resume", href: RESUME_URL },
];

// Resting state: faint text with a soft palette tint across it
const REST =
  "linear-gradient(90deg, rgb(var(--c-white) / 0.08), rgba(var(--accent-via), 0.22) 50%, rgb(var(--c-white) / 0.08))";

/** Large name whose palette gradient glows wherever the mouse is (written straight to this element). */
const GlowName = () => {
  const ref = useRef(null);

  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    ref.current.style.backgroundImage = `radial-gradient(260px circle at ${x}px ${y}px, rgb(var(--accent-from)), rgba(var(--accent-to), 0.7) 35%, rgb(var(--c-white) / 0.08) 70%)`;
  };
  const onPointerLeave = () => {
    if (ref.current) ref.current.style.backgroundImage = REST;
  };

  return (
    <p
      ref={ref}
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="select-none bg-clip-text pt-10 text-center text-[13vw] font-bold leading-none tracking-tighter text-transparent lg:text-[9.5rem]"
      style={{ backgroundImage: REST }}
    >
      SAHIL SHESHANK
    </p>
  );
};

/** Floating back to top button; fades in after the first screen. */
export const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShow(window.scrollY > 700);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={`motion-press fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-ink-800/80 text-white shadow-lg shadow-black/20 backdrop-blur-md hover:border-white/30 ${
        show ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      style={{ transition: "opacity 200ms ease, transform 150ms var(--ease-out), border-color 200ms ease" }}
    >
      <ArrowUp size={18} weight="bold" aria-hidden="true" />
    </a>
  );
};

const Footer = () => (
  <footer className="border-t border-white/10 pb-8 pt-12">
    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-white">Sahil Sheshank</p>
        <p className="mt-1 text-sm text-neutral-500">
          © {new Date().getFullYear()} · Built with React, Tailwind CSS and Framer Motion.
        </p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap items-center gap-1">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="motion-press rounded-lg px-3 py-2 text-sm text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </div>

    <GlowName />
  </footer>
);

export default Footer;
