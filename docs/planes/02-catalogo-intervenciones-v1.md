# Catálogo de intervenciones v1 (tipos)

Fecha: 2026-07-25  
Estado: v1 corto (crece hacia “todos los posibles”)  
Baseline de comparación: **realidad actual publicada**

Cada tipo es una plantilla. El autor crea casos concretos (geometría X→Y, costos, supuestos) y los publica.

## Tipos prioritarios (MVP)

| ID               | Tipo                                            | Polaridad         | Qué cambia en la red                     | Costo típico (ficha) | Beneficio que se mide                 |
| ---------------- | ----------------------------------------------- | ----------------- | ---------------------------------------- | -------------------- | ------------------------------------- |
| `metro_sub`      | Metro subterráneo                               | Bueno / inversión | Nuevo modo rápido + estaciones + accesos | CAPEX alto + OPEX    | Demora, cobertura, equidad            |
| `metro_elev`     | Metro/elevado o viaducto                        | Bueno / inversión | Igual, distinto costo/impacto urbano     | CAPEX alto           | Idem                                  |
| `tren_regio`     | Tren / RegioTram-like                           | Bueno / inversión | Corredor regional sobre rieles           | CAPEX alto           | Idem, foco región                     |
| `tm_troncal`     | Nueva troncal TransMilenio / BRT                | Bueno / inversión | Carriles exclusivos + estaciones         | CAPEX medio–alto     | Idem                                  |
| `tm_cable`       | TransMiCable / cable                            | Bueno / inversión | Enlace a ladera/periferia difícil        | CAPEX medio          | Acceso + equidad                      |
| `carril_pref`    | Carril preferencial / exclusivo bus             | Bueno / operativo | Reasigna capacidad vial                  | CAPEX bajo–medio     | Demora TP vs carro                    |
| `ciclovia`       | Ciclovía / red bici                             | Bueno / blando    | Capacidad bici, a veces quita al auto    | CAPEX bajo           | Modo + congestión local               |
| `via_tapada`     | Vía tapada / cierre                             | Malo / estrés     | Elimina o restringe tramo                | Costo social / obras | Empeora demora (prueba de fragilidad) |
| `restriccion`    | Restricción (pico y placa ampliado, peaje, ZER) | Mixto             | Reduce demanda auto en zona              | Operativo / político | Demora, equidad, rechazo              |
| `estacion_inter` | Nueva estación / intercambiador                 | Bueno / puntual   | Mejora acceso a red existente            | CAPEX medio          | Cobertura local                       |

## Campos obligatorios por caso publicado

- `tipo` (ID de arriba)
- `nombre`, `descripcion`
- `geometria` (línea/puntos del corredor o tramo)
- `baseline_corte_id` (realidad contra la que se compara)
- `costo_capex_min`, `costo_capex_max`, `moneda`, `fuente_costo`
- `costo_opex_anual` (opcional)
- `supuestos` (texto)
- `resultados` (demora Δ, personas/viajes beneficiados, score equidad, score vale-la-pena)
- `confianza` (alta/media/baja)
- `estado` (borrador / publicado)

## Cómo se usa en recomendaciones (C)

1. Detectar focos de demora en el corte actual
2. Sugerir **tipos** de esta tabla según el foco (ej. ladera → `tm_cable`; corredor radial saturado → `tm_troncal` / `metro_*` / `tren_regio`)
3. Rankear **casos publicados** de esos tipos vs baseline

## Fuera de v1 (se agregan después)

- Peatonización masiva, park-and-ride, tarifas dinámicas, teleférico adicional, segundos pisos, túneles viales, etc.
- Combinaciones multi-obra en un solo escenario (fase 2 de autoría)

## Nota

“Buenos” y “malos” no son morales: son **direcciones de experimento**. Un `via_tapada` enseña fragilidad de la red; un `metro_sub` enseña potencial de inversión.
