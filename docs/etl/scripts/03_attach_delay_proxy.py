"""Attach delay proxy metrics (formulas v1)."""

from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from delay_model import attach_delay

IN = Path(__file__).resolve().parents[1] / "out" / "corte_piloto" / "tramos_raw.geojson"
OUT = Path(__file__).resolve().parents[1] / "out" / "corte_piloto" / "tramos.geojson"
META = Path(__file__).resolve().parents[1] / "out" / "corte_piloto" / "corte.meta.json"


def main() -> None:
    fc = json.loads(IN.read_text(encoding="utf-8"))
    features = []
    ratios = []
    demora_max_min = 0.0
    for f in fc["features"]:
        props = attach_delay(f["properties"])
        f = {**f, "properties": props}
        features.append(f)
        ratios.append(props["demora_ratio"])
        demora_max_min = max(demora_max_min, props["demora_s"] / 60.0)

    ratios_sorted = sorted(ratios)
    p95 = ratios_sorted[int(0.95 * (len(ratios_sorted) - 1))] if ratios_sorted else 1.0
    out_fc = {"type": "FeatureCollection", "features": features}
    OUT.write_text(json.dumps(out_fc), encoding="utf-8")

    hallazgo = (
        f"En Autopista Norte (Calle 100–170), tramos en rojo demoran hasta "
        f"{demora_max_min:.1f} min vs flujo libre (proxy estimado OSM + factores v1)."
    )
    meta = {
        "id": "corte_piloto_an_100_170",
        "titulo": "Corte piloto — Autopista Norte",
        "hallazgo": hallazgo,
        "estado": "publicado",
        "vigente": True,
        "destacado": True,
        "capaDestacada": "congestion",
        "bbox": {"west": -74.08, "south": 4.68, "east": -74.04, "north": 4.76},
        "corredor": "autopista_norte_100_170",
        "tramosPath": "cortes/corte_piloto_an_100_170/tramos.geojson",
        "fuentes": [
            {
                "nombre": "OpenStreetMap",
                "url": "https://www.openstreetmap.org",
                "nota": "Geometría vial",
            },
            {"nombre": "Fórmulas v1", "nota": "Proxy demora estimado"},
        ],
        "resumen": {
            "tramos": len(features),
            "demoraRatioP95": round(p95, 3),
            "demoraMaxMin": round(demora_max_min, 2),
        },
    }
    META.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {len(features)} tramos with delay → {OUT}")


if __name__ == "__main__":
    main()
