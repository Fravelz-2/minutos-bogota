"""Publish corte metadata + GeoJSON to Firebase (optional credentials)."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TRAMOS = ROOT / "out" / "corte_piloto" / "tramos.geojson"
META = ROOT / "out" / "corte_piloto" / "corte.meta.json"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    meta = json.loads(META.read_text(encoding="utf-8"))
    tramos_bytes = TRAMOS.read_bytes()
    corte_id = meta["id"]
    storage_path = f"cortes/{corte_id}/tramos.geojson"

    if args.dry_run or not os.environ.get("GOOGLE_APPLICATION_CREDENTIALS"):
        print("[dry-run] Would upload", storage_path, f"({len(tramos_bytes)} bytes)")
        print("[dry-run] Would upsert Firestore cortes/", corte_id)
        print(json.dumps({**meta, "tramosPath": storage_path}, ensure_ascii=False, indent=2))
        return

    from google.cloud import firestore, storage

    bucket_name = os.environ.get(
        "FIREBASE_STORAGE_BUCKET", "minutos-bogota-lab.firebasestorage.app"
    )
    client = storage.Client()
    bucket = client.bucket(bucket_name)
    blob = bucket.blob(storage_path)
    blob.upload_from_filename(str(TRAMOS), content_type="application/geo+json")
    blob.make_public()

    db = firestore.Client()
    doc = {
        **meta,
        "tramosPath": storage_path,
        "tramosUrl": blob.public_url,
        "fechaPublicacion": firestore.SERVER_TIMESTAMP,
        "updatedAt": firestore.SERVER_TIMESTAMP,
    }
    db.collection("cortes").document(corte_id).set(doc, merge=True)
    print("Published corte", corte_id, "→", blob.public_url)


if __name__ == "__main__":
    main()
