import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Отзывы читаются из файлов через fs: кладём их в серверную сборку,
  // чтобы на Vercel они были доступны и при рендере на сервере.
  outputFileTracingIncludes: {
    "/*": ["./content/reviews/**/*"],
  },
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
