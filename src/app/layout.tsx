import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import LazySection from "@/components/LazySection";
import Footer from "@/components/Footer";
import FloatingCTAGroup from "@/components/FloatingCTAGroup";
import BackToTopButton from "@/components/BackToTopButton";
import Script from "next/script";

const poppins = Poppins({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Modular Kitchen Design in Sambalpur | Interiocore",
  description:
    "Sambalpur's trusted modular kitchen and interior designer — factory-made kitchens, 3D kitchen design, wardrobes & full home interiors. Free consultation today.",
  metadataBase: new URL("https://mymodularkitchen.space"),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  alternates: {
    canonical: "https://mymodularkitchen.space",
  },
  keywords: [
    "Modular Kitchen in Sambalpur",
    "Modular Kitchen Design in Sambalpur",
    "Best Interior Designer in Sambalpur",
    "Factory-Made Modular Kitchen Sambalpur",
    "3D Kitchen Design Sambalpur",
    "Wardrobe Design Sambalpur",
    "TV Unit Design Sambalpur",
    "Living Room Interior Design Sambalpur",
    "Bedroom Interior Design Sambalpur",
    "Full Home Interior Designer Sambalpur",
  ],
  openGraph: {
    title: "Modular Kitchen Design in Sambalpur | Interiocore",
    description:
      "Interiocore is Sambalpur's trusted modular kitchen and interior design studio for factory-made kitchens, wardrobes, and full home interiors. Free consultation — call or WhatsApp today.",
    url: "https://mymodularkitchen.space",
    siteName: "Interiocore",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/living%20room/living_room%20(1).webp",
        width: 1200,
        height: 630,
        alt: "Modular Kitchen Design in Sambalpur - Interiocore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Modular Kitchen Design in Sambalpur | Interiocore",
    description:
      "Interiocore is Sambalpur's trusted modular kitchen and interior design studio for factory-made kitchens, wardrobes, and full home interiors. Free consultation — call or WhatsApp today.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://mymodularkitchen.space/#website",
        "name": "Interiocore",
        "url": "https://mymodularkitchen.space",
        "description": "Factory-made modular kitchens and custom home interiors in Sambalpur, Odisha. Custom layouts, 3D kitchen design, manufacturing, and installation."
      },
      {
        "@type": "Organization",
        "@id": "https://mymodularkitchen.space/#organization",
        "name": "My Modular Kitchen (Interiocore)",
        "url": "https://mymodularkitchen.space",
        "logo": "https://mymodularkitchen.space/images/logo/logo.svg",
        "telephone": "+919776991699",
        "areaServed": {
          "@type": "City",
          "name": "Sambalpur"
        },
        "sameAs": [
          "https://www.instagram.com/interiocore/"
        ]
      },
      {
        "@type": "Service",
        "@id": "https://mymodularkitchen.space/#service",
        "name": "Modular Kitchen Design & Installation in Sambalpur",
        "serviceType": "Modular Kitchen Design, Manufacturing & Installation",
        "url": "https://mymodularkitchen.space",
        "provider": {
          "@id": "https://mymodularkitchen.space/#organization"
        },
        "areaServed": {
          "@type": "City",
          "name": "Sambalpur"
        },
        "description": "Custom factory-made modular kitchens in Sambalpur, Odisha including L-shaped, U-shaped, Straight, and Parallel layouts, 3D kitchen design, manufacturing, and installation.",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Modular Kitchen Services in Sambalpur",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Custom Modular Kitchen Layouts"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "3D Kitchen Design & Visualisation"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Factory-Made Kitchen Manufacturing & Installation"
              }
            }
          ]
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${poppins.className} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-G2JDNJW92K"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-G2JDNJW92K');
          `}
        </Script>
      </head>
      <body 
        className={`${poppins.className} min-h-full flex flex-col bg-background text-foreground font-sans`}
        suppressHydrationWarning
      >
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <LazySection height="350px">
          <Footer />
        </LazySection>
        <FloatingCTAGroup />
        <BackToTopButton />
      </body>
    </html>
  );
}


