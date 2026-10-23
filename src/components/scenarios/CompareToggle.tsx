"use client";

import { useUiStore } from "@/store/ui-store";

export function CompareToggle() {
  const comparar = useUiStore((s) => s.compararEscenario);
  const setComparar = useUiStore((s) => s.setCompararEscenario);
  const escenarioId = useUiStore((s) => s.escenarioId);

  if (!escenarioId) return null;

  return (
    <button
      type="button"
      aria-pressed={comparar}
      onClick={() => setComparar(!comparar)}
      className={`pointer-events-auto rounded-full px-3 py-1.5 text-sm font-medium shadow-sm ${
        comparar ? "bg-amber-700 text-white" : "bg-white/95 text-stone-700"
      }`}
    >
      {comparar ? "Ver realidad" : "Ver escenario"}
    </button>
  );
}
