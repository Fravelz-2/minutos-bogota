"use client";

import { useEffect } from "react";
import { useUiStore } from "@/store/ui-store";

const LS_KEY = "mb_vista_tecnica";

const chipBase =
  "rounded-full px-3 py-1.5 font-medium shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800";

export function VistaTecnicaToggle() {
  const vistaTecnica = useUiStore((s) => s.vistaTecnica);
  const setVistaTecnica = useUiStore((s) => s.setVistaTecnica);
  const sateliteOn = useUiStore((s) => s.sateliteOn);
  const setSateliteOn = useUiStore((s) => s.setSateliteOn);
  const splitCompare = useUiStore((s) => s.splitCompare);
  const setSplitCompare = useUiStore((s) => s.setSplitCompare);
  const comparar = useUiStore((s) => s.compararEscenario);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("vista") === "tecnica") {
      setVistaTecnica(true);
      return;
    }
    const ls = window.localStorage.getItem(LS_KEY);
    if (ls === "1") setVistaTecnica(true);
  }, [setVistaTecnica]);

  function toggle() {
    const next = !vistaTecnica;
    setVistaTecnica(next);
    window.localStorage.setItem(LS_KEY, next ? "1" : "0");
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("vista", "tecnica");
    else url.searchParams.delete("vista");
    window.history.replaceState({}, "", url.toString());
  }

  return (
    <div
      className="pointer-events-auto flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Controles de vista técnica"
    >
      <button
        type="button"
        aria-pressed={vistaTecnica}
        aria-expanded={vistaTecnica}
        onClick={toggle}
        className={`${chipBase} text-sm ${
          vistaTecnica
            ? "bg-stone-800 text-white"
            : "bg-white/95 text-stone-700"
        }`}
      >
        Vista técnica
      </button>
      {vistaTecnica ? (
        <>
          <button
            type="button"
            aria-pressed={sateliteOn}
            onClick={() => setSateliteOn(!sateliteOn)}
            className={`${chipBase} text-xs ${
              sateliteOn
                ? "bg-stone-700 text-white"
                : "bg-white/95 text-stone-700"
            }`}
          >
            Satélite
          </button>
          {comparar ? (
            <button
              type="button"
              aria-pressed={splitCompare}
              aria-label="Vista dividida del mapa para comparar"
              onClick={() => setSplitCompare(!splitCompare)}
              className={`${chipBase} text-xs ${
                splitCompare
                  ? "bg-amber-800 text-white"
                  : "bg-white/95 text-stone-700"
              }`}
            >
              Vista dividida
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
