export function DisclaimerFooter() {
  return (
    <footer className="pointer-events-auto max-w-xl space-y-1 text-[11px] leading-snug text-stone-500">
      <p>
        Proyecto independiente de planificación ciudadana. No es un producto
        oficial de la Alcaldía ni de operadores de transporte. Los costos y
        demoras son aproximaciones / proxies etiquetados — no presupuesto ni
        medición en vivo.
      </p>
      <p className="flex flex-wrap gap-3">
        <a
          href="/about"
          className="underline hover:text-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600"
        >
          Acerca de
        </a>
        <a
          href="/about#feedback"
          className="underline hover:text-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600"
        >
          Comentarios
        </a>
      </p>
    </footer>
  );
}
