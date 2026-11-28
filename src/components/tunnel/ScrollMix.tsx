"use client";

import { useEffect } from "react";
import { checkpoints } from "@/data/checkpoints";
import { sceneState, useUI } from "@/store/ui";

const clamp = (x: number) => Math.min(1, Math.max(0, x));

/**
 * Watches the page scroll and (1) crossfades the hero canvas into the tunnel canvas through CSS
 * variables, (2) publishes tunnel progress for the 3D camera, (3) tells the UI which checkpoint is active.
 */
export default function ScrollMix() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let lastCp = -2, lastOn = false, lastNear = false;

    const update = () => {
      raf = 0;
      const el = document.getElementById("tunnel");
      if (!el) return;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const enter = clamp((vh - r.top) / (vh * 0.8));
      const exit = clamp((r.bottom - vh * 0.3) / (vh * 0.7));
      const op = Math.min(enter, exit);
      root.style.setProperty("--tun-op", op.toFixed(3));
      root.style.setProperty("--hero-op", (1 - clamp(enter * 1.2)).toFixed(3));

      const range = Math.max(1, el.offsetHeight - vh);
      const s = clamp(-r.top / range);
      sceneState.scroll = s;

      let cp = -1;
      if (op > 0.5) {
        checkpoints.forEach((c, i) => {
          if (Math.abs(s - c.scroll) < 0.04) cp = i;
        });
      }
      const st = useUI.getState();
      if (cp !== lastCp) { lastCp = cp; st.setActiveCp(cp); }
      const on = op > 0.01;
      if (on !== lastOn) { lastOn = on; st.setTunnelOn(on); }
      // once near, the tunnel canvas stays mounted (it pauses itself when hidden); remounting mid-scroll is avoided
      const near = lastNear || (r.top < vh * 2 && r.bottom > -vh);
      if (near !== lastNear) { lastNear = near; st.setTunnelNear(near); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
