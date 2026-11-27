import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Minutos Bogotá",
    short_name: "Minutos Bogotá",
    description:
      "Laboratorio de movilidad: diagnóstico de demoras y comparación de escenarios en Bogotá-región.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f5f4",
    theme_color: "#f5f5f4",
    lang: "es",
    categories: ["navigation", "utilities"],
    icons: [
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
