import type { Metadata } from "next";
import Link from "next/link";
import { FeedbackForm } from "@/components/chrome/FeedbackForm";

export const metadata: Metadata = {
  title: "Acerca de",
  description:
    "Qué es Minutos Bogotá: laboratorio de movilidad para diagnosticar demoras y comparar escenarios en Bogotá-región. Proyecto independiente.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Acerca de · Minutos Bogotá",
    description:
      "Laboratorio de movilidad ciudadana: demoras en la red, escenarios curados y proxies de costo-beneficio en Bogotá-región.",
    url: "/about",
    locale: "es_CO",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Minutos Bogotá",
  url: "https://minutos-bogota.vercel.app",
  applicationCategory: "TravelApplication",
  operatingSystem: "Web",
  inLanguage: "es-CO",
  description:
    "Laboratorio de movilidad: diagnóstico de demoras y comparación de escenarios en Bogotá-región.",
  author: {
    "@type": "Person",
    name: "Fravelz",
  },
  isAccessibleForFree: true,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 text-stone-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="text-sm">
        <Link href="/" className="text-teal-800 underline">
          ← Volver al mapa
        </Link>
      </p>
      <header className="mt-4">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight">
          Acerca de Minutos Bogotá
        </h1>
        <p className="mt-2 text-stone-500">
          Laboratorio de movilidad · Bogotá-región
        </p>
      </header>

      <section
        className="mt-6 space-y-3 text-sm leading-relaxed text-stone-700"
        aria-labelledby="problema"
      >
        <h2 id="problema" className="text-base font-semibold text-stone-800">
          El problema
        </h2>
        <p>
          En Bogotá se pierden cerca de 1,5–2 horas diarias en ir y volver al
          trabajo, con fuerte desigualdad por zona. Las decisiones de
          infraestructura no siempre se comparan por minutos ganados donde más
          duele.
        </p>
      </section>

      <section
        className="mt-6 space-y-3 text-sm leading-relaxed text-stone-700"
        aria-labelledby="que-hace"
      >
        <h2 id="que-hace" className="text-base font-semibold text-stone-800">
          Qué hace esta herramienta
        </h2>
        <p>
          Minutos Bogotá es una herramienta de planificación ciudadana:
          diagnostica demora en la red, compara escenarios curados y sugiere
          formas de actuar — con costos y scores aproximados, etiquetados como
          proxies.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Mapa de demoras sobre cortes publicados de la red vial.</li>
          <li>
            Comparación lado a lado de escenarios (p. ej. carril preferencial,
            ciclovía).
          </li>
          <li>
            Recomendaciones orientativas con señales de costo-beneficio
            aproximado.
          </li>
        </ul>
      </section>

      <section
        className="mt-6 space-y-3 text-sm leading-relaxed text-stone-700"
        aria-labelledby="independencia"
      >
        <h2
          id="independencia"
          className="text-base font-semibold text-stone-800"
        >
          Independencia
        </h2>
        <p>
          Proyecto personal de Fravelz. Independiente de la Alcaldía y de
          operadores de transporte. Los datos y resultados son experimentales:
          no sustituyen estudios oficiales ni modelación de tráfico certificada.
        </p>
      </section>

      <FeedbackForm />
    </main>
  );
}
