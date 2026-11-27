"use client";

import { useEffect, useMemo } from "react";
import { Popup } from "react-map-gl/maplibre";
import { SEMAFORO_LABELS } from "@/components/map/semaforo";
import { useUiStore } from "@/store/ui-store";

export type TramoHit = {
  lng: number;
  lat: number;
  props: Record<string, unknown>;
};

function formatDemoraMin(demoraS: unknown): string | null {
  const s = Number(demoraS);
  if (!Number.isFinite(s) || s < 0) return null;
  return (s / 60).toFixed(1);
}

function formatNum(value: unknown, digits = 1): string {
  const n = Number(value);
  if (!Number.isFinite(n)) return "—";
  return n.toFixed(digits);
}

function semaforoLabel(raw: unknown): string {
  const key = String(raw ?? "");
  return SEMAFORO_LABELS[key] ?? (key ? key.replace(/_/g, " ") : "—");
}

export function TramoPopup({
  hit,
  onClose,
}: {
  hit: TramoHit | null;
  onClose: () => void;
}) {
  const vistaTecnica = useUiStore((s) => s.vistaTecnica);

  useEffect(() => {
    if (!hit) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hit, onClose]);

  const content = useMemo(() => {
    if (!hit) return null;
    const p = hit.props;
    const name = String(p.name ?? "Tramo sin nombre");
    const semaforo = String(p.semaforo ?? "");
    const sinDato = semaforo === "sin_dato";
    const demoraMin = formatDemoraMin(p.demora_s);
    const confianza = String(p.confianza ?? "—");

    return (
      <div
        className="max-w-xs text-sm text-stone-800"
        role="dialog"
        aria-label={`Tramo ${name}`}
      >
        <p className="leading-snug font-semibold">{name}</p>
        {sinDato ? (
          <p className="mt-0.5 text-amber-900">
            Sin dato de demora en este tramo.
          </p>
        ) : (
          <p className="mt-0.5">
            Demora ~{demoraMin ?? "—"} min ·{" "}
            <span className="font-medium">{semaforoLabel(semaforo)}</span>
          </p>
        )}
        <p className="text-xs text-stone-500">Confianza: {confianza}</p>
        {vistaTecnica ? (
          <div className="mt-1 space-y-0.5 border-t border-stone-200 pt-1 text-xs text-stone-500">
            <p>
              t_ref {formatNum(p.t_ref_s)}s · t_obs {formatNum(p.t_obs_s)}s ·
              ratio {formatNum(p.demora_ratio, 2)}
            </p>
            <p>Fuente: {String(p.fuente ?? "—")}</p>
            {p.highway ? <p>highway: {String(p.highway)}</p> : null}
            {p.tramo_id ? (
              <p className="font-mono text-[10px]">id: {String(p.tramo_id)}</p>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }, [hit, vistaTecnica]);

  if (!hit || !content) return null;
  return (
    <Popup
      longitude={hit.lng}
      latitude={hit.lat}
      onClose={onClose}
      closeOnClick={false}
      closeButton
      anchor="bottom"
      maxWidth="280px"
    >
      {content}
    </Popup>
  );
}
