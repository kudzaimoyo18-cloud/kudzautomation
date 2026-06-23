"use client";

import { useEffect, useRef, useState } from "react";
import { TextScramble } from "./TextScramble";
import { MagneticButton } from "./MagneticButton";
import { useParallax } from "@/hooks/useParallax";

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const blobA = useParallax<HTMLDivElement>(-60);
  const blobB = useParallax<HTMLDivElement>(90);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let app: { dispose?: () => void } | undefined;

    import("@splinetool/runtime").then(({ Application }) => {
      app = new Application(canvas);
      (app as { load: (u: string) => Promise<void> })
        .load("https://prod.spline.design/XgF6Y71mHTL3aagq/scene.splinecode")
        .then(() => setLoaded(true));
    });

    return () => {
      app?.dispose?.();
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grain">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505] to-[#0a0a12]" />
      <div className="absolute inset-0 grid-backdrop" />

      <div
        ref={blobA}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px] pointer-events-none"
      />
      <div
        ref={blobB}
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent-purple/10 blur-[100px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          <div className="hud-scan inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-sm w-fit">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-white/80 tracking-wide">AI Automation Agency</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white">
            <TextScramble text="We Build" delay={300} />
            <br />
            <span className="text-gradient text-glow">
              <TextScramble text="AI Systems" delay={600} />
            </span>
            <br />
            <TextScramble text="That Run Your" delay={900} />
            <br />
            <TextScramble text="Business" delay={1200} />
          </h1>

          <p className="text-lg text-muted max-w-md leading-relaxed animate-fade-in" style={{ animationDelay: "1.5s", animationFillMode: "both" }}>
            Automations. Agents. Infrastructure. — So you can scale without hiring.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "1.8s", animationFillMode: "both" }}>
            <MagneticButton>
              <a
                href="https://cal.com/knievel-moyo-lsvocx"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-8 py-4 rounded-full text-base font-semibold inline-block"
              >
                Book a Call &rsaquo;
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#work"
                className="btn-outline px-8 py-4 rounded-full text-base inline-block"
              >
                See Our Work
              </a>
            </MagneticButton>
          </div>
        </div>

        <div className="relative hidden lg:flex items-center justify-center h-[640px]">
          <canvas
            ref={canvasRef}
            id="canvas3d"
            className={`w-full h-full transition-opacity duration-1000 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border-2 border-accent/30 border-t-accent animate-spin" />
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-xs text-muted tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
