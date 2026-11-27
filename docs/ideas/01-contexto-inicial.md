# Contexto inicial del proyecto

Fecha: 2026-07-25  
Estado: en conversación (ideas, aún sin diseño cerrado)

## Qué es Minutos Bogotá

Una herramienta de **planificación ciudadana** para Bogotá, orientada a **transporte y tiempos de viaje**, que:

1. **Mide** un problema real (tiempo perdido / accesibilidad).
2. **Lo explica** en lenguaje claro (ciudadanos + técnicos).
3. **Compara** intervenciones (“qué pasa si…”).
4. **Sirve de evidencia** para priorizar y debatir decisiones.

No es un juego tipo Cities. No busca simular toda la ciudad con agentes hiperrealistas al inicio.

## Para quién

- Usuario principal: **técnicos / planeadores** (apoyo a decisión).
- Audiencia secundaria: **ciudadanos / veeduría** (hacer visible el problema).
- Meta personal: abrir puertas a proyectos ambiciosos, tecnología y emprendimiento.

## Principio rector

> Lo que importa es **resolver un problema real**. Todo lo demás (features, mapa bonito, escala) es secundario. Si se hace, que se haga lo mejor posible en profundidad, no en amplitud.

## Problema (borrador)

Bogotá tiene tiempos de viaje al trabajo entre los más altos del país.

- ANIF 2024: ~49–51 min de **ida** al trabajo (promedio).
- Ida + vuelta ≈ **~1 h 40 – cerca de 2 h** diarias en promedio.
- Una proporción alta supera las 2 h/día, sobre todo en periferia y transporte público.
- Encuesta Cultura Ciudadana 2025: promedio ~1 h 15 al destino frecuente; 66,9 % tarda más de 1 h (ida).

Formulación defendible (no exagerar):

> En Bogotá se pierden cerca de 1,5–2 horas diarias en ir y volver al trabajo, con fuerte desigualdad por zona; las decisiones de infraestructura no siempre se comparan por minutos ganados donde más duele.

## Núcleo del producto (cerrado)

**Opción E — Diagnóstico + comparador de escenarios**

Flujo deseado:

1. **Ver la realidad** de la ciudad (o de una zona): dónde hay más problemas de transporte.
2. **Identificar focos** (cuellos de botella, mala accesibilidad, tiempos altos).
3. **Plantear soluciones** posibles para esos focos.
4. **Explorar hipotéticos**: “qué pasaría si A…” / “qué pasaría si B…” y comparar.

El sistema no es solo un mapa estático ni solo un simulador: es **diagnóstico → propuestas → escenarios**.

## Qué aún no está cerrado

