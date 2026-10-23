"""Build corridor LineString features from Overpass ways."""

from __future__ import annotations

import json
from pathlib import Path

from shapely.geometry import LineString, mapping

IN = Path(__file__).resolve().parents[1] / "data" / "overpass_ways.json"
OUT = Path(__file__).resolve().parents[1] / "out" / "corte_piloto" / "tramos_raw.geojson"

# Prefer trunk/motorway/primary near Autopista Norte name hints
KEEP = {
    "motorway",
    "motorway_link",
    "trunk",
    "trunk_link",
}


def keep_way(tags: dict) -> bool:
    highway = tags.get("highway")
    if highway not in KEEP:
        return False
    name = (tags.get("name") or "").lower()
    ref = (tags.get("ref") or "").upper()
    # Focus on Autopista Norte / NQS-related trunk in the bbox
    if "autopista norte" in name or "norte-quito" in name or "nqs" in name:
        return True
    if ref in {"45A", "45a", "Avenida Calle 9"}:
        return True
    if highway in {"motorway", "motorway_link", "trunk", "trunk_link"}:
        return True
    return False



def main() -> None:
    raw = json.loads(IN.read_text(encoding="utf-8"))
    features = []
    for el in raw.get("elements", []):
        if el.get("type") != "way":
            continue
        tags = el.get("tags") or {}
        if not keep_way(tags):
            continue
        highway = tags.get("highway")
        geom = el.get("geometry") or []
        if len(geom) < 2:
            continue
        coords = [(p["lon"], p["lat"]) for p in geom]
        line = LineString(coords)
        if line.length == 0:
            continue
        # length in meters approx (local projection hack: degrees * 111320 * cos(lat))
        lat = coords[0][1]
        length_m = line.length * 111320 * abs(__import__("math").cos(__import__("math").radians(lat)))
        features.append(
            {
                "type": "Feature",
                "geometry": mapping(line),
                "properties": {
                    "tramo_id": f"w-{el['id']}",
                    "name": tags.get("name") or tags.get("ref") or f"way/{el['id']}",
                    "highway": highway,
                    "length_m": round(length_m, 2),
                },
            }
        )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    fc = {"type": "FeatureCollection", "features": features}
    OUT.write_text(json.dumps(fc), encoding="utf-8")
    print(f"Wrote {len(features)} tramos → {OUT}")


if __name__ == "__main__":
    main()
