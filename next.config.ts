import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The library section was removed (code and data kept in archive/library).
  // Only its hadith section has an equivalent page; every other /library URL
  // falls through to the [...rest] catch-all and returns 404.
  async redirects() {
    return [
      { source: "/:locale(ar|en)/library/hadith", destination: "/:locale/hadith", statusCode: 301 },
    ];
  },
};

export default withNextIntl(nextConfig);
