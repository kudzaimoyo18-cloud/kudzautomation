"use client";

import { Reveal } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "We audit your current stack and identify every automation opportunity. You tell us what is painful — we map the solution.",
    duration: "30 min call",
  },
  {
    number: "02",
    title: "Build & Deploy",
    description:
      "Our team builds, tests, and deploys your AI systems in 2-4 weeks. No fluff, no scope creep — just working automations.",
    duration: "2-4 weeks",
  },
  {
    number: "03",
    title: "Scale & Optimize",
    description:
      "We monitor, iterate, and scale what works. You focus on growth while your AI systems handle the rest.",
    duration: "Ongoing",
  },
];

export function Process() {
  return (
    <section id="process" className="section-light py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-accent-purple" />
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-accent-purple">
              Our Process
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">
            How It Works.
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Three steps. Zero complexity.
          </p>
        </Reveal>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent-purple to-transparent hidden md:block" />

          <Reveal stagger className="space-y-12">
            {steps.map((step) => (
              <div key={step.number} data-reveal-item className="relative md:pl-20">
                <div className="absolute left-4 top-2 w-8 h-8 rounded-full bg-white border-2 border-accent items-center justify-center text-xs font-bold text-accent hidden md:flex">
                  {step.number}
                </div>

                <div className="lift bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-accent/30">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="md:hidden text-sm font-bold text-accent mb-2 block">
                        Step {step.number}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-gray-900">
                        {step.title}
                      </h3>
                    </div>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent-purple whitespace-nowrap">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
