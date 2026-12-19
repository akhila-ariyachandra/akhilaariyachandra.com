import { varlockNextConfigPlugin } from "@varlock/nextjs-integration/plugin";
import type { NextConfig } from "next";
import { sanity } from "next-sanity/live/cache-life";

import { dataset, projectId } from "@/sanity/env";

const withVarlock = varlockNextConfigPlugin();

const nextConfig: NextConfig = {
  experimental: {
    turbopackRustReactCompiler: true,
    exposeTestingApiInProductionBuild: process.env.VERCEL_ENV === "preview",
  },
  reactStrictMode: true,
  reactCompiler: true,
  typedRoutes: true,
  cacheComponents: true,
  cacheLife: {
    default: sanity,
  },
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `/images/${projectId}/${dataset}/**`,
      },
    ],
  },
};

export default withVarlock(nextConfig);
