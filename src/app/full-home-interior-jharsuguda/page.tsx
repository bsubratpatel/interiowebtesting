import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Full Home Interior Design in Jharsuguda | Interiocore",
  description:
    "Looking for interior design in Jharsuguda? Interiocore designs modular kitchens, wardrobes, living rooms, and complete home interiors. Book a free consultation.",
  alternates: {
    canonical: "https://interiocore.com/full-home-interior-jharsuguda",
  },
};

export default function FullHomeInteriorPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Full Home Interior Design in Jharsuguda",
    serviceType: "Interior Design",
    provider: {
      "@type": "LocalBusiness",
      name: "Interiocore",
      telephone: "+919776991699",
      url: "https://interiocore.com",
    },
    areaServed: [
      { "@type": "City", name: "Jharsuguda" },
      { "@type": "City", name: "Brajarajnagar" },
      { "@type": "City", name: "Sambalpur" },
    ],
    description:
      "Full home interior design in Jharsuguda. Design and execution for modular kitchens, wardrobes, living rooms, and bedrooms.",
  };

  return (
    <div className="bg-background text-foreground min-h-screen pt-24 sm:pt-28">
      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { name: "Services", url: "/#services" },
          { name: "Full Home Interior Design", url: "/full-home-interior-jharsuguda" },
        ]}
      />

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Visual */}
          <div className="lg:col-span-7 relative h-[45dvh] sm:h-[65dvh] w-full overflow-hidden bg-zinc-100 border border-zinc-200">
            <Image
              src="/images/kitchen renders/kitchen (10).webp"
              alt="Modern open modular kitchen and interior design in Jharsuguda"
              fill
              priority
              decoding="async"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>

          {/* Core Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] block mb-2">
                FULL HOME INTERIOR DESIGN IN JHARSUGUDA
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-foreground leading-[1.1]">
                Full Home Interior Design in Jharsuguda
              </h1>
            </div>

            <div className="text-zinc-600 text-lg font-light leading-relaxed space-y-4">
              <p>
                Design your entire home with Interiocore. From{" "}
                <Link
                  href="/modular-kitchen-design-jharsuguda"
                  className="text-foreground hover:text-brand-accent underline decoration-zinc-300 hover:decoration-brand-accent transition-colors"
                >
                  modular kitchens
                </Link>{" "}
                and{" "}
                <Link
                  href="/wardrobe-design-jharsuguda"
                  className="text-foreground hover:text-brand-accent underline decoration-zinc-300 hover:decoration-brand-accent transition-colors"
                >
                  wardrobes
                </Link>{" "}
                to{" "}
                <Link
                  href="/living-room-interior-design-jharsuguda"
                  className="text-foreground hover:text-brand-accent underline decoration-zinc-300 hover:decoration-brand-accent transition-colors"
                >
                  living rooms
                </Link>{" "}
                and{" "}
                <Link
                  href="/bedroom-interior-design-jharsuguda"
                  className="text-foreground hover:text-brand-accent underline decoration-zinc-300 hover:decoration-brand-accent transition-colors"
                >
                  bedrooms
                </Link>
                , we help you create a home that looks beautiful and works for your everyday life.
              </p>

              <p className="bg-amber-50/50 p-4 border-l-2 border-amber-400 text-sm text-zinc-700">
                We help design and complete your home interiors, from the first design to the final installation. As dedicated{" "}
                <Link
                  href="/interior-designer-in-jharsuguda/"
                  className="text-foreground hover:text-brand-accent underline decoration-zinc-400 font-semibold"
                >
                  interior designers in Jharsuguda
                </Link>
                , we provide personalized guidance with layouts, materials, furniture, and lighting planned specifically for your space. From our Jharsuguda studio and in-house manufacturing unit, we also welcome{" "}
                <Link
                  href="/interior-design-sambalpur"
                  className="text-foreground hover:text-brand-accent underline decoration-zinc-400 font-semibold"
                >
                  home interior enquiries from Sambalpur
                </Link>
                .
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="https://wa.me/919776991699?text=Hi%2C%20I%27m%20interested%20in%20Full%20Home%20Interior%20design%20in%20Jharsuguda."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-accent text-white hover:bg-brand-accent-hover transition-colors rounded-none px-8 h-12 text-xs font-bold tracking-[0.15em] uppercase flex items-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                DISCUSS YOUR PROJECT
              </a>
              <Link
                href="/contact"
                className="bg-zinc-900 text-white hover:bg-zinc-800 transition-colors rounded-none px-8 h-12 text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2"
              >
                BOOK A FREE CONSULTATION
              </Link>
            </div>
          </div>
        </div>

        {/* Explore Services */}
        <section className="mt-20 pt-16 border-t border-zinc-200">
          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-foreground mb-6">
            Explore Our Interior Design Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/modular-kitchen-design-jharsuguda"
              className="p-6 bg-zinc-50 border border-zinc-200 hover:border-brand-accent transition-all group flex items-center justify-between"
            >
              <div>
                <h3 className="font-bold uppercase tracking-wider text-sm text-foreground group-hover:text-brand-accent">
                  Modular Kitchen Design
                </h3>
                <p className="text-xs text-zinc-500 font-light mt-1">
                  Kitchens designed for your space, with smart storage and easy-to-use layouts.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-zinc-400 group-hover:text-brand-accent group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/living-room-interior-design-jharsuguda"
              className="p-6 bg-zinc-50 border border-zinc-200 hover:border-brand-accent transition-all group flex items-center justify-between"
            >
              <div>
                <h3 className="font-bold uppercase tracking-wider text-sm text-foreground group-hover:text-brand-accent">
                  Living Room Interior Design
                </h3>
                <p className="text-xs text-zinc-500 font-light mt-1">
                  Comfortable living rooms with TV units, wall designs, and practical furniture.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-zinc-400 group-hover:text-brand-accent group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500 font-light">
            <span>Also explore:</span>
            <Link
              href="/wardrobe-design-jharsuguda"
              className="text-zinc-700 hover:text-brand-accent underline underline-offset-2 transition-colors"
            >
              Wardrobe Design
            </Link>
            <span>•</span>
            <Link
              href="/tv-unit-design-jharsuguda"
              className="text-zinc-700 hover:text-brand-accent underline underline-offset-2 transition-colors"
            >
              TV Unit Design
            </Link>
            <span>•</span>
            <Link
              href="/bedroom-interior-design-jharsuguda"
              className="text-zinc-700 hover:text-brand-accent underline underline-offset-2 transition-colors"
            >
              Bedroom Interior Design
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 py-16 px-8 bg-zinc-900 text-white text-center flex flex-col items-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
            Let's Plan Your Dream Home
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl font-light">
            Tell us about your home and what you have in mind. Our team will help you explore design ideas, materials, and the next steps for your project in Jharsuguda.
          </p>
          <Link
            href="/contact"
            className="bg-brand-accent hover:bg-brand-accent-hover text-white transition-colors px-10 h-14 text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            BOOK A FREE CONSULTATION
          </Link>
        </section>
      </main>
    </div>
  );
}
