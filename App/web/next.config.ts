import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Native SQLite driver must stay on the Node.js side (not bundled).
  serverExternalPackages: ["better-sqlite3"],
  // Hide the dev-only Next.js badge (it covers the mobile bottom navigation).
  devIndicators: false,
  async headers() {
    return [{ source: "/sw.js", headers: [
      { key: "Cache-Control", value: "no-store, max-age=0" },
      { key: "Service-Worker-Allowed", value: "/" },
      { key: "X-Content-Type-Options", value: "nosniff" },
    ] }];
  },
  // Tailwind CSS v4 is compiled through its Turbopack loader (no PostCSS config in this project).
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
