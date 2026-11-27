"use client";

import type { Corte } from "@/lib/schemas";
import { CorteSchema, formatZodIssues } from "@/lib/schemas";

export type CorteDraft = {
  id: string;
  titulo: string;
  hallazgo: string;
  estado: "borrador" | "publicado";
  destacado: boolean;
  vigente: boolean;
  corredor: string;
  capaDestacada: string;
  tramosPath: string;
  bbox: Corte["bbox"];
  fuentes: Corte["fuentes"];
};

export const CORTE_DRAFT_KEY = "mb_admin_corte_draft";

export const DEFAULT_CORTE_DRAFT: CorteDraft = {
  id: "corte_piloto_an_100_170",
  titulo: "Corte piloto — Autopista Norte",
  hallazgo: "",
  estado: "borrador",
  destacado: true,
  vigente: true,
  corredor: "autopista_norte_100_170",
  capaDestacada: "congestion",
  tramosPath: "cortes/corte_piloto_an_100_170/tramos.geojson",
  bbox: { west: -74.08, south: 4.68, east: -74.04, north: 4.76 },
  fuentes: [],
};

export function validateCorteDraft(draft: CorteDraft): string[] {
  const errors: string[] = [];
  const parsed = CorteSchema.safeParse({
    ...draft,
    fechaPublicacion:
      draft.estado === "publicado" ? new Date().toISOString() : null,
  });
  if (!parsed.success) {
    errors.push(...formatZodIssues(parsed.error.issues));
  }
  if (!draft.titulo.trim()) errors.push("titulo: requerido");
  if (!draft.hallazgo.trim()) errors.push("hallazgo: requerido");
  if (!draft.tramosPath.trim()) errors.push("tramosPath: requerido");
  if (!draft.id.trim()) errors.push("id: requerido");
  return [...new Set(errors)];
}

/** Mapea un Corte validado al draft del editor. */
export function corteToDraft(
  c: Corte,
  fallback: CorteDraft = DEFAULT_CORTE_DRAFT,
): CorteDraft {
  return {
    ...fallback,
    id: c.id ?? fallback.id,
    titulo: c.titulo,
    hallazgo: c.hallazgo,
    estado: c.estado,
    destacado: c.destacado,
    vigente: c.vigente,
    corredor: c.corredor,
    capaDestacada: c.capaDestacada,
    tramosPath: c.tramosPath,
    bbox: c.bbox,
    fuentes: c.fuentes ?? [],
  };
}

type Props = {
  draft: CorteDraft;
  setDraft: (d: CorteDraft) => void;
  geoReady: boolean;
  onFile: (file: File | null) => void;
  disabled?: boolean;
};

export function CorteEditor({
  draft,
  setDraft,
  geoReady,
  onFile,
  disabled = false,
}: Props) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Corte</h2>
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
        Título
        <input
          className="mt-1 w-full rounded border px-3 py-2"
          value={draft.titulo}
          disabled={disabled}
          onChange={(e) => setDraft({ ...draft, titulo: e.target.value })}
        />
      </label>
      <label className="block text-sm">
        Hallazgo
        <textarea
          className="mt-1 w-full rounded border px-3 py-2"
          rows={4}
          value={draft.hallazgo}
          disabled={disabled}
          onChange={(e) => setDraft({ ...draft, hallazgo: e.target.value })}
        />
      </label>
      <label className="block text-sm">
        GeoJSON tramos
        <input
          className="mt-1 block w-full text-sm"
          type="file"
          accept=".geojson,application/geo+json,application/json"
          disabled={disabled}
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
        />
        <span className="mt-1 block text-xs text-stone-500">
          {geoReady
            ? "Archivo listo para subir a Storage al publicar."
            : "Sin archivo nuevo: se usará el path existente si ya está en Storage."}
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
          checked={draft.destacado}
          disabled={disabled}
          onChange={(e) => setDraft({ ...draft, destacado: e.target.checked })}
        />
        Destacado (historial)
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={draft.vigente}
          disabled={disabled}
          onChange={(e) => setDraft({ ...draft, vigente: e.target.checked })}
        />
        Vigente (solo uno debería estarlo)
      </label>
    </div>
  );
}
