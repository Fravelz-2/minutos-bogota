"use client";

import type { Escenario } from "@/lib/schemas";
import {
  EscenarioSchema,
  TIPOS_ESCENARIO_MALO,
  formatZodIssues,
} from "@/lib/schemas";

export type EscenarioDraft = {
  id: string;
  tipo: string;
  nombre: string;
  descripcion: string;
  baselineCorteId: string;
  estado: "borrador" | "publicado";
  costoCapexMin: number;
  costoCapexMax: number;
  fuenteCosto: string;
  supuestos: string;
  equidadBonus: boolean;
  confianza: Escenario["confianza"];
  resultados: Escenario["resultados"];
  resultadosPath: string;
  geometriaPath: string;
};

export const ESCENARIO_DRAFT_KEY = "mb_admin_escenario_draft";

export const DEFAULT_ESCENARIO_DRAFT: EscenarioDraft = {
  id: "esc_carril_pref_an_piloto",
  tipo: "carril_pref",
  nombre: "Carril preferencial Autopista Norte (piloto)",
  descripcion: "",
  baselineCorteId: "corte_piloto_an_100_170",
  estado: "borrador",
  costoCapexMin: 8e10,
  costoCapexMax: 1.5e11,
  fuenteCosto: "Orden de magnitud interno",
  supuestos: "",
  equidadBonus: false,
  confianza: "estimado",
  resultadosPath: "escenarios/esc_carril_pref_an_piloto/resultados.json",
  geometriaPath: "escenarios/esc_carril_pref_an_piloto/geometria.geojson",
  resultados: {
    deltaDemoraTotalMin: 0,
    eficienciaN: 0,
    coberturaN: 0,
    equidadN: 0,
    valeLaPena: 0,
    veredicto: "dudoso",
    lengthBeneficiadaM: 0,
  },
};

function parseFiniteNumber(raw: string, fallback: number): number {
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

export function validateEscenarioDraft(draft: EscenarioDraft): string[] {
  const errors: string[] = [];
  if (
    !Number.isFinite(draft.costoCapexMin) ||
    !Number.isFinite(draft.costoCapexMax)
  ) {
    errors.push("CAPEX: introduce números válidos");
  }
  const parsed = EscenarioSchema.safeParse({
    ...draft,
    moneda: "COP",
  });
  if (!parsed.success) {
    errors.push(...formatZodIssues(parsed.error.issues));
  }
  if (!draft.nombre.trim()) errors.push("nombre: requerido");
  if (!draft.baselineCorteId.trim()) errors.push("baselineCorteId: requerido");
  if (
    Number.isFinite(draft.costoCapexMin) &&
    Number.isFinite(draft.costoCapexMax) &&
    draft.costoCapexMax < draft.costoCapexMin
  ) {
    errors.push("costoCapexMax: debe ser ≥ costoCapexMin");
  }
  return [...new Set(errors)];
}

/** Mapea un Escenario validado al draft del editor sin campos extra peligrosos. */
export function escenarioToDraft(
  e: Escenario,
  fallback: EscenarioDraft = DEFAULT_ESCENARIO_DRAFT,
): EscenarioDraft {
  return {
    ...fallback,
    id: e.id ?? fallback.id,
    tipo: e.tipo,
    nombre: e.nombre,
    descripcion: e.descripcion,
    baselineCorteId: e.baselineCorteId,
    estado: e.estado,
    costoCapexMin: e.costoCapexMin,
    costoCapexMax: e.costoCapexMax,
    fuenteCosto: e.fuenteCosto,
    supuestos: e.supuestos,
    equidadBonus: e.equidadBonus,
    confianza: e.confianza,
    resultados: e.resultados,
    resultadosPath: e.resultadosPath ?? fallback.resultadosPath,
    geometriaPath: e.geometriaPath ?? fallback.geometriaPath,
  };
}

type Props = {
  draft: EscenarioDraft;
  setDraft: (d: EscenarioDraft) => void;
  geoReady: boolean;
  onFile: (file: File | null) => void;
  disabled?: boolean;
};

export function EscenarioEditor({
  draft,
  setDraft,
  geoReady,
  onFile,
  disabled = false,
}: Props) {
  const malo = TIPOS_ESCENARIO_MALO.has(draft.tipo);
  return (
    <div className="mt-8 space-y-3 border-t border-stone-200 pt-6">
      <h2 className="text-lg font-semibold">Escenario</h2>
      {malo ? (
        <p className="text-xs text-amber-800">
          Tipo “malo”: visible en catálogo, excluido del ranking de
          recomendaciones.
        </p>
      ) : null}
      <label className="block text-sm">
        ID
        <input
          className="mt-1 w-full rounded border px-3 py-2"
          value={draft.id}
          disabled={disabled}
          onChange={(e) => setDraft({ ...draft, id: e.target.value })}
        />
      </label>
      <label className="block text-sm">
        Tipo
        <input
          className="mt-1 w-full rounded border px-3 py-2"
          value={draft.tipo}
          disabled={disabled}
          onChange={(e) => setDraft({ ...draft, tipo: e.target.value })}
        />
      </label>
      <label className="block text-sm">
        Nombre
        <input
          className="mt-1 w-full rounded border px-3 py-2"
          value={draft.nombre}
          disabled={disabled}
          onChange={(e) => setDraft({ ...draft, nombre: e.target.value })}
        />
      </label>
      <label className="block text-sm">
        Descripción
        <textarea
          className="mt-1 w-full rounded border px-3 py-2"
          rows={3}
          value={draft.descripcion}
          disabled={disabled}
          onChange={(e) => setDraft({ ...draft, descripcion: e.target.value })}
        />
      </label>
      <label className="block text-sm">
        Baseline corte ID
        <input
          className="mt-1 w-full rounded border px-3 py-2"
          value={draft.baselineCorteId}
          disabled={disabled}
          onChange={(e) =>
            setDraft({ ...draft, baselineCorteId: e.target.value })
          }
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm">
          CAPEX min
          <input
            type="number"
            className="mt-1 w-full rounded border px-3 py-2"
            value={
              Number.isFinite(draft.costoCapexMin) ? draft.costoCapexMin : ""
            }
            disabled={disabled}
            onChange={(e) =>
              setDraft({
                ...draft,
                costoCapexMin: parseFiniteNumber(e.target.value, NaN),
              })
            }
          />
        </label>
        <label className="block text-sm">
          CAPEX max
          <input
            type="number"
            className="mt-1 w-full rounded border px-3 py-2"
            value={
              Number.isFinite(draft.costoCapexMax) ? draft.costoCapexMax : ""
            }
            disabled={disabled}
            onChange={(e) =>
              setDraft({
                ...draft,
                costoCapexMax: parseFiniteNumber(e.target.value, NaN),
              })
            }
          />
        </label>
      </div>
      <label className="block text-sm">
        GeoJSON escenario (tramos)
        <input
          className="mt-1 block w-full text-sm"
          type="file"
          accept=".geojson,application/geo+json,application/json"
          disabled={disabled}
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
        />
        <span className="mt-1 block text-xs text-stone-500">
          {geoReady
            ? "Archivo listo para Storage."
            : "Opcional si ya existe en Storage."}
        </span>
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={draft.estado === "publicado"}
          disabled={disabled}
          onChange={(e) =>
            setDraft({
              ...draft,
              estado: e.target.checked ? "publicado" : "borrador",
            })
          }
        />
        Publicado
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={draft.equidadBonus}
          disabled={disabled}
          onChange={(e) =>
            setDraft({ ...draft, equidadBonus: e.target.checked })
          }
        />
        Bonus equidad
      </label>
    </div>
  );
}
