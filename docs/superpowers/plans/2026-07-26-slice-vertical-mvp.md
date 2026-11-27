---
name: Slice vertical MVP
overview: "Slice vertical Minutos Bogotá con repo GitHub privado, deploy continuo en Vercel y /auto-commit al cerrar cada task: contratos → scaffold → Firebase → ETL corredor → mapa → escenario C/B → admin."
todos:
  - id: task-0-github
    content: "Task 0: Repo GitHub privado + remote + primer commit docs + enlace Vercel"
    status: completed
  - id: task-1-formulas
    content: "Task 1: Docs fórmulas v1 + contrato Firebase + plan en docs/superpowers/plans → /auto-commit"
    status: in_progress
  - id: task-2-scaffold
    content: "Task 2: Scaffold Next.js apps/web + Zod + Vitest → /auto-commit + push"
    status: pending
  - id: task-3-firebase
    content: "Task 3: Firebase Auth/Firestore/Storage + rules + cliente → /auto-commit + push"
    status: pending
  - id: task-4-etl-corridor
    content: "Task 4: ETL OSM → GeoJSON Autopista Norte + proxy demora → /auto-commit + push"
    status: pending
  - id: task-5-publish-corte
    content: "Task 5: Script publish corte a Firebase → /auto-commit + push"
    status: pending
  - id: task-6-map-ui
    content: "Task 6: Mapa público + capa demora + hallazgo + chips → /auto-commit + push"
    status: pending
  - id: task-7-tecnica
    content: "Task 7: Vista técnica stub + fuentes + URL/localStorage → /auto-commit + push"
    status: pending
  - id: task-8-scenario-etl
    content: "Task 8: Escenario carril_pref + scores C/B → /auto-commit + push"
    status: pending
  - id: task-9-scenario-ui
    content: "Task 9: UI comparador + panel C/B → /auto-commit + push"
    status: pending
  - id: task-10-admin
    content: "Task 10: /admin auth + publicar borrador/preview → /auto-commit + push"
    status: pending
  - id: task-11-deploy
    content: "Task 11: Disclaimer, README, vars Vercel, checklist listo → /auto-commit + push"
    status: pending
isProject: false
---

# Plan: Slice vertical Minutos Bogotá

> **Layout actual (post-reorg):** la web vive en la raíz del repo; ETL en `docs/etl/`; rules Firebase en `docs/firebase/`; Vercel Root Directory = `.`. Las rutas `apps/web/`, `etl/` y `firebase/` citadas abajo son históricas del plan original.

Usando **writing-plans**: plan de implementación ejecutable, anclado a lo ya cerrado en [`docs/ideas/01-contexto-inicial.md`](docs/ideas/01-contexto-inicial.md), [`docs/arquitectura/01-stack-recomendado.md`](docs/arquitectura/01-stack-recomendado.md) y [`docs/ideas/02-cuestionario-decisiones-pendientes.md`](docs/ideas/02-cuestionario-decisiones-pendientes.md).

**Goal:** Tener una web pública usable que muestre **un corredor real con demora etiquetada**, permita comparar **un escenario** vs baseline con **C/B v1**, y permita al autor **publicar** ese corte desde `/admin` (sin live, sin OTP).

**Architecture:** ETL offline produce GeoJSON + métricas → Firebase (Firestore metadatos, Storage archivos) → Next.js en Vercel solo lee y pinta (MapLibre + deck.gl). Nada de recálculo pesado en request.

**Tech stack:** Next.js (App Router) + TypeScript + Tailwind + MapLibre + react-map-gl + deck.gl + Zustand + Zod + Recharts + Firebase (Auth/Firestore/Storage) + Python/DuckDB (ETL local).

**Corredor piloto (decisión fija):** Autopista Norte, tramo aprox. Calle 100–Calle 170. Motivo: congestión legible, malla OSM manejable, primer demo creíble sin pedirle al ETL toda la región.

**Escenario piloto (decisión fija):** tipo `carril_pref` sobre ese tramo (bajo CAPEX, fácil de explicar). Baseline = corte publicado “realidad actual”.

