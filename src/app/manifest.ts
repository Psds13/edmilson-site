import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Edmilson Oliveira | Desenvolvedor Web",
    short_name: "Edmilson.dev",
    description:
      "Portfólio de Edmilson Oliveira, desenvolvedor web em São Luís, Maranhão.",
    start_url: "/",
    display: "standalone",
    background_color: "#030008",
    theme_color: "#030008",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