- [x] Primer entregable: diagnóstico + 1 comparador de escenarios (E)
- [x] Escala geográfica: Bogotá + municipios vecinos (región) desde el inicio
- [x] Métrica estrella: congestión / demora relativa en tramos de la red
- [x] Intervenciones: casos de prueba curados por el creador (no dibujo libre del usuario final)
- [x] Modos MVP: multimodal amplio (bus, metro/tren, cable, bici, a pie, carro)
- [x] Escenarios incluyen costos/operación y vista costo-beneficio
- [x] Forma del producto: web interactiva (mapa + escenarios + C/B)
- [x] Datos: máximas fuentes posibles; prioridad a reflejar realidad (abiertos + proxies + carga del creador)
- [x] Enfoque técnico: 2 = MVP ahora; 3 = plan largo plazo (post-consolidación / alcaldía)
- [x] Detalle geográfico: aspirar a alto detalle en casi toda la región desde el MVP (D)
- [x] Acceso web: pública para cualquiera (A), pero solo lectura
- [x] Datos: no en vivo continuo; diagnósticos publicados por el autor (instantáneas)
- [x] Tipo de diagnóstico X: flexible (B) — global o focalizado, elegido por el autor
- [x] Web: mapa regional publicado + capas seleccionables + escenarios con C/B y “¿vale la pena?”
- [x] Criterio “vale la pena”: C — eficiencia + cobertura + equidad, con costos económicos aprox.
- [x] Salida extra: diagnóstico de mejores caminos para arreglar el problema actual de la ciudad
- [x] Recomendaciones: C — detectar focos + sugerir tipos + rankear escenarios publicados
- [x] Ritmo de diagnósticos: A — solo bajo demanda del autor
- [x] Escenarios MVP: catálogo amplio (buenos y malos), siempre vs realidad actual como baseline
- [x] Historial: D — público con cortes destacados elegidos por el autor
- [x] Stack base: Next.js + Vercel; resto documentado en arquitectura/01-stack-recomendado.md
- [x] Stack confirmado: A con Firebase (MapLibre + deck.gl + Firebase + ETL)
- [x] Inventario de datos v1: docs/datos-estadisticas/01-inventario-fuentes.md
- [x] Catálogo intervenciones v1: docs/planes/02-catalogo-intervenciones-v1.md
- [x] Validación HTTP fuentes P0: docs/datos-estadisticas/validacion/01-bitacora-p0.md
- [x] Catálogo de tipos: cerrado (10 tipos v1)
- [x] Área de estudio: Bogotá + 20 municipios (Encuesta Movilidad 2023)
- [x] Autoría: consola web privada `/admin` con Firebase Auth
- [x] Vistas públicas MVP: C — mapa + capas + escenarios + C/B + recomendaciones + historial destacado
- [x] Idioma UI MVP: A — solo español
- [x] Tono UI pública: C — híbrida (entrada ciudadana + modo técnico opcional)
- [x] Activación modo técnico: A — interruptor visible en la UI
- [x] Dispositivos MVP: B — responsive desde el día 1
- [x] Cuestionario UX/producto (42): cerrado por inferencia — ver `02-cuestionario-decisiones-pendientes.md`
- [ ] Diseño por secciones (siguiente: 41D → visión → wireframes → scaffold)
- [ ] Seguir validación: descargar muestra GTFS + polígonos municipios
- [ ] Aprobar Sección 1 del diseño (visión del sistema)

## Escala geográfica (cerrada)

**Opción D — Bogotá + municipios vecinos desde el día 1**

Motivo: el problema de transporte no termina en el límite distrital (Soacha, Chía, Funza, Mosquera, etc. forman parte de los viajes reales). La Encuesta de Movilidad ya trabaja Bogotá-Región.

Implicación de producto: el MVP debe cubrir la **región**, pero no con el mismo detalle en todas partes. Estrategia probable: capa regional gruesa + capacidad de zoom en focos.

## Métrica estrella (cerrada)

**Opción C — Congestión / demora relativa en tramos de la red**

El mapa y los escenarios se centran en **dónde la red se degrada** (tramos lentos, demora vs flujo libre o vs referencia), no solo en “minutos puerta a puerta” ni solo en accesibilidad a empleo.

Implica:

- Diagnóstico: mapa de tramos/corredores con más demora.
- Escenarios: “si intervengo aquí, ¿baja la demora en A vs B?”
- Complementos posibles más adelante: tiempo OD y accesibilidad (no son el centro del MVP).

Riesgo a gestionar: congestión exige **datos de velocidades / tiempos en red** (o proxies). Hay que ser explícitos con cobertura y calidad.

## Intervenciones / escenarios (cerrado)

**Casos de prueba curados por el creador** (autoría tuya), no un editor libre para el usuario final en el MVP.

Son **prototipos / experimentos** para explorar formas ideales de resolver la movilidad regional:

Ejemplos de hipotéticos:

- ¿Qué pasa si esta vía se tapa / se restringe?
- ¿Si se construye tren?
- ¿Si hay metro en este corredor?
- ¿Si TransMilenio pasa por aquí?
- ¿Si hay TransMiCable?

Propósito: buscar la forma ideal y las soluciones al problema de transporte, hablando siempre de la **movilidad de los habitantes de la región**.

Implicación de producto:

