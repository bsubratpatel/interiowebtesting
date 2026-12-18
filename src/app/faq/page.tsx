import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Modular Kitchen FAQs in Sambalpur | Interiocore",
  description:
    "Find answers to common questions about modular kitchen prices, 3D kitchen design, materials, and installation timelines in Sambalpur, Odisha.",
  alternates: {
    canonical: "https://mymodularkitchen.space/faq",
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://mymodularkitchen.space/faq#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do you provide modular kitchen services in Sambalpur?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Interiocore provides end-to-end modular kitchen design, factory-made manufacturing, and professional installation across Sambalpur, Odisha.",
        },
      },
      {
        "@type": "Question",
        "name": "How much does a modular kitchen cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Modular kitchen prices at Interiocore start from ₹1.5 Lakh onwards depending on your kitchen layout (L-shaped, U-shaped, parallel, or straight), material selection, finishes, and hardware options. We provide transparent, itemized estimates.",
        },
      },
      {
        "@type": "Question",
        "name": "Can I get a customised kitchen design?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Every modular kitchen is custom-designed around your room dimensions, cooking habits, appliance placement, and storage needs.",
        },
      },
      {
        "@type": "Question",
        "name": "Do you provide 3D kitchen visualisation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Before manufacturing begins, we create realistic 3D kitchen designs so you can review layouts, colours, and finishes virtually and request adjustments.",
        },
      },
      {
        "@type": "Question",
        "name": "What materials are available?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer boiling-water-resistant (BWP) marine plywood, HDHMR boards, high-gloss acrylic, laminates, veneer, PU lacquer finishes, quartz countertops, and soft-close German hardware.",
        },
      },
      {
        "@type": "Question",
        "name": "How can I request a quotation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can request a free modular kitchen consultation and quotation by calling +91 97769 91699, chatting on WhatsApp, or submitting the enquiry form on our Contact page.",
        },
      },
    ],
  };

  return (
    <div className="bg-background text-foreground min-h-screen pt-24 sm:pt-28">
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { name: "FAQ", url: "/faq" },
        ]}
      />

      <main className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12">
        <div className="mb-8">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] mb-4 block">
            Got Questions?
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tighter text-foreground leading-[1]">
            Frequently Asked Questions
          </h1>
          <p className="text-zinc-500 font-light text-base max-w-2xl mt-4 leading-relaxed">
            Everything you need to know about our modular kitchen design process, 3D visualisation, pricing, materials, and installation in Sambalpur.
          </p>
        </div>

        {/* FAQ Section Component */}
        <FAQSection />

        {/* CTA Block */}
        <section className="mt-20 py-16 px-8 bg-zinc-900 text-white text-center flex flex-col items-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
            Have a Question Not Listed Here?
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl font-light">
            {/* TODO: Human Review Needed */}
            Reach out directly to our team via phone, WhatsApp, or email and we will be happy to assist you.
          </p>
          <Link
            href="/contact"
            className="bg-brand-accent hover:bg-brand-accent-hover text-white transition-colors px-10 h-14 text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Contact Our Team
          </Link>
        </section>
      </main>
    </div>
  );
}
