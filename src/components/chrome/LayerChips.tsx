"use client";

import { useUiStore } from "@/store/ui-store";

export function LayerChips() {
  const congestionOn = useUiStore((s) => s.congestionOn);
  const setCongestionOn = useUiStore((s) => s.setCongestionOn);

  return (
    <div
      className="pointer-events-auto flex flex-wrap gap-2"
      role="group"
      aria-label="Capas del mapa"
    >
      <button
        type="button"
        aria-pressed={congestionOn}
        aria-label={
          congestionOn
            ? "Ocultar capa de congestión"
            : "Mostrar capa de congestión"
        }
        onClick={() => setCongestionOn(!congestionOn)}
        className={`rounded-full px-3 py-1.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
          congestionOn
            ? "bg-teal-800 text-white"
            : "bg-white/95 text-stone-700 shadow-sm"
        }`}
      >
        Congestión {congestionOn ? "visible" : "oculta"}
      </button>
    </div>
  );
}
