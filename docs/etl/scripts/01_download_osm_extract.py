"""Download OSM ways for the Autopista Norte pilot bbox via Overpass."""

from __future__ import annotations

import json
from pathlib import Path

import requests

BBOX = dict(west=-74.08, south=4.68, east=-74.04, north=4.76)
OUT = Path(__file__).resolve().parents[1] / "data" / "overpass_ways.json"
OVERPASS_URL = "https://overpass-api.de/api/interpreter"

QUERY = f"""
[out:json][timeout:90];
(
  way["highway"]({BBOX['south']},{BBOX['west']},{BBOX['north']},{BBOX['east']});
);
out body geom;
"""


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    print("Requesting Overpass…")
    r = requests.post(
        OVERPASS_URL,
        data={"data": QUERY},
        timeout=120,
        headers={"User-Agent": "MinutosBogotaETL/0.1 (local research)"},
    )
    r.raise_for_status()
    data = r.json()
    OUT.write_text(json.dumps(data), encoding="utf-8")
    n = len(data.get("elements", []))
    print(f"Wrote {n} elements → {OUT}")


if __name__ == "__main__":
    main()
