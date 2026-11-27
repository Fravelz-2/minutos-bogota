# Inventario de fuentes de datos — Bogotá-región

Fecha: 2026-07-25  
Estado: v1 (vivo; se irá validando al bajar/probar cada fuente)  
Principio: **máximas fuentes posibles, priorizando que reflejen la realidad**; cada capa con fuente, licencia, calidad y uso en Minutos Bogotá.

## Cómo leer este inventario

| Campo               | Significado                                             |
| ------------------- | ------------------------------------------------------- |
| **Prioridad MVP**   | P0 = necesario pronto; P1 = importante; P2 = deseable   |
| **Calidad**         | Alta / Media / Variable / Baja (estimado hasta validar) |
| **Uso en producto** | Para qué sirve en diagnóstico / escenarios / C-B        |
| **Acceso**          | Público abierto / convenio / proxy / carga del autor    |

---

## 1. Malla y mapa base

| Fuente                                             | Qué ofrece                                               | Cobertura                   | Licencia / acceso                     | Calidad                                            | Prioridad | Uso en Minutos Bogotá                              |
| -------------------------------------------------- | -------------------------------------------------------- | --------------------------- | ------------------------------------- | -------------------------------------------------- | --------- | -------------------------------------------------- |
| **OpenStreetMap (OSM)**                            | Calles, senderos, ciclovías, algunos POIs, a veces rutas | Bogotá + municipios vecinos | ODbL (abierto, con atribución)        | Variable (buena en Bogotá; desigual en municipios) | **P0**    | Grafo multimodal base; escenarios que tocan la red |
| **Geofabrik / extracts OSM**                       | Descargas regionales listas                              | Colombia / custom           | ODbL                                  | Igual que OSM                                      | **P0**    | ETL offline                                        |
| **IDECA / datos geo Bogotá**                       | Capas oficiales distritales                              | Bogotá D.C.                 | Datos abiertos (revisar cada dataset) | Alta (oficial)                                     | **P1**    | Validar límites, malla, zonificación               |
| **Mapas base MapLibre** (OpenFreeMap, CARTO, etc.) | Tiles visuales                                           | Global                      | Según proveedor (muchos gratis)       | Alta visual                                        | **P0**    | Basemap de la web (no es el grafo analítico)       |

---

## 2. Transporte público

| Fuente                                                                         | Qué ofrece                                    | Cobertura                        | Licencia / acceso                   | Calidad                                                   | Prioridad | Uso                                                                          |
| ------------------------------------------------------------------------------ | --------------------------------------------- | -------------------------------- | ----------------------------------- | --------------------------------------------------------- | --------- | ---------------------------------------------------------------------------- |
| **GTFS SITP / TransMilenio** (Datos Abiertos Bogotá)                           | Rutas, paradas, viajes, calendario (estático) | Sistema TM/SITP                  | Datos abiertos distrito             | Media–Alta; verificar frescura (metadatos a veces viejos) | **P0**    | Red TP; escenarios metro/TM/cable relativos a oferta actual                  |
| **Transitland archives**                                                       | Históricos GTFS Bogotá                        | TM + alimentadores + cable, etc. | Según términos Transitland / origen | Útil como respaldo                                        | **P1**    | Recuperar feeds si el portal falla                                           |
| **GTFS Realtime TM** (`gis.transmilenio.gov.co/gtfs/`)                         | vehiclepos, trip updates, alerts              | Operación TM                     | Endpoint público; uso a verificar   | Variable / en vivo                                        | **P2**    | No es núcleo (no vivimos en live); opcional para enriquecer un corte puntual |
| **Capas geo TM** (estaciones, trazados troncales, paraderos) en Datos Abiertos | Geometrías y catálogos                        | Bogotá                           | Abierto                             | Alta                                                      | **P0**    | Dibujar red TP y escenarios                                                  |
| **Validaciones Tullave** (si accesibles)                                       | Demanda aproximada por acceso                 | SITP                             | Abierto (agregados)                 | Media                                                     | **P1**    | Cobertura / “quién se beneficia” (proxy de demanda)                          |

Enlaces de partida:

