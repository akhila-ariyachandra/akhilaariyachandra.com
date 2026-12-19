import type { MetadataRoute } from "next";

import { PRODUCTION_URL } from "@/lib/constants";

const robots = (): MetadataRoute.Robots => {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/resume", "/blog/archive/"],
      },
    ],
    sitemap: `${PRODUCTION_URL}/sitemap.xml`,
    host: PRODUCTION_URL,
  };
};

export default robots;
