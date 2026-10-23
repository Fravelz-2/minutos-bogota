"use client";

type Props = {
  message: string | null;
  errors: string[];
  busy?: boolean;
  onSaveLocal: () => void;
  onPreview: () => void;
  onPublishCorte?: () => void;
  onPublishEscenario?: () => void;
  canPublish: boolean;
};

export function PublishActions({
  message,
  errors,
  busy = false,
  onSaveLocal,
  onPreview,
  onPublishCorte,
  onPublishEscenario,
  canPublish,
}: Props) {
  const publishBlocked = !canPublish || errors.length > 0 || busy;
  return (
    <div className="mt-6 space-y-3">
      {errors.length > 0 ? (
        <div
          className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800"
          role="alert"
        >
          <p className="font-medium">No se puede publicar:</p>
          <ul className="mt-1 list-disc pl-5">
            {errors.map((e, i) => (
              <li key={`${i}-${e}`}>{e}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onSaveLocal}
          disabled={busy}
          className="rounded border border-stone-300 px-4 py-2 text-sm disabled:opacity-40"
        >
          Guardar borrador local
        </button>
        <button
          type="button"
          onClick={onPreview}
          disabled={busy}
          className="rounded border border-teal-700 px-4 py-2 text-sm text-teal-800 disabled:opacity-40"
        >
          Ver preview
        </button>
        {onPublishCorte ? (
          <button
            type="button"
            onClick={onPublishCorte}
            disabled={publishBlocked}
            className="rounded bg-teal-800 px-4 py-2 text-sm text-white disabled:opacity-40"
          >
            {busy ? "Publicando…" : "Publicar corte"}
          </button>
        ) : null}
        {onPublishEscenario ? (
          <button
            type="button"
            onClick={onPublishEscenario}
            disabled={publishBlocked}
            className="rounded bg-stone-800 px-4 py-2 text-sm text-white disabled:opacity-40"
          >
            {busy ? "Publicando…" : "Publicar escenario"}
          </button>
        ) : null}
      </div>
      {message ? (
        <p className="text-sm text-stone-600" role="status">
          {message}
        </p>
      ) : null}
      <p className="text-xs text-stone-500">
        Checklist: Zod OK · hallazgo/título · path Storage · (opcional) GeoJSON subido.
        Al marcar vigente se desmarca el vigente anterior.
      </p>
    </div>
  );
}