- Hay un **modo creador** (tú): definir, versionar y publicar escenarios.
- Hay un **modo exploración** (planeadores/ciudadanos): ver diagnóstico + comparar escenarios ya publicados.
- El valor no es “que cualquiera dibuje obras”, sino **laboratorio de movilidad** con hipótesis serias y comparables.

## Modos de movilidad (cerrado)

**Opción C — Multimodal amplio desde el inicio**

Incluir en el núcleo: bus / SITP, TransMilenio, metro/tren, cable, bicicleta, a pie, carro.

No significa modelar cada modo con la misma fidelidad el día 1; sí significa que el laboratorio **habla el lenguaje de la movilidad real** (la gente combina modos) y que los escenarios pueden cambiar la red multimodal.

## Costos, operación y costo-beneficio (cerrado)

Cada caso hipotético debe poder incluir:

- **Costo aproximado** de la intervención (ej. metro subterráneo en este tramo ≈ $X), aunque la obra no exista aún.
- **Aspectos de operación** (orden de magnitud: operación, flota, mantenimiento — según lo que el creador cargue).
- **Vista visual costo / beneficios**: no solo “baja la congestión”, sino reflejar en UI el trade-off (beneficio en demora/movilidad vs costo estimado).

Principio de honestidad: los costos del MVP serán **órdenes de magnitud / catálogo referencial**, no presupuesto oficial de obra. Deben llevar fuente o rango (min–max) y etiqueta de incertidumbre.

Comparar escenarios A vs B = impacto en red **y** costo-beneficio relativo, visualmente.

## Forma del producto (cerrada)

**Opción A — Web interactiva**

La experiencia principal es una web con:

- Mapa de diagnóstico (congestión / demora por tramo, región)
- Exploración de escenarios hipotéticos curados
- Panel visual de costo / beneficios (y operación cuando aplique)

Sin dependencia inicial de PDF/informes ni app nativa; eso puede venir después.

## Estrategia de datos (cerrada)

**Opción D — Lo más completo posible, con prioridad a la realidad**

Capas de datos:

1. **Abiertos / públicos** (base): OSM, GTFS u ofertas de transporte, Observatorio/SDM, IDU, encuestas de movilidad, datos de región, etc.
2. **Proxies / estimaciones** donde falte cobertura (siempre etiquetados como estimados).
3. **Carga del creador** en escenarios: costos, operación, geometría de obras, supuestos.

Principio: **más fuentes y más completitud es mejor**, pero **solo si reflejan la realidad**. Dato abundante e irreal empeora el producto. Cada capa debe tener: fuente, fecha, cobertura, y nivel de confianza.

Costos: catálogo referencial + valores que tú cargas por caso, con rangos e incertidumbre visibles.

## Detalle geográfico (cerrado)

**Opción D — Alto detalle en casi toda la región desde el MVP**

Ambición: que el laboratorio no se sienta “solo un corredor”, sino una vista regional densa.

Riesgos a gestionar (sin bajar la ambición):

- Calidad desigual de datos entre Bogotá y municipios vecinos
- Costo de cómputo / peso del grafo
- Congestión con cobertura incompleta en algunos tramos

Mitigación práctica dentro de D:

- Misma ambición de cobertura, pero **niveles de confianza por tramo** (dato bueno / proxy / sin dato)
- Cargar primero la malla completa; enriquecer demora donde haya señal real
- No inventar precisión donde no hay fuente: mejor “desconocido” que falso detalle

## Tipo de diagnóstico “X” (cerrado)

**Opción B — Flexible:** el autor decide si el corte es muy global o más focalizado/centralizado.

En la web se busca esta experiencia:

1. **Mapa base de la región** según el último estado **publicado** (“cómo está la región actualmente” = última instantánea, no live).
2. **Diagnósticos completos** de congestión y de transporte (aprox.), visibles como capas/vistas.
3. El visitante **marca o selecciona qué visualizar** (capas, temas, escenarios), sin poder crear ni recalcular la base.
4. En **casos hipotéticos** (ej. tren de X a Y): ver **coste**, **beneficios**, y una lectura de **si vale la pena o no**, para apoyar mejores decisiones.
5. El sistema (y el flujo de autoría) deben ayudar a producir **los mejores escenarios hipotéticos posibles** — comparables, con supuestos claros y C/B explícito.

