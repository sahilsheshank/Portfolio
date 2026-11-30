import { useState } from "react";
import { Moon, Sun } from "@phosphor-icons/react";
import { useReducedMotion } from "framer-motion";
import { BlurSwap } from "./ui";

const currentTheme = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "light" ? "light" : "dark";

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#FAFAFA" : "#000000");
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* storage unavailable; theme still applies for this visit */
  }
};

/** Sun / moon button that switches between light and dark. */
const ThemeToggle = ({ className = "" }) => {
  const [theme, setTheme] = useState(currentTheme);
  const reduce = useReducedMotion();
  const next = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    const swap = () => {
      applyTheme(next);
      setTheme(next);
    };
    // A short crossfade of the whole page (View Transitions), when supported
    if (document.startViewTransition && !reduce) document.startViewTransition(swap);
    else swap();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`motion-press flex h-10 w-10 items-center justify-center rounded-full text-neutral-300 hover:bg-white/10 hover:text-white ${className}`}
    >
      <BlurSwap swapKey={theme}>
        {theme === "dark" ? <Sun size={18} weight="bold" aria-hidden="true" /> : <Moon size={18} weight="bold" aria-hidden="true" />}
      </BlurSwap>
    </button>
  );
};

export default ThemeToggle;
