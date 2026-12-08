import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "AgenticOS by Softvibes",
    short_name: "AgenticOS",
    description: "Tu proyecto, tu contexto y tu trabajo con IA.",
    lang: "es-MX",
    start_url: "/inicio",
    scope: "/",
    display: "standalone",
    background_color: "#070B0B",
    theme_color: "#070B0B",
    icons: [
      { src: "/brand/launch-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/launch-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/launch-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