```mermaid
flowchart LR
  ETL["ETL local Python"] --> Storage["Firebase Storage GeoJSON"]
  ETL --> FS["Firestore corte y escenario"]
  Admin["/admin Auth"] --> FS
  Admin --> Storage
  Web["Next publico"] --> FS
  Web --> Storage
  Web --> Map["MapLibre plus deck.gl"]
```

## Fuera de alcance de este plan

- Región 21 municipios completa, historial/timeline, motor de recomendaciones, modo técnico completo, dibujo geométrico avanzado, OSRM/OTP, dominio propio, hacer el repo público.
- Esos quedan como **Plan B (expansión MVP)** cuando el slice pase el criterio de listo.

## Criterio de listo (slice)

1. Visitante abre la URL de **Vercel** y ve mapa light + hallazgo breve + capa congestión del corredor (apagable).
2. Popup en tramo muestra minutos/semáforo + badge de confianza.
3. Puede activar el escenario piloto y ver toggle realidad ↔ escenario + panel C/B (3 barras + costo orden de magnitud + veredicto).
4. Autor con Firebase Auth publica/despublica desde `/admin` (borrador → publicado + preview).
5. Docs de fórmulas v1 y contrato de datos existen y el código las respeta.
6. Código en **GitHub privado**; producción en **Vercel** enlazada a `main`.

## Global constraints

- UI solo español; tono híbrido; interruptor “Vista técnica” puede ser stub (mostrar metadatos/fuentes) sin descargas aún.
- Sobrio por defecto: sin panel denso al cargar; chips/toggles opt-in.
- Toda capa estimada lleva `confianza` + badge; sin inventar Waze.
- **Repo GitHub: privado** durante todo este plan (no `gh repo edit --visibility public`).
- **Deploy: Vercel** (proyecto enlazado al repo privado; Root Directory = `.`).
- No secretos en repo (`.env.local`, service accounts, keys); solo `.env.example`.
- Tras cada Task: **`/auto-commit`** según skill `~/.cursor/skills/auto-commit/SKILL.md` (Conventional Commits en inglés, `git commit -F`, sin trailers Cursor, verificar `git log -1 --format=%B`).
- Tras cada `/auto-commit` de Tasks 0–11: **`git push -u origin HEAD`** (o `git push`) para que Vercel construya; no force-push a `main`.

## Protocolo /auto-commit (obligatorio por task)

Al terminar el trabajo de **cada** Task (0–11), el agente ejecuta el flujo auto-commit:

1. `git status` + `git diff` / `git diff --staged` + `git log -15 --oneline` en paralelo
2. Stage solo archivos relevantes (nunca `.env`, credenciales, `node_modules/`, `.next/`, PBF OSM crudos enormes si no van al repo)
3. Mensaje Conventional Commits en inglés vía `git commit -F` (archivo limpio)
4. Verificar cuerpo del commit; si hay trailer de Cursor y no está en remoto, amend `-F` sin trailer
5. `git push` al remoto privado
6. Responder en español qué se commitó

**Checkpoints de fase** (mismo protocolo; no omitir aunque la task ya hubiera commit intermedio):

| Fase         | Tras task | Mensaje tipo                                                |
| ------------ | --------- | ----------------------------------------------------------- |
| Infra        | 0         | `chore: private github and vercel bootstrap`                |
| Contratos    | 1         | `docs: formulas v1 and firebase data contract`              |
| Scaffold     | 2–3       | `chore(web): scaffold` / `feat(firebase): client and rules` |
| ETL          | 4–5       | `feat(etl): ...`                                            |
| Web pública  | 6–7       | `feat(web): ...`                                            |
| Escenario    | 8–9       | `feat(etl                                                   | web): ...` |
| Admin + prod | 10–11     | `feat(admin): ...` / `chore: production checklist`          |

---

## Fase -1 / Task 0 — GitHub privado + Vercel

### Task 0: Repo remoto privado y deploy pipeline

**Files / acciones:**

