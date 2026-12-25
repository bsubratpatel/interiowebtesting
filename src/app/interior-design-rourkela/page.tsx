import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  Check,
  MapPin,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Interior Design Services in Rourkela | InterioCore",
  description:
    "Looking for interior design services in Rourkela? Explore customised modular kitchens, wardrobes and complete home interiors by InterioCore. Contact us today.",
  metadataBase: new URL("https://interiocore.com"),
  alternates: {
    canonical: "https://interiocore.com/interior-design-rourkela",
  },
  keywords: [
    "Interior design services in Rourkela",
    "Modular kitchen in Rourkela",
    "Wardrobe design in Rourkela",
    "Complete home interiors in Rourkela",
    "Home interior designer Rourkela",
  ],
  openGraph: {
    title: "Interior Design Services in Rourkela | InterioCore",
    description:
      "Planning a modular kitchen, custom wardrobe or complete home interiors in Rourkela? Connect with InterioCore to discuss designs, materials and finishes.",
    url: "https://interiocore.com/interior-design-rourkela",
    siteName: "InterioCore",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/living%20room/living_room%20(1).webp",
        width: 1200,
        height: 630,
        alt: "Interior Design Services in Rourkela - InterioCore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interior Design Services in Rourkela | InterioCore",
    description:
      "Planning a modular kitchen, custom wardrobe or complete home interiors in Rourkela? Connect with InterioCore to discuss designs, materials and finishes.",
    images: ["/images/living%20room/living_room%20(1).webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const rourkelaServices = [
  {
    title: "Modular Kitchen",
    description:
      "Practical kitchen layouts built around daily cooking flow, smart storage, and durable finishes.",
    image: "/images/kitchen renders/kitchen (3).webp",
    alt: "Modern U-shaped modular kitchen design inspiration for homes in Rourkela",
    whatsappMessage:
      "Hi InterioCore, I am interested in modular kitchen design in Rourkela. Please share more details.",
  },
  {
    title: "Wardrobe",
    description:
      "Custom sliding and hinged wardrobes planned to organise clothes, lofts, and bedroom space.",
    image: "/images/wardrobe/wardrobe (1).webp",
    alt: "Custom wardrobe design inspiration for bedrooms in Rourkela",
    whatsappMessage:
      "Hi InterioCore, I am interested in wardrobe design in Rourkela. Please share more details.",
  },
  {
    title: "Living Room",
    description:
      "Clean TV units, wall panelling, and seating arrangements designed for comfortable family living.",
    image: "/images/living room/living_room (1).webp",
    alt: "Contemporary living room interior design inspiration for Rourkela homes",
    whatsappMessage:
      "Hi InterioCore, I am interested in living room interior design in Rourkela. Please share more details.",
  },
  {
    title: "Complete Home Interiors",
    description:
      "Coordinated interior planning across kitchens, bedrooms, wardrobes, and living spaces.",
    image: "/images/kitchen renders/kitchen (10).webp",
    alt: "Complete home interior design inspiration for residences in Rourkela",
    whatsappMessage:
      "Hi InterioCore, I am interested in complete home interiors in Rourkela. Please share more details.",
  },
];

const planningHighlights = [
  {
    title: "Modular Kitchens Built for Daily Cooking",
    description:
      "A kitchen works best when prep, cooking, and washing zones flow naturally. We help plan L-shaped, parallel, straight, and U-shaped modular kitchens tailored to your floor space, appliance sizes, and utensil storage.",
    points: [
      "Layouts planned for both compact flats and spacious family kitchens",
      "Clear comparison of moisture-resistant boards, laminates, and acrylic shutters",
      "Thoughtful placement for chimneys, hobs, sinks, and tall pantry units",
    ],
    href: "/modular-kitchen-design-jharsuguda",
    linkLabel: "Explore Modular Kitchen Details",
  },
  {
    title: "Custom Wardrobes & Bedroom Storage",
    description:
      "Bedrooms feel calmer when everything has a dedicated place. From full-height hinged closets to space-saving sliding wardrobes with overhead lofts, we design internal storage around what you actually use.",
    points: [
      "Sliding and hinged door formats matched to room clearance",
      "Organised hanging rails, drawers, shelves, and accessory compartments",
      "Coordinated shutter finishes that suit bedroom walls and lighting",
    ],
    href: "/wardrobe-design-jharsuguda",
    linkLabel: "Explore Wardrobe Details",
  },
  {
    title: "Complete Home Interior Planning",
    description:
      "When setting up a new residence or renovating multiple rooms, keeping finishes and woodwork consistent makes the whole home feel connected. We align kitchens, wardrobes, TV units, and bedroom furniture in one plan.",
    points: [
      "Unified colour palette, laminates, and hardware across all rooms",
      "Living room TV consoles, wall panelling, and practical storage units",
      "Room-by-room scoping based on your priorities and budget",
    ],
    href: "/full-home-interior-jharsuguda",
    linkLabel: "Explore Complete Home Interiors",
  },
];

const consultationSteps = [
  {
    step: "01",
    title: "Tell Us About Your Space",
    description:
      "Call or message us on WhatsApp with your home type, room priorities, and rough dimensions or floor plan.",
  },
  {
    step: "02",
    title: "Plan Functional Layouts",
    description:
      "We discuss layout options for your kitchen, wardrobes, and living areas so storage and movement feel comfortable.",
  },
  {
    step: "03",
    title: "Choose Materials & Finishes",
    description:
      "Review core plywood grades, shutter surfaces, countertops, and hardware based on durability and daily upkeep.",
  },
  {
    step: "04",
    title: "Align on Scope & Execution",
    description:
      "Confirm the agreed woodwork scope, manufacturing coordination from our Jharsuguda facility, and next steps.",
  },
];

const serviceLinks = [
  {
    title: "Modular Kitchen Design",
    href: "/modular-kitchen-design-jharsuguda",
    summary: "Explore kitchen layouts, storage modules, and durable shutter finishes.",
  },
  {
    title: "Wardrobe Design",
    href: "/wardrobe-design-jharsuguda",
    summary: "See sliding and hinged wardrobe options for organised bedroom storage.",
  },
  {
    title: "Living Room Interiors",
    href: "/living-room-interior-design-jharsuguda",
    summary: "Review TV unit designs, wall panelling, and seating layout ideas.",
  },
  {
    title: "Bedroom Interiors",
    href: "/bedroom-interior-design-jharsuguda",
    summary: "Discover practical bedroom planning with storage and lighting.",
  },
  {
    title: "Materials & Finishes",
    href: "/materials-finishes",
    summary: "Compare core boards, laminates, acrylics, and hardware selections.",
  },
  {
    title: "Design Gallery",
    href: "/design-gallery",
    summary: "Browse interior concepts across kitchens, wardrobes, bedrooms, and living rooms.",
  },
];

const faqItems = [
  {
    question: "How does InterioCore support interior design enquiries from Rourkela?",
    answer:
      "InterioCore's studio and in-house manufacturing unit are located in Jharsuguda, Odisha. Homeowners in Rourkela can connect with us by phone, WhatsApp, or the enquiry form to discuss layouts, materials, finishes, and complete woodwork planning.",
  },
  {
    question: "Does InterioCore have an office or showroom in Rourkela?",
    answer:
      "No. Our studio is situated on Main Road, Jharsuguda, Odisha, and we support enquiries from Rourkela and surrounding regions directly from our Jharsuguda base.",
  },
  {
    question: "Can I enquire only for a modular kitchen or bedroom wardrobe?",
    answer:
      "Yes. You can reach out for a single modular kitchen, a custom wardrobe, or a TV unit without needing to book a full-home package.",
  },
  {
    question: "What factors affect modular kitchen and home interior pricing?",
    answer:
      "Costs vary depending on room dimensions, layout configuration, core board grade, shutter finishes such as laminate or acrylic, countertop stone, and hardware accessories. We discuss options tailored to your preferred budget.",
  },
  {
    question: "What materials and finishes can we select during planning?",
    answer:
      "You can discuss moisture-resistant plywood, laminate and acrylic shutter options, quartz or granite countertops, and soft-close hinges and drawer channels suited to daily Indian household use.",
  },
  {
    question: "How do I start an interior design conversation from Rourkela?",
    answer:
      "Call +91 97769 91699, tap any WhatsApp button on this page, or submit the enquiry form below with your contact details and what you are planning to design.",
  },
];

export default function RourkelaLandingPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://interiocore.com/interior-design-rourkela#service",
        "name": "Interior Design Services in Rourkela",
        "serviceType": "Interior Design",
        "url": "https://interiocore.com/interior-design-rourkela",
        "description":
          "Interior design consultation covering modular kitchens, custom wardrobes, and complete home interiors for homeowners in Rourkela, Odisha.",
        "provider": {
          "@type": "Organization",
          "name": "InterioCore",
          "url": "https://interiocore.com",
          "telephone": "+919776991699",
        },
        "areaServed": {
          "@type": "City",
          "name": "Rourkela",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://interiocore.com/interior-design-rourkela#faq",
        "mainEntity": faqItems.map((item) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer,
          },
        })),
      },
    ],
  };

  const whatsappMessage = encodeURIComponent(
    "Hi InterioCore, I am looking for interior design services in Rourkela. Please share more details."
  );

  return (
    <div className="bg-background text-foreground min-h-screen pt-24 sm:pt-28">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { name: "Cities", url: "/#cities" },
          { name: "Rourkela", url: "/interior-design-rourkela" },
        ]}
      />

      <main>
        {/* Conversion-Focused Hero */}
        <section
          id="hero"
          className="relative w-full bg-white border-b border-zinc-200/70 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
        >
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full">
            <div className="max-w-4xl flex flex-col justify-center space-y-6 sm:space-y-8">
              <div>
                <span className="text-xs sm:text-sm font-bold text-brand-accent uppercase tracking-[0.2em] block">
                  ROURKELA, ODISHA
                </span>
              </div>

              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-foreground leading-[1.08]">
                  Interior Design Services in Rourkela
                </h1>
              </div>

              <p className="text-base sm:text-lg lg:text-xl text-zinc-600 font-light leading-relaxed max-w-2xl">
                Planning a modular kitchen, custom wardrobes, or complete home interiors in Rourkela? Explore practical, well-organised designs tailored to how your family lives.
              </p>

              {/* Trust Statement */}
              <div className="border-l-2 border-brand-accent pl-4 py-2 bg-zinc-50 w-fit max-w-full">
                <p className="text-sm sm:text-base font-semibold text-foreground tracking-wide">
                  Thoughtful Interior Design. In-House Manufacturing.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="tel:+919776991699"
                  className="bg-brand-accent hover:bg-brand-accent-hover text-white transition-all hover:scale-[1.02] shadow-md rounded-none min-h-[56px] sm:min-h-[64px] px-8 sm:px-10 py-4 text-sm sm:text-base font-bold tracking-[0.08em] uppercase flex items-center justify-center gap-3 active:scale-95 duration-200 cursor-pointer text-center sm:whitespace-nowrap"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>CALL NOW: +91 97769 91699</span>
                </a>
                <a
                  href={`https://wa.me/919776991699?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border-2 border-brand-secondary hover:border-brand-accent text-brand-secondary hover:text-brand-accent transition-all rounded-none min-h-[56px] sm:min-h-[64px] px-8 sm:px-10 py-4 text-sm sm:text-base font-bold tracking-[0.08em] uppercase flex items-center justify-center gap-3 cursor-pointer text-center sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                  <span>CHAT ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Service Selection Section */}
        <section
          id="service-selection"
          className="py-16 sm:py-24 bg-zinc-50/60 border-b border-zinc-200/70"
        >
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                SELECT A SERVICE
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                What Are You Planning?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {rourkelaServices.map((item) => (
                <div
                  key={item.title}
                  className="group border border-zinc-200/80 bg-white hover:border-brand-accent transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-zinc-100">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={70}
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                    <div className="space-y-2">
                      <h3 className="text-lg font-extrabold uppercase tracking-tight text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-600 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <a
                      href={`https://wa.me/919776991699?text=${encodeURIComponent(item.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full h-12 px-4 bg-white border border-zinc-300 hover:border-brand-accent text-foreground hover:text-brand-accent transition-colors text-xs font-bold tracking-[0.12em] uppercase cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Home Interior Solutions */}
        <section
          id="solutions"
          className="py-16 sm:py-24 bg-white border-b border-zinc-200/70"
        >
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mb-12 sm:mb-16 space-y-4">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block">
                HOME INTERIOR SOLUTIONS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                Designed Around Your Space &amp; Routine
              </h2>
              <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed">
                Homeowners exploring <strong>interior design services in Rourkela</strong> often want practical clarity first—how storage will fit, which materials last well in daily use, and how each room connects. We help plan these details clearly before fabrication begins.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {planningHighlights.map((item) => (
                <div
                  key={item.title}
                  className="border border-zinc-200/80 bg-zinc-50/40 p-7 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <h3 className="text-xl font-extrabold uppercase tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-600 font-light leading-relaxed">
                      {item.description}
                    </p>
                    <ul className="space-y-2.5 pt-2">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-zinc-700 font-light leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-brand-accent shrink-0 mt-1" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-secondary hover:text-brand-accent transition-colors pt-2"
                  >
                    {item.linkLabel}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* In-House Manufacturing & Service Coverage */}
        <section
          id="manufacturing"
          className="py-16 sm:py-24 bg-zinc-50/60 border-b border-zinc-200/70"
        >
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block">
                  IN-HOUSE MANUFACTURING
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                  Jharsuguda Studio &amp; Manufacturing Supporting Rourkela
                </h2>
                <div className="space-y-4 text-zinc-600 text-base font-light leading-relaxed">
                  <p>
                    InterioCore operates its design studio and in-house manufacturing unit from <strong>Jharsuguda, Odisha</strong>. When homeowners reach out from Rourkela, the same team handling layout planning and material selection also oversees how modular cabinetry and wardrobes are fabricated.
                  </p>
                  <p>
                    Keeping manufacturing in-house helps maintain consistent sizing, edge finishing, and hardware alignment between your approved plan and the woodwork prepared for your home.
                  </p>
                  <p>
                    To be completely transparent, we do not have a separate office or showroom in Rourkela—we welcome Rourkela enquiries directly from our Jharsuguda base via phone, WhatsApp, or the online consultation form.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-wider text-zinc-700">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-zinc-200">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                    Studio &amp; Manufacturing: Jharsuguda
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-zinc-200">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                    Enquiries Welcome: Rourkela &amp; Nearby Areas
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 relative h-80 sm:h-96 w-full border border-zinc-200 bg-zinc-100 overflow-hidden">
                <Image
                  src="/images/kitchen renders/kitchen (5).webp"
                  alt="Parallel modular kitchen cabinetry design concept supporting Rourkela home interiors"
                  fill
                  loading="lazy"
                  decoding="async"
                  quality={70}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-brand-secondary/20" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-sm border border-zinc-200 text-foreground">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                    INTERIOCORE STUDIO
                  </p>
                  <p className="text-xs text-zinc-600 font-normal mt-0.5">
                    Main Road, Jharsuguda, Odisha 768201
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Consultation & Project Discussion Process */}
        <section
          id="process"
          className="py-16 sm:py-24 bg-white border-b border-zinc-200/70"
        >
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                HOW IT WORKS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                Consultation &amp; Planning Process
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {consultationSteps.map((item) => (
                <div
                  key={item.step}
                  className="border border-zinc-200/80 bg-zinc-50/40 p-6 sm:p-7 space-y-4"
                >
                  <span className="text-3xl font-extrabold text-brand-accent/80 block leading-none">
                    {item.step}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Service & Resource Links */}
        <section
          id="services"
          className="py-16 sm:py-24 bg-zinc-50/60 border-b border-zinc-200/70"
        >
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                EXPLORE FURTHER
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                Interior Services, Materials &amp; Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceLinks.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group bg-white border border-zinc-200/80 hover:border-brand-accent p-6 flex flex-col justify-between transition-colors shadow-xs hover:shadow-md"
                >
                  <div className="space-y-2">
                    <h3 className="text-base font-bold uppercase tracking-tight text-foreground group-hover:text-brand-accent transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-600 font-light leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-secondary group-hover:text-brand-accent transition-colors">
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Final Contact CTA */}
        <section className="py-16 sm:py-24 bg-white border-b border-zinc-200/70 text-center">
          <div className="max-w-3xl mx-auto px-6 space-y-6">
            <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block">
              START A DISCUSSION
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground">
              Planning Home Interiors in Rourkela?
            </h2>
            <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed">
              Speak with our team about your modular kitchen, wardrobe, or complete home interior requirements, or submit your details below.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <a
                href="tel:+919776991699"
                className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-white transition-all hover:scale-[1.02] px-10 min-h-[56px] sm:min-h-[64px] py-4 text-sm font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-3 shadow-md cursor-pointer"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>CALL NOW</span>
              </a>
              <a
                href={`https://wa.me/919776991699?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white border-2 border-brand-secondary hover:border-brand-accent text-brand-secondary hover:text-brand-accent transition-all px-8 min-h-[56px] sm:min-h-[64px] py-4 text-sm font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-3 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                <span>CHAT ON WHATSAPP</span>
              </a>
            </div>
            <p className="text-sm text-zinc-600 font-medium pt-1">
              Official Studio Number:{" "}
              <a
                href="tel:+919776991699"
                className="text-foreground hover:text-brand-accent underline transition-colors"
              >
                +91 97769 91699
              </a>
            </p>
          </div>
        </section>

        {/* Enquiry Form */}
        <section
          id="enquiry-form"
          className="py-16 sm:py-24 bg-white border-b border-zinc-200/70 scroll-mt-28"
        >
          <div className="max-w-2xl mx-auto px-6 lg:px-12">
            <div className="shadow-lg border border-zinc-200 bg-white">
              <ContactForm
                initialCity="Rourkela"
                title="ENQUIRE ABOUT YOUR PROJECT"
                subtitle="Share your requirement and we will get in touch to discuss your interior design."
              />
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section id="faq" className="py-16 sm:py-24 bg-zinc-50/60">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                QUESTIONS &amp; ANSWERS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                Frequently Asked Questions
              </h2>
              <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed mt-4">
                Common questions from homeowners enquiring about modular kitchens, wardrobes, and interior planning from Rourkela.
              </p>
            </div>

            <div className="space-y-4">
              {faqItems.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="group bg-white border border-zinc-200/80 transition-all duration-200 overflow-hidden"
                  open={idx === 0}
                >
                  <summary className="flex items-center justify-between p-6 sm:p-7 cursor-pointer list-none select-none text-foreground hover:text-brand-accent transition-colors">
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight pr-4">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className="w-5 h-5 text-zinc-500 group-hover:text-brand-accent transition-transform duration-300 group-open:rotate-180 shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-sm sm:text-base text-zinc-600 font-light leading-relaxed border-t border-zinc-100 pt-4">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
