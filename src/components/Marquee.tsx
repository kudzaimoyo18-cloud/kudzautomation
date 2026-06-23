"use client";

const items = [
  "AI AUTOMATION",
  "LEAD GENERATION",
  "AI AGENTS",
  "WORKFLOW DESIGN",
  "CRM INTEGRATION",
  "COLD EMAIL",
  "CHATBOTS",
  "DATA PIPELINES",
];

export function Marquee() {
  const row = items.map((item) => (
    <span key={item} className="flex items-center gap-8 whitespace-nowrap">
      <span className="text-sm font-medium tracking-[0.2em] text-muted/60">
        {item}
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
    </span>
  ));

  return (
    <div className="relative overflow-hidden py-6 border-y border-white/5 bg-[#050505]">
      <div className="flex gap-8 animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}
