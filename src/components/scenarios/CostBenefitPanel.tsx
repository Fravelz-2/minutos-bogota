"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Escenario } from "@/lib/schemas";
import { useUiStore } from "@/store/ui-store";

function ordenMagnitudCop(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "costo no estimado";
  const a = Math.abs(n);
  if (a >= 1e12) return "billones de pesos";
  if (a >= 1e11) return "cientos de miles de millones de pesos";
  if (a >= 1e9) return "miles de millones de pesos";
  if (a >= 1e6) return "millones de pesos";
  return "menos de un millón de pesos";
}

function labelVeredicto(v: string): string {
  if (v === "vale") return "Vale la pena";
  if (v === "dudoso") return "Dudoso";
  if (v === "no") return "No vale la pena";
  return v;
}

function pctScore(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return `${Math.round(Math.min(1, Math.max(0, n)) * 100)} / 100`;
}

function chartPct(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.round(Math.min(1, Math.max(0, n)) * 100);
}

function formatDeltaMin(n: number): string {
  if (!Number.isFinite(n)) return "—";
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(1)} min`;
}

function formatCapexRange(min: number, max: number, moneda: string): string {
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    return "rango no disponible";
  }
  return `${min.toLocaleString("es-CO")} – ${max.toLocaleString("es-CO")} ${moneda}`;
}

export function CostBenefitPanel({ escenario }: { escenario: Escenario }) {
  const vistaTecnica = useUiStore((s) => s.vistaTecnica);

  const r = escenario.resultados;
  const data = [
    { name: "Eficiencia", v: chartPct(r.eficienciaN) },
    { name: "Cobertura", v: chartPct(r.coberturaN) },
    { name: "Equidad", v: chartPct(r.equidadN) },
  ];
  const mid =
    Number.isFinite(escenario.costoCapexMin) &&
    Number.isFinite(escenario.costoCapexMax)
      ? (escenario.costoCapexMin + escenario.costoCapexMax) / 2
      : NaN;

  return (
    <div className="pointer-events-auto w-full max-w-sm rounded-md bg-white/95 p-3 shadow-sm backdrop-blur">
      <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
        ¿Vale la pena?
      </p>
      <p className="mt-1 text-lg font-semibold text-stone-900">
        {labelVeredicto(r.veredicto)}{" "}
        <span className="text-sm font-normal text-stone-500">
          ({pctScore(r.valeLaPena)})
        </span>
      </p>
      <p className="mt-1 text-xs text-stone-500">
        Aproximación independiente — no es presupuesto oficial ni medición en
        vivo.
      </p>
      <div className="mt-3 h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="v" fill="#0f766e" radius={4} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-sm text-stone-700">
        Costo (CAPEX):{" "}
        {vistaTecnica
          ? formatCapexRange(
              escenario.costoCapexMin,
              escenario.costoCapexMax,
              escenario.moneda,
            )
          : `orden de ${ordenMagnitudCop(mid)}`}
      </p>
      {vistaTecnica ? (
        <p className="mt-1 text-xs text-stone-500">
          Δ demora {formatDeltaMin(r.deltaDemoraTotalMin)} ·{" "}
          {escenario.fuenteCosto}
        </p>
      ) : null}
    </div>
  );
}
