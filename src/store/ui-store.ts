import { create } from "zustand";

type UiState = {
  congestionOn: boolean;
  escenarioId: string | null;
  compararEscenario: boolean;
  vistaTecnica: boolean;
  bottomPanelOpen: boolean;
  recoOpen: boolean;
  sateliteOn: boolean;
  splitCompare: boolean;
  selectedCorteId: string | null;
  compareWithVigente: boolean;
  setCongestionOn: (v: boolean) => void;
  setEscenarioId: (id: string | null) => void;
  setCompararEscenario: (v: boolean) => void;
  setVistaTecnica: (v: boolean) => void;
  setBottomPanelOpen: (v: boolean) => void;
  setRecoOpen: (v: boolean) => void;
  setSateliteOn: (v: boolean) => void;
  setSplitCompare: (v: boolean) => void;
  setSelectedCorteId: (id: string | null) => void;
  setCompareWithVigente: (v: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  congestionOn: true,
  escenarioId: null,
  compararEscenario: false,
  vistaTecnica: false,
  bottomPanelOpen: false,
  recoOpen: false,
  sateliteOn: false,
  splitCompare: false,
  selectedCorteId: null,
  compareWithVigente: false,
  setCongestionOn: (congestionOn) => set({ congestionOn }),
  setEscenarioId: (escenarioId) => set({ escenarioId }),
  setCompararEscenario: (compararEscenario) =>
    set(
      compararEscenario
        ? { compararEscenario }
        : { compararEscenario, splitCompare: false },
    ),
  setVistaTecnica: (vistaTecnica) =>
    set(
      vistaTecnica
        ? { vistaTecnica }
        : { vistaTecnica, sateliteOn: false, splitCompare: false },
    ),
  setBottomPanelOpen: (bottomPanelOpen) => set({ bottomPanelOpen }),
  setRecoOpen: (recoOpen) => set({ recoOpen }),
  setSateliteOn: (sateliteOn) => set({ sateliteOn }),
  setSplitCompare: (splitCompare) => set({ splitCompare }),
  setSelectedCorteId: (selectedCorteId) =>
    set((s) => ({
      selectedCorteId,
      compareWithVigente:
        selectedCorteId == null ? false : s.compareWithVigente,
    })),
  setCompareWithVigente: (compareWithVigente) => set({ compareWithVigente }),
}));
