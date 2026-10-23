"use client";

import { FormEvent } from "react";

type Props = {
  email: string;
  password: string;
  authError: string | null;
  busy?: boolean;
  onEmail: (v: string) => void;
  onPassword: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
};

export function AdminLogin({
  email,
  password,
  authError,
  busy = false,
  onEmail,
  onPassword,
  onSubmit,
}: Props) {
  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-semibold">Admin — iniciar sesión</h1>
      <form onSubmit={onSubmit} className="mt-4 space-y-3" noValidate>
        <label className="block text-sm">
          Email
          <input
            className="mt-1 w-full rounded border px-3 py-2"
            type="email"
            name="email"
            autoComplete="username"
            placeholder="Email"
            value={email}
            onChange={(e) => onEmail(e.target.value)}
            required
            disabled={busy}
          />
        </label>
        <label className="block text-sm">
          Contraseña
          <input
            className="mt-1 w-full rounded border px-3 py-2"
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => onPassword(e.target.value)}
            required
            disabled={busy}
          />
        </label>
        {authError ? (
          <p className="text-sm text-red-600" role="alert">
            {authError}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={busy}
          className="rounded bg-teal-800 px-4 py-2 text-white disabled:opacity-50"
        >
          {busy ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}