- https://datosabiertos.bogota.gov.co/dataset/especificacion-gtfs-general-transport-feed-specification-sitp
- https://gis.transmilenio.gov.co/gtfs/
- https://www.transmilenio.gov.co (oferta de datos abiertos)
- https://www.transit.land (feeds Bogotá)

---

## 3. Congestión / velocidades / demora

| Fuente                                                         | Qué ofrece                                                 | Cobertura                          | Licencia / acceso                                                            | Calidad                                     | Prioridad | Uso                                                         |
| -------------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------- | --------- | ----------------------------------------------------------- |
| **Observatorio de Movilidad (OMB)**                            | Indicadores de velocidad promedio, tableros, publicaciones | Principalmente Bogotá (corredores) | Público para consulta; datasets según portal                                 | Media–Alta agregada                         | **P0**    | Baseline de congestión agregada; validar narrativa          |
| **SIMUR / Datos abiertos SDM**                                 | Listados e indicadores de movilidad                        | Bogotá / región según dataset      | Abierto (Ley 1712)                                                           | Variable por dataset                        | **P0**    | Inventario continuo de lo descargable                       |
| **Waze for Cities**                                            | Velocidades e incidentes en tramos                         | Polígonos de partners              | **Convenio institucional** (SDM lo usa; no es open data libre para terceros) | Alta donde hay señal                        | **P2**    | Ideal pero **no asumir acceso** en MVP; solo si hay alianza |
| **Indicadores OMB derivados de Waze**                          | Velocidades publicadas (corredores, horarios pico)         | 14 corredores u otros agregados    | Público como indicador                                                       | Media (agregado, no tramo a tramo completo) | **P0**    | Calibrar / anclar proxies                                   |
| **Proxies propios** (OSM free-flow + factores horarios + GTFS) | Demora relativa estimada                                   | Región                             | Interno                                                                      | Media–Baja al inicio                        | **P0**    | Rellenar tramos sin dato; **etiquetar confianza**           |
| **Google / TomTom APIs**                                       | ETAs / tráfico                                             | Amplia                             | De pago + ToS                                                                | Alta                                        | **P2**    | Validación puntual, no núcleo                               |

**Conclusión crítica:** la congestión “tipo Google/Waze tramo a tramo” **no está abierta** de forma completa. El MVP debe combinar **indicadores oficiales + proxies etiquetados + lo que el autor cargue en un corte**.

---

## 4. Demanda, viajes y contexto socioeconómico

| Fuente                                        | Qué ofrece                                | Cobertura               | Licencia / acceso                       | Calidad               | Prioridad | Uso                                                                      |
| --------------------------------------------- | ----------------------------------------- | ----------------------- | --------------------------------------- | --------------------- | --------- | ------------------------------------------------------------------------ |
| **Encuesta de Movilidad Bogotá-Región (SDM)** | OD, modos, tiempos, perfil de viajes      | Bogotá + ~20 municipios | Publicaciones / microdatos según portal | Alta (referencia)     | **P0/P1** | Baseline de realidad; equidad; validar escenarios (no full modelo 3 aún) |
| **DANE** (población, CPV, GEIH)               | Población, empleo, estrato proxies        | Nacional / municipal    | Abierto                                 | Alta                  | **P1**    | Cobertura y equidad (“personas beneficiadas”)                            |
| **ANIF / estudios**                           | Tiempos al trabajo, costos de oportunidad | Ciudades                | Publicaciones                           | Media (secundaria)    | **P1**    | Narrativa ciudadana / benchmarking                                       |
| **Cultura Ciudadana (encuestas)**             | Percepción de tiempos                     | Bogotá                  | Publicaciones                           | Media (autodeclarada) | **P2**    | Complemento de percepción                                                |

---

## 5. Infraestructura y territorio

