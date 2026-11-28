import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  webpack(config) {
    for (const rule of config.module.rules) {
      if (
        rule &&
        typeof rule === "object" &&
        "oneOf" in rule &&
        Array.isArray(rule.oneOf)
      ) {
        for (const oneOfRule of rule.oneOf) {
          if (
            oneOfRule &&
            typeof oneOfRule === "object" &&
            oneOfRule.test instanceof RegExp &&
            oneOfRule.test.test("globals.css") &&
            !oneOfRule.test.test("globals.module.css") &&
            Array.isArray(oneOfRule.use)
          ) {
            oneOfRule.use.push(require.resolve("@tailwindcss/turbopack"));
          }
        }
      }
    }
    return config;
  },
};

export default nextConfig;
