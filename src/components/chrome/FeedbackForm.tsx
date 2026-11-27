"use client";

import { FormEvent, useId, useState } from "react";

const FEEDBACK_MAIL = "fravelzfv@gmail.com";

export function FeedbackForm() {
  const nombreId = useId();
  const mensajeId = useId();
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const texto = mensaje.trim();
    if (!texto) return;
    const subject = encodeURIComponent("Comentarios Minutos Bogotá");
    const body = encodeURIComponent(
      `Nombre: ${nombre.trim() || "(anónimo)"}\n\n${texto}`,
    );
    window.location.href = `mailto:${FEEDBACK_MAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-4 max-w-lg space-y-3"
      id="feedback"
      aria-describedby={sent ? "feedback-status" : undefined}
    >
      <h2 className="text-lg font-semibold text-stone-900">Comentarios</h2>
      <p className="text-sm text-stone-600">
        Cuéntanos qué falta o qué no cuadra. Al enviar se abre tu cliente de
        correo con el mensaje listo.
      </p>
      <div className="block text-sm">
        <label htmlFor={nombreId} className="text-stone-800">
          Nombre <span className="text-stone-500">(opcional)</span>
        </label>
        <input
          id={nombreId}
          name="nombre"
          autoComplete="name"
          className="mt-1 w-full rounded border border-stone-300 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          value={nombre}
          onChange={(e) => {
            setNombre(e.target.value);
            if (sent) setSent(false);
          }}
        />
      </div>
      <div className="block text-sm">
        <label htmlFor={mensajeId} className="text-stone-800">
          Mensaje
        </label>
        <textarea
          id={mensajeId}
          name="mensaje"
          className="mt-1 w-full rounded border border-stone-300 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          rows={4}
          required
          value={mensaje}
          aria-required="true"
          onChange={(e) => {
            setMensaje(e.target.value);
            if (sent) setSent(false);
          }}
        />
      </div>
      <button
        type="submit"
        className="rounded bg-teal-800 px-4 py-2 text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
      >
        Abrir correo para enviar
      </button>
      {sent ? (
        <p
          id="feedback-status"
          role="status"
          aria-live="polite"
          className="text-sm text-stone-500"
        >
          Si no se abrió el correo, escribe a{" "}
          <a
            className="text-teal-800 underline"
            href={`mailto:${FEEDBACK_MAIL}`}
          >
            {FEEDBACK_MAIL}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
