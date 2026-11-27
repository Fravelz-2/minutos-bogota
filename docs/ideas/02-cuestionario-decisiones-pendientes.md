# Cuestionario — decisiones pendientes

Fecha: 2026-07-26  
Estado: **cerrado por inferencia** (2026-07-26)  
Criterio de inferencia: máximo útil/completo; UI sin sobrecarga; visitante activa/desactiva lo que quiere ver; coherente con decisiones ya cerradas en `01-contexto-inicial.md`.

Ya cerrado (no repetir): idioma ES, tono híbrido, interruptor vista técnica, responsive, stack Next/Vercel/Firebase/MapLibre/deck.gl, región 21 municipios, métrica congestión/tramo, catálogo 10 tipos, admin `/admin`, vistas MVP completas, etc. Ver `01-contexto-inicial.md`.

---

## A. Primera experiencia (UI pública)

### 1. Primera pantalla al abrir

- **A)** Mapa a pantalla completa + hallazgo breve encima + CTA explorar
- **B)** Portada corta (problema + 1 frase) y luego el mapa
- **C)** Mapa + panel lateral ya abierto (diagnóstico / recomendaciones)
- **D)** Último corte como “informe”: fecha, 3 hallazgos, luego el mapa

### 2. Nombre visible en la marca

- **A)** Solo “Minutos Bogotá”
- **B)** “Minutos Bogotá” + subtítulo fijo (ej. “laboratorio de movilidad”)
- **C)** Marca corta en nav + nombre completo en hero/portada
- **D)** Decidir nombre de marca después; por ahora placeholder

### 3. Color / atmósfera visual (dirección, no paleta final)

- **A)** Urbana diurna — claros, mapa legible, acento institucional sobrio
- **B)** Nocturna / alto contraste — mapa oscuro, datos que “brillan”
- **C)** Documento / informe — tipografía fuerte, poco “dashboard”
- **D)** Neutra mínima — casi sin cromática de marca al inicio

### 4. Tipografía

- **A)** Sans moderna expresiva (display + body sans)
- **B)** Serif display + sans body (tono editorial)
- **C)** Solo sans geométrica limpia
- **D)** Lo decides tú en implementación con 2–3 opciones visuales

### 5. Mapa base por defecto

- **A)** Calles claras (estilo OSM “positron” / light)
- **B)** Calles oscuras (dark)
- **C)** Satélite / híbrido
- **D)** Calles light + toggle satélite en modo técnico

---

## B. Mapa y capas

### 6. Capa encendida al cargar

- **A)** Congestión / demora por tramo (métrica estrella)
- **B)** Ninguna capa de datos; solo mapa base hasta que elijan
- **C)** Focos / “puntos calientes” agregados (vista ciudadana)
- **D)** La que el autor marque como “capa destacada” del corte

### 7. Cómo se eligen capas

- **A)** Lista de checkboxes en panel
- **B)** Chips / pestañas de tema (Congestión, TP, Escenarios…)
- **C)** Menú por categorías colapsables
- **D)** B + detalle de capas solo en modo técnico

### 8. Clic en un tramo del mapa

- **A)** Popup breve (demora, nombre vía)
- **B)** Panel lateral con detalle
- **C)** Popup ciudadano; panel denso solo en modo técnico
- **D)** Solo highlight; detalle al fijar con “chinche” / pin

### 9. Comparar escenario vs realidad en el mapa

- **A)** Vista lado a lado (split)
- **B)** Un mapa con diferencia (antes/después o delta)
- **C)** Toggle rápido realidad ↔ escenario
- **D)** C + modo split opcional en vista técnica

### 10. Unidades y números en vista ciudadana

- **A)** Minutos y lenguaje (“~12 min más lento”)
- **B)** Índice 0–100 / semáforo
- **C)** A + semáforo de color en el tramo
- **D)** Números crudos siempre; el modo técnico solo añade más campos

---

## C. Escenarios, C/B y recomendaciones

### 11. Cuántos escenarios publicados el día 1 del MVP

- **A)** 1 demo muy pulido
- **B)** 3–5 que cubran tipos distintos
- **C)** 8–10 (casi un por tipo del catálogo)
- **D)** Los que haya listos; no hay mínimo de producto

### 12. Presentación del “¿vale la pena?”

