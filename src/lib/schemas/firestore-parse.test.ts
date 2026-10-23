import { describe, expect, it } from "vitest";
import { CorteSchema, EscenarioSchema } from "./index";

describe("Firestore doc → Zod", () => {
  it("parses a corte-like Firestore payload", () => {
    const corte = CorteSchema.parse({
      id: "corte_piloto_an_100_170",
      titulo: "Corte piloto",
      hallazgo: "Hallazgo",
      fechaPublicacion: "2026-07-26T00:00:00.000Z",
      estado: "publicado",
      vigente: true,
      destacado: true,
      capaDestacada: "congestion",
      bbox: { west: -74.08, south: 4.68, east: -74.04, north: 4.76 },
      corredor: "autopista_norte_100_170",
      tramosPath: "cortes/corte_piloto_an_100_170/tramos.geojson",
      fuentes: [],
    });
    expect(corte.vigente).toBe(true);
    expect(corte.bbox.west).toBeCloseTo(-74.08);
  });

  it("parses an escenario-like Firestore payload", () => {
    const esc = EscenarioSchema.parse({
      id: "esc_carril_pref_an_piloto",
      tipo: "carril_pref",
      nombre: "Carril preferencial",
      descripcion: "Demo",
      baselineCorteId: "corte_piloto_an_100_170",
      estado: "publicado",
      costoCapexMin: 1e9,
      costoCapexMax: 2e9,
      moneda: "COP",
      fuenteCosto: "interno",
      supuestos: "proxy",
      equidadBonus: false,
      confianza: "estimado",
      resultados: {
        deltaDemoraTotalMin: 10,
        eficienciaN: 0.5,
        coberturaN: 0.5,
        equidadN: 0.5,
        valeLaPena: 0.5,
        veredicto: "dudoso",
        lengthBeneficiadaM: 1000,
      },
    });
    expect(esc.resultados.veredicto).toBe("dudoso");
  });
});
