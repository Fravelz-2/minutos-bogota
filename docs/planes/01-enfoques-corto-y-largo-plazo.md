# Enfoques técnicos — decisión

Fecha: 2026-07-25  
Estado: cerrado

## Corto plazo (ahora) — Enfoque 2

**Grafo multimodal + recálculo simplificado al cambiar la red.**

Es el MVP y la base del producto mientras se consolida.

Incluye:

- Red multimodal (vial + TP + bici/pie, etc.)
- Diagnóstico de congestión / demora por tramo (región Bogotá+)
- Escenarios curados por el creador (metro, TM, cable, vía tapada…)
- Recálculo simplificado de demora/rutas al activar un escenario
- Costos / operación aproximados + vista costo-beneficio en web

No incluye aún: modelo completo de demanda (generación, distribución, elección modal calibrada, asignación sofisticada).

## Largo plazo (plan) — Enfoque 3

**Modelo de transporte clásico (4 etapas) / simulación más pesada.**

Queda documentado como **evolución futura**, no como trabajo del MVP.

Activar cuando el proyecto esté consolidado, por ejemplo si:

- ya hay resultados visibles / tracción,
- hay ingresos o financiamiento,
- y/o hay trabajo formal con alcaldía, SDM, operador u otro actor institucional.

Entonces tiene sentido invertir en:

- matrices OD más ricas,
- calibración de demanda,
- elección modal y asignación avanzada,
- mayor rigor tipo estudio oficial / consultoría.

## Puente posible

Si hace falta algo usable muy pronto en pantalla, se puede usar un tramo corto tipo **Enfoque 1** (diagnóstico + escenarios declarativos) solo como puente visual, sin abandonar el destino **2**.

## Resumen

| Horizonte       | Enfoque               | Rol                                        |
| --------------- | --------------------- | ------------------------------------------ |
| Ahora / MVP     | 2 — Grafo + recálculo | Construir y validar el laboratorio         |
| Largo plazo     | 3 — Modelo 4 etapas   | Profundizar cuando haya tracción / aliados |
| Opcional puente | 1 — Declarativo       | Solo si se necesita demo temprana          |