| Fuente                                                   | Qué ofrece                            | Cobertura            | Licencia / acceso   | Calidad                   | Prioridad | Uso                                             |
| -------------------------------------------------------- | ------------------------------------- | -------------------- | ------------------- | ------------------------- | --------- | ----------------------------------------------- |
| **IDU datos abiertos**                                   | Calzadas, obras, infraestructura      | Bogotá               | Abierto             | Variable                  | **P1**    | Escenarios de vías / contexto de obra           |
| **Límites municipales / localidades**                    | Geopolítico                           | Región               | IDECA / DANE / OSM  | Alta                      | **P0**    | Mapas, equidad por zona, filtros                |
| **Ciclorrutas / infraestructura bici**                   | Red ciclista                          | Bogotá (+OSM región) | Abierto / OSM       | Media–Alta                | **P1**    | Multimodal                                      |
| **Proyectos metro / RegioTram / cable** (docs oficiales) | Trazados planeados, costos publicados | Corredores           | Documentos públicos | Media (plan ≠ construido) | **P1**    | Escenarios hipotéticos con costos de referencia |

---

## 6. Costos y operación (para “¿vale la pena?”)

| Fuente                                                   | Qué ofrece                     | Acceso          | Calidad           | Prioridad | Uso                                           |
| -------------------------------------------------------- | ------------------------------ | --------------- | ----------------- | --------- | --------------------------------------------- |
| **Estudios oficiales** (metro, RegioTram, TM, cables)    | CAPEX/OPEX de referencia       | PDFs / portales | Orden de magnitud | **P0**    | Catálogo de costos por tipo de intervención   |
| **Literatura / benchmarks** (costo/km metro, BRT, cable) | Rangos internacionales/locales | Público         | Media             | **P1**    | Rellenar cuando no hay cifra local            |
| **Carga del autor en Firebase**                          | Costo/operación por escenario  | Interno         | La que declares   | **P0**    | Cada caso hipotético lleva su ficha económica |

Regla: en UI siempre mostrar **rango + fuente + incertidumbre**.

---

## 7. Portales hub (punto de entrada)

| Portal                           | URL (partida)                                | Rol                                    |
| -------------------------------- | -------------------------------------------- | -------------------------------------- |
| Observatorio de Movilidad Bogotá | https://observatorio.movilidadbogota.gov.co/ | Indicadores, encuestas, geovisores     |
| SIMUR                            | https://simur.gov.co/                        | Transparencia / datos SDM              |
| Datos Abiertos Bogotá            | https://datosabiertos.bogota.gov.co/         | Datasets descargables (GTFS, TM, IDU…) |
| TransMilenio datos               | Portal TM + GIS GTFS                         | TP y realtime                          |
| OSM                              | https://www.openstreetmap.org/               | Malla base                             |

---

## 8. Estrategia de uso en el MVP (cómo se combinan)

```text
OSM + límites          → grafo / mapa base
GTFS + capas TM        → oferta TP multimodal
OMB/SIMUR indicadores  → anclar congestión real agregada
Proxies etiquetados    → demora por tramo donde falte detalle
Encuesta Movilidad     → contexto OD / modos / equidad
Costos estudios+autor  → panel C/B de escenarios
Firebase               → publica instantánea + escenarios curados
```

Niveles de confianza por tramo/dato (obligatorio en diseño):

1. **Oficial / medido**
2. **Derivado de indicador agregado**
3. **Proxy modelado**
4. **Sin dato** (no inventar precisión)

---

## 9. Huecos conocidos (honestidad)

- Congestión **tramo a tramo en vivo** tipo Waze/Google: no abierta para el proyecto salvo convenio o API de pago.
- Municipios vecinos: menos capas oficiales que Bogotá; OSM + encuesta región + proxies.
- Costos de obra: siempre aproximados; no sustituyen presupuesto oficial.
- GTFS: verificar frescura en cada “sacar corte”.
- Realtime GTFS: útil opcional; no es el modelo de producto (instantáneas bajo demanda).

---

## 10. Próximos pasos de datos

1. Bajar extract OSM Bogotá-región y validar cobertura.
2. Descargar GTFS + capas geo TM y chequear fecha.
3. Listar indicadores OMB de velocidad/congestión usables como ancla.
4. Armar plantilla de **ficha de costo** por tipo de intervención.
5. Definir esquema Firestore de instantánea (metadatos + paths Storage + confianza).
