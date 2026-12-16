import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-zinc-200 text-zinc-500 pt-24 pb-16 px-6 sm:px-10 lg:px-12">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
         {/* Brand Information */}
        <div className="space-y-6 md:-mt-5 lg:-mt-6">
          <a href="#home">
            <Image
              src="/images/logo/logo.svg"
              unoptimized
              alt="Interiocore Logo"
              width={340}
              height={100}
              className="h-[80px] w-[272px] sm:h-[96px] sm:w-[326.4px] object-contain aspect-[340/100] max-w-full bg-transparent"
            />
          </a>
          <p className="text-zinc-500 text-sm leading-relaxed font-light">
            Establishing unmatched standards of luxury modular designs. We build modern, elegant, and space-optimized kitchens, wardrobes, and living elements for contemporary spaces.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="tel:+919776991699"
              className="bg-brand-accent hover:bg-brand-accent-hover text-white text-xs font-bold tracking-wider uppercase px-5 h-11 rounded-full flex items-center justify-center gap-1.5 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>
            <a
              href="https://wa.me/919776991699?text=Hi%20Interiocore!%20I'd%20like%20to%20learn%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-zinc-950 text-zinc-950 hover:bg-zinc-50 text-xs font-bold tracking-wider uppercase px-5 h-11 rounded-full flex items-center justify-center gap-1.5 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-zinc-950/50"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Quick Links / Sitemap */}
        <div>
          <h3 className="text-foreground text-xs font-bold uppercase tracking-widest mb-6">Our Services</h3>
          <ul className="space-y-3 text-sm font-light">
            <li>
              <Link href="/modular-kitchen-design-jharsuguda" className="hover:text-brand-accent transition-colors">
                Modular Kitchen Designs
              </Link>
            </li>
            <li>
              <Link href="/wardrobe-design-jharsuguda" className="hover:text-brand-accent transition-colors">
                Luxury Wardrobe Designs
              </Link>
            </li>
            <li>
              <Link href="/tv-unit-design-jharsuguda" className="hover:text-brand-accent transition-colors">
                Premium TV Units
              </Link>
            </li>
            <li>
              <Link href="/bedroom-interior-design-jharsuguda" className="hover:text-brand-accent transition-colors">
                Bedroom Interiors
              </Link>
            </li>
            <li>
              <Link href="/living-room-interior-design-jharsuguda" className="hover:text-brand-accent transition-colors">
                Living Room Interiors
              </Link>
            </li>
            <li>
              <Link href="/full-home-interior-jharsuguda" className="hover:text-brand-accent transition-colors">
                Full Home Interiors
              </Link>
            </li>
          </ul>
        </div>

        {/* More Links */}
        <div>
          <h3 className="text-foreground text-xs font-bold uppercase tracking-widest mb-6">Explore</h3>
          <ul className="space-y-3 text-sm font-light">
            <li>
              <Link href="/about-us" className="hover:text-brand-accent transition-colors">
                About Interiocore
              </Link>
            </li>
            <li>
              <Link href="/about-us#why-choose-us" className="hover:text-brand-accent transition-colors">
                Why Choose Us
              </Link>
            </li>
            <li>
              <Link href="/materials-finishes" className="hover:text-brand-accent transition-colors">
                Materials & Finishes
              </Link>
            </li>
            <li>
              <Link href="/design-gallery" className="hover:text-brand-accent transition-colors">
                Visual Gallery
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-brand-accent transition-colors">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-accent transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-foreground text-xs font-bold uppercase tracking-widest mb-6">Get in Touch</h3>
          <ul className="space-y-4 text-sm font-light">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                Jharsuguda, Odisha, India
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4.5 w-4.5 text-brand-accent shrink-0" />
              <a href="tel:+919776991699" className="hover:text-foreground transition-colors">
                +91 97769 91699
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4.5 w-4.5 text-brand-accent shrink-0" />
              <a href="mailto:interiocoremedia@gmail.com" className="hover:text-foreground transition-colors">
                interiocoremedia@gmail.com
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs font-light text-zinc-500 leading-relaxed">
            Interiocore —{" "}
            <Link
              href="/interior-designer-in-jharsuguda/"
              className="text-zinc-500 hover:text-brand-accent underline underline-offset-2 transition-colors"
            >
              Interior Designer in Jharsuguda
            </Link>
            , Odisha, serving Jharsuguda, Brajarajnagar &amp;{" "}
            <Link
              href="/interior-design-sambalpur"
              className="text-zinc-500 hover:text-brand-accent underline underline-offset-2 transition-colors"
            >
              Sambalpur
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto pt-8 border-t border-zinc-200/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500 text-center md:text-left">
        <p>© {new Date().getFullYear()} Interiocore. All rights reserved. Made for luxury spaces.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy-policy" className="hover:text-brand-accent transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-brand-accent transition-colors">
            Terms & Conditions
          </Link>
        </div>
      </div>

    </footer>
  );
}

