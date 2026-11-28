"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useState } from "react";
import TunnelShell from "@/three/objects/tunnel/TunnelShell";
import TunnelFlow from "@/three/objects/tunnel/TunnelFlow";
import Checkpoints from "@/three/objects/tunnel/Checkpoints";
import CameraRig from "@/three/objects/tunnel/CameraRig";
import { useUI } from "@/store/ui";

/** Second canvas: the data tunnel. Mounted only once the visitor scrolls near it. */
export default function TunnelCanvas() {
  const reduced = useUI((s) => s.reducedMotion);
  const on = useUI((s) => s.tunnelOn);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 760);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <Canvas
      className="!absolute inset-0"
      style={{ opacity: "var(--tun-op, 0)" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      flat
      dpr={mobile ? [1, 1.4] : [1, 1.6]}
      camera={{ position: [0, 0, 5], fov: 62, near: 0.1, far: 140 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      frameloop={on ? "always" : "never"}
    >
      <color attach="background" args={["#eef3f9"]} />
      <fog attach="fog" args={["#eef3f9", 10, 80]} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[2, 5, 6]} scale={[12, 6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.3} position={[-6, 1, 3]} scale={[4, 8, 1]} color="#dff0ff" />
        <Lightformer form="rect" intensity={0.8} position={[5, -3, 4]} scale={[6, 3, 1]} color="#b9d9ed" />
        <Lightformer form="ring" intensity={1.1} position={[0, 0, -6]} scale={9} color="#ffffff" />
      </Environment>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 6]} intensity={1.0} />
      <CameraRig reduced={reduced} />
      <TunnelShell mobile={mobile} />
      <TunnelFlow mobile={mobile} />
      <Checkpoints />
    </Canvas>
  );
}
