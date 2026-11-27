import {
  collection,
  getDocs,
  limit,
  query,
  where,
  type DocumentData,
} from "firebase/firestore";
import { getDownloadURL, ref } from "firebase/storage";
import { getFirebase, isFirebaseConfigured } from "@/lib/firebase/client";
import {
  parseCorteDoc,
  parseEscenarioDoc,
  parseIdList,
  type Corte,
} from "@/lib/schemas";
import {
  loadCorteLocal,
  loadEscenariosLocal,
  type LoadedEscenario,
  type TramosGeoJSON,
} from "@/lib/data/loadCorte";

export type PublishedBundle = {
  corte: Corte;
  tramos: TramosGeoJSON;
  escenarios: LoadedEscenario[];
  source: "firebase" | "local";
  history: Corte[];
};

function serializeTimestamps(data: DocumentData): Record<string, unknown> {
  const out: Record<string, unknown> = { ...data };
  for (const [k, v] of Object.entries(out)) {
    if (
      v &&
      typeof v === "object" &&
      "toDate" in v &&
      typeof (v as { toDate: () => Date }).toDate === "function"
    ) {
      out[k] = (v as { toDate: () => Date }).toDate().toISOString();
    }
  }
  return out;
}

function isFeatureCollection(data: unknown): data is TramosGeoJSON {
  return (
    typeof data === "object" &&
    data !== null &&
    (data as { type?: string }).type === "FeatureCollection" &&
    Array.isArray((data as { features?: unknown }).features)
  );
}

async function fetchStorageJson(path: string): Promise<unknown> {
  const fb = getFirebase();
  if (!fb) throw new Error("Firebase no configurado");
  const url = await getDownloadURL(ref(fb.storage, path));
  const res = await fetch(url);
  if (!res.ok) throw new Error(`No se pudo descargar ${path}`);
  try {
    return await res.json();
  } catch {
    throw new Error(`JSON inválido en Storage: ${path}`);
  }
}

async function loadFromFirebase(): Promise<PublishedBundle> {
  const fb = getFirebase();
  if (!fb) throw new Error("Firebase no configurado");

  const vigenteQ = query(
    collection(fb.db, "cortes"),
    where("estado", "==", "publicado"),
    where("vigente", "==", true),
    limit(1),
  );
  const vigenteSnap = await getDocs(vigenteQ);
  if (vigenteSnap.empty) {
    throw new Error("No hay corte vigente publicado en Firestore");
  }
  const vigenteDoc = vigenteSnap.docs[0]!;
  const corte = parseCorteDoc({
    ...serializeTimestamps(vigenteDoc.data()),
    id: vigenteDoc.id,
  });
  if (!corte) {
    throw new Error(
      `Corte vigente (${vigenteDoc.id}) tiene metadatos inválidos en Firestore`,
    );
  }

  const tramosPath = corte.tramosPath || `cortes/${corte.id}/tramos.geojson`;
  const tramosRaw = await fetchStorageJson(tramosPath);
  if (!isFeatureCollection(tramosRaw)) {
    throw new Error(`GeoJSON de tramos inválido en ${tramosPath}`);
  }
  const tramos = tramosRaw;

  const escQ = query(
    collection(fb.db, "escenarios"),
    where("estado", "==", "publicado"),
    where("baselineCorteId", "==", corte.id),
  );
  const escSnap = await getDocs(escQ);
  const escenarios: LoadedEscenario[] = [];
  for (const d of escSnap.docs) {
    const escenario = parseEscenarioDoc({
      ...serializeTimestamps(d.data()),
      id: d.id,
    });
    if (!escenario) {
      console.warn(`[loadPublished] Escenario inválido, se omite: ${d.id}`);
      continue;
    }
    const path =
      escenario.resultadosPath?.replace(
        /resultados\.json$/,
        "tramos_escenario.geojson",
      ) || `escenarios/${d.id}/tramos_escenario.geojson`;
    let escTramos: TramosGeoJSON;
    try {
      const raw = await fetchStorageJson(path);
      if (!isFeatureCollection(raw)) throw new Error("no FC");
      escTramos = raw;
    } catch {
      // Fallback: resultados.json con tramos embebidos, o reutilizar corte
      const alt = `escenarios/${d.id}/resultados.json`;
      try {
        const raw = (await fetchStorageJson(alt)) as { tramos?: unknown };
        escTramos =
          raw.tramos && isFeatureCollection(raw.tramos) ? raw.tramos : tramos;
      } catch {
        escTramos = tramos;
      }
    }
    escenarios.push({ escenario, tramos: escTramos });
  }

  const histQ = query(
    collection(fb.db, "cortes"),
    where("estado", "==", "publicado"),
  );
  const histSnap = await getDocs(histQ);
  const history = histSnap.docs
    .map((d) =>
      parseCorteDoc({
        ...serializeTimestamps(d.data()),
        id: d.id,
      }),
    )
    .filter((c): c is Corte => c != null)
    .filter((c) => c.destacado || c.vigente)
    .sort((a, b) => Number(b.vigente) - Number(a.vigente));

  return { corte, tramos, escenarios, source: "firebase", history };
}

