import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.PAGES_BUILD ? {
    output: "export" as const,
    basePath: "/woven-index",
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
  cacheComponents: !process.env.PAGES_BUILD,
  partialPrefetching: !process.env.PAGES_BUILD,
  reactCompiler: true,
};

export default nextConfig;
