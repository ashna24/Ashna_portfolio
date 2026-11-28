"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { useUI } from "@/store/ui";

/**
 * A small canvas that only exists while it is on screen. This keeps the number of live WebGL
 * contexts low and stops rendering for things nobody can see. Renders nothing without WebGL.
 */
export default function LazyCanvas({
  children,
  className = "",
  camera = { position: [0, 0, 7], fov: 40 },
  label,
}: {
  children: React.ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const webgl = useUI((s) => s.webgl);
  const reduced = useUI((s) => s.reducedMotion);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { rootMargin: "160px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {webgl && seen && (
        <Canvas flat dpr={[1, 1.5]} camera={camera} gl={{ antialias: true }} frameloop={reduced ? "demand" : visible ? "always" : "never"}>
          <Environment resolution={128} frames={1}>
            <Lightformer form="rect" intensity={2.2} position={[2, 5, 6]} scale={[12, 6, 1]} color="#ffffff" />
            <Lightformer form="rect" intensity={1.2} position={[-6, 1, 3]} scale={[4, 8, 1]} color="#dff0ff" />
            <Lightformer form="ring" intensity={1} position={[0, 0, -6]} scale={9} color="#ffffff" />
          </Environment>
          <ambientLight intensity={0.7} />
          <directionalLight position={[3, 5, 6]} intensity={1} />
          {children}
        </Canvas>
      )}
    </div>
  );
}
