"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MapLayerMouseEvent } from "react-map-gl/maplibre";
import { HallazgoBanner } from "@/components/chrome/HallazgoBanner";
import { LayerChips } from "@/components/chrome/LayerChips";
import { FuentesModal } from "@/components/chrome/FuentesModal";
import { VistaTecnicaToggle } from "@/components/chrome/VistaTecnicaToggle";
import { DisclaimerFooter } from "@/components/chrome/DisclaimerFooter";
import { DownloadData } from "@/components/chrome/DownloadData";
import { DelayLegend } from "@/components/map/DelayLegend";
import { ScenarioList } from "@/components/scenarios/ScenarioList";
import { CompareToggle } from "@/components/scenarios/CompareToggle";
import { CostBenefitPanel } from "@/components/scenarios/CostBenefitPanel";
import { RecommendationsPanel } from "@/components/reco/RecommendationsPanel";
import { HistoryStrip } from "@/components/history/HistoryStrip";
import {
  CORTE_DRAFT_KEY,
  type CorteDraft,
} from "@/components/admin/CorteEditor";
import {
  loadCorteByIdLocal,
  loadPublished,
  type PublishedBundle,
} from "@/lib/data/loadPublished";
import type { TramosGeoJSON } from "@/lib/data/loadCorte";
import type { Corte, Escenario } from "@/lib/schemas";
import {
  buildRecommendations,
  detectFocos,
} from "@/lib/reco/buildRecommendations";
import { useUiStore } from "@/store/ui-store";

const MapCanvas = dynamic(
  () => import("@/components/map/MapCanvas").then((m) => m.MapCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        className="absolute inset-0 z-0 flex items-center justify-center bg-stone-200 text-sm text-stone-600"
        role="status"
        aria-live="polite"
      >
        Cargando mapa…
      </div>
    ),
  },
);

/** Clave estable para store + mapa (id o nombre). */
function escenarioKey(e: Pick<Escenario, "id" | "nombre">): string {
  return e.id ?? e.nombre;
}

