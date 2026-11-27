# Stack recomendado — Minutos Bogotá

Fecha: 2026-07-25  
Base pedida: **Next.js + Vercel**  
Referencias revisadas: dashboards urbanos/movilidad con Next (p. ej. NYC urban mobility, SIE Medellín, Dandii/transit, situation rooms con MapLibre+deck.gl)

## Decisión de producto

| Capa         | Elección                                  | Por qué                                                                   |
| ------------ | ----------------------------------------- | ------------------------------------------------------------------------- |
| Framework    | **Next.js** (App Router) + **TypeScript** | Pedido; encaja con Vercel; API routes + UI                                |
| Deploy       | **Vercel**                                | Pedido; bueno para web pública de lectura                                 |
| Estilos      | **Tailwind CSS**                          | Estándar en proyectos Next geo                                            |
| Mapa         | **MapLibre GL** + **react-map-gl**        | Open source; sin depender de token Mapbox obligatorio                     |
| Capas densas | **deck.gl**                               | Congestión por tramos, redes, focos; lo usan NYC mobility, Medellín, etc. |
| Charts C/B   | **Recharts**                              | Paneles costo/beneficio, rankings                                         |
| Estado UI    | **Zustand**                               | Capas activas, escenario seleccionado, cortes                             |
| Validación   | **Zod**                                   | Esquemas de escenarios, costos, instantáneas                              |
| Geo ligero   | **Turf.js**                               | Buffers, uniones, métricas simples en pipeline/API                        |

## Datos y autoría (encaja con “no live” + control centralizado)

| Capa                            | Elección                                         | Por qué                                                                       |
| ------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------- |
| Metadatos / escenarios / cortes | **Firebase** (Firestore + Auth + Storage)        | Publicar instantáneas, historial destacado, escenarios curados; auth de autor |
| Geometrías pesadas publicadas   | **Firebase Storage** y/o CDN (GeoJSON / PMTiles) | Vercel no es ideal para GIS pesado en request; precalcular al “sacar corte”   |
| Auth autor                      | **Firebase Auth** (solo tu usuario admin)        | Visitantes sin cuenta; tú disparas publicaciones                              |
| ETL offline                     | **Python** (pandas/geopandas) y/o **DuckDB**     | OSM, GTFS, limpiezas; patrón de proyectos transit (Tirana, NYC)               |

## Motor de red (Enfoque 2) — fuera del request web

El recálculo de escenarios **no** debe correr “en vivo” dentro de cada visita a Vercel.

| Pieza                                                 | Rol                                  | Notas                                                           |
| ----------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------- |
| **OSM**                                               | Malla vial / peatonal / bici         | Base abierta                                                    |
| **GTFS** (si existe para Bogotá-región)               | TP estático                          | Como Tirana-transit / Dandii                                    |
| **OSRM** (batch)                                      | Routing/vehicular y matrices         | Procesar al publicar corte/escenario                            |
| **OpenTripPlanner** (fase 2 del MVP o post-MVP corto) | Multimodal serio                     | Más pesado (Java); ideal en worker/VPS, no en Vercel serverless |
| Resultados                                            | Guardar demoras/scores precalculados | La web solo **lee** resultados publicados                       |

Esto respeta: tú decides “diagnóstico de hoy” → pipeline corre → web muestra esa instantánea.

## Qué vimos en proyectos similares

Patrón recurrente:

1. **Next + MapLibre + deck.gl** para el mapa interactivo
2. **Datos preprocesados** (no telemetría live en el browser)
3. **Pipeline ETL** separado (Python/DuckDB)
4. **Vercel** para el front; store externo para datos
5. Transit serio: **GTFS → GeoJSON** y a veces **OTP** aparte del front

Ejemplos de librerías repetidas: `react-map-gl`, `maplibre-gl`, `deck.gl`, `zustand`, `recharts`, store cloud (aquí **Firebase**), PMTiles.

## Stack MVP (propuesta concreta)

```text
[ETL offline: Python/DuckDB + OSM/GTFS/OSRM]
            ↓  (tú disparas “sacar corte” / publicar escenario)
[Firebase: Auth (autor) + Firestore (metadatos/escenarios) + Storage (capas)]
[GeoJSON/PMTiles publicados para el mapa]
            ↓
[Next.js en Vercel: mapa MapLibre + deck.gl + paneles C/B]
            ↓
[Visitantes: solo lectura / capas / escenarios publicados]
```

## Firebase — roles en este proyecto

| Servicio      | Uso                                                                   |
| ------------- | --------------------------------------------------------------------- |
| **Auth**      | Solo el autor inicia sesión (consola de publicación)                  |
| **Firestore** | Cortes/diagnósticos, escenarios, costos, rankings, flags “destacado”  |
| **Storage**   | Archivos geo grandes (GeoJSON, PMTiles, adjuntos de escenario)        |
| **Rules**     | Lectura pública de lo publicado; escritura solo del autor autenticado |

Nota: PostGIS no viene con Firebase. El análisis espacial pesado vive en el **ETL offline**; Firestore guarda resultados y metadatos, no el grafo completo consultado ad hoc.

## Explicitamente NO al inicio

- Mapbox de pago como dependencia obligatoria (MapLibre basta)
- Google traffic live como núcleo
- OTP dentro de Vercel serverless
- Microsimulación / modelo 4 etapas (eso es plan largo plazo)
- Supabase (reemplazado por Firebase a petición)

## Posible evolución

1. MVP: MapLibre + deck.gl + snapshots precalculados + Firebase
2. Luego: worker con OSRM/OTP para recálculo más rico al publicar
3. Mucho después: enfoque 3 (demanda completa) con aliados/infra
