# Fórmulas v1 — demora y vale-la-pena

Fecha: 2026-07-26  
Estado: cerrado para el slice vertical  
Corredor piloto: Autopista Norte (Calle 100–Calle 170)

## 1. Tiempo de referencia (flujo libre)

Por tramo vial:

\[
t\_ref\_s = \frac{length\_m}{v\_ref\_mps}
\]

donde `v_ref_mps = v_ref_kmh / 3.6`.

### Velocidades de referencia por clase OSM (`highway`)

| highway                                           | v_ref_kmh |
| ------------------------------------------------- | --------- |
| motorway, motorway_link                           | 80        |
| trunk, trunk_link                                 | 60        |
| primary, primary_link                             | 50        |
| secondary, secondary_link                         | 40        |
| tertiary, tertiary_link                           | 35        |
| residential, living_street, unclassified, service | 25        |
| (otro / desconocido)                              | 30        |

Fuente de geometría: OSM. Etiqueta de confianza de `t_ref_s`: **media** (OSM + tabla fija).

## 2. Tiempo observado (proxy v1)

Sin Waze/Google live. En v1:

\[
t\_obs\_s = t\_ref\_s \times factor\_proxy
\]

### Tabla `factor_proxy` por clase (etiqueta **estimado**)

| highway                   | factor_proxy |
| ------------------------- | ------------ |
| motorway, motorway_link   | 1.55         |
| trunk, trunk_link         | 1.70         |
| primary, primary_link     | 1.80         |
| secondary, secondary_link | 1.65         |
| tertiary, tertiary_link   | 1.50         |
| residential y resto       | 1.35         |

Ancla documental (no sustituye tramo a tramo): indicadores de velocidad del Observatorio de Movilidad de Bogotá (OMB), cuando existan, se citan en el corte como contexto de ciudad; **no** se interpolan ciegamente a cada edge sin método explícito.

`confianza` del tramo en v1: **`estimado`**.

## 3. Demora

\[
demora\_s = \max(0,\ t\_obs\_s - t\_ref\_s)
\]

\[
demora\_ratio = \frac{t\_obs\_s}{t\_ref\_s}
\]

(Si `t_ref_s = 0`, el tramo se descarta.)

### Semáforo ciudadano

| demora_ratio  | semaforo   |
| ------------- | ---------- |
| `< 1.25`      | `verde`    |
| `1.25 – 1.75` | `amarillo` |
| `> 1.75`      | `rojo`     |

UI ciudadana: minutos de demora ≈ `demora_s / 60`, redondeado a 1 decimal.

## 4. Escenario `carril_pref` (piloto)

Sobre tramos tocados por la geometría del escenario:

\[
factor\_proxy\_escenario = factor\_proxy \times (1 - 0.15)
\]

Es decir, **−15 %** sobre el factor de demora (menos congestión relativa).  
`t_obs_escenario_s = t_ref_s * factor_proxy_escenario`, luego se recalculan `demora_s` y `demora_ratio`.

Tramos no tocados: iguales al baseline.

## 5. Score “¿vale la pena?”

Sea \( \Delta demora\_total\_min \) = suma de `(demora_baseline_s - demora_escenario_s) / 60` en tramos tocados (positivo = mejora).

### Eficiencia (0–1)

\[
eficiencia\_raw = \frac{\Delta demora\_total\_min}{costo\_ref}
\]

`costo_ref` = punto medio del CAPEX en “miles de millones COP”  
(`(capex_min + capex_max) / 2 / 1e9`). Si CAPEX = 0, `eficiencia_raw = 0`.

\[
eficiencia\_n = \mathrm{clamp}(eficiencia\_raw / 10,\ 0,\ 1)
\]

(El divisor 10 normaliza: ~10 min-ahorro por mil millones → score 1. Ajustable.)

### Cobertura (0–1)

\[
cobertura\_raw = length\_beneficiada\_m \times 0.02
\]

(constante v1: ~0.02 “viajes proxy” por metro de corredor intervenido)

\[
cobertura\_n = \mathrm{clamp}(cobertura\_raw / 5000,\ 0,\ 1)
\]

### Equidad (0–1)

- Si el autor marca `equidad_bonus = true` en el escenario → `equidad_n = 0.8`
- Si no → `equidad_n = 0.4`
- Piloto Autopista Norte: default `false` → `0.4`

### Agregado

\[
vale\_la\_pena = 0.4 \times eficiencia\_n + 0.3 \times cobertura\_n + 0.3 \times equidad\_n
\]

| vale_la_pena  | veredicto |
| ------------- | --------- |
| `≥ 0.66`      | `vale`    |
| `0.33 – 0.66` | `dudoso`  |
| `< 0.33`      | `no`      |

## 6. Costos en UI

- **Ciudadano:** orden de magnitud en COP (ej. “cientos de miles de millones”).
- **Técnico:** `capex_min`–`capex_max` en COP + fuente + etiqueta aproximado.

Piloto `carril_pref` sugerido: `capex_min = 8e10`, `capex_max = 1.5e11` COP (orden de magnitud; no presupuesto oficial).

## 7. Hallazgo breve (plantilla)

> En Autopista Norte (Calle 100–170), tramos en rojo demoran hasta **X min** vs flujo libre (proxy estimado OSM + factores v1).