export async function loadPublished(): Promise<PublishedBundle> {
  if (isFirebaseConfigured()) {
    try {
      return await loadFromFirebase();
    } catch (err) {
      console.warn("[loadPublished] Firebase falló, usando local:", err);
    }
  }
  return loadPublishedLocal();
}

export async function loadPublishedLocal(): Promise<PublishedBundle> {
  const [{ corte, tramos }, escenarios, history] = await Promise.all([
    loadCorteLocal(),
    loadEscenariosLocal(),
    loadHistoryLocal(),
  ]);
  return { corte, tramos, escenarios, source: "local", history };
}

export async function loadCorteByIdLocal(
  corteId: string,
): Promise<{ corte: Corte; tramos: TramosGeoJSON }> {
  if (corteId === "corte_piloto_an_100_170" || !corteId) {
    return loadCorteLocal();
  }
  const base = `/data/cortes/${corteId}`;
  try {
    const [metaRes, tramosRes] = await Promise.all([
      fetch(`${base}/corte.meta.json`),
      fetch(`${base}/tramos.geojson`),
    ]);
    if (!metaRes.ok || !tramosRes.ok) {
      return loadCorteLocal();
    }
    const corte = parseCorteDoc(await metaRes.json());
    const tramosRaw = await tramosRes.json();
    if (!corte || !isFeatureCollection(tramosRaw)) {
      console.warn(
        `[loadPublished] Corte local inválido: ${corteId}, usando piloto`,
      );
      return loadCorteLocal();
    }
    return { corte, tramos: tramosRaw };
  } catch {
    return loadCorteLocal();
  }
}

async function loadHistoryLocal(): Promise<Corte[]> {
  try {
    const res = await fetch("/data/cortes/index.json");
    if (!res.ok) {
      const { corte } = await loadCorteLocal();
      return [corte];
    }
    const ids = parseIdList(await res.json());
    const cortes: Corte[] = [];
    for (const id of ids) {
      const path =
        id === "corte_piloto_an_100_170"
          ? "/data/corte_piloto/corte.meta.json"
          : `/data/cortes/${id}/corte.meta.json`;
      const r = await fetch(path);
      if (!r.ok) continue;
      try {
        const parsed = parseCorteDoc(await r.json());
        if (parsed) cortes.push(parsed);
        else console.warn(`[loadPublished] Historial: corte inválido ${id}`);
      } catch {
        console.warn(`[loadPublished] Historial: no se pudo leer ${id}`);
      }
    }
    if (!cortes.length) {
      const { corte } = await loadCorteLocal();
      return [corte];
    }
    return cortes.sort((a, b) => Number(b.vigente) - Number(a.vigente));
  } catch {
    const { corte } = await loadCorteLocal();
    return [corte];
  }
}
