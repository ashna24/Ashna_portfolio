"use client";

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { checkpoints } from "@/data/checkpoints";
import { getPlacements } from "./placements";
import { scrollToCheckpoint } from "@/lib/scroll";
import { rng } from "@/lib/rng";
import { sceneState, useUI } from "@/store/ui";

const CY = new THREE.Color("#55b9de");

/** Glass shell + inner glow core shared by every checkpoint object. */
function Glow({ hot, size = 0.5 }: { hot: boolean; size?: number }) {
  const m = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((_, dt) => {
    if (!m.current) return;
    const target = hot ? 1.1 : 0.45;
    m.current.emissiveIntensity += (target - m.current.emissiveIntensity) * Math.min(1, dt * 6);
  });
  return (
    <mesh>
      <icosahedronGeometry args={[size, 2]} />
      <meshStandardMaterial ref={m} color="#ffffff" emissive={CY} emissiveIntensity={0.45} roughness={0.2} />
    </mesh>
  );
}

function Shell({ r, hot }: { r: number; hot: boolean }) {
  return (
    <mesh scale={hot ? 1.06 : 1}>
      <icosahedronGeometry args={[r, 1]} />
      <meshPhysicalMaterial color="#ffffff" transparent opacity={0.28} roughness={0.05} clearcoat={1} envMapIntensity={1.6} depthWrite={false} />
    </mesh>
  );
}

function Lattice({ hot }: { hot: boolean }) {
  const sats = useMemo(() => {
    const r = rng(77);
    return Array.from({ length: 4 }, (_, i) => ({ a: (i / 4) * Math.PI * 2 + r(), y: (r() - 0.5) * 0.8, d: 0.9 + r() * 0.3 }));
  }, []);
  return (
    <group>
      <Glow hot={hot} size={0.3} />
      <mesh>
        <octahedronGeometry args={[0.8, 0]} />
        <meshBasicMaterial color="#55b9de" wireframe transparent opacity={0.6} />
      </mesh>
      {sats.map((s, i) => (
        <mesh key={i} position={[Math.cos(s.a) * s.d, s.y, Math.sin(s.a) * s.d]}>
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.1} clearcoat={1} emissive={CY} emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function NodeNet({ hot }: { hot: boolean }) {
  const pts = useMemo(() => {
    const r = rng(91);
    return Array.from({ length: 9 }, () => new THREE.Vector3((r() - 0.5) * 1.5, (r() - 0.5) * 1.5, (r() - 0.5) * 1.5));
  }, []);
  const lines = useMemo(() => {
    const p: number[] = [];
    pts.forEach((a, i) => pts.forEach((b, j) => { if (j > i && a.distanceTo(b) < 1.15) p.push(a.x, a.y, a.z, b.x, b.y, b.z); }));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    return g;
  }, [pts]);
  return (
    <group>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#3aa6d4" transparent opacity={hot ? 0.9 : 0.55} />
      </lineSegments>
      {pts.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive={CY} emissiveIntensity={hot ? 1 : 0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Timeline({ hot }: { hot: boolean }) {
  const pts: [number, number, number][] = [[-0.9, -0.35, 0], [0, 0.35, 0.1], [0.9, -0.2, 0]];
  return (
    <group>
      {pts.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial color="#ffffff" emissive={CY} emissiveIntensity={hot ? 0.9 : 0.4} roughness={0.2} />
        </mesh>
      ))}
      <mesh position={[0, 0.05, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.95, 0.018, 8, 64, Math.PI]} />
        <meshBasicMaterial color="#55b9de" />
      </mesh>
    </group>
  );
}

function Core({ hot }: { hot: boolean }) {
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => { if (ring.current) ring.current.rotation.z += dt * 0.4; });
  return (
    <group scale={1.5}>
      <Glow hot={true} size={0.5} />
      <mesh ref={ring}>
        <torusGeometry args={[0.85, 0.02, 8, 80]} />
        <meshBasicMaterial color={hot ? "#55b9de" : "#8fcbe6"} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.1, 0.014, 8, 80]} />
        <meshBasicMaterial color="#b9d9ed" />
      </mesh>
    </group>
  );
}

/** The five objects the camera pauses at. Hover to highlight, click to travel there. */
export default function Checkpoints() {
  const places = useMemo(() => getPlacements(), []);
  const [hover, setHover] = useState(-1);
  const activeCp = useUI((s) => s.activeCp);
  const groups = useRef<(THREE.Group | null)[]>([]);
  const labels = useRef<(HTMLDivElement | null)[]>([]);

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    groups.current.forEach((g, i) => {
      if (!g) return;
      g.rotation.y = t * 0.2 + i;
      g.position.y = Math.sin(t * 0.8 + i) * 0.08;
    });
    // labels live in a separate React root (drei Html), so fade them from here
    labels.current.forEach((el, i) => {
      if (el) el.style.opacity = String(Math.max(0, 1 - Math.abs(sceneState.scroll - checkpoints[i].scroll) / 0.12));
    });
  });

  return (
    <group>
      {checkpoints.map((c, i) => {
        const hot = hover === i || activeCp === i;
        const p = places[i];
        return (
          <group key={c.id} position={p.pos}>
            <group
              ref={(g) => { groups.current[i] = g; }}
              onPointerOver={(e) => { e.stopPropagation(); setHover(i); document.body.style.cursor = "pointer"; }}
              onPointerOut={() => { setHover((h) => (h === i ? -1 : h)); document.body.style.cursor = ""; }}
              onClick={(e) => {
                const el = e.nativeEvent?.target as HTMLElement | null;
                if (el?.closest?.("button, a, [data-ui]")) return;
                e.stopPropagation();
                scrollToCheckpoint(i);
              }}
            >
              {i === 0 && (<><Glow hot={hot} size={0.45} /><Shell r={0.85} hot={hot} /></>)}
              {i === 1 && <Lattice hot={hot} />}
              {i === 2 && <NodeNet hot={hot} />}
              {i === 3 && <Timeline hot={hot} />}
              {i === 4 && <Core hot={hot} />}
              {/* generous invisible hit area */}
              <mesh visible={false}>
                <sphereGeometry args={[1.3, 8, 8]} />
              </mesh>
            </group>
            <Html center position={[0, 1.7, 0]} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
              <div ref={(el) => { labels.current[i] = el; }} className="node-label" style={{ opacity: 0 }}>
                {c.number} · {c.title}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
