# Contrato de datos Firebase — slice vertical

Fecha: 2026-07-26  
Alineado con: `docs/requisitos/02-formulas-v1.md`, catálogo `docs/planes/02-catalogo-intervenciones-v1.md`

## Servicios

| Servicio  | Uso                                                |
| --------- | -------------------------------------------------- |
| Auth      | Solo autor (email/password); visitantes sin cuenta |
| Firestore | Metadatos de cortes y escenarios                   |
| Storage   | GeoJSON de tramos y geometrías de escenario        |

## Colecciones

### `authors/{uid}`

```json
{
  "email": "string",
  "role": "autor",
  "createdAt": "timestamp"
}
```

Existir el doc = allowlist de escritura.

### `cortes/{corteId}`

```json
{
  "titulo": "string",
  "hallazgo": "string",
  "fechaPublicacion": "timestamp | null",
  "estado": "borrador | publicado",
  "vigente": true,
  "destacado": false,
  "capaDestacada": "congestion",
  "bbox": { "west": -74.08, "south": 4.68, "east": -74.04, "north": 4.76 },
  "corredor": "autopista_norte_100_170",
  "tramosPath": "cortes/{corteId}/tramos.geojson",
  "fuentes": [
    {
      "nombre": "OSM",
      "url": "https://www.openstreetmap.org",
      "nota": "Geometría vial"
    },
    {
      "nombre": "Fórmulas v1",
      "url": "/docs interno",
      "nota": "Proxy demora estimado"
    }
  ],
  "resumen": {
    "tramos": 0,
    "demoraRatioP95": 0,
    "demoraMaxMin": 0
  },
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "createdBy": "uid"
}
```

Reglas de producto:

- A lo sumo un corte con `vigente == true` y `estado == publicado`.
- Lectura pública solo si `estado == publicado`.

### `escenarios/{escenarioId}`

```json
{
  "tipo": "carril_pref",
  "nombre": "string",
  "descripcion": "string",
  "baselineCorteId": "string",
  "estado": "borrador | publicado",
  "geometriaPath": "escenarios/{escenarioId}/geometria.geojson",
  "resultadosPath": "escenarios/{escenarioId}/resultados.json",
  "costoCapexMin": 80000000000,
  "costoCapexMax": 150000000000,
  "moneda": "COP",
  "fuenteCosto": "string",
  "costoOpexAnual": null,
  "supuestos": "string",
  "equidadBonus": false,
  "confianza": "alta | media | baja | estimado",
  "resultados": {
    "deltaDemoraTotalMin": 0,
    "eficienciaN": 0,
    "coberturaN": 0,
    "equidadN": 0,
    "valeLaPena": 0,
    "veredicto": "vale | dudoso | no",
    "lengthBeneficiadaM": 0
  },
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "createdBy": "uid"
}
```

## Storage paths

| Path                                         | Contenido                              |
| -------------------------------------------- | -------------------------------------- |
| `cortes/{corteId}/tramos.geojson`            | FeatureCollection LineString           |
| `escenarios/{escenarioId}/geometria.geojson` | Línea/polígono de intervención         |
| `escenarios/{escenarioId}/resultados.json`   | Tramos con métricas escenario + scores |

### Properties mínimas por feature en `tramos.geojson`

```json
{
  "tramo_id": "string",
  "name": "string",
  "highway": "string",
  "length_m": 0,
  "t_ref_s": 0,
  "t_obs_s": 0,
  "demora_s": 0,
  "demora_ratio": 0,
  "semaforo": "verde | amarillo | rojo",
  "confianza": "estimado",
  "fuente": "osm+proxy_v1"
}
```

## Security rules (intención)

**Firestore**

- `authors/{uid}`: lectura/escritura solo si `request.auth.uid == uid` (seed inicial vía Admin SDK / consola).
- `cortes`, `escenarios`:
  - read: `estado == 'publicado'` OR autor autenticado en allowlist
  - write: autor autenticado con doc en `authors/{uid}`

**Storage**

- read: público para paths bajo cortes/escenarios publicados (o reglas por metadata; en v1: lectura autenticada + pública de objetos cuyo doc padre está publicado — simplificación slice: **lectura pública de `cortes/**` y `escenarios/**`**, escritura solo autor allowlist).

## Variables de entorno (web)

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Admin / ETL (solo local, nunca en repo):

```bash
GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccount.json
FIREBASE_STORAGE_BUCKET=
```
