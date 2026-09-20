import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** ms delay before the reveal transition starts (for staggering) */
  delay?: number;
  /** how far into view before triggering (0..1) */
  threshold?: number;
  style?: React.CSSProperties;
}

/**
 * Fades + lifts its children into place the first time they scroll into view.
 * Uses a single IntersectionObserver per instance and disconnects after firing.
 * Respects prefers-reduced-motion via the .reveal CSS (see theme.css).
 */
export function Reveal({ children, className = "", delay = 0, threshold = 0.15, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}
