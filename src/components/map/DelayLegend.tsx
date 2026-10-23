"use client";

import { SEMAFORO_COLORS } from "@/components/map/semaforo";

const ITEMS = [
  { key: "verde", label: "leve", color: SEMAFORO_COLORS.verde },
  { key: "amarillo", label: "media", color: SEMAFORO_COLORS.amarillo },
  { key: "rojo", label: "alta", color: SEMAFORO_COLORS.rojo },
  { key: "sin_dato", label: "sin dato", color: SEMAFORO_COLORS.sin_dato },
] as const;

export function DelayLegend() {
  return (
    <div
      role="group"
      aria-label="Leyenda de demora en tramos"
      className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-md bg-white/95 px-3 py-2 text-xs text-stone-700 shadow-sm backdrop-blur"
    >
      <span className="font-medium text-stone-500">Demora</span>
      {ITEMS.map((item) => (
        <span key={item.key} className="inline-flex items-center gap-1">
          <i
            className="inline-block h-2 w-4 rounded-sm"
            style={{ backgroundColor: item.color }}
            aria-hidden
          />
          {item.label}
        </span>
      ))}
      <span
        className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-900"
        title="Los tiempos se estiman con datos proxy; no son mediciones oficiales en tiempo real."
      >
        estimado / proxy
      </span>
    </div>
  );
}
