import { z } from "zod";

export const SemaforoSchema = z.enum(["verde", "amarillo", "rojo", "sin_dato"]);
export const ConfianzaSchema = z.enum(["alta", "media", "baja", "estimado"]);
export const EstadoPublicacionSchema = z.enum(["borrador", "publicado"]);
export const VeredictoSchema = z.enum(["vale", "dudoso", "no"]);

/** Tipos de escenario considerados “malos” (fuera del ranking de recomendaciones). */
export const TIPOS_ESCENARIO_MALO = new Set(["via_tapada", "restriccion"]);

const requiredString = (label: string) =>
  z.string().min(1, { error: `${label}: requerido` });

export const TramoPropertiesSchema = z.object({
  tramo_id: requiredString("tramo_id"),
  name: requiredString("name"),
  highway: z.string().optional().default("unclassified"),
  length_m: z.number().nonnegative(),
  t_ref_s: z.number().nonnegative(),
  t_obs_s: z.number().nonnegative(),
  demora_s: z.number().nonnegative(),
  demora_ratio: z.number().nonnegative(),
  semaforo: SemaforoSchema,
  confianza: ConfianzaSchema,
  fuente: requiredString("fuente"),
});

export type TramoProperties = z.infer<typeof TramoPropertiesSchema>;

export const FuenteSchema = z.object({
  nombre: requiredString("fuentes.nombre"),
  url: z.string().optional(),
  nota: z.string().optional(),
});

export const BboxSchema = z
  .object({
    west: z.number(),
    south: z.number(),
    east: z.number(),
    north: z.number(),
  })
  .refine((b) => b.west < b.east && b.south < b.north, {
    error: "bbox inválido: west < east y south < north",
  });

export const CorteSchema = z.object({
  id: z.string().optional(),
  titulo: requiredString("titulo"),
  hallazgo: requiredString("hallazgo"),
  fechaPublicacion: z.string().nullable().optional(),
  estado: EstadoPublicacionSchema,
  vigente: z.boolean(),
  destacado: z.boolean().default(false),
  capaDestacada: z.string().default("congestion"),
  bbox: BboxSchema,
  corredor: requiredString("corredor"),
  tramosPath: requiredString("tramosPath"),
  fuentes: z.array(FuenteSchema).default([]),
  resumen: z
    .object({
      tramos: z.number(),
      demoraRatioP95: z.number(),
      demoraMaxMin: z.number(),
    })
    .optional(),
});

export type Corte = z.infer<typeof CorteSchema>;

export const EscenarioResultadosSchema = z.object({
  deltaDemoraTotalMin: z.number(),
  eficienciaN: z.number(),
  coberturaN: z.number(),
  equidadN: z.number(),
  valeLaPena: z.number(),
  veredicto: VeredictoSchema,
  lengthBeneficiadaM: z.number(),
});

export const EscenarioSchema = z
  .object({
    id: z.string().optional(),
    tipo: requiredString("tipo"),
    nombre: requiredString("nombre"),
    descripcion: z.string(),
    baselineCorteId: requiredString("baselineCorteId"),
    estado: EstadoPublicacionSchema,
    geometriaPath: z.string().optional(),
    resultadosPath: z.string().optional(),
    costoCapexMin: z.number().nonnegative({
      error: "costoCapexMin: debe ser un número ≥ 0",
    }),
    costoCapexMax: z.number().nonnegative({
      error: "costoCapexMax: debe ser un número ≥ 0",
    }),
    moneda: z.literal("COP").default("COP"),
    fuenteCosto: z.string(),
    supuestos: z.string(),
    equidadBonus: z.boolean().default(false),
    confianza: ConfianzaSchema,
    resultados: EscenarioResultadosSchema,
  })
  .refine((e) => e.costoCapexMax >= e.costoCapexMin, {
    error: "costoCapexMax: debe ser ≥ costoCapexMin",
    path: ["costoCapexMax"],
  });

export type Escenario = z.infer<typeof EscenarioSchema>;

/** Formatea issues de Zod para UI admin (español, sin duplicados). */
export function formatZodIssues(
  issues: { path: PropertyKey[]; message: string }[],
): string[] {
  return [
    ...new Set(
      issues.map((issue) => {
        const path = issue.path
          .filter((p) => typeof p === "string" || typeof p === "number")
          .join(".");
        const msg = issue.message;
        if (!path) return msg;
        if (msg.startsWith(`${path}:`) || msg.startsWith(`${path} `))
          return msg;
        return `${path}: ${msg}`;
      }),
    ),
  ];
}

export function parseCorteDoc(data: unknown): Corte | null {
  const r = CorteSchema.safeParse(data);
  return r.success ? r.data : null;
}

export function parseEscenarioDoc(data: unknown): Escenario | null {
  const r = EscenarioSchema.safeParse(data);
  return r.success ? r.data : null;
}

/** Lista de IDs desde index.json local; ignora entradas inválidas. */
export function parseIdList(data: unknown): string[] {
  if (!Array.isArray(data)) return [];
  return data.filter(
    (x): x is string => typeof x === "string" && x.trim().length > 0,
  );
}