export default function HomePage() {
  const [bundle, setBundle] = useState<PublishedBundle | null>(null);
  const [corte, setCorte] = useState<Corte | null>(null);
  const [tramosBase, setTramosBase] = useState<TramosGeoJSON | null>(null);
  const [tramosVigente, setTramosVigente] = useState<TramosGeoJSON | null>(
    null,
  );
  const [escenarios, setEscenarios] = useState<Escenario[]>([]);
  const [escTramosById, setEscTramosById] = useState<
    Record<string, TramosGeoJSON>
  >({});
  const [history, setHistory] = useState<Corte[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [corteLoadError, setCorteLoadError] = useState<string | null>(null);
  const [hit, setHit] = useState<{
    lng: number;
    lat: number;
    props: Record<string, unknown>;
  } | null>(null);

  const corteLoadGen = useRef(0);

  const congestionOn = useUiStore((s) => s.congestionOn);
  const comparar = useUiStore((s) => s.compararEscenario);
  const escenarioId = useUiStore((s) => s.escenarioId);
  const setEscenarioId = useUiStore((s) => s.setEscenarioId);
  const setComparar = useUiStore((s) => s.setCompararEscenario);
  const bottomPanelOpen = useUiStore((s) => s.bottomPanelOpen);
  const setBottomPanelOpen = useUiStore((s) => s.setBottomPanelOpen);
  const setSelectedCorteId = useUiStore((s) => s.setSelectedCorteId);
  const selectedCorteId = useUiStore((s) => s.selectedCorteId);
  const compareWithVigente = useUiStore((s) => s.compareWithVigente);

  const applyPublished = useCallback(
    (data: PublishedBundle) => {
      setBundle(data);
      setCorte(data.corte);
      setTramosBase(data.tramos);
      setTramosVigente(data.tramos);
      setHistory(data.history);
      setSelectedCorteId(data.corte.id ?? null);
      setCorteLoadError(null);

      const list = data.escenarios.map((e) => e.escenario);
      const byId: Record<string, TramosGeoJSON> = {};
      for (const e of data.escenarios) {
        byId[escenarioKey(e.escenario)] = e.tramos;
      }
      setEscenarios(list);
      setEscTramosById(byId);

      const first = list[0];
      if (first) {
        setEscenarioId(escenarioKey(first));
      } else {
        setEscenarioId(null);
        setComparar(false);
      }

      const params = new URLSearchParams(window.location.search);
      if (params.get("preview") === "1") {
        const raw = window.localStorage.getItem(CORTE_DRAFT_KEY);
        if (raw) {
          try {
            const draft = JSON.parse(raw) as CorteDraft;
            setCorte((c) =>
              c
                ? {
                    ...c,
                    titulo: draft.titulo || c.titulo,
                    hallazgo: draft.hallazgo || c.hallazgo,
                    estado: draft.estado,
                    destacado: draft.destacado,
                    vigente: draft.vigente,
                  }
                : c,
            );
          } catch {
            /* borrador inválido: se ignora */
          }
        }
      }
    },
    [setComparar, setEscenarioId, setSelectedCorteId],
  );

  const loadData = useCallback(
    async (signal?: { cancelled: boolean }) => {
      setLoading(true);
      setError(null);
      try {
        const data = await loadPublished();
        if (signal?.cancelled) return;
        applyPublished(data);
      } catch (err) {
        if (!signal?.cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar los datos publicados",
          );
        }
      } finally {
        if (!signal?.cancelled) setLoading(false);
      }
    },
    [applyPublished],
  );

  useEffect(() => {
    const signal = { cancelled: false };
    // Diferir setState del fetch fuera del cuerpo síncrono del effect.
    queueMicrotask(() => {
      if (!signal.cancelled) void loadData(signal);
    });
    return () => {
      signal.cancelled = true;
    };
  }, [loadData]);

  const escenarioActivo = useMemo(
    () => escenarios.find((e) => escenarioKey(e) === escenarioId) ?? null,
    [escenarios, escenarioId],
  );

  const tramosEsc = escenarioId ? (escTramosById[escenarioId] ?? null) : null;

  /** Comparar solo si hay geometría del escenario; evita data desalineada. */
  const canCompareEsc = Boolean(comparar && tramosEsc);
  const vigenteId = bundle?.corte.id ?? null;
  const showingHistoric = Boolean(
    compareWithVigente &&
    tramosVigente &&
    selectedCorteId &&
    selectedCorteId !== vigenteId,
  );
  const data = canCompareEsc
    ? tramosEsc
    : showingHistoric
      ? tramosVigente
      : tramosBase;

  const focos = useMemo(
    () => (tramosVigente ? detectFocos(tramosVigente) : []),
    [tramosVigente],
  );
  const recommendations = useMemo(
    () => buildRecommendations(escenarios, focos, 3),
    [escenarios, focos],
  );

  const onSelectCorte = useCallback(
    async (c: Corte) => {
      const gen = ++corteLoadGen.current;
      setSelectedCorteId(c.id ?? null);
      setHit(null);
      setCorteLoadError(null);
      // Al cambiar de corte histórico, salir del overlay de escenario
      setComparar(false);

      if (!c.id || c.id === bundle?.corte.id) {
        setCorte(bundle?.corte ?? c);
        setTramosBase(tramosVigente);
        return;
      }

      try {
        const loaded = await loadCorteByIdLocal(c.id);
        if (gen !== corteLoadGen.current) return;
        setCorte(loaded.corte);
        setTramosBase(loaded.tramos);
      } catch {
        if (gen !== corteLoadGen.current) return;
        setCorteLoadError(
          "No se pudo cargar ese corte. Se mantiene la vista actual.",
        );
      }
    },
    [bundle, setComparar, setSelectedCorteId, tramosVigente],
  );

  const onClick = useCallback((e: MapLayerMouseEvent) => {
    const f = e.features?.[0];
    if (!f || !e.lngLat) {
      setHit(null);
      return;
    }
    setHit({
      lng: e.lngLat.lng,
      lat: e.lngLat.lat,
      props: (f.properties ?? {}) as Record<string, unknown>,
    });
  }, []);

  const onHitClose = useCallback(() => setHit(null), []);

  const onExplorar = useCallback(() => {
    setBottomPanelOpen(true);
  }, [setBottomPanelOpen]);

  const onSelectEscenario = useCallback(
    (e: Escenario) => {
      const key = escenarioKey(e);
      if (!key) return;
      setEscenarioId(key);
      setComparar(true);
      setBottomPanelOpen(true);
    },
    [setBottomPanelOpen, setComparar, setEscenarioId],
  );

  const onRetry = useCallback(() => {
    void loadData();
  }, [loadData]);

  const statusMessage = loading
    ? "Cargando corte piloto…"
    : error
      ? error
      : null;

  return (
    <main
      className="relative h-dvh w-full overflow-hidden bg-stone-200 text-stone-900"
      aria-label="Minutos Bogotá: mapa y escenarios"
    >
      <MapCanvas
        data={data}
        dataAlt={tramosVigente}
        congestionOn={congestionOn}
        comparar={canCompareEsc}
        hit={hit}
        onHitClose={onHitClose}
        onClick={onClick}
        bbox={corte?.bbox ?? null}
      />

      <header
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col gap-3 p-4 md:p-6"
        aria-label="Hallazgo y controles del mapa"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          {corte ? (
            <HallazgoBanner
              titulo={corte.titulo}
              hallazgo={corte.hallazgo}
              onExplorar={onExplorar}
            />
          ) : (
            <div
              className={`pointer-events-auto rounded-md px-4 py-3 text-sm shadow-sm ${
                error
                  ? "bg-red-50 text-red-900 ring-1 ring-red-200"
                  : "bg-white/90 text-stone-700"
              }`}
              role={error ? "alert" : "status"}
              aria-live={error ? "assertive" : "polite"}
            >
              <p>{statusMessage ?? "Sin datos publicados"}</p>
              {error ? (
                <button
                  type="button"
                  className="mt-2 rounded border border-red-300 bg-white px-2.5 py-1 text-xs font-medium text-red-900 hover:bg-red-50"
                  onClick={onRetry}
                >
                  Reintentar
                </button>
              ) : null}
            </div>
          )}
          <div
            className="flex flex-wrap items-center gap-2"
            role="toolbar"
            aria-label="Capas y vista"
          >
            <LayerChips />
            <CompareToggle />
            <VistaTecnicaToggle />
            {corte ? <FuentesModal corte={corte} /> : null}
          </div>
        </div>
        {corteLoadError ? (
          <p
            className="pointer-events-auto max-w-md rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-950 ring-1 ring-amber-200"
            role="status"
          >
            {corteLoadError}
          </p>
        ) : null}
        <DelayLegend />
        <DownloadData
          corteId={corte?.id ?? "corte"}
          tramos={tramosBase}
          escenario={escenarioActivo}
          tramosEsc={tramosEsc}
        />
        {history.length > 1 ? (
          <HistoryStrip cortes={history} onSelect={onSelectCorte} />
        ) : null}
      </header>

      <aside
        className="pointer-events-none absolute right-0 bottom-0 z-10 flex w-full flex-col items-stretch gap-2 p-4 md:max-w-md md:p-6"
        aria-label="Escenarios y recomendaciones"
      >
        <div className="pointer-events-auto flex justify-end md:hidden">
          <button
            type="button"
            className="rounded-full bg-white/95 px-3 py-1.5 text-sm font-medium shadow-sm"
            aria-expanded={bottomPanelOpen}
            aria-controls="panel-escenarios"
            onClick={() => setBottomPanelOpen(!bottomPanelOpen)}
          >
            {bottomPanelOpen ? "Ocultar panel" : "Escenarios y más"}
          </button>
        </div>
        <div
          id="panel-escenarios"
          className={`flex flex-col gap-3 transition ${
            bottomPanelOpen ? "max-md:flex" : "max-md:hidden"
          } md:flex`}
        >
          <RecommendationsPanel
            recommendations={recommendations}
            focos={focos}
            onSelectEscenario={onSelectEscenario}
          />
          {escenarios.length ? <ScenarioList escenarios={escenarios} /> : null}
          {escenarioActivo ? (
            <CostBenefitPanel escenario={escenarioActivo} />
          ) : null}
          <DisclaimerFooter />
        </div>
      </aside>
    </main>
  );
}
