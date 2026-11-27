import type { Corte, Escenario } from "@/lib/schemas";
import { CorteSchema, parseEscenarioDoc, parseIdList } from "@/lib/schemas";

export type TramosGeoJSON = GeoJSON.FeatureCollection;

export type LoadedEscenario = {
  escenario: Escenario;
  tramos: TramosGeoJSON;
};

async function readJson(url: string): Promise<unknown | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function loadCorteLocal(): Promise<{
  corte: Corte;
  tramos: TramosGeoJSON;
}> {
  const [meta, tramos] = await Promise.all([
    readJson("/data/corte_piloto/corte.meta.json"),
    readJson("/data/corte_piloto/tramos.geojson"),
  ]);
  if (meta == null || tramos == null) {
    throw new Error("No se pudo cargar el corte piloto local");
  }
  const parsed = CorteSchema.safeParse(meta);
  if (!parsed.success) {
    throw new Error(
      "Metadatos del corte piloto local inválidos: " +
        parsed.error.issues.map((i) => i.message).join("; "),
    );
  }
  if (
    typeof tramos !== "object" ||
    tramos === null ||
    (tramos as { type?: string }).type !== "FeatureCollection"
  ) {
    throw new Error("GeoJSON de tramos del corte piloto inválido");
  }
  return { corte: parsed.data, tramos: tramos as TramosGeoJSON };
}

/** @deprecated use loadEscenariosLocal — kept for single-escenario callers */
export async function loadEscenarioLocal(): Promise<LoadedEscenario> {
  const list = await loadEscenariosLocal();
  const first = list[0];
  if (!first) throw new Error("No hay escenarios locales");
  return first;
}

export async function loadEscenariosLocal(): Promise<LoadedEscenario[]> {
  const indexRaw = await readJson("/data/escenarios/index.json");
  if (indexRaw != null) {
    const ids = parseIdList(indexRaw);
    const out: LoadedEscenario[] = [];
    for (const id of ids) {
      const loaded = await loadOneEscenarioLocal(id);
      if (loaded) out.push(loaded);
    }
    if (out.length) return out;
  }
  // Legacy single piloto path
  const [meta, tramos] = await Promise.all([
    readJson("/data/escenario_piloto/escenario.meta.json"),
    readJson("/data/escenario_piloto/tramos_escenario.geojson"),
  ]);
  if (meta == null || tramos == null) {
    throw new Error("No se pudo cargar el escenario piloto local");
  }
  const escenario = parseEscenarioDoc(meta);
  if (!escenario) {
    throw new Error("Metadatos del escenario piloto local inválidos");
  }
  if (
    typeof tramos !== "object" ||
    tramos === null ||
    (tramos as { type?: string }).type !== "FeatureCollection"
  ) {
    throw new Error("GeoJSON del escenario piloto inválido");
  }
  return [{ escenario, tramos: tramos as TramosGeoJSON }];
}

async function loadOneEscenarioLocal(
  id: string,
): Promise<LoadedEscenario | null> {
  const base = `/data/escenarios/${id}`;
  const meta = await readJson(`${base}/escenario.meta.json`);
  if (meta == null) return null;
  const escenario = parseEscenarioDoc(meta);
  if (!escenario) {
    console.warn(`[loadCorte] Escenario local inválido, se omite: ${id}`);
    return null;
  }
  const tramosRaw = await readJson(`${base}/tramos_escenario.geojson`);
  if (tramosRaw != null && isFeatureCollection(tramosRaw)) {
    return { escenario, tramos: tramosRaw };
  }
  // Reuse piloto geo if sibling missing
  const fallback = await readJson(
    "/data/escenario_piloto/tramos_escenario.geojson",
  );
  if (fallback != null && isFeatureCollection(fallback)) {
    return { escenario, tramos: fallback };
  }
  return null;
}

function isFeatureCollection(data: unknown): data is TramosGeoJSON {
  return (
    typeof data === "object" &&
    data !== null &&
    (data as { type?: string }).type === "FeatureCollection" &&
    Array.isArray((data as { features?: unknown }).features)
  );
}