Separación de poderes:

| Rol       | Puede                                                                                        |
| --------- | -------------------------------------------------------------------------------------------- |
| Autor     | Disparar diagnósticos, publicar instantáneas, crear/editar escenarios X→Y, costos, operación |
| Visitante | Explorar mapa, elegir qué ver, comparar escenarios ya publicados                             |

## Criterio “¿vale la pena?” y salida de decisión (cerrado)

**Opción C — Mezcla de beneficios**, sin olvidar costos:

Beneficios a reflejar:

- **Eficiencia:** minutos / demora reducida vs costo
- **Cobertura:** personas (o viajes) beneficiados vs costo
- **Equidad:** quién gana (señal simple: periferia vs centro, o zonas más afectadas)

Costos:

- **Económicos aproximados** de capital y, cuando aplique, operación

Además del comparador de escenarios, el producto debe poder sacar un **diagnóstico orientado a acción** sobre la actualidad: no solo “así está la región”, sino **cuáles son las mejores formas posibles de arreglar el problema** (priorización / recomendación a partir del estado publicado y de los escenarios disponibles).

Eso convierte el laboratorio en herramienta de **apoyo a decisión**, no solo de visualización.

## Cómo se proponen las “mejores formas” (cerrado)

**Opción C — Detectar + sugerir + rankear**

1. El sistema **detecta focos** de problema en la instantánea publicada (congestión/demora).
2. **Sugiere tipos** de intervención plausibles (metro, TM, cable, tren, restricción vial, etc.).
3. **Rankea** los escenarios hipotéticos que el autor ya publicó, según el score de vale-la-pena (eficiencia + cobertura + equidad − costo).

El autor sigue siendo quien crea y publica los casos concretos (ej. tren X→Y); el sistema ayuda a orientar dónde mirar y qué comparar.

## Ritmo de publicación (cerrado)

**Opción A — Solo bajo demanda**

No hay corrida automática periódica en el MVP. Un nuevo diagnóstico/instantánea existe cuando el autor decide “sacar corte ahora” y lo publica.

## Escenarios hipotéticos (cerrado)

Ambición: **todos los posibles relevantes**, desde **buenos** hasta **malos/estresores**, no solo obras “bonitas”.

**Catálogo v1 cerrado** (10 tipos): ver `docs/planes/02-catalogo-intervenciones-v1.md`

- `metro_sub`, `metro_elev`, `tren_regio`, `tm_troncal`, `tm_cable`
- `carril_pref`, `ciclovia`, `via_tapada`, `restriccion`, `estacion_inter`

**Área de estudio v1 cerrada:** Bogotá D.C. + 20 municipios de la Encuesta de Movilidad 2023.  
Ver `docs/requisitos/01-area-estudio-bogota-region.md`.

**Punto de referencia fijo:** la **realidad actual publicada** (última instantánea de diagnóstico).  
Todo escenario se compara contra ese baseline: “¿mejor / peor / vale la pena vs hoy?”

En el MVP no hace falta tener cientos de casos el día 1, pero el **diseño del catálogo** debe permitir crecer hacia “todos los posibles” sin cambiar el producto. Cada caso lleva costo aprox., operación, beneficios y score vs realidad.

## Historial de diagnósticos (cerrado)

**Opción D — Historial público curado**

- Puede haber varios cortes guardados.
- En la web pública se exponen **cortes destacados** que el autor elige (no necesariamente todos los técnicos internos).
- El mapa “actual” sigue siendo el último publicado como vigente.
- Permite narrativa ciudadana: “así estábamos / así estamos” en fechas clave.

## Autoría / publicación (cerrado)

**Opción A — Consola web privada**

