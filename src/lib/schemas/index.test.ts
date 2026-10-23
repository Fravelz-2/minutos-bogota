import { describe, expect, it } from "vitest";
import { TramoPropertiesSchema } from "./index";

describe("TramoPropertiesSchema", () => {
  it("parses a valid tramo fixture", () => {
    const tramo = TramoPropertiesSchema.parse({
      tramo_id: "n-1",
      name: "Autopista Norte",
      highway: "trunk",
      length_m: 250,
      t_ref_s: 15,
      t_obs_s: 25.5,
      demora_s: 10.5,
      demora_ratio: 1.7,
      semaforo: "amarillo",
      confianza: "estimado",
      fuente: "osm+proxy_v1",
    });
    expect(tramo.semaforo).toBe("amarillo");
    expect(tramo.demora_ratio).toBeCloseTo(1.7);
  });
});
