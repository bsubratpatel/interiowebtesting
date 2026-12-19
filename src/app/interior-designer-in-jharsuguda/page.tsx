import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  ArrowRight,
  MapPin,
  ChevronDown,
  Compass,
  Check,
  HelpCircle,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Interior Design Services in Jharsuguda | InterioCore",
  description:
    "Looking for interior design services in Jharsuguda? Explore customised modular kitchens, wardrobes and complete home interiors by InterioCore. Call today.",
  metadataBase: new URL("https://interiocore.com"),
  alternates: {
    canonical: "https://interiocore.com/interior-designer-in-jharsuguda",
  },
  keywords: [
    "Interior designer in Jharsuguda",
    "Best interior designer in Jharsuguda",
    "Interior design services in Jharsuguda",
    "Home interior designer in Jharsuguda",
    "Modular kitchen in Jharsuguda",
    "Home interior design in Jharsuguda",
    "Bedroom interior design in Jharsuguda",
  ],
  openGraph: {
    title: "Interior Design Services in Jharsuguda | InterioCore",
    description:
      "Looking for interior design services in Jharsuguda? Explore customised modular kitchens, wardrobes and complete home interiors by InterioCore. Call today.",
    url: "https://interiocore.com/interior-designer-in-jharsuguda",
    siteName: "Interiocore",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/living%20room/living_room%20(1).webp",
        width: 1200,
        height: 630,
        alt: "Interior Designer in Jharsuguda - Interiocore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interior Design Services in Jharsuguda | InterioCore",
    description:
      "Looking for interior design services in Jharsuguda? Explore customised modular kitchens, wardrobes and complete home interiors by InterioCore. Call today.",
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

export default function JharsugudaLandingPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "InteriorDesigner",
        "@id": "https://interiocore.com/interior-designers-in-jharsuguda/#localbusiness",
        "name": "Interiocore - Interior Designer in Jharsuguda",
        "url": "https://interiocore.com/interior-designer-in-jharsuguda/",
        "logo": "https://interiocore.com/images/logo/logo.svg",
        "image": "https://interiocore.com/images/living%20room/living_room%20(1).webp",
        "telephone": "+919776991699",
        "description":
          "Looking for interior designers in Jharsuguda? Explore home interior, modular kitchen, bedroom and living room design services by Interiocore. Enquire today.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Main Road",
          "addressLocality": "Jharsuguda",
          "addressRegion": "Odisha",
          "postalCode": "768201",
          "addressCountry": "IN",
        },
        "areaServed": [
          { "@type": "City", "name": "Jharsuguda" },
          { "@type": "City", "name": "Brajarajnagar" },
          { "@type": "City", "name": "Sambalpur" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://interiocore.com/interior-designers-in-jharsuguda/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How can I find an interior designer in Jharsuguda?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "You can connect with Interiocore by submitting the enquiry form on our website, messaging us directly on WhatsApp at +91 97769 91699, or calling our studio to schedule an interior design discussion in Jharsuguda.",
            },
          },
          {
            "@type": "Question",
            "name": "What interior design services does Interiocore offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Interiocore provides residential interior design services including modular kitchen design, bedroom interior design, living room interior design, custom wardrobe design, and complete home interior solutions.",
            },
          },
          {
            "@type": "Question",
            "name": "How much does interior design cost in Jharsuguda?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The cost of interior design depends on the size of your space, the scope of work, layout requirements, and chosen materials and finishes. We discuss your budget and requirements to provide an initial estimate tailored to your project.",
            },
          },
          {
            "@type": "Question",
            "name": "Do you provide modular kitchen design?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes, we design modular kitchens suited to your cooking habits, storage requirements, and available floor space, exploring straight, L-shaped, parallel, and island layouts.",
            },
          },
          {
            "@type": "Question",
            "name": "Can I enquire about only one room?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes, you can enquire about single spaces such as an individual modular kitchen, a master bedroom wardrobe, or your complete home.",
            },
          },
          {
            "@type": "Question",
            "name": "How can I start my home interior project?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "You can begin by sharing your space details and preferences through our enquiry form. Our design team will get in touch to discuss possibilities, understand your needs, and outline the next steps.",
            },
          },
          {
            "@type": "Question",
            "name": "How can I contact Interiocore?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "You can reach Interiocore via the consultation form on this page, via WhatsApp or phone call at +91 97769 91699, or by visiting our studio in Jharsuguda, Odisha.",
            },
          },
        ],
      },
    ],
  };

  const planningServices = [
    {
      title: "Modular Kitchen",
      description:
        "Functional kitchen layouts with smart storage, durable materials, and clean modern finishes.",
      image: "/images/kitchen renders/kitchen (3).webp",
      alt: "Modern modular kitchen design in Jharsuguda",
      whatsappMessage:
        "Hi InterioCore, I am interested in modular kitchen design in Jharsuguda. Please share more details.",
    },
    {
      title: "Wardrobe",
      description:
        "Custom sliding and hinged wardrobes planned to maximise bedroom storage and organisation.",
      image: "/images/wardrobe/wardrobe (1).webp",
      alt: "Custom wardrobe design in Jharsuguda",
      whatsappMessage:
        "Hi InterioCore, I am interested in wardrobe design in Jharsuguda. Please share more details.",
    },
    {
      title: "Living Room",
      description:
        "Comfortable living room designs with TV units, wall panelling, lighting, and balanced layouts.",
      image: "/images/living room/living_room (1).webp",
      alt: "Modern living room interior design in Jharsuguda",
      whatsappMessage:
        "Hi InterioCore, I am interested in living room interior design in Jharsuguda. Please share more details.",
    },
    {
      title: "Complete Home Interiors",
      description:
        "End-to-end interior planning for kitchens, wardrobes, bedrooms, and living areas under one roof.",
      image: "/images/kitchen renders/kitchen (10).webp",
      alt: "Complete home interior design in Jharsuguda",
      whatsappMessage:
        "Hi InterioCore, I am interested in complete home interiors in Jharsuguda. Please share more details.",
    },
  ];

  const services = [
    {
      title: "Modular Kitchen Design",
      slug: "/modular-kitchen-design-jharsuguda",
      description:
        "Practical and elegant modular kitchen in Jharsuguda tailored to your cooking habits, available floor area, and storage requirements with durable materials and finishes.",
      image: "/images/kitchen renders/kitchen (1).webp",
    },
    {
      title: "Bedroom Interior Design",
      slug: "/bedroom-interior-design-jharsuguda",
      description:
        "Thoughtful bedroom interior design in Jharsuguda focusing on comfortable layouts, functional storage closets, ambient lighting, and personalized aesthetics.",
      image: "/images/bedroom/bedroom (1).webp",
    },
    {
      title: "Living Room Interior Design",
      slug: "/living-room-interior-design-jharsuguda",
      description:
        "Welcoming living room spaces designed for family comfort and hosting guests, including media console layouts, wall panelling ideas, and ceiling concepts.",
      image: "/images/living room/living_room (1).webp",
    },
    {
      title: "Wardrobe Design",
      slug: "/wardrobe-design-jharsuguda",
      description:
        "Custom sliding and hinged wardrobe design maximizing vertical storage space with organized hanging rails, internal drawers, and finish selections.",
      image: "/images/wardrobe/wardrobe (1).webp",
    },
    {
      title: "Complete Home Interiors",
      slug: "/full-home-interior-jharsuguda",
      description:
        "Comprehensive home interior design in Jharsuguda coordinating cabinetry, color schemes, lighting, and functional woodwork across every room of your residence.",
      image: "/images/kitchen renders/kitchen (10).webp",
    },
  ];

  const workSteps = [
    {
      num: "01",
      title: "Understand Your Requirements",
      description:
        "Understand the property, preferences, space and budget. We listen to your routine, lifestyle needs, and what you envision for your home.",
    },
    {
      num: "02",
      title: "Design Planning",
      description:
        "Explore suitable layouts, styles and design possibilities. We plan the spatial arrangement to ensure practical movement and visual balance.",
    },
    {
      num: "03",
      title: "Materials and Finishes",
      description:
        "Discuss materials, finishes, furniture and functional requirements. We guide you through textures, surfaces, and durability considerations.",
    },
    {
      num: "04",
      title: "Project Discussion",
      description:
        "Confirm the agreed scope, responsibilities and next steps. We outline expectations clearly so you can move forward with clarity.",
    },
  ];

  const inspirationItems = [
    {
      category: "Modular Kitchens",
      title: "Contemporary L-Shaped Kitchen Layout",
      image: "/images/kitchen renders/kitchen (2).webp",
      alt: "Design inspiration for a modern modular kitchen in Jharsuguda with smart cabinetry",
    },
    {
      category: "Living Rooms",
      title: "Open-Plan Living & Ambient Lighting",
      image: "/images/living room/living_room (1).webp",
      alt: "Living room interior design inspiration with subtle ceiling illumination",
    },
    {
      category: "Bedrooms",
      title: "Warm Minimalist Master Bedroom Concept",
      image: "/images/bedroom/bedroom (4).webp",
      alt: "Bedroom interior design inspiration with upholstered headboard and wooden accents",
    },
    {
      category: "Wardrobes",
      title: "Full-Height Sliding Wardrobe Storage",
      image: "/images/wardrobe/wardrobe (2).webp",
      alt: "Wardrobe design inspiration featuring floor-to-ceiling sliding closet organization",
    },
    {
      category: "Complete Home Interiors",
      title: "Coordinated Kitchen & Dining Flow",
      image: "/images/kitchen renders/kitchen (7).webp",
      alt: "Complete home interior design concept connecting kitchen and dining zones",
    },
    {
      category: "Modular Kitchens",
      title: "Parallel Kitchen Layout With Tall Storage",
      image: "/images/kitchen renders/kitchen (5).webp",
      alt: "Parallel modular kitchen design idea with functional pull-out pantry",
    },
  ];

  const whyChoosePoints = [
    {
      title: "In-House Manufacturing",
      description:
        "With our own in-house manufacturing capability, we stay closely involved in how cabinetry and woodwork are planned, finished, and prepared to suit your home.",
    },
    {
      title: "Designs Based on Individual Requirements",
      description:
        "Every home is distinct. We tailor our design approach around your exact floor plan, lifestyle preferences, and practical needs rather than applying rigid templates.",
    },
    {
      title: "Attention to Space and Functionality",
      description:
        "A beautiful room must also be easy to live in. We pay careful attention to ergonomics, clear passageways, natural illumination, and usable storage.",
    },
    {
      title: "Thoughtful Material and Finish Selection",
      description:
        "We help you evaluate surfaces, laminates, acrylics, and hardware options that offer the right balance of appearance, durability, and maintenance.",
    },
    {
      title: "Personalised Design Discussions",
      description:
        "You work directly with our design team through clear, collaborative conversations, giving you the opportunity to share ideas at every stage.",
    },
    {
      title: "Interior Solutions for Different Spaces",
      description:
        "Whether you are planning a standalone modular kitchen, custom bedroom wardrobes, or a complete home interior, we provide focused guidance for spaces of all sizes.",
    },
  ];

  const faqItems = [
    {
      question: "How can I find an interior designer in Jharsuguda?",
      answer:
        "You can connect with Interiocore by submitting the enquiry form on our website, messaging us directly on WhatsApp at +91 97769 91699, or calling our studio to schedule an interior design discussion in Jharsuguda.",
    },
    {
      question: "What interior design services does Interiocore offer?",
      answer:
        "Interiocore provides residential interior design services including modular kitchen design, bedroom interior design, living room interior design, custom wardrobe design, and complete home interior solutions.",
    },
    {
      question: "How much does interior design cost in Jharsuguda?",
      answer:
        "The cost of interior design depends on the size of your space, the scope of work, layout requirements, and chosen materials and finishes. We discuss your budget and requirements to provide an initial estimate tailored to your project.",
    },
    {
      question: "Do you provide modular kitchen design?",
      answer:
        "Yes, we design modular kitchens suited to your cooking habits, storage requirements, and available floor space, exploring straight, L-shaped, parallel, and island layouts.",
    },
    {
      question: "Can I enquire about only one room?",
      answer:
        "Yes, you can enquire about single spaces such as an individual modular kitchen, a master bedroom wardrobe, or your complete home.",
    },
    {
      question: "How can I start my home interior project?",
      answer:
        "You can begin by sharing your space details and preferences through our enquiry form. Our design team will get in touch to discuss possibilities, understand your needs, and outline the next steps.",
    },
    {
      question: "How can I contact Interiocore?",
      answer:
        "You can reach Interiocore via the consultation form on this page, via WhatsApp or phone call at +91 97769 91699, or by visiting our studio in Jharsuguda, Odisha.",
    },
  ];

  return (
    <div className="bg-background text-foreground min-h-screen pt-24 sm:pt-28 scroll-smooth">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { name: "Cities", url: "/#cities" },
          { name: "Jharsuguda", url: "/interior-designer-in-jharsuguda/" },
        ]}
      />

      <main>
        {/* SECTION 1: HERO */}
        <section
          id="hero"
          className="relative w-full bg-white border-b border-zinc-200/70 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
        >
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full">
            <div className="max-w-4xl flex flex-col justify-center space-y-6 sm:space-y-8">
              <div>
                <span className="text-xs sm:text-sm font-bold text-brand-accent uppercase tracking-[0.2em] block">
                  JHARSUGUDA, ODISHA
                </span>
              </div>

              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-foreground leading-[1.08]">
                  Interior Design &amp; Modular Kitchen Services in Jharsuguda
                </h1>
              </div>

              <div>
                <p className="text-base sm:text-lg lg:text-xl text-zinc-600 font-light leading-relaxed max-w-2xl">
                  From modular kitchens and wardrobes to complete home interiors, we help you plan and design spaces that suit your home, lifestyle and requirements.
                </p>
              </div>

              {/* Short Trust Statement */}
              <div className="border-l-2 border-brand-accent pl-4 py-2 bg-zinc-50 w-fit max-w-full">
                <p className="text-sm sm:text-base font-semibold text-foreground tracking-wide">
                  Thoughtful Interior Design. In-House Manufacturing.
                </p>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="tel:+919776991699"
                  className="bg-brand-accent hover:bg-brand-accent-hover text-white transition-all hover:scale-[1.02] shadow-md rounded-none min-h-[56px] sm:min-h-[64px] px-8 sm:px-10 py-4 text-sm sm:text-base font-bold tracking-[0.08em] uppercase flex items-center justify-center gap-3 active:scale-95 duration-200 cursor-pointer text-center sm:whitespace-nowrap"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>CALL NOW: +91 97769 91699</span>
                </a>
                <a
                  href="https://wa.me/919776991699?text=Hi%20InterioCore!%20I'm%20looking%20for%20an%20interior%20designer%20in%20Jharsuguda.%20I'd%20like%20to%20discuss%20my%20project."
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

        {/* WHAT ARE YOU PLANNING? */}
        <section className="py-16 sm:py-24 bg-zinc-50/60 border-b border-zinc-200/70">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                SERVICES
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                What Are You Planning?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {planningServices.map((item) => (
                <div
                  key={item.title}
                  className="group border border-zinc-200/80 bg-white hover:border-brand-accent transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-zinc-100">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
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

        {/* SECTION 2: OUR INTERIOR DESIGN SERVICES IN JHARSUGUDA */}
        <section className="py-20 sm:py-28 bg-zinc-50/60 border-b border-zinc-200/70">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mb-14 sm:mb-18">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                WHAT WE DESIGN
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                Interior Design Services for Every Space
              </h2>
              <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed mt-4">
                Different homes have different design requirements. Whether you are furnishing a new apartment, optimizing a compact floor plan, or renovating a family residence, our <strong>interior design services in Jharsuguda</strong> are shaped around how you use each area of your home.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((item) => (
                <div
                  key={item.title}
                  className="group border border-zinc-200/80 bg-white hover:border-brand-accent transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md"
                >
                  <div>
                    <div className="relative w-full h-56 overflow-hidden bg-zinc-200">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>

                    <div className="p-6 sm:p-7 space-y-3">
                      <h3 className="text-xl font-bold uppercase tracking-tight text-foreground group-hover:text-brand-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-600 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2">
                    <Link
                      href={item.slug}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-accent transition-colors"
                    >
                      Explore {item.title}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: HOW WE WORK */}
        <section className="py-20 sm:py-28 bg-white border-b border-zinc-200/70">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                OUR DESIGN PROCESS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                From Your Idea to Your Interior Design
              </h2>
              <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed mt-4">
                We believe in a clear and collaborative process that keeps you involved from the initial conversation to the agreed plan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {workSteps.map((step) => (
                <div
                  key={step.num}
                  className="bg-zinc-50 border border-zinc-200/80 p-6 sm:p-8 relative space-y-4 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="text-3xl sm:text-4xl font-extrabold text-brand-accent block">
                      {step.num}
                    </span>
                    <h3 className="text-lg font-extrabold uppercase tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: INTERIOR DESIGN INSPIRATION */}
        <section className="py-20 sm:py-28 bg-zinc-50/60 border-b border-zinc-200/70">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                  DESIGN CONCEPTS &amp; INSPIRATION
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                  Explore Interior Design Ideas
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base font-light leading-relaxed mt-3">
                  Browse visual design inspiration across modular kitchens, living rooms, bedrooms, wardrobes, and complete home spaces to discover ideas for your own residence.
                </p>
              </div>

              <Link
                href="/design-gallery"
                className="inline-flex items-center gap-2 bg-brand-secondary text-white hover:bg-brand-accent transition-colors px-6 py-3.5 text-xs font-bold uppercase tracking-wider shrink-0"
              >
                View Full Design Gallery
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {inspirationItems.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative h-80 overflow-hidden bg-zinc-100 border border-zinc-200/80 shadow-xs"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF9E5E]">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold uppercase tracking-tight mt-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-xs text-zinc-500 font-light">
                *The visual concepts shown above serve as design inspiration for layouts, finish combinations, and lighting possibilities.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5: WHY CHOOSE INTERIOCORE? */}
        <section className="py-20 sm:py-28 bg-white border-b border-zinc-200/70">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                OUR VALUE
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                Why Discuss Your Interior Project With Interiocore?
              </h2>
              <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed mt-4">
                Designing a home is a personal journey. With InterioCore&apos;s in-house manufacturing capability, you can openly discuss your design ideas, materials, finishes, and space requirements before moving ahead with your project.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {whyChoosePoints.map((point) => (
                <div
                  key={point.title}
                  className="border border-zinc-200 p-6 sm:p-8 bg-zinc-50/40 space-y-3.5"
                >
                  <div className="w-8 h-8 bg-brand-accent/10 flex items-center justify-center">
                    <Check className="w-4 h-4 text-brand-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold uppercase tracking-tight text-foreground">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: LOCAL RELEVANCE */}
        <section className="py-20 sm:py-28 bg-zinc-50/60 border-b border-zinc-200/70">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block">
                  LOCAL PRESENCE
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                  Interior Design Services in Jharsuguda, Odisha
                </h2>
                <div className="space-y-4 text-zinc-600 text-base font-light leading-relaxed">
                  <p>
                    Interiocore operates locally in <strong>Jharsuguda, Odisha</strong>, helping homeowners turn empty rooms and floor plans into comfortable, well-organized living spaces.
                  </p>
                  <p>
                    We welcome discussions on diverse residential requirements — from custom <strong>modular kitchens in Jharsuguda</strong> to full apartment setups, duplex residences, and targeted room renovations.
                  </p>
                  <p>
                    Alongside Jharsuguda town, our team supports enquiries from nearby areas such as <strong>Brajarajnagar</strong> and{" "}
                    <Link
                      href="/interior-design-sambalpur"
                      className="text-foreground hover:text-brand-accent underline decoration-zinc-300 hover:decoration-brand-accent transition-colors font-semibold"
                    >
                      Sambalpur
                    </Link>{" "}
                    directly from our Jharsuguda studio and in-house manufacturing facility.
                  </p>
                  <p>
                    Getting started is straightforward: you can share your requirements through the consultation form on this website, connect with us on WhatsApp, or call our team to plan a discussion.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider text-zinc-700">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-zinc-200">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                    Jharsuguda
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-zinc-200">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                    Brajarajnagar
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-zinc-200">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                    Sambalpur
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 relative h-80 sm:h-96 w-full border border-zinc-200 bg-zinc-100 overflow-hidden">
                <Image
                  src="/images/living room/living_room (1).webp"
                  alt="Interior design studio consultation in Jharsuguda"
                  fill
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

        {/* SECTION 7: FINAL ENQUIRY CTA */}
        <section className="py-20 sm:py-28 bg-white border-b border-zinc-200/70 text-center">
          <div className="max-w-3xl mx-auto px-6 space-y-6">
            <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground">
              Planning Your Home Interiors in Jharsuguda?
            </h2>
            <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed">
              Discuss your design, materials, finishes, and space requirements with our team. Reach us directly by phone or WhatsApp, or use the enquiry form below.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <a
                href="tel:+919776991699"
                className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-white transition-all hover:scale-[1.02] px-10 min-h-[56px] sm:min-h-[64px] py-4 text-sm font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-3 shadow-md cursor-pointer"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>CALL NOW</span>
              </a>
              <a
                href="https://wa.me/919776991699?text=Hi%20InterioCore!%20I'm%20planning%20interior%20work%20in%20Jharsuguda%20and%20would%20like%20to%20discuss%20with%20a%20designer."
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

        {/* ENQUIRY FORM */}
        <section
          id="enquiry-form"
          className="py-16 sm:py-24 bg-white border-b border-zinc-200/70 scroll-mt-28"
        >
          <div className="max-w-2xl mx-auto px-6 lg:px-12">
            <div className="shadow-lg border border-zinc-200 bg-white">
              <ContactForm
                initialCity="Jharsuguda"
                title="ENQUIRE ABOUT YOUR PROJECT"
                subtitle="Share your requirement and we will get in touch to discuss your interior design."
              />
            </div>
          </div>
        </section>

        {/* SECTION 8: FREQUENTLY ASKED QUESTIONS */}
        <section id="faq" className="py-20 sm:py-28 bg-zinc-50/60">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                QUESTIONS &amp; ANSWERS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                Frequently Asked Questions
              </h2>
              <p className="text-zinc-600 text-base sm:text-lg font-light leading-relaxed mt-4">
                Find answers to common questions about interior design services, modular kitchens, and getting started in Jharsuguda.
              </p>
            </div>

            {/* Accordion FAQ with native details/summary */}
            <div className="space-y-4">
              {faqItems.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-white border border-zinc-200/80 transition-all duration-200 overflow-hidden"
                  open={idx === 0}
                >
                  <summary className="flex items-center justify-between p-6 sm:p-7 cursor-pointer list-none select-none text-foreground hover:text-brand-accent transition-colors">
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight pr-4">
                      {faq.question}
                    </h3>
                    <ChevronDown className="w-5 h-5 text-zinc-500 group-hover:text-brand-accent transition-transform duration-300 group-open:rotate-180 shrink-0" aria-hidden="true" />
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
