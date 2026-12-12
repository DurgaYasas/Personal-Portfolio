"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: "0px 0px -35px 0px",
  });

  useEffect(() => {
    const element = ref.current;
    if (!inView || reduced || !element?.animate) return;

    // Keep the HTML visible by default. The browser owns this temporary
    // entrance effect, so content also stays readable without hydration.
    const animation = element.animate(
      [
        { opacity: 0, transform: "translateY(22px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 650,
        delay: delay * 1000,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      },
    );
    return () => animation.cancel();
  }, [inView, reduced, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
