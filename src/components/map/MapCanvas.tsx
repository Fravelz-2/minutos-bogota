"use client";

import { useCallback, useState } from "react";
import type { MapLayerMouseEvent } from "react-map-gl/maplibre";
import { DelayLayer } from "@/components/map/DelayLayer";
import {
  MapView,
  type BBox,
  type MapViewState,
} from "@/components/map/MapView";
import {
  hitLayerId,
  SPLIT_LAYER_IDS,
  splitCompareLabels,
} from "@/components/map/SplitCompare";
import { TramoPopup, type TramoHit } from "@/components/map/TramoPopup";
import type { TramosGeoJSON } from "@/lib/data/loadCorte";
import { useUiStore } from "@/store/ui-store";

type SplitPane = "base" | "esc";

type Props = {
  data: TramosGeoJSON | null;
  dataAlt?: TramosGeoJSON | null;
  congestionOn: boolean;
  comparar: boolean;
  hit: TramoHit | null;
  onHitClose: () => void;
  onClick: (e: MapLayerMouseEvent) => void;
  bbox?: BBox | null;
};

function EmptyMapHint({ message }: { message: string }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <p className="rounded-md bg-white/90 px-3 py-2 text-sm text-stone-600 shadow-sm">
        {message}
      </p>
    </div>
  );
}

export function MapCanvas({
  data,
  dataAlt,
  congestionOn,
  comparar,
  hit,
  onHitClose,
  onClick,
  bbox,
}: Props) {
  const splitCompare = useUiStore((s) => s.splitCompare);
  const vistaTecnica = useUiStore((s) => s.vistaTecnica);
  const showSplit = Boolean(
    vistaTecnica && splitCompare && comparar && dataAlt,
  );
  const labels = splitCompareLabels();

  const [popupPane, setPopupPane] = useState<SplitPane>("base");
  const [splitView, setSplitView] = useState<MapViewState | null>(null);

  /** Derivados: evitar setState en effects (lint react-hooks/set-state-in-effect). */
  const activePopupPane = hit ? popupPane : "base";
  const activeSplitView = showSplit ? splitView : null;

  const pickId = hitLayerId(
    comparar ? SPLIT_LAYER_IDS.esc : SPLIT_LAYER_IDS.base,
  );

  const onClickBase = useCallback(
    (e: MapLayerMouseEvent) => {
      setPopupPane("base");
      onClick(e);
    },
    [onClick],
  );

  const onClickEsc = useCallback(
    (e: MapLayerMouseEvent) => {
      setPopupPane("esc");
      onClick(e);
    },
    [onClick],
  );

  if (showSplit) {
    return (
      <div
        className="absolute inset-0 z-0 grid h-full w-full grid-cols-2"
        role="region"
        aria-label="Comparación realidad y escenario"
      >
        <div className="relative min-h-0 border-r border-stone-400/40">
          <MapView
            interactiveLayerIds={
              congestionOn ? [hitLayerId(SPLIT_LAYER_IDS.base)] : []
            }
            onClick={onClickBase}
            bbox={bbox}
            viewState={activeSplitView ?? undefined}
            onViewStateChange={setSplitView}
            showNavigation={false}
          >
            {dataAlt ? (
              <DelayLayer
                data={dataAlt}
                visible={congestionOn}
                id={SPLIT_LAYER_IDS.base}
              />
            ) : null}
            {activePopupPane === "base" ? (
              <TramoPopup hit={hit} onClose={onHitClose} />
            ) : null}
          </MapView>
          {!dataAlt ? <EmptyMapHint message="Sin datos de realidad" /> : null}
          <span className="pointer-events-none absolute top-3 left-3 z-10 rounded bg-white/90 px-2 py-1 text-xs font-medium text-stone-700">
            {labels.leftLabel}
          </span>
        </div>
        <div className="relative min-h-0">
          <MapView
            interactiveLayerIds={
              congestionOn ? [hitLayerId(SPLIT_LAYER_IDS.esc)] : []
            }
            onClick={onClickEsc}
            bbox={bbox}
            viewState={activeSplitView ?? undefined}
            onViewStateChange={setSplitView}
            showNavigation
          >
            {data ? (
              <DelayLayer
                data={data}
                visible={congestionOn}
                id={SPLIT_LAYER_IDS.esc}
              />
            ) : null}
            {activePopupPane === "esc" ? (
              <TramoPopup hit={hit} onClose={onHitClose} />
            ) : null}
          </MapView>
          {!data ? <EmptyMapHint message="Sin datos del escenario" /> : null}
          <span className="pointer-events-none absolute top-3 left-3 z-10 rounded bg-amber-100/95 px-2 py-1 text-xs font-medium text-amber-900">
            {labels.rightLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <MapView
        interactiveLayerIds={congestionOn ? [pickId] : []}
        onClick={onClick}
        bbox={bbox}
      >
        {data ? (
          <DelayLayer
            data={data}
            visible={congestionOn}
            id={comparar ? SPLIT_LAYER_IDS.esc : SPLIT_LAYER_IDS.base}
          />
        ) : null}
        <TramoPopup hit={hit} onClose={onHitClose} />
      </MapView>
      {!data ? <EmptyMapHint message="Cargando tramos…" /> : null}
    </div>
  );
}
