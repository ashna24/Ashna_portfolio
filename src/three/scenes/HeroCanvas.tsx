"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useState } from "react";
import NeuralSphere from "@/three/objects/NeuralSphere";
import { useUI } from "@/store/ui";

/**
 * The single, persistent WebGL canvas. Later stages (tunnel, chambers, core) will be
 * added here as additional scenes controlled by the same scene state.
 */
export default function HeroCanvas() {
  const reduced = useUI((s) => s.reducedMotion);
  const heroVisible = useUI((s) => s.heroVisible);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 760);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <Canvas
      className="!fixed inset-0"
      style={{ opacity: heroVisible ? "var(--hero-op, 1)" : 0, transition: "opacity .6s ease", pointerEvents: "none" }}
      // events are read from the page so the sphere reacts even though DOM sits above it
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      flat
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 0, 13], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      frameloop={heroVisible ? (reduced ? "demand" : "always") : "never"}
    >
      {/* procedural studio lighting: no HDR downloads */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[2, 5, 6]} scale={[12, 6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.3} position={[-6, 1, 3]} scale={[4, 8, 1]} color="#dff0ff" />
        <Lightformer form="rect" intensity={0.8} position={[5, -3, 4]} scale={[6, 3, 1]} color="#b9d9ed" />
        <Lightformer form="ring" intensity={1.1} position={[0, 0, -6]} scale={9} color="#ffffff" />
      </Environment>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 6]} intensity={1.2} />
      <NeuralSphere count={mobile ? 26 : 36} particles={mobile ? 90 : 220} reduced={reduced} />
    </Canvas>
  );
}
