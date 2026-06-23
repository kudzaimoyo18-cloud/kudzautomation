"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** stagger children with [data-reveal-item] instead of revealing the whole block */
  stagger?: boolean;
  /** y-offset in px to travel from (default 48) */
  y?: number;
  /** delay in seconds */
  delay?: number;
  as?: "div" | "section" | "ul" | "header";
};

/**
 * Scroll-triggered reveal. Animates compositor-friendly props (opacity, transform).
 * Honors prefers-reduced-motion by rendering content immediately with no motion.
 */
export function Reveal({
  children,
  className,
  stagger = false,
  y = 48,
  delay = 0,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const targets = stagger
        ? el.querySelectorAll<HTMLElement>("[data-reveal-item]")
        : [el];

      gsap.from(targets, {
        opacity: 0,
        y,
        duration: 0.9,
        delay,
        ease: "power3.out",
        stagger: stagger ? 0.12 : 0,
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });
    }, el);

    return () => ctx.revert();
  }, [stagger, y, delay]);

  const Tag = as;
  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
