"use client";

import React from "react";
import dynamic from "next/dynamic";
import LazySection from "@/components/LazySection";

const GALLERY_HASH_IDS = [
  "gallery-kitchens",
  "gallery-tv",
  "gallery-wardrobes",
  "gallery-bedrooms",
  "gallery-living",
];

const MATERIALS_HASH_IDS = ["materials"];

function SectionFallback({ label }: { label: string }) {
  return (
    <div
      className="min-h-[700px] w-full bg-zinc-50/60 border-b border-zinc-200/50 flex items-center justify-center"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full py-16">
        <div className="h-4 w-32 bg-zinc-200 animate-pulse-custom mb-4" />
        <div className="h-10 w-72 bg-zinc-200 animate-pulse-custom mb-10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="aspect-[3/4] w-full bg-zinc-200 animate-pulse-custom" />
          <div className="aspect-[3/4] w-full bg-zinc-200 animate-pulse-custom hidden sm:block" />
          <div className="aspect-[3/4] w-full bg-zinc-200 animate-pulse-custom hidden lg:block" />
        </div>
        <span className="sr-only">{label}</span>
      </div>
    </div>
  );
}

const DynamicGallerySection = dynamic(() => import("@/components/GallerySection"), {
  ssr: false,
  loading: () => <SectionFallback label="Loading design gallery..." />,
});

const DynamicMaterialsSection = dynamic(() => import("@/components/MaterialsSection"), {
  ssr: false,
  loading: () => <SectionFallback label="Loading materials and finishes..." />,
});

export function LazyGallery({ initialData }: { initialData: any }) {
  return (
    <LazySection height="700px" ids={GALLERY_HASH_IDS}>
      <DynamicGallerySection initialData={initialData} />
    </LazySection>
  );
}

export function LazyMaterials({ initialData }: { initialData: any }) {
  return (
    <LazySection height="700px" ids={MATERIALS_HASH_IDS}>
      <DynamicMaterialsSection initialData={initialData} />
    </LazySection>
  );
}