- **A)** Score único + explicación corta
- **B)** Tres barras (eficiencia, cobertura, equidad) + costo
- **C)** Semáforo / veredicto (“vale / dudoso / no”) + detalle
- **D)** B + veredicto en una línea

### 13. Costos en UI

- **A)** Rango en $ COP (min–max) + etiqueta “aproximado”
- **B)** Orden de magnitud (miles de millones) sin cifra falsa-precisa
- **C)** A en modo técnico; B en vista ciudadana
- **D)** Solo si el autor cargó costo; si no, ocultar bloque

### 14. Sección recomendaciones: orden de lectura

- **A)** Focos primero → tipos sugeridos → ranking escenarios
- **B)** Ranking de escenarios primero
- **C)** Un “top 3 acciones” narrado, detalle debajo
- **D)** Todo en una sola vista scroll, sin pasos

### 15. Escenarios “malos” (vía tapada, restricción)

- **A)** Misma lista, etiquetados “estrés / riesgo”
- **B)** Pestaña aparte “Qué pasaría si empeora”
- **C)** Solo en modo técnico
- **D)** Incluidos pero no en el ranking de “mejores formas”

---

## D. Historial de cortes

### 16. UI del historial destacado

- **A)** Timeline horizontal
- **B)** Lista/tarjetas por fecha
- **C)** Selector de fecha + mapa del corte
- **D)** A en desktop, lista en móvil

### 17. Al elegir un corte del historial (no el vigente)

- **A)** El mapa pasa a esa instantánea (modo “viajar en el tiempo”)
- **B)** Solo lectura de resumen; mapa sigue en vigente
- **C)** Comparar corte histórico vs vigente
- **D)** A + opción de comparar con vigente

### 18. Etiqueta del corte vigente

- **A)** “Actual” + fecha de publicación
- **B)** Solo la fecha
- **C)** Título editorial que ponga el autor (“Corte julio 2026 — pico mañana”)
- **D)** C + badge “Vigente”

---

## E. Modo ciudadano vs técnico

### 19. Qué añade el modo técnico (paquete)

- **A)** Más capas + tablas/números + supuestos + fuentes
- **B)** A + descarga de datos del corte (GeoJSON/CSV)
- **C)** A + metadatos ETL (fecha fuente, confianza por capa)
- **D)** C + B

### 20. ¿El modo técnico se recuerda?

- **A)** Sí, en localStorage del navegador
- **B)** No; siempre arranca en ciudadano
- **C)** Sí, y también en la URL (compartible)
- **D)** Solo durante la sesión

---

## F. Consola `/admin`

### 21. Alcance del admin en el MVP

- **A)** CRUD cortes + escenarios + costos + destacar + publicar (ETL se dispara aparte/offline)
- **B)** A + botón “correr pipeline” que lanza job (aunque sea manual/semi)
- **C)** A + editor geométrico simple en mapa (dibujar trazo de intervención)
- **D)** B + C

### 22. Cómo se dibuja una intervención

- **A)** Subir GeoJSON / archivo
- **B)** Dibujar en el mapa (línea/polígono)
- **C)** Elegir tramos existentes de la red (click en vías)
- **D)** B + C; archivo como respaldo

### 23. ¿Quién más puede entrar al admin?

- **A)** Solo tu usuario (un autor)
- **B)** Lista blanca de emails (colaboradores futuros)
- **C)** Roles (autor / editor / solo lectura interna) desde el MVP
- **D)** A ahora; B cuando haga falta, sin diseñar roles aún

### 24. Borradores vs publicados

- **A)** Todo lo del admin puede ser borrador; publicar es explícito
- **B)** Guardar = publicar
- **C)** Cortes en borrador; escenarios siempre públicos al guardar
- **D)** A + preview “cómo se ve público”

---

## G. Datos, honestidad y calidad

### 25. Cómo mostrar incertidumbre / proxies

- **A)** Badge por capa (“oficial / estimado / autor”)
- **B)** Opacidad o textura distinta en el mapa
- **C)** A + leyenda siempre visible
- **D)** Solo en modo técnico; ciudadano no ve la etiqueta

### 26. Si falta dato de congestión en una zona

- **A)** No pintar esa zona
- **B)** Pintar proxy con badge “estimado”
- **C)** Mensaje “sin dato” al zoom
- **D)** B + C

### 27. Fuentes citadas en la UI pública

