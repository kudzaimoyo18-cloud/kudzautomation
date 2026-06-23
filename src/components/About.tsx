"use client";

import { Reveal } from "./Reveal";

const techStack = [
  "n8n", "Claude AI", "GPT-4", "Instantly", "Apify",
  "Make", "Supabase", "Pinecone", "Python", "Next.js",
  "WhatsApp API", "Slack", "Modal", "Google Sheets",
];

export function About() {
  return (
    <section id="about" className="section-light py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="hud-corners w-full aspect-square max-w-md rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden flex items-center justify-center border border-gray-200">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-accent-purple mx-auto mb-4 flex items-center justify-center">
                    <span className="font-display text-3xl font-bold text-white">K</span>
                  </div>
                  <p className="text-gray-500 text-sm">Your photo here</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-xl bg-accent/10 -z-10" />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-accent-purple" />
              <span className="text-sm font-medium tracking-[0.2em] uppercase text-accent-purple">
                About
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              The person behind
              <br />
              <span className="text-gray-400">the automations.</span>
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
              <p>
                I am Kudzai — I build AI systems that replace manual work with
                intelligent automation. From lead generation pipelines to AI
                agents that handle customer support 24/7.
              </p>
              <p>
                Every system I build is designed to run without you. No babysitting,
                no daily check-ins. Just results delivered on autopilot while you
                focus on growing your business.
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700 border border-gray-200 hover:border-accent/40 hover:text-gray-900 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
