import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { TAGLINE } from "../constants";

/**
 * Large statement whose words light up one by one, in reading order,
 * as the paragraph scrolls through the viewport. The scroll handler is
 * throttled through requestAnimationFrame.
 */
const Tagline = () => {
  const words = TAGLINE.split(" ");
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (reduce) {
      setLit(words.length);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top reaches 85% of the viewport, 1 when the bottom reaches 45%
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = (start - rect.top) / (start - end + rect.height);
      const count = Math.round(Math.min(Math.max(progress, 0), 1) * words.length);
      setLit((prev) => (prev === count ? prev : count));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduce, words.length]);

  return (
    <section aria-label="What I do" className="border-t border-white/10 py-24">
      <p
        ref={ref}
        className="max-w-[680px] text-4xl font-semibold tracking-tight sm:text-5xl lg:max-w-4xl lg:text-6xl"
      >
        {words.map((word, i) => (
          <span
            key={i}
            className={`transition-colors duration-300 ease-standard ${i < lit ? "text-white" : "text-white/25"}`}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
    </section>
  );
};

export default Tagline;