- Ruta `/admin` (u equivalente) solo con **Firebase Auth** (tu usuario).
- Desde ahí: disparar/registrar diagnósticos (cortes), crear/editar escenarios del catálogo, cargar costos, marcar cortes destacados, publicar.
- La web pública sigue en solo lectura.

Nota: el ETL pesado (OSM/GTFS/OSRM) puede seguir siendo proceso offline invocado o monitoreado desde admin; la decisión de producto es que **la interfaz de autoría es web**, no solo CLI.

## Vistas públicas del MVP (cerrado)

**Opción C — Paquete completo de exploración**

La web pública incluye desde el primer lanzamiento:

1. **Mapa** de la región (instantánea vigente)
2. **Capas de diagnóstico** seleccionables (congestión / transporte aprox.)
3. **Lista de escenarios** hipotéticos publicados
4. **Panel costo/beneficio** al elegir un escenario (vs realidad actual)
5. **Sección recomendaciones** (“mejores formas”: focos + tipos sugeridos + ranking)
6. **Historial** de cortes **destacados** elegidos por el autor

Todo en solo lectura para visitantes.

## Idioma de la interfaz (cerrado)

**Opción A — Solo español**

La UI del MVP (pública y `/admin`) va en español. Sin i18n ni toggle de idioma en el primer lanzamiento.

Términos técnicos inevitables (GTFS, OSM, etc.) pueden aparecer como siglas con explicación breve en español; no se traduce la interfaz al inglés todavía.

## Tono de la web pública (cerrado)

**Opción C — Híbrida**

- **Entrada ciudadana:** lenguaje claro; el mapa y el problema se entienden sin jerga.
- **Modo técnico opcional:** más detalle (capas, métricas, supuestos, números crudos) para planeadores.

El visitante empieza en la vista simple; puede activar el modo técnico cuando quiera profundizar. No son dos productos: es la misma web con dos niveles de detalle.

**Activación (cerrada):** Opción A — interruptor visible en la UI (ej. “Vista técnica”). No depende de URL ni de menús ocultos.

## Dispositivos (cerrado)

**Opción B — Responsive desde el día 1**

Misma experiencia útil en móvil y desktop: mapa, escenarios, C/B, recomendaciones e historial deben funcionar bien en ambos. El layout se adapta; no se deja el móvil “para después”.

## UI / producto — lote inferido (cerrado)

Fuente: `docs/ideas/02-cuestionario-decisiones-pendientes.md`  
Criterio: **completo en capacidad, sobrio en la primera vista**; el usuario activa lo que quiere ver.

| Área                 | Decisión                                                                    |
| -------------------- | --------------------------------------------------------------------------- |
| Primera pantalla     | Mapa full + hallazgo breve + CTA (sin panel denso al abrir)                 |
| Marca                | Minutos Bogotá + subtítulo (laboratorio de movilidad)                       |
| Look                 | Diurna sobria; sans expresiva; mapa light; satélite opt-in técnico          |
| Capas                | Congestión on al cargar (apagable); chips/temas; detalle en técnico         |
| Tramo                | Popup ciudadano; panel denso en técnico                                     |
| Comparar escenario   | Toggle realidad↔escenario; split opt-in técnico                             |
| Números ciudadanos   | Minutos + semáforo                                                          |
| Escenarios día 1     | 3–5 bien hechos (catálogo escala después)                                   |
| Vale la pena         | 3 barras + costo + veredicto                                                |
| Costos               | Orden de magnitud (ciudadano) / rango COP (técnico)                         |
| Recomendaciones      | Top 3 narrado; detalle focos→tipos→ranking debajo                           |
| Escenarios malos     | En catálogo; fuera del ranking “mejores formas”                             |
| Historial            | Timeline desktop / lista móvil; viajar + comparar; título + badge Vigente   |
| Modo técnico         | Capas/números/fuentes + meta ETL + descarga; recuerda en localStorage + URL |
| Admin MVP            | CRUD + publicar + pipeline + dibujar (trazo / vías / archivo)               |
| Acceso admin         | Solo autor ahora; whitelist después                                         |
| Publicación          | Borrador + publish explícito + preview                                      |
| Datos                | Badge+leyenda; proxy+“sin dato”; fuentes en pie/modal (+ tooltips técnico)  |
| Ritmo                | Esporádico bajo demanda                                                     |
| MVP listo            | Vistas completas + reco/focos con datos reales                              |
| Landing              | La app es la landing                                                        |
| Dominio              | Después del primer deploy (Vercel mientras)                                 |
| Analítica / feedback | Privacy-first; form ahora, comentarios después                              |
| Narrativa            | Horas + desigualdad; marca en app, firma en About; disclaimer pie+C/B       |
| ETL / OTP            | Local+docs → worker luego; OTP fase 2                                       |
| Calidad / OSS        | Auto-bloquea publicar si falla; repo privado hasta MVP usable               |
| Siguiente            | Visión → wireframes → scaffold; diseño nivel medio                          |

