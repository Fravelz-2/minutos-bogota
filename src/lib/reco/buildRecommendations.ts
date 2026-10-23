import { TIPOS_ESCENARIO_MALO, type Escenario } from "@/lib/schemas";
import type { TramosGeoJSON } from "@/lib/data/loadCorte";

export type Foco = {
  name: string;
  tramos: number;
  demoraRatioMax: number;
  tiposSugeridos: string[];
};

export type Recommendation = {
  rank: number;
  escenario: Escenario;
  narrativa: string;
  focosRelacionados: string[];
};

const TIPO_POR_FOCO: Record<string, string[]> = {
  default: ["carril_pref", "tm_troncal", "ciclovia"],
  radial: ["carril_pref", "tm_troncal", "metro_elev"],
  ladera: ["tm_cable", "ciclovia", "estacion_inter"],
};

function tiposParaNombre(name: string): string[] {
  const n = name.toLowerCase();
  if (n.includes("norte") || n.includes("sur") || n.includes("autopista")) {
    return TIPO_POR_FOCO.radial;
  }
  if (n.includes("cerro") || n.includes("ladera") || n.includes("cable")) {
    return TIPO_POR_FOCO.ladera;
  }
  return TIPO_POR_FOCO.default;
}

function safeRatio(value: unknown): number {
  const ratio = Number(value);
  return Number.isFinite(ratio) && ratio >= 0 ? ratio : 0;
}

export function detectFocos(tramos: TramosGeoJSON, limit = 5): Foco[] {
  const byName = new Map<string, { count: number; maxRatio: number }>();
  for (const f of tramos.features) {
    const p = (f.properties ?? {}) as Record<string, unknown>;
    if (p.semaforo !== "rojo") continue;
    const name = String(p.name || "Tramo sin nombre");
    const ratio = safeRatio(p.demora_ratio);
    const cur = byName.get(name) ?? { count: 0, maxRatio: 0 };
    cur.count += 1;
    cur.maxRatio = Math.max(cur.maxRatio, ratio);
    byName.set(name, cur);
  }
  return [...byName.entries()]
    .map(([name, v]) => ({
      name,
      tramos: v.count,
      demoraRatioMax: v.maxRatio,
      tiposSugeridos: tiposParaNombre(name),
    }))
    .sort((a, b) => b.demoraRatioMax - a.demoraRatioMax || b.tramos - a.tramos)
    .slice(0, limit);
}

export function buildRecommendations(
  escenarios: Escenario[],
  focos: Foco[],
  topN = 3,
): Recommendation[] {
  const buenos = escenarios.filter(
    (e) =>
      e.estado === "publicado" &&
      !TIPOS_ESCENARIO_MALO.has(e.tipo) &&
      Number.isFinite(e.resultados.valeLaPena),
  );
  const ranked = [...buenos].sort(
    (a, b) => b.resultados.valeLaPena - a.resultados.valeLaPena,
  );
  return ranked.slice(0, topN).map((escenario, i) => {
    const focosRelacionados = focos
      .filter((f) => f.tiposSugeridos.includes(escenario.tipo))
      .map((f) => f.name)
      .slice(0, 2);
    const veredicto =
      escenario.resultados.veredicto === "vale"
        ? "vale la pena explorar"
        : escenario.resultados.veredicto === "dudoso"
          ? "es dudoso pero útil como referencia"
          : "no destaca en el score, pero ilustra el corredor";
    const focosTxt =
      focosRelacionados.length > 0
        ? ` Atiende focos en ${focosRelacionados.join(" y ")}.`
        : focos[0]
          ? ` Responde a congestión alta cerca de ${focos[0].name}.`
          : " Sin focos de demora roja detectados en el corte.";
    return {
      rank: i + 1,
      escenario,
      narrativa: `${escenario.nombre} ${veredicto}.${focosTxt}`,
      focosRelacionados,
    };
  });
}
