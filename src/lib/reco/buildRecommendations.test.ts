import { describe, expect, it } from "vitest";
import { buildRecommendations, detectFocos } from "./buildRecommendations";
import type { Escenario } from "@/lib/schemas";
import type { TramosGeoJSON } from "@/lib/data/loadCorte";

const tramos = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      geometry: {
        type: "LineString",
        coordinates: [
          [0, 0],
          [1, 1],
        ],
      },
      properties: {
        name: "Autopista Norte",
        semaforo: "rojo",
        demora_ratio: 2.1,
      },
    },
    {
      type: "Feature",
      geometry: {
        type: "LineString",
        coordinates: [
          [0, 0],
          [1, 1],
        ],
      },
      properties: {
        name: "Autopista Norte",
        semaforo: "rojo",
        demora_ratio: 1.9,
      },
    },
    {
      type: "Feature",
      geometry: {
        type: "LineString",
        coordinates: [
          [0, 0],
          [1, 1],
        ],
      },
      properties: {
        name: "Calle lateral",
        semaforo: "verde",
        demora_ratio: 1.1,
      },
    },
  ],
} as TramosGeoJSON;

function esc(
  partial: Partial<Escenario> &
    Pick<Escenario, "id" | "tipo" | "nombre" | "resultados">,
): Escenario {
  return {
    descripcion: "d",
    baselineCorteId: "c1",
    estado: "publicado",
    costoCapexMin: 1,
    costoCapexMax: 2,
    moneda: "COP",
    fuenteCosto: "x",
    supuestos: "y",
    equidadBonus: false,
    confianza: "estimado",
    ...partial,
  };
}

describe("buildRecommendations", () => {
  it("detects red focos grouped by name", () => {
    const focos = detectFocos(tramos);
    expect(focos[0]?.name).toBe("Autopista Norte");
    expect(focos[0]?.tramos).toBe(2);
    expect(focos[0]?.demoraRatioMax).toBe(2.1);
  });

  it("treats NaN and Infinity demora_ratio as 0", () => {
    const dirty = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: [
              [0, 0],
              [1, 1],
            ],
          },
          properties: {
            name: "Tramo roto",
            semaforo: "rojo",
            demora_ratio: Number.POSITIVE_INFINITY,
          },
        },
        {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: [
              [0, 0],
              [1, 1],
            ],
          },
          properties: {
            name: "Tramo NaN",
            semaforo: "rojo",
            demora_ratio: Number.NaN,
          },
        },
      ],
    } as TramosGeoJSON;
    const focos = detectFocos(dirty);
    expect(focos).toHaveLength(2);
    expect(focos.every((f) => Number.isFinite(f.demoraRatioMax))).toBe(true);
    expect(focos.every((f) => f.demoraRatioMax === 0)).toBe(true);
  });

  it("ranks good scenarios and excludes malos", () => {
    const escenarios = [
      esc({
        id: "a",
        tipo: "carril_pref",
        nombre: "Carril",
        resultados: {
          deltaDemoraTotalMin: 10,
          eficienciaN: 0.5,
          coberturaN: 0.5,
          equidadN: 0.5,
          valeLaPena: 0.8,
          veredicto: "vale",
          lengthBeneficiadaM: 1,
        },
      }),
      esc({
        id: "b",
        tipo: "via_tapada",
        nombre: "Cierre",
        resultados: {
          deltaDemoraTotalMin: -10,
          eficienciaN: 0.1,
          coberturaN: 0.1,
          equidadN: 0.1,
          valeLaPena: 0.99,
          veredicto: "no",
          lengthBeneficiadaM: 0,
        },
      }),
      esc({
        id: "c",
        tipo: "ciclovia",
        nombre: "Bici",
        resultados: {
          deltaDemoraTotalMin: 5,
          eficienciaN: 0.4,
          coberturaN: 0.4,
          equidadN: 0.6,
          valeLaPena: 0.55,
          veredicto: "dudoso",
          lengthBeneficiadaM: 1,
        },
      }),
    ];
    const reco = buildRecommendations(escenarios, detectFocos(tramos), 3);
    expect(reco).toHaveLength(2);
    expect(reco[0]?.escenario.id).toBe("a");
    expect(reco.every((r) => r.escenario.tipo !== "via_tapada")).toBe(true);
    expect(reco[0]?.focosRelacionados).toContain("Autopista Norte");
  });

  it("returns empty list when no publishable scenarios", () => {
    const escenarios = [
      esc({
        id: "draft",
        tipo: "carril_pref",
        nombre: "Borrador",
        estado: "borrador",
        resultados: {
          deltaDemoraTotalMin: 1,
          eficienciaN: 0.5,
          coberturaN: 0.5,
          equidadN: 0.5,
          valeLaPena: 0.9,
          veredicto: "vale",
          lengthBeneficiadaM: 1,
        },
      }),
      esc({
        id: "nan",
        tipo: "ciclovia",
        nombre: "NaN score",
        resultados: {
          deltaDemoraTotalMin: 1,
          eficienciaN: Number.NaN,
          coberturaN: 0.5,
          equidadN: 0.5,
          valeLaPena: Number.NaN,
          veredicto: "dudoso",
          lengthBeneficiadaM: 1,
        },
      }),
    ];
    expect(buildRecommendations(escenarios, [], 3)).toEqual([]);
  });

  it("mentions missing focos in narrativa", () => {
    const escenarios = [
      esc({
        id: "a",
        tipo: "carril_pref",
        nombre: "Carril",
        resultados: {
          deltaDemoraTotalMin: 10,
          eficienciaN: 0.5,
          coberturaN: 0.5,
          equidadN: 0.5,
          valeLaPena: 0.8,
          veredicto: "vale",
          lengthBeneficiadaM: 1,
        },
      }),
    ];
    const reco = buildRecommendations(escenarios, [], 3);
    expect(reco).toHaveLength(1);
    expect(reco[0]?.narrativa).toContain("Sin focos de demora roja");
  });
});
