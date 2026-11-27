"use client";

import type { Escenario } from "@/lib/schemas";
import { TIPOS_ESCENARIO_MALO } from "@/lib/schemas";
import { useUiStore } from "@/store/ui-store";

const TIPO_LABEL: Record<string, string> = {
  carril_pref: "Carril preferencial",
  tm_troncal: "TM troncal",
  tm_cable: "Cable",
  ciclovia: "Ciclovía",
  metro_elev: "Metro elevado",
  estacion_inter: "Estación intermodal",
  via_tapada: "Vía tapada",
  restriccion: "Restricción",
};

function labelVeredicto(v: string): string {
  if (v === "vale") return "Vale la pena";
  if (v === "dudoso") return "Dudoso";
  if (v === "no") return "No vale";
  return v;
}

function labelTipo(tipo: string): string {
  return TIPO_LABEL[tipo] ?? tipo.replaceAll("_", " ");
}

/** Misma clave que page.tsx (`escenarioKey`): id ?? nombre. */
export function escenarioKey(e: Pick<Escenario, "id" | "nombre">): string {
  return e.id ?? e.nombre;
}

export function ScenarioList({ escenarios }: { escenarios: Escenario[] }) {
  const escenarioId = useUiStore((s) => s.escenarioId);
  const setEscenarioId = useUiStore((s) => s.setEscenarioId);
  const setComparar = useUiStore((s) => s.setCompararEscenario);

  return (
    <div className="pointer-events-auto w-full max-w-sm rounded-md bg-white/95 p-3 shadow-sm backdrop-blur">
      <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
        Escenarios
      </p>
      {escenarios.length === 0 ? (
        <p className="mt-2 text-sm text-stone-500">
          No hay escenarios publicados para este corte.
        </p>
      ) : (
        <ul className="mt-2 max-h-48 space-y-2 overflow-y-auto">
          {escenarios.map((e) => {
            const key = escenarioKey(e);
            const active = escenarioId === key;
            const malo = TIPOS_ESCENARIO_MALO.has(e.tipo);
            return (
              <li key={key}>
                <button
                  type="button"
                  aria-pressed={active}
                  className={`w-full rounded border px-3 py-2 text-left text-sm ${
                    active
                      ? "border-teal-800 bg-teal-50"
                      : "border-stone-200 bg-white"
                  }`}
                  onClick={() => {
                    setEscenarioId(key);
                    setComparar(true);
                  }}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-medium text-stone-900">
                      {e.nombre}
                    </span>
                    <span className="shrink-0 text-[10px] text-stone-500 uppercase">
                      {labelVeredicto(e.resultados.veredicto)}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-xs text-stone-500">
                    {labelTipo(e.tipo)}
                    {malo ? " · experimento" : ""} · {e.confianza}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