- **A)** Pie de página / modal “Fuentes” por corte
- **B)** Tooltip en cada capa
- **C)** A + B en modo técnico
- **D)** Documento aparte (Markdown); UI solo “ver metodología”

### 28. Frecuencia esperada de cortes (aunque sea bajo demanda)

- **A)** Esporádico (cuando haya algo que contar)
- **B)** Ideal mensual
- **C)** Ideal semanal / por evento
- **D)** Sin compromiso público de ritmo

---

## H. Alcance y lanzamiento del MVP

### 29. Definición de “MVP listo para mostrar”

- **A)** Mapa + 1 corte + 1 escenario + C/B básico
- **B)** Paquete completo de vistas (aunque con pocos datos)
- **C)** B + al menos recomendaciones con focos reales
- **D)** Demo interna primero; público cuando haya 3+ escenarios

### 30. ¿Landing / marketing aparte?

- **A)** No; la app es la landing
- **B)** Página `/` narrativa y `/explorar` la app
- **C)** Solo README + app; sin marketing
- **D)** `/` informe del último corte; explorar es secundario

### 31. Dominio / nombre público

- **A)** Subdominio Vercel por ahora
- **B)** Dominio propio desde el MVP (comprar cuando toque)
- **C)** Decidir después del primer deploy
- **D)** Ya tienes dominio en mente (indícalo al responder)

### 32. Analítica de uso

- **A)** Ninguna al inicio
- **B)** Privacidad-first (Plausible/Umami o similar)
- **C)** Vercel Analytics
- **D)** B + C

### 33. Feedback de visitantes

- **A)** Ninguno en MVP
- **B)** Link a formulario / Typeform
- **C)** Comentarios por escenario (moderados)
- **D)** B ahora; C después

---

## I. Narrativa y contenido

### 34. Copy del problema (fórmula pública)

- **A)** Enfocada en horas diarias perdidas (ida+vuelta)
- **B)** Enfocada en desigualdad por zona / periferia
- **C)** A + B en equilibrio
- **D)** Neutra: “diagnóstico de demoras en la red”, sin claim fuerte

### 35. ¿Hay “persona” o firma del autor visible?

- **A)** Sí, proyecto personal firmado
- **B)** Marca del producto sin persona
- **C)** “Laboratorio independiente” sin nombre personal
- **D)** A en about; B en la app

### 36. Disclaimer legal / no-oficial

- **A)** Banner discreto permanente
- **B)** Solo en pie y en metodología
- **C)** Modal la primera visita
- **D)** B + mención en cada score C/B

---

## J. Técnico / operación (producto)

### 37. Dónde corre el ETL pesado al inicio

- **A)** Solo en tu máquina (local)
- **B)** Local + scripts documentados en repo
- **C)** Job en un VPS/worker barato desde el MVP
- **D)** B ahora; C cuando duela

### 38. OpenTripPlanner (multimodal serio)

- **A)** Fuera del MVP; OSRM/batch basta
- **B)** Meta del MVP si se puede
- **C)** Fase 2 inmediata post-MVP
- **D)** Solo cuando haya partner/infra

### 39. Tests / calidad de datos antes de publicar un corte

- **A)** Checklist manual en admin
- **B)** Validaciones automáticas mínimas (esquema Zod + cobertura)
- **C)** B + no publicar si fallan
- **D)** Informal al inicio

### 40. Código abierto

- **A)** Repo público desde el inicio
- **B)** Público el front; privado ETL/datos sensibles
- **C)** Privado hasta tener MVP usable
- **D)** Público con licencia clara + datos aparte

---

## K. Cierre de fase ideas → diseño

### 41. Después de este cuestionario

- **A)** Congelar decisiones y escribir Sección 1 de diseño (visión)
- **B)** Congelar y armar wireframes / mapa de pantallas
- **C)** Congelar y empezar scaffold Next.js
- **D)** A → B → C en ese orden

### 42. Nivel de detalle del doc de diseño

- **A)** Corto (flujos + pantallas + estados)
- **B)** Medio (+ componentes + tokens)
- **C)** Largo (casi especificación)
- **D)** Lo mínimo para empezar a codear

---

## Respuestas (inferidas)

