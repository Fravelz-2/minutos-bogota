"use client";

import { useEffect, useMemo, useRef } from "react";
import Map, {
  AttributionControl,
  NavigationControl,
  type MapLayerMouseEvent,
  type MapRef,
  type ViewStateChangeEvent,
} from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { useUiStore } from "@/store/ui-store";

const PILOT_VIEW = {
  longitude: -74.06,
  latitude: 4.72,
  zoom: 12.5,
};

export type MapViewState = {
  longitude: number;
  latitude: number;
  zoom: number;
  bearing?: number;
  pitch?: number;
};

function buildMapStyle(satelite: boolean) {
  const tiles = satelite
    ? [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ]
    : [
        "https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png",
        "https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png",
        "https://c.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png",
      ];
  return {
    version: 8 as const,
    sources: {
      basemap: {
        type: "raster" as const,
        tiles,
        tileSize: 256,
        attribution: satelite
          ? "© Esri, Maxar, Earthstar Geographics"
          : "© CARTO, © OpenStreetMap contributors",
        maxzoom: 20,
      },
    },
    layers: [
      {
        id: "basemap",
        type: "raster" as const,
        source: "basemap",
      },
    ],
  };
}

export type BBox = {
  west: number;
  south: number;
  east: number;
  north: number;
};

type MapViewProps = {
  children?: React.ReactNode;
  interactiveLayerIds?: string[];
  onClick?: (e: MapLayerMouseEvent) => void;
  bbox?: BBox | null;
  /** Vista controlada (p. ej. sincronizar paneles split). */
  viewState?: MapViewState;
  onViewStateChange?: (next: MapViewState) => void;
  /** Ocultar controles de navegación (útil en el panel izquierdo del split). */
  showNavigation?: boolean;
};

export function MapView({
  children,
  interactiveLayerIds,
  onClick,
  bbox,
  viewState,
  onViewStateChange,
  showNavigation = true,
}: MapViewProps) {
  const mapRef = useRef<MapRef>(null);
  const sateliteOn = useUiStore((s) => s.sateliteOn);
  const vistaTecnica = useUiStore((s) => s.vistaTecnica);
  const mapStyle = useMemo(
    () => buildMapStyle(vistaTecnica && sateliteOn),
    [vistaTecnica, sateliteOn],
  );

  useEffect(() => {
    if (!bbox) return;
    const map = mapRef.current?.getMap();
    if (!map) return;
    const fit = () => {
      map.fitBounds(
        [
          [bbox.west, bbox.south],
          [bbox.east, bbox.north],
        ],
        { padding: 48, duration: 600, maxZoom: 14 },
      );
    };
    if (map.loaded()) fit();
    else map.once("load", fit);
  }, [bbox]);

  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <Map
        ref={mapRef}
        initialViewState={viewState ?? PILOT_VIEW}
        {...(viewState
          ? {
              longitude: viewState.longitude,
              latitude: viewState.latitude,
              zoom: viewState.zoom,
              bearing: viewState.bearing ?? 0,
              pitch: viewState.pitch ?? 0,
            }
          : {})}
        mapStyle={mapStyle}
        style={{ width: "100%", height: "100%" }}
        attributionControl={false}
        interactiveLayerIds={interactiveLayerIds}
        onClick={onClick}
        cursor={interactiveLayerIds?.length ? "pointer" : undefined}
        reuseMaps
        onMove={
          onViewStateChange
            ? (e: ViewStateChangeEvent) => {
                onViewStateChange({
                  longitude: e.viewState.longitude,
                  latitude: e.viewState.latitude,
                  zoom: e.viewState.zoom,
                  bearing: e.viewState.bearing,
                  pitch: e.viewState.pitch,
                });
              }
            : undefined
        }
        onLoad={() => {
          if (!bbox || !mapRef.current) return;
          mapRef.current.fitBounds(
            [
              [bbox.west, bbox.south],
              [bbox.east, bbox.north],
            ],
            { padding: 48, duration: 0, maxZoom: 14 },
          );
        }}
      >
        {showNavigation ? (
          <NavigationControl position="top-right" showCompass={false} />
        ) : null}
        <AttributionControl compact position="bottom-right" />
        {children}
      </Map>
    </div>
  );
}