- Asegurar `.gitignore` (node_modules, .next, .env*, etl/data crudos, `*.pbf`, service accounts)
- Primer commit de lo existente en `docs/` + README si aún no hay commits
- `gh repo create minutos-bogota --private --source=. --remote=origin` (o nombre exacto del folder)
- En Vercel: importar el repo **privado**, framework Next, root directory `apps/web` (tras Task 2; en Task 0 dejar el proyecto creado o documentar que se conecta en Task 2)
- Variables Vercel se cargan en Tasks 3/11 (`NEXT_PUBLIC_FIREBASE_*`); nunca commit de secretos

- [ ] Repo GitHub **private** con `origin` configurado
- [ ] `main` como rama de producción
- [ ] `/auto-commit` del bootstrap + `git push`
- [ ] Proyecto Vercel enlazado (deploy puede fallar hasta existir `apps/web`; OK)

---

## Fase 0 — Contratos (antes de UI rica)

### Task 1: Fórmulas v1 + esquema de datos

**Files:**

- Create: `docs/requisitos/02-formulas-v1.md`
- Create: `docs/arquitectura/02-contrato-datos-firebase.md`
- Create: `docs/superpowers/plans/2026-07-26-slice-vertical-mvp.md` (copia ejecutable de este plan)

**Contenido obligatorio de fórmulas:**

- `t_ref_s`: tiempo de referencia por tramo (longitud / velocidad libre OSM por clase vial).
- `t_obs_s`: en v1 = `t_ref_s * factor_proxy` donde `factor_proxy` sale de ancla OMB (velocidad promedio ciudad/corredor si hay) o tabla por `highway` etiquetada **estimado**.
- `demora_s = max(0, t_obs_s - t_ref_s)`; `demora_ratio = t_obs_s / t_ref_s`.
- Semáforo ciudadano: verde `<1.25`, amarillo `1.25–1.75`, rojo `>1.75` (ajustable en doc).
- Score escenario vs baseline:
  - `eficiencia = clamp(Δdemora_total_min / costo_ref, …)`
  - `cobertura = viajes_o_poblacion_proxy_beneficiada` (v1: longitud_tramo * factor dens proxy o constante documentada)
  - `equidad = bonus si el tramo está en periferia/sur (v1: flag manual del autor en el escenario)`
  - `vale_la_pena = 0.4*eficiencia_n + 0.3*cobertura_n + 0.3*equidad_n` (normalizados 0–1); veredicto: `vale` ≥0.66, `dudoso` 0.33–0.66, `no` &lt;0.33
- Costos UI: ciudadano = orden de magnitud COP; técnico = min–max.

**Contenido contrato Firebase:**

- Colecciones: `cortes/{id}`, `escenarios/{id}`, `authors` (uid allowlist).
- Storage paths: `cortes/{id}/tramos.geojson`, `escenarios/{id}/geometria.geojson`.
- Campos mínimos alineados al catálogo en [`docs/planes/02-catalogo-intervenciones-v1.md`](docs/planes/02-catalogo-intervenciones-v1.md).
- Rules: lectura pública de `estado==publicado`; escritura solo uid autor.

- [ ] Escribir ambos docs sin placeholders numéricos ambiguos
- [ ] `/auto-commit` + `git push` (`docs: formulas v1 and firebase data contract`)

---

## Fase 1 — Scaffold app

### Task 2: Monorepo app Next.js + tooling

**Files:**

- Create: `apps/web/` (Next.js App Router TS + Tailwind)
- Create: `apps/web/.env.example`
- Create: `.gitignore`, actualizar [`README.md`](README.md)
- Create: `packages/schemas/` o `apps/web/src/lib/schemas/` con Zod (`Corte`, `Escenario`, `TramoProperties`)

**Estructura UI inicial:**

- `app/page.tsx` — shell mapa (placeholder)
- `app/admin/page.tsx` — gate auth placeholder
- `src/components/map/MapView.tsx`
- `src/store/ui-store.ts` (Zustand: capa on/off, escenarioId, vistaTecnica)

- [ ] `create-next-app` en `apps/web` con TS, Tailwind, App Router, ESLint
- [ ] Dependencias: `maplibre-gl`, `react-map-gl`, `@deck.gl/mapbox` o capa deck compatible, `zustand`, `zod`, `firebase`, `recharts`
- [ ] Schemas Zod + test unitario mínimo (Vitest) de parse de un tramo fixture
- [ ] Confirmar en Vercel: Root Directory = `apps/web`, install/build defaults Next
- [ ] `/auto-commit` + `git push` (`chore(web): scaffold Next app and schemas`)

