import type { Metadata, Viewport } from "next";
import { Manrope, Source_Sans_3 } from "next/font/google";
import "maplibre-gl/dist/maplibre-gl.css";
import "./globals.css";

const SITE_URL = "https://minutos-bogota.vercel.app";

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Minutos Bogotá",
    template: "%s · Minutos Bogotá",
  },
  description:
    "Laboratorio de movilidad: diagnóstico de demoras y comparación de escenarios en Bogotá-región.",
  applicationName: "Minutos Bogotá",
  authors: [{ name: "Fravelz" }],
  creator: "Fravelz",
  keywords: [
    "Bogotá",
    "movilidad",
    "demoras",
    "tráfico",
    "escenarios",
    "planificación urbana",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE_URL,
    siteName: "Minutos Bogotá",
    title: "Minutos Bogotá",
    description:
      "Laboratorio de movilidad: diagnóstico de demoras y comparación de escenarios en Bogotá-región.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Minutos Bogotá",
    description:
      "Laboratorio de movilidad: diagnóstico de demoras y comparación de escenarios en Bogotá-región.",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "transportation",
};

export const viewport: Viewport = {
  themeColor: "#f5f5f4",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} min-h-dvh bg-stone-50 font-sans antialiased`}
      >
        <a href="#contenido-principal" className="skip-link">
          Saltar al contenido
        </a>
        <div id="contenido-principal">{children}</div>
      </body>
    </html>
  );
}
