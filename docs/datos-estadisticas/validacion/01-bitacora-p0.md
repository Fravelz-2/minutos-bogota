# Validación de fuentes P0 — bitácora

Fecha: 2026-07-25  
Método: comprobación HTTP / metadatos (aún sin descargar datasets completos al repo)

## Resultados

| Fuente                                    | Estado                 | Evidencia                                  | Notas                                                                   |
| ----------------------------------------- | ---------------------- | ------------------------------------------ | ----------------------------------------------------------------------- |
| Datos Abiertos — página GTFS SITP         | **OK**                 | HTTP 200 portal CKAN                       | Dataset existe; recurso apunta a hub ArcGIS TM (no ZIP directo en CKAN) |
| Hub ArcGIS TM (tags gtfs)                 | **Pendiente explorar** | URL en resource CKAN                       | Hay que localizar el ZIP descargable exacto en el hub                   |
| GTFS estático (GCS `GTFS-2024-02-21.zip`) | **OK descargable**     | HTTP 200, ~91 MB, last-modified 2024-02-21 | Buen candidato P0; verificar si hay versión más nueva                   |
| GTFS Realtime TM portal                   | **OK**                 | HTTP 200 `gis.transmilenio.gov.co/gtfs/`   | Endpoints vehiclepos / alerts / tripupdate; no núcleo MVP               |
| Observatorio Movilidad                    | **OK**                 | HTTP 200                                   | Portal vivo; indicador velocidad promedio accesible                     |
| OSM Colombia Geofabrik                    | **OK**                 | HTTP 200 PBF ~322 MB (colombia-260724)     | Usar extract; luego recortar Bogotá-región en ETL                       |
| Transitland API v2 search                 | **Falló**              | 404 en endpoint probado                    | No bloquear; GCS GTFS ya sirve de respaldo                              |

## Implicaciones para el MVP

1. **Red base:** OSM Colombia PBF está disponible → recorte Bogotá + municipios en pipeline.
2. **TP:** hay GTFS estático descargable (al menos feb 2024); validar frescura antes de cada corte.
3. **Congestión:** OMB vivo para anclar indicadores; Waze crudo sigue sin acceso abierto.
4. **CKAN GTFS:** no confiar solo en el ZIP del portal; usar hub TM + GCS conocido.

## Siguiente validación técnica

- [ ] Descargar muestra GTFS y listar `agency/routes/stops`
- [ ] Definir bbox / lista de municipios del área de estudio
- [ ] Probar recorte OSM → grafo mínimo
- [ ] Extraer 1 indicador OMB de velocidad como ancla documental
