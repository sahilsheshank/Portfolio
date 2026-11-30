/**
 * Soft aurora glows behind the whole page. Radial gradients (no filter blur),
 * drifting with CSS keyframes so the motion runs off the main thread.
 * Movement stops for people who prefer reduced motion.
 */
const blobs = [
  {
    className: "-left-[20%] -top-[25%] h-[720px] w-[720px] animate-aurora-a",
    color: "rgba(var(--glow-1), var(--glow-a1))",
  },
  {
    className: "-right-[25%] top-[5%] h-[680px] w-[680px] animate-aurora-b",
    color: "rgba(var(--glow-2), var(--glow-a2))",
  },
  {
    className: "left-[25%] top-[45%] h-[620px] w-[620px] animate-aurora-c",
    color: "rgba(var(--glow-3), var(--glow-a3))",
  },
];

const Background = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    {blobs.map((b, i) => (
      <div
        key={i}
        className={`absolute rounded-full will-change-transform motion-reduce:animate-none ${b.className}`}
        style={{ background: `radial-gradient(circle at center, ${b.color}, transparent 65%)` }}
      />
    ))}
    {/* Keeps text contrast high further down the page */}
    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-transparent to-black/70" />
  </div>
);

export default Background;
