"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    question: "Do you provide modular kitchen services in Sambalpur?",
    answer:
      "Yes. Interiocore provides end-to-end modular kitchen design, factory-made manufacturing, and professional installation across Sambalpur, Odisha.",
  },
  {
    question: "How much does a modular kitchen cost?",
    answer:
      "Modular kitchen prices at Interiocore start from ₹1.5 Lakh onwards depending on your kitchen layout (L-shaped, U-shaped, parallel, or straight), material selection, finishes, and hardware options. We provide transparent, itemized estimates.",
  },
  {
    question: "Can I get a customised kitchen design?",
    answer:
      "Yes. Every modular kitchen is custom-designed around your room dimensions, cooking habits, appliance placement, and storage needs.",
  },
  {
    question: "Do you provide 3D kitchen visualisation?",
    answer:
      "Yes. Before manufacturing begins, we create realistic 3D kitchen designs so you can review layouts, colours, and finishes virtually and request adjustments.",
  },
  {
    question: "What materials are available?",
    answer:
      "We offer boiling-water-resistant (BWP) marine plywood, HDHMR boards, high-gloss acrylic, laminates, veneer, PU lacquer finishes, quartz countertops, and soft-close German hardware.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "You can request a free modular kitchen consultation and quotation by calling +91 97769 91699, chatting on WhatsApp, or submitting the enquiry form on our Contact page.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-b border-zinc-200/50">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="max-w-4xl">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] mb-4 block">
            Frequently Asked Questions
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tighter text-foreground leading-[1.1] mb-12">
            Common Inquiries
          </h2>

          <div className="space-y-4">
            {faqData.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="border border-zinc-200 bg-zinc-50/50 transition-colors duration-200 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-bold text-foreground tracking-tight uppercase">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-accent shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 pt-1 text-zinc-600 font-light text-sm sm:text-base leading-relaxed border-t border-zinc-200/60">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
