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
  title: "Interior Design Services in Sambalpur | InterioCore",
  description:
    "Looking for interior design services in Sambalpur? Explore customised modular kitchens, wardrobes and complete home interiors by InterioCore. Contact InterioCore today.",
  metadataBase: new URL("https://interiocore.com"),
  alternates: {
    canonical: "https://interiocore.com/interior-design-sambalpur",
  },
  keywords: [
    "Interior design services in Sambalpur",
    "Modular kitchen in Sambalpur",
    "Home interior design in Sambalpur",
    "Wardrobe design in Sambalpur",
    "Complete home interiors in Sambalpur",
  ],
  openGraph: {
    title: "Interior Design Services in Sambalpur | InterioCore",
    description:
      "Looking for interior design services in Sambalpur? Explore customised modular kitchens, wardrobes and complete home interiors by InterioCore. Contact InterioCore today.",
    url: "https://interiocore.com/interior-design-sambalpur",
    siteName: "InterioCore",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/living%20room/living_room%20(1).webp",
        width: 1200,
        height: 630,
        alt: "Interior Design & Modular Kitchen in Sambalpur - InterioCore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interior Design Services in Sambalpur | InterioCore",
    description:
      "Looking for interior design services in Sambalpur? Explore customised modular kitchens, wardrobes and complete home interiors by InterioCore. Contact InterioCore today.",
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

const sambalpurServices = [
  {
    title: "Modular Kitchen",
    description:
      "Smart kitchen layouts designed around your cooking routine, storage needs, and finish preferences.",
    image: "/images/kitchen renders/kitchen (2).webp",
    alt: "Customised modular kitchen design inspiration for homes in Sambalpur",
    whatsappMessage:
      "Hi InterioCore, I am interested in modular kitchen design in Sambalpur. Please share more details.",
  },
  {
    title: "Wardrobe",
    description:
      "Space-efficient hinged and sliding wardrobes built to keep bedrooms neat and well organised.",
    image: "/images/wardrobe/wardrobe (2).webp",
    alt: "Modern wardrobe design inspiration for bedrooms in Sambalpur",
    whatsappMessage:
      "Hi InterioCore, I am interested in wardrobe design in Sambalpur. Please share more details.",
  },
  {
    title: "Living Room",
    description:
      "Inviting living areas with thoughtful TV units, wall panelling, lighting, and balanced seating flow.",
    image: "/images/living room/living_room (1).webp",
    alt: "Contemporary living room interior design inspiration for Sambalpur homes",
    whatsappMessage:
      "Hi InterioCore, I am interested in living room interior design in Sambalpur. Please share more details.",
  },
  {
    title: "Complete Home Interiors",
    description:
      "Coordinated planning across kitchens, wardrobes, bedrooms, and living spaces for a unified home.",
    image: "/images/kitchen renders/kitchen (7).webp",
    alt: "Complete home interior design inspiration for residences in Sambalpur",
    whatsappMessage:
      "Hi InterioCore, I am interested in complete home interiors in Sambalpur. Please share more details.",
  },
];

const planningHighlights = [
  {
    title: "Modular Kitchen Design & Planning",
    description:
      "Every kitchen is planned around how your household actually cooks and stores essentials. We help map straight, L-shaped, parallel, or U-shaped layouts with sensible work zones, appliance placement, tall units, and easy-to-clean shutter finishes.",
    points: [
      "Workflow-first layouts for compact apartments and spacious family homes",
      "Guidance on core boards, countertops, laminates, acrylics, and hardware",
      "Dedicated space for chimneys, built-in ovens, sinks, and daily cookware",
    ],
    href: "/modular-kitchen-design-jharsuguda",
    linkLabel: "Explore Modular Kitchen Details",
  },
  {
    title: "Wardrobe & Storage Solutions",
    description:
      "Well-planned storage makes everyday routines simpler. Whether a room suits sliding doors to save floor clearance or hinged shutters for full access, each wardrobe interior is organised around your clothing, luggage, and accessory needs.",
    points: [
      "Sliding, hinged, and loft storage configurations tailored to wall dimensions",
      "Custom internal layouts with hanging sections, drawers, and shelving",
      "Finish options chosen to blend cleanly with bedroom walls and lighting",
    ],
    href: "/wardrobe-design-jharsuguda",
    linkLabel: "Explore Wardrobe Details",
  },
  {
    title: "Complete Home Interior Solutions",
    description:
      "When you are furnishing a new flat or independent house, coordinating colours, woodwork, and lighting across rooms matters. We bring kitchens, wardrobes, TV units, living rooms, and bedrooms into one cohesive plan.",
    points: [
      "Consistent material palettes and hardware choices across all rooms",
      "Living room focal points including TV consoles and wall panelling",
      "Practical room-by-room scoping so nothing essential is overlooked",
    ],
    href: "/full-home-interior-jharsuguda",
    linkLabel: "Explore Complete Home Interiors",
  },
];

const consultationSteps = [
  {
    step: "01",
    title: "Share Your Requirements",
    description:
      "Call us, send a WhatsApp message, or submit the enquiry form with your property type, room priorities, and rough floor plan if available.",
  },
  {
    step: "02",
    title: "Design & Layout Discussion",
    description:
      "We walk through practical layouts for your kitchen, wardrobes, or living areas so movement, storage, and ventilation work comfortably.",
  },
  {
    step: "03",
    title: "Materials & Finishes Review",
    description:
      "Compare plywood grades, laminates, acrylic finishes, countertops, and hardware options based on durability, upkeep, and preferred budget.",
  },
  {
    step: "04",
    title: "Scope & Next Steps",
    description:
      "Once the plan feels right, we align on the agreed scope of woodwork, manufacturing coordination from Jharsuguda, and execution steps.",
  },
];

const serviceLinks = [
  {
    title: "Modular Kitchen Design",
    href: "/modular-kitchen-design-jharsuguda",
    summary: "Layout ideas, storage modules, and material choices for Indian cooking.",
  },
  {
    title: "Wardrobe Design",
    href: "/wardrobe-design-jharsuguda",
    summary: "Sliding and hinged closets planned around bedroom clearance and storage.",
  },
  {
    title: "Living Room Interiors",
    href: "/living-room-interior-design-jharsuguda",
    summary: "TV unit concepts, wall panelling, and seating arrangements for family spaces.",
  },
  {
    title: "Bedroom Interiors",
    href: "/bedroom-interior-design-jharsuguda",
    summary: "Calm, functional bedroom layouts combining storage, lighting, and finishes.",
  },
  {
    title: "Materials & Finishes",
    href: "/materials-finishes",
    summary: "Compare core boards, surface finishes, and hardware options before deciding.",
  },
  {
    title: "Design Gallery",
    href: "/design-gallery",
    summary: "Browse interior design concepts for kitchens, bedrooms, wardrobes, and living rooms.",
  },
];

const faqItems = [
  {
    question: "How does InterioCore handle interior design projects in Sambalpur?",
    answer:
      "Our studio and in-house manufacturing unit are based in Jharsuguda, Odisha. We welcome enquiries from homeowners in Sambalpur, discuss your layout, material, and finish requirements directly, and plan woodwork and modular cabinetry to suit your home.",
  },
  {
    question: "Does InterioCore have an office in Sambalpur?",
    answer:
      "No. InterioCore operates from our studio on Main Road, Jharsuguda, Odisha, and supports enquiries from nearby cities including Sambalpur. You can start the discussion over phone, WhatsApp, or the online enquiry form before deciding on the next step.",
  },
  {
    question: "Can I enquire only for a modular kitchen or wardrobe?",
    answer:
      "Yes. You do not need to plan an entire house at once. Many homeowners reach out for a single modular kitchen, a bedroom wardrobe, or a TV unit, and we scope the discussion around the exact space you want to improve.",
  },
  {
    question: "How is the cost of a modular kitchen or home interior decided?",
    answer:
      "Project cost depends on room dimensions, layout complexity, choice of core board and shutter finishes, countertop stone, and hardware accessories. After understanding your requirements, we can discuss options that fit your preferred budget range.",
  },
  {
    question: "What materials and finishes can we discuss during consultation?",
    answer:
      "You can review options such as moisture-resistant plywood, laminate and acrylic shutter finishes, countertop materials, and soft-close storage hardware so the final selections match your cooking habits, upkeep preferences, and room lighting.",
  },
  {
    question: "How do I start a home interior discussion from Sambalpur?",
    answer:
      "Simply call +91 97769 91699, message us on WhatsApp, or fill in the enquiry form on this page with your name, phone number, and what you are planning. Sharing basic room measurements or photos helps make the first conversation more useful.",
  },
];

export default function SambalpurLandingPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://interiocore.com/interior-design-sambalpur#service",
        "name": "Interior Design Services in Sambalpur",
        "serviceType": "Interior Design",
        "url": "https://interiocore.com/interior-design-sambalpur",
        "description":
          "Interior design consultation covering modular kitchens, customised wardrobes, and complete home interiors for homeowners in Sambalpur, Odisha.",
        "provider": {
          "@type": "Organization",
          "name": "InterioCore",
          "url": "https://interiocore.com",
          "telephone": "+919776991699",
        },
        "areaServed": {
          "@type": "City",
          "name": "Sambalpur",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://interiocore.com/interior-design-sambalpur#faq",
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
    "Hi InterioCore, I am looking for interior design services in Sambalpur. Please share more details."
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
          { name: "Sambalpur", url: "/interior-design-sambalpur" },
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
                  SAMBALPUR, ODISHA
                </span>
              </div>

              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-foreground leading-[1.08]">
                  Interior Design Services in Sambalpur
                </h1>
              </div>

              <p className="text-base sm:text-lg lg:text-xl text-zinc-600 font-light leading-relaxed max-w-2xl">
                From customised modular kitchens and wardrobes to complete home interiors, explore thoughtfully planned designs for your home.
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
                  <span>CALL NOW: +91 9776991699</span>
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
                What Would You Like to Design?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {sambalpurServices.map((item) => (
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
                      className="inline-flex items-center justify-center gap-2 w-full h-12 px-4 bg-white border border-zinc-500 hover:border-brand-accent text-foreground hover:text-brand-accent transition-colors text-xs font-bold tracking-[0.12em] uppercase cursor-pointer"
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
                Practical Planning for Everyday Living
              </h2>
              <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed">
                Homeowners looking for <strong>interior design services in Sambalpur</strong> often need practical answers—how to fit better storage, choose durable surfaces, and plan woodwork that stays easy to maintain. We focus on clear, functional decisions before anything moves to production.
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

        {/* In-House Manufacturing in Jharsuguda Supporting Sambalpur */}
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
                  Crafted in Jharsuguda, Supporting Homes in Sambalpur
                </h2>
                <div className="space-y-4 text-zinc-600 text-base font-light leading-relaxed">
                  <p>
                    InterioCore&apos;s studio and in-house manufacturing setup are located in <strong>Jharsuguda, Odisha</strong>. For homeowners enquiring from Sambalpur, this means the same team that discusses your layout, materials, and finishes also stays directly connected to how modular cabinetry and woodwork are prepared.
                  </p>
                  <p>
                    Instead of handing your drawings off to disconnected third-party workshops, having manufacturing in-house helps keep dimensions, edge finishes, shutter alignment, and storage fittings consistent with what was approved during planning.
                  </p>
                  <p>
                    We are upfront about our location: we do not operate a separate showroom in Sambalpur. Instead, we support projects across western Odisha directly from Jharsuguda—starting with clear phone, WhatsApp, or form-based consultations.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-wider text-zinc-700">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-zinc-200">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                    Studio &amp; Manufacturing: Jharsuguda
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-zinc-200">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                    Enquiries Welcome: Sambalpur &amp; Nearby Areas
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 relative h-80 sm:h-96 w-full border border-zinc-200 bg-zinc-100 overflow-hidden">
                <Image
                  src="/images/kitchen renders/kitchen (5).webp"
                  alt="Parallel modular kitchen cabinetry design concept supporting Sambalpur home interiors"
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
                Consultation &amp; Project Discussion Process
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {consultationSteps.map((item) => (
                <div
                  key={item.step}
                  className="border border-zinc-200/80 bg-zinc-50/40 p-6 sm:p-7 space-y-4"
                >
                  <span className="text-3xl font-extrabold text-brand-accent block leading-none">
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
                Useful Interior Guides &amp; Galleries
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
              Planning Home Interiors in Sambalpur?
            </h2>
            <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed">
              Speak with our team about your modular kitchen, wardrobe, or full home interior requirements, or leave your details in the enquiry form below.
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
                initialCity="Sambalpur"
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
                Practical answers for homeowners enquiring about modular kitchens, wardrobes, and interior planning from Sambalpur.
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