## Decisiones

| Tema                           | Decisión                                           | Estado |
| ------------------------------ | -------------------------------------------------- | ------ |
| Nombre del repo                | `minutos-bogota`                                   | Hecho  |
| Idioma UI MVP                  | Solo español                                       | Hecho  |
| Tono UI pública                | Híbrida (ciudadana + modo técnico)                 | Hecho  |
| Modo técnico                   | Interruptor visible en la UI                       | Hecho  |
| Dispositivos                   | Responsive día 1 (móvil + desktop)                 | Hecho  |
| UI/producto (42)               | Inferido — ver cuestionario 02                     | Hecho  |
| Enfoque                        | Problema real + evidencia ciudadana                | Hecho  |
| Usuario                        | Planeadores (C), con capa ciudadana                | Hecho  |
| Producto núcleo                | Diagnóstico + escenarios + recomendación de acción | Hecho  |
| Escala inicial                 | Bogotá + 20 municipios (Encuesta Movilidad 2023)   | Hecho  |
| Catálogo intervenciones v1     | 10 tipos (ver planes/02)                           | Hecho  |
| Métrica estrella               | Congestión / demora relativa por tramo             | Hecho  |
| Intervenciones                 | Catálogo amplio buenos↔malos, curado por autor     | Hecho  |
| Baseline                       | Realidad actual publicada                          | Hecho  |
| Historial                      | Público, cortes destacados elegidos por autor      | Hecho  |
| Modos                          | Multimodal amplio                                  | Hecho  |
| Vale la pena                   | Eficiencia + cobertura + equidad + costo aprox.    | Hecho  |
| Recomendaciones                | Focos + tipos sugeridos + ranking de escenarios    | Hecho  |
| Ritmo diagnósticos             | Bajo demanda del autor                             | Hecho  |
| Producto                       | Web interactiva pública (solo lectura)             | Hecho  |
| Vistas públicas MVP            | Mapa + capas + escenarios + C/B + reco + historial | Hecho  |
| Control                        | Centralizado en el autor                           | Hecho  |
| Autoría                        | Consola `/admin` + Firebase Auth                   | Hecho  |
| Temporalidad datos             | Instantáneas publicadas, no live continuo          | Hecho  |
| Diagnósticos                   | Flexibles (global o focal); capas seleccionables   | Hecho  |
| Datos                          | Máxima realidad: abiertos + proxies + creador      | Hecho  |
| Enfoque MVP                    | 2 — Grafo multimodal + recálculo                   | Hecho  |
| Enfoque largo plazo            | 3 — Modelo 4 etapas (post-tracción)                | Hecho  |
| Detalle geográfico MVP         | Alto detalle en casi toda la región (aspiración D) | Hecho  |
| Stack base                     | Next.js + Vercel                                   | Hecho  |
| Stack mapa/datos               | MapLibre + deck.gl + Firebase + ETL offline        | Hecho  |
| Simulación total hiperrealista | Fuera de alcance MVP (= parte del plan 3)          | Hecho  |