### Task 3: Firebase proyecto + rules + cliente

**Files:**

- Create: `apps/web/src/lib/firebase/client.ts`
- Create: `firebase/firestore.rules`, `firebase/storage.rules`
- Create: `apps/web/src/lib/firebase/types.ts` (tipos TS = contrato)

- [ ] Crear proyecto Firebase (consola o MCP); Auth Email; Firestore; Storage
- [ ] Rules según contrato Task 1
- [ ] Cliente web lee env `NEXT_PUBLIC_FIREBASE_*`
- [ ] Cargar las mismas vars en Vercel (Production + Preview)
- [ ] Seed script o doc de cómo crear el uid autor en allowlist
- [ ] `/auto-commit` + `git push` (`feat(firebase): client and security rules`)

---

## Fase 2 — ETL corredor piloto

### Task 4: Pipeline local OSM → tramos GeoJSON

**Files:**

- Create: `etl/README.md`
- Create: `etl/pyproject.toml` o `requirements.txt`
- Create: `etl/scripts/01_download_osm_extract.py` (Geofabrik CO + recorte bbox Norte)
- Create: `etl/scripts/02_build_corridor_tramos.py`
- Create: `etl/scripts/03_attach_delay_proxy.py`
- Create: `etl/fixtures/expected_tramo_schema.json`
- Create: `etl/tests/test_delay_proxy.py`

**Bbox piloto fijo (aprox.):** lon `-74.08..-74.04`, lat `4.68..4.76` (Autopista Norte 100–170; ajustar en script con constante nombrada).

**Salida:** `etl/out/corte_piloto/tramos.geojson` con properties: `tramo_id`, `name`, `length_m`, `t_ref_s`, `t_obs_s`, `demora_s`, `demora_ratio`, `semaforo`, `confianza`, `fuente`.

- [ ] Tests del proxy demora (ratio y semáforo) en Python
- [ ] Generar GeoJSON real del corredor (aunque confianza=estimada)
- [ ] `/auto-commit` + `git push` (`feat(etl): Autopista Norte corridor delay proxy`)
  - No versionar PBF crudos; sí `etl/out/corte_piloto/tramos.geojson` si es razonable en tamaño, o documentar generación + fixture pequeño para CI

### Task 5: Publicar artefacto de corte a Firebase (CLI)

**Files:**

- Create: `etl/scripts/04_publish_corte.py` (o TS `scripts/publish-corte.ts` con Admin SDK)
- Create: `etl/out/corte_piloto/corte.meta.json`

- [ ] Sube GeoJSON a Storage; escribe doc Firestore `cortes/{id}` con `estado: publicado`, hallazgo breve, fecha, capa_destacada=`congestión`
- [ ] Dry-run local + publish real documentado en `etl/README.md`
- [ ] `/auto-commit` + `git push` (`feat(etl): publish pilot corte to Firebase`)

---

## Fase 3 — Web pública del corte

### Task 6: Mapa + capa congestión + hallazgo

**Files:**

- Modify: `apps/web/app/page.tsx`
- Create: `apps/web/src/components/map/DelayLayer.tsx`
- Create: `apps/web/src/components/chrome/HallazgoBanner.tsx`
- Create: `apps/web/src/components/chrome/LayerChips.tsx`
- Create: `apps/web/src/lib/data/loadCorte.ts`

**Comportamiento (cerrado UX):**

- Primera vista: mapa light full + hallazgo (“En Autopista Norte, tramos en rojo demoran hasta X vs flujo libre”) + chip congestión ON.
- Clic tramo → popup minutos + semáforo + badge confianza.
- Sin panel lateral al cargar.

- [ ] Leer corte publicado vigente desde Firestore + GeoJSON Storage
- [ ] Pintar demora con deck.gl/MapLibre según `demora_ratio`
- [ ] Chip para apagar capa
- [ ] `/auto-commit` + `git push` (`feat(web): public map with pilot delay layer`)
- [ ] Verificar preview/production en Vercel

### Task 7: Stub vista técnica + fuentes

**Files:**

