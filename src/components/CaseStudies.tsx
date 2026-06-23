"use client";

import { useRef, useState } from "react";
import { Reveal } from "./Reveal";

const projects = [
  {
    title: "AI Lead Gen Pipeline",
    client: "Real Estate Agency",
    result: "340% more qualified leads",
    description:
      "Complete lead pipeline with Apify scraping, Clay enrichment, and Instantly cold email sequences. Automated prospect research to booked meeting.",
    tags: ["Apify", "Clay", "Instantly", "n8n"],
    color: "from-cyan-500/25 to-blue-600/10",
  },
  {
    title: "24/7 AI Support Agent",
    client: "E-commerce Brand",
    result: "18 hrs saved / week",
    description:
      "Custom AI chatbot trained on product catalog and FAQ. Handles 80% of customer queries autonomously across WhatsApp and website chat.",
    tags: ["Claude AI", "WhatsApp", "Supabase", "n8n"],
    color: "from-purple-500/25 to-pink-600/10",
  },
  {
    title: "Cold Email Revenue System",
    client: "Marketing Agency",
    result: "$47K first-month revenue",
    description:
      "Multi-channel outbound with AI-personalized emails, automated follow-ups, and CRM sync. Built on Instantly with a custom enrichment pipeline.",
    tags: ["Instantly", "GPT-4", "Sheets", "Make"],
    color: "from-amber-500/25 to-orange-600/10",
  },
  {
    title: "Content Automation Engine",
    client: "SaaS Startup",
    result: "40 posts / week on autopilot",
    description:
      "AI content pipeline that generates, edits, and schedules social content. From topic research to published post, fully automated.",
    tags: ["Claude AI", "Canva API", "Buffer", "n8n"],
    color: "from-emerald-500/25 to-green-600/10",
  },
];

const icons = [
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><rect x="3" y="11" width="18" height="10" rx="2" /><circle cx="12" cy="5" r="2" /><path d="M12 7v4" /></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>,
];

export function CaseStudies() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  return (
    <section id="work" className="relative bg-[#050505] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-backdrop opacity-60" />

      <div className="relative z-10">
        <Reveal className="max-w-7xl mx-auto px-6 mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 hud-line" />
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-accent">
              Our Work
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Real Projects.
            <br />
            <span className="text-muted">Real Results.</span>
          </h2>
        </Reveal>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto px-6 pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="hud-corners snap-center flex-shrink-0 w-[85vw] max-w-lg glass-strong rounded-2xl p-8 lift hover:border-accent/30"
            >
              <div className={`hud-scan relative w-full h-40 rounded-xl bg-gradient-to-br ${project.color} mb-6 flex items-center justify-center text-white/80 border border-white/10`}>
                {icons[i]}
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-muted uppercase tracking-wider">
                  {project.client}
                </span>
                <span className="text-xs font-semibold text-accent">
                  {project.result}
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold mb-3 text-white">
                {project.title}
              </h3>

              <p className="text-muted text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs rounded-full bg-white/5 text-muted border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {projects.map((_, i) => (
            <div key={i} className="w-8 h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{
                  width: `${Math.max(0, Math.min(100, (progress * (projects.length - 1) - (i - 0.5)) * 100))}%`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
