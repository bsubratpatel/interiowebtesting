import React from "react";
import Link from "next/link";
import { Factory, Gem, PencilRuler, Hammer, Handshake, ShieldCheck, ArrowRight } from "lucide-react";

export default function WhyChooseUsSection() {
  return (
    <section id="about-why" className="py-16 sm:py-32 bg-zinc-50/60 border-b border-zinc-200/50">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="mb-16 text-center sm:text-left">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.2em] mb-4 block">Why Modular</span>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tighter text-foreground leading-[1.1]">
            Why Choose Our Factory-Made Kitchens
          </h2>
          <p className="text-zinc-600 text-base font-light leading-relaxed max-w-2xl mt-4">
            Factory-made modular kitchens deliver cleaner finishes, stronger moisture resistance, and faster installation than traditional on-site carpentry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Feature 1 */}
          <div className="space-y-4 border border-zinc-200/60 p-8 bg-white shadow-sm">
            <Factory className="w-8 h-8 text-brand-accent" />
            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">Factory-Made Precision</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              Machine-cut panels and sealed edge banding ensure exact alignment, zero rough edges, and long-term durability.
            </p>
          </div>
          {/* Feature 2 */}
          <div className="space-y-4 border border-zinc-200/60 p-8 bg-white shadow-sm">
            <Gem className="w-8 h-8 text-brand-accent" />
            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">Moisture-Resistant Materials</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              Built with BWP marine plywood, HDHMR boards, acrylic, laminate, and PU finishes suited for Indian cooking.
            </p>
          </div>
          {/* Feature 3 */}
          <div className="space-y-4 border border-zinc-200/60 p-8 bg-white shadow-sm">
            <PencilRuler className="w-8 h-8 text-brand-accent" />
            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">3D Preview Before Production</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              Review your custom kitchen layout, colours, and storage in realistic 3D before a single panel is cut.
            </p>
          </div>
          {/* Feature 4 */}
          <div className="space-y-4 border border-zinc-200/60 p-8 bg-white shadow-sm">
            <Hammer className="w-8 h-8 text-brand-accent" />
            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">Clean, Fast Installation</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              Because modules are fabricated in our factory, on-site installation is clean, dust-free, and completed in days.
            </p>
          </div>
          {/* Feature 5 */}
          <div className="space-y-4 border border-zinc-200/60 p-8 bg-white shadow-sm">
            <Handshake className="w-8 h-8 text-brand-accent" />
            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">End-to-End Accountability</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              One team handles design, manufacturing, hardware fitting, and installation—no juggling separate contractors.
            </p>
          </div>
          {/* Feature 6 */}
          <div className="space-y-4 border border-zinc-200/60 p-8 bg-white shadow-sm">
            <ShieldCheck className="w-8 h-8 text-brand-accent" />
            <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">Easy Maintenance &amp; Upgrades</h3>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              Individual shutters, hinges, and soft-close drawers can be serviced or replaced without breaking your kitchen structure.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center sm:justify-start gap-4">
          <Link
            href="/contact"
            className="bg-brand-accent hover:bg-brand-accent-hover text-white transition-colors px-8 h-12 text-xs font-bold tracking-[0.15em] uppercase inline-flex items-center justify-center gap-2"
          >
            Get Free Kitchen Design
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="tel:+919776991699"
            className="bg-white border border-zinc-300 hover:border-brand-accent text-foreground hover:text-brand-accent transition-colors px-8 h-12 text-xs font-bold tracking-[0.15em] uppercase inline-flex items-center justify-center"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
