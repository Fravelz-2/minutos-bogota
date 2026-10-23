/** Colores y etiquetas del semáforo de demora (compartidos capa / leyenda / popup). */

export const SEMAFORO_COLORS = {
  verde: "#16a34a",
  amarillo: "#ca8a04",
  rojo: "#dc2626",
  sin_dato: "#a8a29e",
  fallback: "#78716c",
} as const;

export const SEMAFORO_LABELS: Record<string, string> = {
  verde: "leve",
  amarillo: "media",
  rojo: "alta",
  sin_dato: "sin dato",
};
