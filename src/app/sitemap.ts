import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://mymodularkitchen.space";
  
  const routes = [
    "",
    "/interior-design-sambalpur",
    "/modular-kitchen-design-sambalpur",
    "/wardrobe-design-sambalpur",
    "/tv-unit-design-sambalpur",
    "/bedroom-interior-design-sambalpur",
    "/living-room-interior-design-sambalpur",
    "/full-home-interior-sambalpur",
    "/design-gallery",
    "/materials-finishes",
    "/about-us",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.includes("sambalpur") ? 0.9 : 0.7,
  }));
}
