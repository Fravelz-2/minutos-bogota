"use client";

import type { Escenario } from "@/lib/schemas";
import type { Foco, Recommendation } from "@/lib/reco/buildRecommendations";
import { FocoDetail } from "@/components/reco/FocoDetail";
import { escenarioKey } from "@/components/scenarios/ScenarioList";
import { useUiStore } from "@/store/ui-store";

type Props = {
  recommendations: Recommendation[];
  focos: Foco[];
  onSelectEscenario: (e: Escenario) => void;
};

export function RecommendationsPanel({
  recommendations,
  focos,
  onSelectEscenario,
}: Props) {
  const recoOpen = useUiStore((s) => s.recoOpen);
  const setRecoOpen = useUiStore((s) => s.setRecoOpen);
  const vistaTecnica = useUiStore((s) => s.vistaTecnica);

  return (
    <div className="pointer-events-auto w-full max-w-sm">
      <button
        type="button"
        aria-expanded={recoOpen}
        onClick={() => setRecoOpen(!recoOpen)}
        className={`rounded-full px-3 py-1.5 text-sm font-medium shadow-sm ${
          recoOpen ? "bg-teal-800 text-white" : "bg-white/95 text-stone-700"
        }`}
      >
        {recoOpen ? "Cerrar recomendaciones" : "Recomendaciones"}
      </button>
      {recoOpen ? (
        <div className="mt-2 rounded-md bg-white/95 p-3 shadow-sm backdrop-blur">
          <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
            Mejores opciones
          </p>
          {recommendations.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">
              No hay escenarios publicados para recomendar en este corte.
            </p>
          ) : (
            <ol className="mt-2 space-y-2">
              {recommendations.map((r) => {
                const key = escenarioKey(r.escenario);
                return (
                  <li key={key}>
                    <button
                      type="button"
                      className="w-full rounded border border-stone-200 px-3 py-2 text-left text-sm hover:border-teal-700"
                      onClick={() => onSelectEscenario(r.escenario)}
                    >
                      <span className="font-medium text-stone-900">
                        {r.rank}. {r.escenario.nombre}
                      </span>
                      <span className="mt-0.5 block text-xs text-stone-600">
                        {r.narrativa}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
          {vistaTecnica && focos.length > 0 ? (
            <FocoDetail focos={focos} />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
