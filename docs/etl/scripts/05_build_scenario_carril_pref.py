"""Build carril_pref scenario vs baseline corte."""

from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from delay_model import attach_delay, vale_la_pena_scores

ROOT = Path(__file__).resolve().parents[1]
IN = ROOT / "out" / "corte_piloto" / "tramos.geojson"
OUT_DIR = ROOT / "out" / "escenario_piloto"
CAPEX_MIN = 8e10
CAPEX_MAX = 1.5e11
FACTOR_SCALE = 0.85  # -15% on proxy factor


def main() -> None:
    fc = json.loads(IN.read_text(encoding="utf-8"))
    out_features = []
    delta_total_min = 0.0
    length = 0.0
    for f in fc["features"]:
        base = f["properties"]
        # Recompute scenario from raw length/highway
        raw = {
            "tramo_id": base["tramo_id"],
            "name": base["name"],
            "highway": base["highway"],
            "length_m": base["length_m"],
        }
        esc = attach_delay(raw, factor_scale=FACTOR_SCALE)
        delta_s = base["demora_s"] - esc["demora_s"]
        delta_total_min += delta_s / 60.0
        length += base["length_m"]
        out_features.append(
            {
                **f,
                "properties": {
                    **esc,
                    "demora_baseline_s": base["demora_s"],
                    "demora_ratio_baseline": base["demora_ratio"],
                    "delta_demora_s": round(delta_s, 3),
                },
            }
        )

    scores = vale_la_pena_scores(
        delta_demora_total_min=delta_total_min,
        length_beneficiada_m=length,
        capex_min=CAPEX_MIN,
        capex_max=CAPEX_MAX,
        equidad_bonus=False,
    )

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    tramos_path = OUT_DIR / "tramos_escenario.geojson"
    tramos_path.write_text(
        json.dumps({"type": "FeatureCollection", "features": out_features}),
        encoding="utf-8",
    )

    # Simple corridor line = merge of first coords envelope as LineString of endpoints
    geom = {
        "type": "Feature",
        "properties": {"tipo": "carril_pref"},
        "geometry": {
            "type": "LineString",
            "coordinates": [[-74.06, 4.68], [-74.06, 4.76]],
        },
    }
    (OUT_DIR / "geometria.geojson").write_text(json.dumps(geom), encoding="utf-8")

    escenario = {
        "id": "esc_carril_pref_an_piloto",
        "tipo": "carril_pref",
        "nombre": "Carril preferencial Autopista Norte (piloto)",
        "descripcion": "Supuesto v1: −15% en factor_proxy de demora en el corredor.",
        "baselineCorteId": "corte_piloto_an_100_170",
        "estado": "publicado",
        "geometriaPath": "escenarios/esc_carril_pref_an_piloto/geometria.geojson",
        "resultadosPath": "escenarios/esc_carril_pref_an_piloto/resultados.json",
        "costoCapexMin": CAPEX_MIN,
        "costoCapexMax": CAPEX_MAX,
        "moneda": "COP",
        "fuenteCosto": "Orden de magnitud interno (no presupuesto oficial)",
        "supuestos": "factor_proxy × 0.85 en tramos del corredor; sin OSRM.",
        "equidadBonus": False,
        "confianza": "estimado",
        "resultados": scores,
    }
    (OUT_DIR / "resultados.json").write_text(
        json.dumps({"escenario": escenario, "tramosCount": len(out_features)}, indent=2),
        encoding="utf-8",
    )
    (OUT_DIR / "escenario.meta.json").write_text(
        json.dumps(escenario, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print("Scenario scores:", scores)


if __name__ == "__main__":
    main()
