import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      {
        source: "/&",
        destination: "/",
        permanent: true,
      },
      {
        source: "/interior-designer-in-jharsuguda",
        destination: "/interior-design-sambalpur",
        permanent: true,
      },
      {
        source: "/interior-designers-in-jharsuguda",
        destination: "/interior-design-sambalpur",
        permanent: true,
      },
      {
        source: "/modular-kitchen-design-jharsuguda",
        destination: "/modular-kitchen-design-sambalpur",
        permanent: true,
      },
      {
        source: "/wardrobe-design-jharsuguda",
        destination: "/wardrobe-design-sambalpur",
        permanent: true,
      },
      {
        source: "/tv-unit-design-jharsuguda",
        destination: "/tv-unit-design-sambalpur",
        permanent: true,
      },
      {
        source: "/bedroom-interior-design-jharsuguda",
        destination: "/bedroom-interior-design-sambalpur",
        permanent: true,
      },
      {
        source: "/living-room-interior-design-jharsuguda",
        destination: "/living-room-interior-design-sambalpur",
        permanent: true,
      },
      {
        source: "/full-home-interior-jharsuguda",
        destination: "/full-home-interior-sambalpur",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/icon",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;


