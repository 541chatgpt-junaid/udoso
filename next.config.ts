import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // /services/seo/ is the canonical SEO page. Keep this redirect for any old /services/seo-services/ links.
      { source: "/services/seo-services", destination: "/services/seo/", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
