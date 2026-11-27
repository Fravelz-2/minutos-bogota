"use client";

import type { Foco } from "@/lib/reco/buildRecommendations";

function formatRatio(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return n.toFixed(2);
}

export function FocoDetail({ focos }: { focos: Foco[] }) {
  if (focos.length === 0) return null;

  return (
    <div className="mt-3 border-t border-stone-200 pt-2">
      <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
        Focos de demora → tipos sugeridos
      </p>
      <ul className="mt-1 space-y-1 text-xs text-stone-600">
        {focos.slice(0, 4).map((f) => (
          <li key={f.name}>
            <span className="font-medium text-stone-800">{f.name}</span> (
            {f.tramos} tramos, ratio máx {formatRatio(f.demoraRatioMax)}) →{" "}
            {f.tiposSugeridos.length > 0
              ? f.tiposSugeridos.join(", ")
              : "sin tipo sugerido"}
          </li>
        ))}
      </ul>
    </div>
  );
}
