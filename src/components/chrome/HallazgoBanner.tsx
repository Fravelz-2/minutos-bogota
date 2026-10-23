"use client";

type Props = {
  titulo: string;
  hallazgo: string;
  onExplorar?: () => void;
};

export function HallazgoBanner({ titulo, hallazgo, onExplorar }: Props) {
  return (
    <section
      className="pointer-events-auto max-w-xl rounded-md bg-white/95 px-4 py-3 shadow-sm backdrop-blur"
      aria-labelledby="mb-brand"
    >
      <h1
        id="mb-brand"
        className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-stone-900 md:text-3xl"
      >
        Minutos Bogotá
      </h1>
      <p className="text-sm text-teal-800">laboratorio de movilidad</p>
      <p className="mt-2 text-sm font-medium text-stone-800">{titulo}</p>
      <p className="mt-1 text-sm text-stone-600">{hallazgo}</p>
      {onExplorar ? (
        <button
          type="button"
          onClick={onExplorar}
          aria-label="Explorar el mapa"
          className="mt-3 rounded bg-teal-800 px-3 py-1.5 text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          Explorar
        </button>
      ) : null}
    </section>
  );
}
