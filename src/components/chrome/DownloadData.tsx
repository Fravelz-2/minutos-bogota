"use client";

import type { TramosGeoJSON } from "@/lib/data/loadCorte";
import type { Escenario } from "@/lib/schemas";
import { useUiStore } from "@/store/ui-store";

type Props = {
  corteId: string;
  tramos: TramosGeoJSON | null;
  escenario: Escenario | null;
  tramosEsc: TramosGeoJSON | null;
};

function downloadBlob(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function geojsonToCsv(fc: TramosGeoJSON): string {
  const rows = [
    ["tramo_id", "name", "demora_s", "demora_ratio", "semaforo", "confianza"],
  ];
  for (const f of fc.features) {
    const p = (f.properties ?? {}) as Record<string, unknown>;
    rows.push([
      String(p.tramo_id ?? ""),
      String(p.name ?? ""),
      String(p.demora_s ?? ""),
      String(p.demora_ratio ?? ""),
      String(p.semaforo ?? ""),
      String(p.confianza ?? ""),
    ]);
  }
  return rows
    .map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(","))
    .join("\n");
}

const btnClass =
  "rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-stone-700 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800";

export function DownloadData({ corteId, tramos, escenario, tramosEsc }: Props) {
  const vistaTecnica = useUiStore((s) => s.vistaTecnica);
  if (!vistaTecnica || !tramos) return null;

  return (
    <div
      className="pointer-events-auto flex flex-wrap gap-2"
      role="group"
      aria-label="Descargar datos del corte"
    >
      <button
        type="button"
        className={btnClass}
        aria-label={`Descargar GeoJSON del corte ${corteId}`}
        onClick={() =>
          downloadBlob(
            `${corteId}-tramos.geojson`,
            JSON.stringify(tramos),
            "application/geo+json",
          )
        }
      >
        GeoJSON corte
      </button>
      <button
        type="button"
        className={btnClass}
        aria-label={`Descargar CSV del corte ${corteId}`}
        onClick={() =>
          downloadBlob(
            `${corteId}-tramos.csv`,
            geojsonToCsv(tramos),
            "text/csv",
          )
        }
      >
        CSV corte
      </button>
      {escenario && tramosEsc ? (
        <button
          type="button"
          className={btnClass}
          aria-label={`Descargar GeoJSON del escenario ${escenario.id ?? "actual"}`}
          onClick={() =>
            downloadBlob(
              `${escenario.id ?? "escenario"}-tramos.geojson`,
              JSON.stringify(tramosEsc),
              "application/geo+json",
            )
          }
        >
          GeoJSON escenario
        </button>
      ) : null}
    </div>
  );
}
