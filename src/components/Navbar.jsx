import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DownloadSimple } from "@phosphor-icons/react";
import { NAV_LINKS, RESUME_URL } from "../constants";
import { EASE_OUT } from "./ui";
import ThemeToggle from "./ThemeToggle";
import { setScrollLocked } from "../lib/smoothScroll";

const useActiveSection = () => {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
};

// Two lines that morph into an X (transform only, strong ease-in-out for on-screen movement)
const MenuToggle = ({ open, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={open ? "Close menu" : "Open menu"}
    aria-expanded={open}
    aria-controls="mobile-menu"
    className="motion-press relative flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 md:hidden"
  >
    <span
      className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-in-out ${
        open ? "rotate-45" : "-translate-y-1"
      }`}
    />
    <span
      className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-in-out ${
        open ? "-rotate-45" : "translate-y-1"
      }`}
    />
  </button>
);

const Navbar = () => {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  // Keyboard initiated actions should not animate
  const [instantClose, setInstantClose] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    setScrollLocked(open);
    const onKey = (e) => {
      if (e.key === "Escape" && open) {
        setInstantClose(true);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      setScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    setInstantClose(false);
    setOpen((o) => !o);
  };
  const close = () => {
    setInstantClose(false);
    setOpen(false);
  };

  const panel = {
    hidden: { opacity: 0 },
    shown: { opacity: 1, transition: { duration: 0.25, ease: EASE_OUT } },
    // Exit is faster than enter; instant when closed from the keyboard
    gone: (instant) => ({ opacity: 0, transition: { duration: instant ? 0 : 0.15, ease: EASE_OUT } }),
  };

  const linkClass = (id) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 ease-standard ${
      active === id ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white"
    }`;

  return (
    <>
      <header className="fixed inset-x-4 top-4 z-50 flex justify-center">
        <nav
          aria-label="Primary"
          className="flex w-full items-center justify-between gap-2 rounded-full border border-white/10 bg-ink-800/60 p-2 shadow-lg shadow-black/40 backdrop-blur-md md:w-auto"
        >
          <a
            href="#top"
            onClick={close}
            className="motion-press flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-white to-neutral-300 text-sm font-bold tracking-tight text-black"
            aria-label="Sahil Sheshank, back to top"
          >
            SS
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={linkClass(id)} aria-current={active === id ? "true" : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <a
              href={RESUME_URL}
              className="motion-press hidden items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-black hover:bg-neutral-200 md:inline-flex"
            >
              Resume
              <DownloadSimple size={16} weight="bold" aria-hidden="true" />
            </a>
            <MenuToggle open={open} onClick={toggle} />
          </div>
        </nav>
      </header>

      <AnimatePresence custom={instantClose}>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-black/90 px-6 pb-12 pt-24 backdrop-blur-xl md:hidden"
            custom={instantClose}
            variants={panel}
            initial="hidden"
            animate="shown"
            exit="gone"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, transform: reduce ? "translateY(0px)" : "translateY(24px)" }}
                  animate={{ opacity: 1, transform: "translateY(0px)" }}
                  transition={{ duration: 0.35, ease: EASE_OUT, delay: Math.min(i * 0.05, 0.3) }}
                >
                  <a
                    href={`#${id}`}
                    onClick={close}
                    aria-current={active === id ? "true" : undefined}
                    className={`block py-2 text-4xl font-semibold tracking-tight transition-colors duration-200 ease-standard ${
                      active === id ? "text-gradient-accent" : "text-neutral-500 hover:text-white"
                    }`}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href={RESUME_URL}
              onClick={close}
              initial={{ opacity: 0, transform: reduce ? "translateY(0px)" : "translateY(24px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.35, ease: EASE_OUT, delay: 0.25 }}
              className="motion-press mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 text-base font-semibold text-black"
            >
              Download resume
              <DownloadSimple size={18} weight="bold" aria-hidden="true" />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
