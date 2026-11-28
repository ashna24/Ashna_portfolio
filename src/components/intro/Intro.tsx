"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { sceneState, useUI } from "@/store/ui";
import { detectWebGL } from "@/lib/webgl";
import { personal } from "@/data/personal";

/**
 * Detects capabilities, then plays the short intro: the network forms into the sphere,
 * which then settles into the hero layout. Any key press or tap skips ahead.
 * There is nothing heavy to download (the 3D is generated in code), so there is no
 * fake progress bar: the animation itself is the loading moment.
 */
export default function Intro() {
  const introDone = useUI((s) => s.introDone);
  const setIntroDone = useUI((s) => s.setIntroDone);
  const setWebgl = useUI((s) => s.setWebgl);
  const setReducedMotion = useUI((s) => s.setReducedMotion);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = detectWebGL();
    setReducedMotion(reduced);
    setWebgl(gl);
    const root = document.documentElement;

    const finish = () => {
      sceneState.build = 1;
      sceneState.layout = 1;
      root.dataset.intro = "done";
      document.body.style.overflow = "";
      setIntroDone(true);
    };

    if (reduced || !gl) {
      finish();
      return;
    }

    sceneState.build = 0;
    sceneState.layout = 0;
    root.dataset.intro = "pending";
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({ onComplete: finish });
    tl.to(sceneState, { build: 1, duration: 2.6, ease: "power2.inOut" })
      .to(sceneState, { layout: 1, duration: 1.5, ease: "power3.inOut" }, "+=0.3")
      .call(
        () => {
          root.dataset.intro = "done";
          setIntroDone(true);
        },
        undefined,
        "-=0.9",
      );

    const skip = () => tl.timeScale(6);
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      tl.kill();
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      document.body.style.overflow = "";
    };
  }, [setIntroDone, setReducedMotion, setWebgl]);

  return (
    <div
      aria-hidden={introDone}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-center px-6 pb-[11svh] text-center transition-opacity duration-700"
      style={{ opacity: introDone ? 0 : 1, visibility: introDone ? "hidden" : "visible", transitionProperty: "opacity, visibility" }}
    >
      <p className="text-2xl font-semibold tracking-[0.42em] sm:text-3xl">{personal.name.toUpperCase()}</p>
      <p className="mt-3 text-[0.7rem] font-medium tracking-[0.3em] text-muted sm:text-xs">AI ENGINEERING | MACHINE LEARNING</p>
      <p className="breathe mt-7 text-sm text-muted">Initializing intelligence...</p>
    </div>
  );
}
