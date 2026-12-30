import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Room for a 4 MB CV; Vercel accepts request bodies up to 4.5 MB.
    serverActions: { bodySizeLimit: "4.4mb" },
  },
  async redirects() {
    return [
      // Old slug from the current site (brief §6.3).
      {
        source: "/companies/ghrghar-readymix-copy",
        destination: "/companies/general-trading",
        permanent: true,
      },
      // Pages that moved from the current site.
      {
        source: "/companies",
        destination: "/industries?view=companies",
        permanent: true,
      },
      { source: "/blogs", destination: "/news", permanent: true },
      {
        // The old address ends in a full stop.
        source:
          "/blogs/ghrghar-group-and-alkorayef-sign-partnership-agreement-in-riyadh-saudi-arabia.",
        destination:
          "/news/ghrghar-group-and-alkorayef-sign-partnership-agreement-in-riyadh-saudi-arabia",
        permanent: true,
      },
      { source: "/blogs/:slug", destination: "/news/:slug", permanent: true },
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
