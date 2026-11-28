import { create } from "zustand";

interface UIState {
  /** null until detected on the client */
  webgl: boolean | null;
  reducedMotion: boolean;
  introDone: boolean;
  heroVisible: boolean;
  /** index of the checkpoint the camera is currently paused at, or -1 */
  activeCp: number;
  /** tunnel canvas should be mounted (user is near it) */
  tunnelNear: boolean;
  /** tunnel canvas is visible and should render */
  tunnelOn: boolean;
  setWebgl: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  setIntroDone: (v: boolean) => void;
  setHeroVisible: (v: boolean) => void;
  setActiveCp: (v: number) => void;
  setTunnelNear: (v: boolean) => void;
  setTunnelOn: (v: boolean) => void;
}

export const useUI = create<UIState>((set) => ({
  webgl: null,
  reducedMotion: false,
  introDone: false,
  heroVisible: true,
  activeCp: -1,
  tunnelNear: false,
  tunnelOn: false,
  setWebgl: (webgl) => set({ webgl }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setIntroDone: (introDone) => set({ introDone }),
  setHeroVisible: (heroVisible) => set({ heroVisible }),
  setActiveCp: (activeCp) => set({ activeCp }),
  setTunnelNear: (tunnelNear) => set({ tunnelNear }),
  setTunnelOn: (tunnelOn) => set({ tunnelOn }),
}));

/**
 * Mutable values read every frame by the 3D scene. Kept outside React state so animating
 * them never triggers a re-render.
 */
export const sceneState = {
  /** 0 → 1: how much of the neural network has formed (intro animation) */
  build: 0,
  /** 0 → 1: 0 = centred during intro, 1 = settled on the right of the hero */
  layout: 0,
  /** 0 → 1: scroll progress through the tunnel section */
  scroll: 0,
  /** current camera position along the tunnel path (0 → 1) */
  camU: 0,
};
