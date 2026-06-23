"use client";

import { useId, useState } from "react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "How long does it take to build an automation system?",
    a: "Most projects are delivered in 2-4 weeks from kickoff. Simple automations (email sequences, CRM sync) can be done in a week. Complex AI agent systems may take 4-6 weeks.",
  },
  {
    q: "What tools and platforms do you work with?",
    a: "We work with n8n, Make, Zapier, Instantly, Apify, Claude AI, GPT-4, Supabase, Pinecone, WhatsApp API, Slack, and many more. We pick the right tool for each job — no vendor lock-in.",
  },
  {
    q: "Do I need technical knowledge to use the automations?",
    a: "No. Everything we build is designed to run without you. We provide documentation, training, and ongoing support so you never need to touch the backend.",
  },
  {
    q: "What does pricing look like?",
    a: "Projects typically range from $2K-$10K depending on complexity. We offer both project-based pricing and monthly retainers for ongoing optimization. Book a discovery call for a custom quote.",
  },
  {
    q: "What if something breaks?",
    a: "All systems include monitoring and alerting. We catch issues before you do. Retainer clients get priority support with same-day fixes. Project clients get 30 days of post-launch support included.",
  },
  {
    q: "Can you work with my existing tools?",
    a: "Absolutely. We integrate with whatever you already use — your CRM, email platform, project management tools, databases. No rip-and-replace required.",
  },
];

function FAQItem({ faq }: { faq: (typeof faqs)[0] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full flex items-center justify-between py-6 text-left group cursor-pointer"
      >
        <span className="font-display text-lg font-medium text-gray-900 pr-8 group-hover:text-accent-purple transition-colors">
          {faq.q}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center transition-all duration-300 ${
            open ? "bg-accent-purple border-accent-purple rotate-45" : ""
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={open ? "text-white" : "text-gray-600"}>
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        id={panelId}
        className={`overflow-hidden transition-all duration-500 ease-out ${
          open ? "max-h-60 opacity-100 pb-6" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-gray-600 leading-relaxed pr-12">{faq.a}</p>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="section-light py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-accent-purple">
            FAQ
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
            Questions? Answers.
          </h2>
        </Reveal>

        <Reveal className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
