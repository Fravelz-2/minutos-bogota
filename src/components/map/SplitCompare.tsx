"use client";

/**
 * Contrato de vista partida (realidad vs escenario).
 * La orquestación vive en MapCanvas cuando vista técnica + splitCompare + comparar.
 */
export type SplitCompareMode = {
  enabled: boolean;
  leftLabel: string;
  rightLabel: string;
};

export function splitCompareLabels(): SplitCompareMode {
  return {
    enabled: true,
    leftLabel: "Realidad",
    rightLabel: "Escenario",
  };
}

/** Ids de capa de hit-testing alineados con DelayLayer. */
export const SPLIT_LAYER_IDS = {
  base: "delay-base",
  esc: "delay-esc",
} as const;

export function hitLayerId(layerBaseId: string): string {
  return `${layerBaseId}-hit`;
}
