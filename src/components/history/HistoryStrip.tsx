"use client";

import { useId } from "react";
import type { Corte } from "@/lib/schemas";
import { useUiStore } from "@/store/ui-store";

type Props = {
  cortes: Corte[];
  onSelect: (corte: Corte) => void;
};

export function HistoryStrip({ cortes, onSelect }: Props) {
  const compareId = useId();
  const selectedCorteId = useUiStore((s) => s.selectedCorteId);
  const compareWithVigente = useUiStore((s) => s.compareWithVigente);
  const setCompareWithVigente = useUiStore((s) => s.setCompareWithVigente);
  const vigente = cortes.find((c) => c.vigente);

  if (cortes.length < 2) return null;

  return (
    <section
      className="pointer-events-auto w-full max-w-xl rounded-md bg-white/95 p-3 shadow-sm backdrop-blur"
      aria-label="Historial de cortes destacados"
    >
      <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
        Historial destacado
      </p>
      <ul className="mt-2 flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
        {cortes.map((c) => {
          const active = (selectedCorteId ?? vigente?.id) === c.id;
          return (
            <li key={c.id} className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  onSelect(c);
                  if (c.vigente) setCompareWithVigente(false);
                }}
                aria-pressed={active}
                aria-current={active ? "true" : undefined}
                className={`rounded border px-3 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                  active
                    ? "border-teal-800 bg-teal-50"
                    : "border-stone-200 bg-white"
                }`}
              >
                <span className="block max-w-[12rem] truncate font-medium">
                  {c.titulo}
                </span>
                {c.vigente ? (
                  <span className="mt-0.5 inline-block rounded bg-teal-800 px-1.5 py-0.5 text-[10px] font-medium text-white uppercase">
                    Vigente
                  </span>
                ) : (
                  <span className="mt-0.5 block text-xs text-stone-500">
                    Destacado
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {selectedCorteId && selectedCorteId !== vigente?.id ? (
        <div className="mt-2 flex items-start gap-2 text-xs text-stone-600">
          <input
            id={compareId}
            type="checkbox"
            className="mt-0.5 rounded border-stone-300 text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            checked={compareWithVigente}
            onChange={(e) => setCompareWithVigente(e.target.checked)}
          />
          <label htmlFor={compareId} className="cursor-pointer leading-snug">
            Comparar este corte con el vigente
          </label>
        </div>
      ) : null}
    </section>
  );
}
