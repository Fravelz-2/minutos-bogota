# Documentación — Minutos Bogotá

Aquí viven planes, datos, requisitos, arquitectura, el pipeline ETL y la config operativa de Firebase. El código de la web está en la raíz del repo.

## Carpetas

| Carpeta               | Para qué                                                    |
| --------------------- | ----------------------------------------------------------- |
| `ideas/`              | Lluvia de ideas, decisiones abiertas, notas de conversación |
| `datos-estadisticas/` | Cifras, fuentes, límites de los datos, glosario de métricas |
| `requisitos/`         | Problema a resolver, usuarios, qué debe hacer el MVP        |
| `planes/`             | Roadmap, fases, alcance por etapa                           |
| `arquitectura/`       | Cómo se estructura el sistema (datos → motor → vistas)      |
| `etl/`                | Pipeline offline (Overpass → tramos → proxy → escenario)    |
| `firebase/`           | Rules Firestore/Storage y seed de autor                     |
| `superpowers/`        | Specs y planes de implementación                            |

## Orden sugerido de llenado

1. Problema y usuarios (`requisitos/`)
2. Fuentes y estadísticas (`datos-estadisticas/`)
3. Plan por fases (`planes/`)
4. Estructura técnica (`arquitectura/`)
5. Ideas sueltas mientras avanzamos (`ideas/`)

## Operativa

- Web: ver [README raíz](../README.md)
- ETL: [etl/README.md](etl/README.md)
- Firebase: [firebase/README.md](firebase/README.md)
