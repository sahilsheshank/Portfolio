import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Momentum ("inertia") scrolling for wheel and trackpad, plus smooth in-page
// anchor links. Lenis moves the real window scroll, so framer-motion's
// useScroll and section scroll-margin-top keep working unchanged.
let lenis = null;

export function startSmoothScroll() {
  if (lenis || typeof window === "undefined") return lenis;
  // Respect visitors who ask for less motion: keep native scrolling.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    autoRaf: true,
    anchors: true,
  });
  return lenis;
}

export function stopSmoothScroll() {
  lenis?.destroy();
  lenis = null;
}

// Pause while overlays (like the mobile menu) are open, so the page behind stays put.
export function setScrollLocked(locked) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}