```
1A, 2B, 3A, 4A, 5D,
6A, 7D, 8C, 9D, 10C,
11B, 12D, 13C, 14C, 15D,
16D, 17D, 18D,
19D, 20C,
21D, 22D, 23D, 24D,
25C, 26D, 27C, 28A,
29C, 30A, 31C, 32B, 33D,
34C, 35D, 36D,
37D, 38C, 39C, 40C,
41D, 42B
```

### Principio transversal (UI)

> Por defecto: mapa limpio + un hallazgo + controles mínimos.  
> Todo lo demás (capas, paneles, split, tablas, descargas) es **opt-in** (chips, interruptor técnico, toggles).  
> Completo en capacidad; sobrio en la primera vista.

### Justificación breve por bloque

| #   | →   | Por qué                                                                         |
| --- | --- | ------------------------------------------------------------------------------- |
| 1   | A   | El mapa es el producto; un hallazgo orienta sin portada ni panel denso al abrir |
| 2   | B   | Marca clara + subtítulo de propósito (laboratorio de movilidad)                 |
| 3   | A   | Legible de día, sobrio, evita “dashboard oscuro” genérico                       |
| 4   | A   | Expresiva sin caer en editorial periódico                                       |
| 5   | D   | Light por defecto; satélite solo si el usuario lo pide (técnico)                |
| 6   | A   | Métrica estrella ya cerrada; se puede apagar                                    |
| 7   | D   | Temas simples + detalle de capas en técnico = sin overload                      |
| 8   | C   | Popup corto / panel denso solo en técnico                                       |
| 9   | D   | Toggle rápido por defecto; split opt-in técnico                                 |
| 10  | C   | Minutos entendibles + color; no tablas crudas al ciudadano                      |
| 11  | B   | 3–5 bien hechos > 10 vacíos; el catálogo ya escala a más                        |
| 12  | D   | Barras (eficiencia/cobertura/equidad) + costo + veredicto escaneable            |
| 13  | C   | Ciudadano: orden de magnitud; técnico: rango COP                                |
| 14  | C   | Top 3 narrado (ciudadano); el detalle focos→tipos→ranking debajo / técnico      |
| 15  | D   | Visibles en catálogo, fuera del ranking “mejores formas”                        |
| 16  | D   | Timeline en desktop; lista en móvil (responsive ya cerrado)                     |
| 17  | D   | Viajar en el tiempo + poder comparar con vigente                                |
| 18  | D   | Título editorial del autor + badge Vigente                                      |
| 19  | D   | Máxima profundidad técnica: meta ETL + descarga                                 |
| 20  | C   | Recuerda preferencia y permite link compartible `?vista=tecnica`                |
| 21  | D   | Admin completo: publicar + pipeline + dibujar                                   |
| 22  | D   | Dibujar, click en vías y archivo: máxima flexibilidad de autoría                |
| 23  | D   | Solo tú ahora; whitelist cuando haga falta                                      |
| 24  | D   | Borrador + publish explícito + preview (calidad)                                |
| 25  | C   | Honestidad visible: badge + leyenda compacta                                    |
| 26  | D   | Proxy etiquetado + “sin dato” donde no hay nada                                 |
| 27  | C   | Fuentes accesibles; tooltips densos en técnico                                  |
| 28  | A   | Bajo demanda (ya cerrado); sin promesa pública de ritmo                         |
| 29  | C   | Listo = vistas completas + focos/reco con datos reales                          |
| 30  | A   | La app es la landing (coherente con 1A)                                         |
| 31  | C   | Vercel primero; dominio propio cuando el MVP exista                             |
| 32  | B   | Analítica privacy-first, sin pesadez                                            |
| 33  | D   | Formulario ahora; comentarios moderados después                                 |
| 34  | C   | Horas perdidas + desigualdad (ambos ya documentados)                            |
| 35  | D   | Marca en la app; firma personal en About (emprendimiento)                       |
| 36  | D   | Pie + mención en C/B; sin banner permanente que distraiga                       |
| 37  | D   | Local+docs ahora; worker cuando duela                                           |
| 38  | C   | OTP en fase 2 (coherente con arquitectura)                                      |
| 39  | C   | Validaciones auto que bloquean publicar basura                                  |
| 40  | C   | Privado hasta MVP usable; luego abrir                                           |
| 41  | D   | Visión → wireframes → scaffold                                                  |
| 42  | B   | Diseño medio: suficiente para construir sin especificación infinita             |
