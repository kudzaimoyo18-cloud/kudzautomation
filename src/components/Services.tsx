"use client";

import { useRef, useState } from "react";
import { Reveal } from "./Reveal";

type Service = {
  title: string;
  description: string;
  tags: string[];
  span: string;
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    title: "AI Agents & Chatbots",
    description:
      "Custom conversational AI that handles sales, support, and booking 24/7. Trained on your data, deployed across every channel.",
    tags: ["Claude AI", "GPT-4", "WhatsApp", "Slack"],
    span: "md:col-span-4",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v4" />
        <line x1="8" y1="16" x2="8" y2="16" />
        <line x1="16" y1="16" x2="16" y2="16" />
      </svg>
    ),
  },
  {
    title: "Workflow Automation",
    description:
      "n8n, Make, Zapier — we connect your tools so nothing falls through the cracks. From CRM updates to invoicing, fully hands-off.",
    tags: ["n8n", "Make", "Zapier", "APIs"],
    span: "md:col-span-2",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="12" r="3" />
        <path d="M9 6h6a2 2 0 0 1 2 2v1M9 18h6a2 2 0 0 0 2-2v-1" />
      </svg>
    ),
  },
  {
    title: "Lead Generation Machines",
    description:
      "Scraping, enrichment, cold email — automated pipelines that fill your calendar with qualified leads on autopilot.",
    tags: ["Instantly", "Apify", "Apollo", "Clay"],
    span: "md:col-span-2",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
      </svg>
    ),
  },
  {
    title: "AI Infrastructure",
    description:
      "Custom backends, vector databases, and AI pipelines built to scale. From RAG systems to multi-agent architectures.",
    tags: ["Supabase", "Pinecone", "Modal", "Python"],
    span: "md:col-span-4",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="3" y="4" width="18" height="6" rx="1" />
        <rect x="3" y="14" width="18" height="6" rx="1" />
        <line x1="7" y1="7" x2="7" y2="7" />
        <line x1="7" y1="17" x2="7" y2="17" />
      </svg>
    ),
  },
];

function ServiceCard({ service }: { service: Service }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMouse = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const handleLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovering(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={handleLeave}
      className="hud-corners group relative glass-strong rounded-2xl p-8 overflow-hidden cursor-default h-full"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${hovering ? 1.015 : 1})`,
        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent/5 via-transparent to-accent-purple/5" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-accent bg-accent/10 border border-accent/20 group-hover:scale-110 transition-transform duration-300">
          {service.icon}
        </div>

        <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-glow transition-all">
          {service.title}
        </h3>

        <p className="text-muted leading-relaxed mb-6 text-sm flex-1">
          {service.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-white/70 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative bg-[#050505] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-backdrop" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <Reveal className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 hud-line" />
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-accent">
              What We Build
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Intelligence,
            <br />
            <span className="text-gradient">automated.</span>
          </h2>
        </Reveal>

        <Reveal stagger className="grid md:grid-cols-6 gap-5">
          {services.map((service) => (
            <div data-reveal-item key={service.title} className={service.span}>
              <ServiceCard service={service} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
