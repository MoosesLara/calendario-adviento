import type { NextConfig } from "next";

import { env } from "./src/config/env";

// Exportación estática para GitHub Pages. Next.js no admite cacheComponents
// ni partialPrefetching con output: "export".
const nextConfig: NextConfig = {
  output: "export",
  basePath: env.NEXT_PUBLIC_BASE_PATH,
  trailingSlash: true,
  images: { unoptimized: true },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
