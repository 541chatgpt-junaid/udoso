import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Content plan links "SEO Services" to /services/seo-services/; the SEO page lives at /services/seo/.
      { source: "/services/seo-services", destination: "/services/seo/", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