- Create: `apps/web/src/components/chrome/VistaTecnicaToggle.tsx`
- Create: `apps/web/src/components/chrome/FuentesModal.tsx`

- [ ] Toggle visible; en técnico mostrar `t_ref/t_obs`, fuente, confianza
- [ ] Modal/pie Fuentes del corte
- [ ] Persistencia `localStorage` + query `?vista=tecnica`
- [ ] `/auto-commit` + `git push` (`feat(web): technical view toggle and sources`)

---

## Fase 4 — Escenario + C/B

### Task 8: ETL/resultado del escenario `carril_pref`

**Files:**

- Create: `etl/scripts/05_build_scenario_carril_pref.py`
- Create: `etl/out/escenario_piloto/resultados.json`

**Modelo v1 simple (documentado en fórmulas):** al activar carril preferencial, `factor_proxy` de tramos del corredor baja un % fijo documentado (ej. −15% demora en tramos tocados); no OSRM aún. Recalcular scores.

- [ ] Tests del Δ demora y `vale_la_pena`
- [ ] Publish escenario a Firestore/Storage ligado al `baseline_corte_id`
- [ ] `/auto-commit` + `git push` (`feat(etl): carril_pref pilot scenario`)

### Task 9: UI escenario + panel C/B

**Files:**

- Create: `apps/web/src/components/scenarios/ScenarioList.tsx`
- Create: `apps/web/src/components/scenarios/CompareToggle.tsx`
- Create: `apps/web/src/components/scenarios/CostBenefitPanel.tsx`
- Modify: store + `page.tsx`

- [ ] Lista con 1 escenario publicado
- [ ] Toggle realidad ↔ escenario (delta de color en mapa)
- [ ] Panel: 3 barras + costo orden magnitud + veredicto
- [ ] `/auto-commit` + `git push` (`feat(web): scenario compare and cost-benefit panel`)
- [ ] Verificar deploy Vercel

---

## Fase 5 — Admin mínimo

### Task 10: `/admin` login + publicar corte/escenario

**Files:**

- Create: `apps/web/app/admin/layout.tsx`, `login` flow
- Create: `apps/web/src/components/admin/CorteEditor.tsx` (metadatos: título, hallazgo, estado, destacar)
- Create: `apps/web/src/components/admin/PublishActions.tsx`

**Alcance admin en este plan:** CRUD metadatos + cambiar `borrador|publicado` + preview; **no** dibujar geometría ni disparar pipeline remoto (el ETL sigue local; admin registra/publica lo ya subido o sube GeoJSON file input).

- [ ] Auth email only allowlist
- [ ] Preview “cómo se ve público”
- [ ] `/auto-commit` + `git push` (`feat(admin): auth and corte publishing`)

### Task 11: Harden + producción Vercel

**Files:**

- Modify: README (cómo correr web + etl + env + GitHub privado + Vercel)
- Create: `apps/web/src/components/chrome/DisclaimerFooter.tsx`

- [ ] Disclaimer pie + mención en C/B
- [ ] Confirmar Production URL Vercel en verde; env Firebase completas
- [ ] Checklist manual del criterio de listo (incluye URL pública Vercel)
- [ ] `/auto-commit` + `git push` (`chore: production checklist and disclaimer`)
- [ ] Confirmar que el repo sigue **private** (`gh repo view --json isPrivate`)

---

## Orden de trabajo y handoff

Ejecutar Tasks **0 → 11** en serie. Tras cada task: **`/auto-commit` + `git push`**. Tras Task 6 ya hay demo en Vercel; tras 9 valor de producto; tras 10 flujo de autor.

Al confirmar este plan:

1. Guardar copia en `docs/superpowers/plans/2026-07-26-slice-vertical-mvp.md`
2. Ejecutar con **subagent-driven-development** (recomendado) o inline con checkpoints
3. Respetar protocolo `/auto-commit` + push privado + Vercel en cada task

## Plan B (no ahora)

Expansión post-slice: bbox región 21 municipios, más escenarios (3–5), recomendaciones top-3, historial, split mapa técnico, pipeline button, OSRM batch, OTP fase 2. El repo permanece privado salvo decisión explícita posterior.
