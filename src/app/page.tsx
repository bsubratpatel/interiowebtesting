import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { getGalleryData, getMaterialsData } from "@/lib/dataFetcher";

export const metadata: Metadata = {
  title: "Modular Kitchen in Sambalpur | My Modular Kitchen",
  description:
    "Custom factory-made modular kitchen design in Sambalpur. Explore layouts, 3D kitchen design, materials & installation. Call or WhatsApp for a free quote.",
  alternates: {
    canonical: "https://mymodularkitchen.space",
  },
  openGraph: {
    title: "Modular Kitchen in Sambalpur | My Modular Kitchen",
    description:
      "Custom factory-made modular kitchen design in Sambalpur. Explore layouts, 3D kitchen design, materials & installation. Call or WhatsApp for a free quote.",
    url: "https://mymodularkitchen.space",
  },
  twitter: {
    card: "summary_large_image",
    title: "Modular Kitchen in Sambalpur | My Modular Kitchen",
    description:
      "Custom factory-made modular kitchen design in Sambalpur. Explore layouts, 3D kitchen design, materials & installation. Call or WhatsApp for a free quote.",
  },
};

import LazySection from "@/components/LazySection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ServicesPreview from "@/components/ServicesPreview";
import CTASection from "@/components/CTASection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { LazyGallery, LazyMaterials } from "@/components/LazyClientComponents";

