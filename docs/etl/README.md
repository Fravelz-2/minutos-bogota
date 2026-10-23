# ETL — Minutos Bogotá

Pipeline offline del slice vertical (Autopista Norte Calle 100–170).

## Requisitos

```bash
cd docs/etl
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Bbox piloto

```
west=-74.08, south=4.68, east=-74.04, north=4.76
```

## Flujo

```bash
# 1) Descarga vías del bbox vía Overpass (sin PBF completo de Colombia)
python scripts/01_download_osm_extract.py

# 2) Construye tramos LineString
python scripts/02_build_corridor_tramos.py

# 3) Adjunta proxy de demora (fórmulas v1)
python scripts/03_attach_delay_proxy.py

# 4) (opcional) Publica a Firebase — requiere GOOGLE_APPLICATION_CREDENTIALS
python scripts/04_publish_corte.py

# 5) Escenario carril_pref
python scripts/05_build_scenario_carril_pref.py
```

## Tests

```bash
pytest tests/ -q
```

## Salidas

- `out/corte_piloto/tramos.geojson`
- `out/corte_piloto/corte.meta.json`
- `out/escenario_piloto/*`

Los PBF crudos no se versionan (ver `.gitignore` en la raíz). El GeoJSON del piloto sí se puede versionar si es razonable en tamaño.

Tras regenerar, copiar salidas a `public/data/` en la raíz del repo si la web debe servirlas en estático.
