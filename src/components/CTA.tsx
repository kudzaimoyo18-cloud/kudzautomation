"use client";

import { MagneticButton } from "./MagneticButton";
import { TextScramble } from "./TextScramble";
import { useInView } from "@/hooks/useInView";
import { useParallax } from "@/hooks/useParallax";

export function CTA() {
  const { ref, isInView } = useInView(0.3);
  const glow = useParallax<HTMLDivElement>(-70);

  return (
    <section className="relative py-32 lg:py-40 overflow-hidden bg-[#050505] grain">
      <div className="absolute inset-0 grid-backdrop" />
      <div className="absolute inset-0">
        <div
          ref={glow}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/8 blur-[150px]"
        />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-accent-purple/8 blur-[100px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="hud-corners relative glass rounded-3xl px-8 py-16 sm:px-16 text-center">
          <h2
            className={`font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-white transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ready to{" "}
            <span className="text-gradient text-glow">
              {isInView && <TextScramble text="automate" delay={400} />}
            </span>
            ?
          </h2>

          <p
            className={`text-lg text-muted max-w-xl mx-auto mb-10 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Book a free 30-minute discovery call. We will show you exactly what we
            can automate in your business — and how fast we can ship it.
          </p>

          <div
            className={`flex justify-center transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <MagneticButton>
              <a
                href="https://cal.com/knievel-moyo-lsvocx"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-10 py-5 rounded-full text-lg font-semibold inline-block"
              >
                Book a Call &rarr;
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
