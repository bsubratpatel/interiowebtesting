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
    ];
  },
  async rewrites() {
    return [
      {
        source: "/interior-designers-in-jharsuguda",
        destination: "/interior-designer-in-jharsuguda",
      },
      {
        source: "/interior-designers-in-jharsuguda/",
        destination: "/interior-designer-in-jharsuguda",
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


