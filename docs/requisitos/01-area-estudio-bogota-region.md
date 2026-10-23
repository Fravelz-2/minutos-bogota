# Área de estudio — Bogotá-región

Fecha: 2026-07-25  
Estado: cerrado v1  
Alineado con: Encuesta de Movilidad 2023 Bogotá-Región (SDM)

## Principio

El laboratorio cubre **Bogotá D.C. + municipios vecinos de su área de influencia**, no solo el perímetro distrital. Es la misma lógica de la encuesta oficial de movilidad.

## Incluidos (v1)

### Distrito
- Bogotá D.C. (todas las localidades, incluido Sumapaz si hay dato; en práctica el foco urbano/periurbano)

### Municipios vecinos (20 — Encuesta de Movilidad 2023)

1. Bojacá  
2. Cajicá  
3. Chía  
4. Cota  
5. El Rosal  
6. La Calera  
7. Facatativá  
8. Funza  
9. Gachancipá  
10. Madrid  
11. Mosquera  
12. Sibaté  
13. Soacha  
14. Sopó  
15. Tabio  
16. Tenjo  
17. Tocancipá  
18. Zipaquirá  
19. Choachí  
20. Subachoque  

Fuente de referencia: SDM / Observatorio — Encuesta de Movilidad 2023 (Bogotá y municipios vecinos del área de influencia).

## Implicaciones técnicas

- **OSM / grafo:** recortar extracto a un bbox o polígono que cubra estos municipios (+ margen).  
- **TP:** GTFS TM/SITP cubre sobre todo Bogotá; en municipios usar OSM + lo que exista; etiquetar confianza.  
- **Congestión:** indicadores OMB más fuertes en Bogotá; en región, proxies + lo publicable.  
- **Equidad / cobertura:** poder agregar métricas por municipio y por localidad de Bogotá.  
- **Escenarios regionales:** tren/RegioTram y cables cobran sentido precisamente por este perímetro (ej. Soacha, Facatativá, Zipaquirá…).

## Bbox aproximado (orientativo, a refinar con polígonos oficiales)

Aprox. lat 4.35–5.10, lon -74.45 – -73.85 (incluye el anillo occidental/norte/sur cercano).  
El ETL debe preferir **polígonos municipales** (DANE/IDECA/OSM) sobre un rectángulo ciego.

## Fuera de v1 (posible ampliación)

- Otros municipios de Cundinamarca más lejanos  
- Integración formal Sabana completa más allá de los 20  
- Cualquier ampliación se documenta como v2 del área de estudio

## Relación con detalle D

Seguimos aspirando a **alto detalle en casi toda esta región**, con **nivel de confianza por tramo** donde el dato sea desigual (sobre todo fuera de Bogotá).
