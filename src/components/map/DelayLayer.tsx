"use client";

import { Layer, Source } from "react-map-gl/maplibre";
import type { TramosGeoJSON } from "@/lib/data/loadCorte";
import { SEMAFORO_COLORS } from "@/components/map/semaforo";

const COLOR_EXPR: unknown[] = [
  "match",
  ["get", "semaforo"],
  "verde",
  SEMAFORO_COLORS.verde,
  "amarillo",
  SEMAFORO_COLORS.amarillo,
  "rojo",
  SEMAFORO_COLORS.rojo,
  "sin_dato",
  SEMAFORO_COLORS.sin_dato,
  SEMAFORO_COLORS.fallback,
];

type DelayLayerProps = {
  id?: string;
  data: TramosGeoJSON;
  visible: boolean;
  ratioProp?: string;
  opacity?: number;
};

export function DelayLayer({
  id = "delay",
  data,
  visible,
  ratioProp = "demora_ratio",
  opacity = 0.85,
}: DelayLayerProps) {
  if (!visible) return null;
  return (
    <Source id={`${id}-src`} type="geojson" data={data}>
      <Layer
        id={`${id}-line`}
        type="line"
        paint={{
          "line-color": COLOR_EXPR as never,
          "line-width": [
            "case",
            ["==", ["get", "semaforo"], "sin_dato"],
            2,
            [
              "interpolate",
              ["linear"],
              ["coalesce", ["get", ratioProp], 1],
              1,
              2,
              2.5,
              6,
            ],
          ] as never,
          "line-opacity": opacity,
        }}
      />
      {/* Capa invisible más ancha para facilitar el clic/tap en tramos finos */}
      <Layer
        id={`${id}-hit`}
        type="line"
        paint={{
          "line-color": "#000000",
          "line-width": 14,
          "line-opacity": 0,
        }}
      />
    </Source>
  );
}