export default function Home() {
  // Pre-load data on the server side
  const galleryData = getGalleryData();
  const materialsData = getMaterialsData();

  return (
    <div className="bg-background text-foreground overflow-hidden">
      {/* 1. Hero Section */}
      <section id="home" className="relative w-full bg-background pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 border-b border-zinc-200/60">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Column: Headline, Copy & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8">
              {/* Location line */}
              <div>
                <span className="text-xs sm:text-sm font-bold text-brand-accent uppercase tracking-[0.18em] block">
                  SAMBALPUR, ODISHA
                </span>
              </div>

              {/* Main Headline */}
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-foreground leading-[1.08]">
                  Modular Kitchen Design in Sambalpur
                </h1>
              </div>

              {/* Body Text */}
              <div>
                <p className="text-base sm:text-lg text-zinc-600 font-light leading-relaxed max-w-xl">
                  We design and build factory-made modular kitchens in Sambalpur tailored to your home and cooking habits. From custom kitchen layouts and realistic 3D kitchen design to precision manufacturing and hassle-free installation, our team delivers durable spaces built for everyday living.
                </p>
              </div>

              {/* Outcome Line */}
              <div className="border-l-2 border-brand-accent pl-4 py-1.5 bg-brand-accent/5 max-w-xl">
                <p className="text-sm sm:text-base font-semibold text-foreground tracking-wide">
                  More space. Better storage. Easier cooking.
                </p>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
                <Link
                  href="/contact"
                  className="bg-brand-accent hover:bg-brand-accent-hover text-white transition-all hover:scale-[1.02] shadow-md rounded-none h-14 sm:h-16 px-8 sm:px-10 text-xs sm:text-sm font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-3 active:scale-95 duration-200 cursor-pointer"
                >
                  Get Free Kitchen Design
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+919776991699"
                  className="bg-transparent border border-zinc-300 hover:border-brand-accent text-foreground hover:text-brand-accent transition-colors rounded-none h-14 sm:h-16 px-6 text-xs sm:text-sm font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-brand-accent" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/919776991699?text=Hi%20Interiocore!%20I'd%20like%20to%20get%20a%20free%20modular%20kitchen%20design%20consultation%20in%20Sambalpur."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent border border-zinc-300 hover:border-brand-accent text-foreground hover:text-brand-accent transition-colors rounded-none h-14 sm:h-16 px-6 text-xs sm:text-sm font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#15803D]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Column: Premium Kitchen Visual */}
            <div className="lg:col-span-5 relative w-full">
              <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[560px] overflow-hidden border border-zinc-200/80 shadow-lg bg-zinc-100 group">
                <Image
                  src="/images/kitchen renders/kitchen (1).webp"
                  alt="Factory-Made Modular Kitchen Design in Sambalpur by Interiocore"
                  fill
                  priority
                  fetchPriority="high"
                  decoding="async"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Spaces (Gallery Preview) */}
      <section className="relative">
        <LazyGallery initialData={galleryData} />
        <div className="py-8 bg-zinc-50 border-b border-zinc-200 text-center">
          <Link
            href="/design-gallery"
            className="inline-flex items-center gap-2 bg-brand-secondary text-white hover:bg-brand-accent transition-colors px-8 py-3.5 text-xs font-bold uppercase tracking-wider"
          >
            Explore Full Design Gallery Portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <LazySection height="450px" ids={["about-why"]}>
        <WhyChooseUsSection />
      </LazySection>

      {/* 4. Our Services Preview */}
      <ServicesPreview />

      {/* 4b. Kitchen Layouts */}
      <section id="kitchen-layouts" className="py-20 sm:py-28 bg-zinc-50/60 border-b border-zinc-200/50">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] mb-3 block">
                Kitchen Layouts
              </span>
              <h2 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tighter text-foreground leading-[1.05]">
                Custom Kitchen Layouts for Every Home
              </h2>
            </div>
            <p className="text-zinc-600 font-light text-sm sm:text-base max-w-md">
              We plan your modular kitchen layout around your room dimensions, plumbing points, and daily cooking workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-zinc-200/80 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-widest block">01</span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">L-Shaped Kitchen</h3>
                <p className="text-sm text-zinc-600 font-light leading-relaxed">
                  Ideal for open-plan homes and medium kitchens, offering smooth corner access and an efficient work triangle.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-accent transition-colors pt-2"
              >
                Plan L-Shaped Layout
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-white border border-zinc-200/80 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-widest block">02</span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">U-Shaped Kitchen</h3>
                <p className="text-sm text-zinc-600 font-light leading-relaxed">
                  Best for larger kitchens needing maximum counter space, three-wall storage, and dedicated appliance zones.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-accent transition-colors pt-2"
              >
                Plan U-Shaped Layout
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-white border border-zinc-200/80 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-widest block">03</span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">Straight Kitchen</h3>
                <p className="text-sm text-zinc-600 font-light leading-relaxed">
                  A clean, single-wall layout designed for compact apartments and studio homes without crowding floor space.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-accent transition-colors pt-2"
              >
                Plan Straight Layout
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-white border border-zinc-200/80 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-widest block">04</span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">Parallel Kitchen</h3>
                <p className="text-sm text-zinc-600 font-light leading-relaxed">
                  Two facing counters separate wet and dry zones—highly practical for heavy everyday Indian cooking.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-accent transition-colors pt-2"
              >
                Plan Parallel Layout
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <LazySection height="300px">
        <CTASection />
      </LazySection>

      {/* 6. Our Process */}
      <LazySection height="600px" ids={["process"]}>
        <ProcessSection />
      </LazySection>

      {/* 7. Material Palette Preview */}
      <section className="relative">
        <LazyMaterials initialData={materialsData} />
        <div className="py-8 bg-zinc-50 border-b border-zinc-200 text-center">
          <Link
            href="/materials-finishes"
            className="inline-flex items-center gap-2 bg-brand-secondary text-white hover:bg-brand-accent transition-colors px-8 py-3.5 text-xs font-bold uppercase tracking-wider"
          >
            Discover All Materials & Finishes
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 8. Testimonials */}
      <LazySection height="400px" ids={["testimonials"]}>
        <TestimonialsSection />
      </LazySection>

      {/* 9. Pricing Factors & FAQs Preview Banner */}
      <section id="pricing" className="py-20 bg-zinc-900 text-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block">
              Transparent Pricing
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
              What Determines Modular Kitchen Cost?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
              Every kitchen quote depends on your exact measurements and specifications—no hidden charges or one-size-fits-all estimates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            <div className="border border-zinc-800 bg-zinc-950/60 p-5 space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Size &amp; Layout</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Total running feet, wall height, and whether you choose a Straight, L-shaped, Parallel, or U-shaped layout.
              </p>
            </div>
            <div className="border border-zinc-800 bg-zinc-950/60 p-5 space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Core Board</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Choice of boiling-water-resistant (BWP) marine plywood or high-density moisture-resistant HDHMR.
              </p>
            </div>
            <div className="border border-zinc-800 bg-zinc-950/60 p-5 space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Shutter Finishes</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Laminate, high-gloss acrylic, PU lacquer, or glass-profile shutters based on your look and upkeep preference.
              </p>
            </div>
            <div className="border border-zinc-800 bg-zinc-950/60 p-5 space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Hardware &amp; Storage</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Soft-close tandem drawers, tall pantry pull-outs, corner units, and countertop stone selection.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand-accent text-white hover:bg-brand-accent-hover transition-colors px-8 h-12 text-xs font-bold uppercase tracking-widest"
            >
              Request Free Kitchen Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 border border-zinc-700 text-white hover:border-brand-accent transition-colors px-8 h-12 text-xs font-bold uppercase tracking-widest"
            >
              View Cost &amp; Timeline FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Start Your Project CTA */}
      <section className="py-20 bg-zinc-50 border-t border-zinc-200 text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block">
            <Link
              href="/interior-design-sambalpur"
              className="hover:underline transition-all"
            >
              Custom Modular Kitchens in Sambalpur
            </Link>
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground">
            Ready to Build Your Modular Kitchen?
          </h2>
          <p className="text-zinc-600 text-base font-light leading-relaxed">
            Get a 100% free 3D kitchen design consultation, laser site measurement, and transparent factory-direct estimate.
          </p>
          <div className="pt-4 flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className="bg-brand-accent text-white hover:bg-brand-accent-hover transition-colors px-10 h-14 text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2"
            >
              Get Free Kitchen Design
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919776991699"
              className="bg-white text-zinc-900 border border-zinc-900 hover:bg-zinc-100 transition-colors px-8 h-14 text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
