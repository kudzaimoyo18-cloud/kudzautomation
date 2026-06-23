"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

const stats = [
  { value: 50, suffix: "+", label: "Automations Deployed" },
  { value: 12, suffix: "M+", label: "Emails Sent" },
  { value: 310, suffix: "%", label: "Average ROI" },
  { value: 24, suffix: "/7", label: "AI Agents Running" },
];

function Counter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let frame = 0;
    const totalFrames = 60;
    const increment = target / totalFrames;

    const timer = setInterval(() => {
      frame++;
      setCount(Math.min(Math.round(increment * frame), target));
      if (frame >= totalFrames) clearInterval(timer);
    }, 30);

    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span>
      {count}
      <span className="text-accent text-glow">{suffix}</span>
    </span>
  );
}

export function Stats() {
  const { ref, isInView } = useInView(0.3);

  return (
    <section className="relative py-20 bg-[#050505] border-y border-white/5 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 hud-line hud-scan h-px" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="hud-corners relative text-center bg-[#070707] px-6 py-10 group hover:bg-[#0b0b0f] transition-colors duration-500"
            >
              <div className="font-display text-5xl sm:text-6xl font-bold mb-2 text-white">
                <Counter
                  target={stat.value}
                  suffix={stat.suffix}
                  active={isInView}
                />
              </div>
              <p className="text-sm text-muted tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
