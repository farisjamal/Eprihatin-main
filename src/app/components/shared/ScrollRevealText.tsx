import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  /** darkest / lightest alpha of the ink colour as words light up */
  minAlpha?: number;
  /** how many words share the lit "leading edge" (higher = softer sweep) */
  softness?: number;
}

/**
 * Renders text word-by-word, fading each word from muted grey to solid ink as
 * the element scrolls up through the viewport — the leading edge tracks the
 * reader's scroll position. Falls back to fully-lit text when the user prefers
 * reduced motion.
 */
export function ScrollRevealText({ text, className = "", minAlpha = 0.16, softness = 3 }: ScrollRevealTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [progress, setProgress] = useState(0);
  const reduced = typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) { setProgress(1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;   // top below this -> nothing lit yet
      const end = vh * 0.35;     // top above this -> fully lit
      const p = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const words = text.split(" ");
  const n = words.length;
  const lead = progress * (n + softness);

  return (
    <h2 ref={ref} className={className}>
      {words.map((w, i) => {
        const wp = Math.max(0, Math.min(1, (lead - i) / softness));
        const alpha = minAlpha + (1 - minAlpha) * wp;
        return (
          <React.Fragment key={i}>
            <span style={{ color: `rgba(23,23,26,${alpha})`, transition: "color 0.12s linear" }}>{w}</span>
            {i < n - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </h2>
  );
}
