"use client";

import { useMemo, useRef } from "react";
import type { MutableRefObject } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import LazyCanvas from "./LazyCanvas";
import { rng } from "@/lib/rng";
import { skillGroups } from "@/data/skills";

const CY = new THREE.Color("#55b9de");
const glass = { color: "#ffffff", roughness: 0.08, clearcoat: 1, envMapIntensity: 1.6 } as const;

/** Places a scene relative to the visible area: fx/fy are fractions of the viewport, size is the fraction of its height the scene should fill. */
function Anchor({ fx = 0, fy = 0, size = 0.6, natural = 4, children }: { fx?: number; fy?: number; size?: number; natural?: number; children: React.ReactNode }) {
  const { viewport } = useThree();
  const wide = viewport.aspect > 1.1;
  const s = (viewport.height * size) / natural;
  return (
    <group position={[wide ? viewport.width * fx : 0, viewport.height * fy, 0]} scale={s}>
      {children}
    </group>
  );
}

/* ---------- About: a glass node that leans toward the cursor ---------- */
function Orb() {
  const g = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const beads = useMemo(() => {
    const r = rng(8);
    return Array.from({ length: 14 }, () => ({ a: r() * 6.28, y: (r() - 0.5) * 1.6, d: 1.5 + r() * 0.5, s: 0.05 + r() * 0.07 }));
  }, []);
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    if (g.current) {
      g.current.rotation.y += (s.pointer.x * 0.8 + t * 0.15 - g.current.rotation.y) * Math.min(1, dt * 2);
      g.current.rotation.x += (-s.pointer.y * 0.4 - g.current.rotation.x) * Math.min(1, dt * 2);
    }
    if (ring.current) ring.current.rotation.z = t * 0.3;
  });
  return (
    <group ref={g}>
      <mesh>
        <icosahedronGeometry args={[0.55, 3]} />
        <meshStandardMaterial color="#fff" emissive={CY} emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshPhysicalMaterial {...glass} transparent opacity={0.3} depthWrite={false} />
      </mesh>
      <mesh ref={ring} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[1.5, 0.012, 8, 96]} />
        <meshBasicMaterial color="#55b9de" />
      </mesh>
      {beads.map((b, i) => (
        <mesh key={i} position={[Math.cos(b.a) * b.d, b.y, Math.sin(b.a) * b.d]}>
          <sphereGeometry args={[b.s, 12, 12]} />
          <meshStandardMaterial color="#fff" emissive={CY} emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}
export const AboutScene = () => (
  <LazyCanvas className="h-full w-full" camera={{ position: [0, 0, 8], fov: 40 }}>
    <Anchor fx={0.3} fy={0} size={0.7} natural={3.6}><Orb /></Anchor>
  </LazyCanvas>
);

/* ---------- Contact: the glowing core at the end of the tunnel ---------- */
function CoreScene() {
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const parts = useMemo(() => {
    const r = rng(4);
    return Array.from({ length: 70 }, () => ({ a: r() * 6.28, d: 1.4 + r() * 2.2, y: (r() - 0.5) * 1.6, s: 0.03 + r() * 0.04 }));
  }, []);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    rings.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.z = t * (0.2 + i * 0.1) * (i % 2 ? -1 : 1);
      m.scale.setScalar(1 + Math.sin(t * 0.9 + i) * 0.03);
    });
  });
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.7, 3]} />
        <meshStandardMaterial color="#fff" emissive={CY} emissiveIntensity={0.7} roughness={0.2} />
      </mesh>
      {[1.1, 1.6, 2.2].map((r, i) => (
        <mesh key={r} ref={(m) => { rings.current[i] = m; }} rotation={[1.1 + i * 0.3, 0.2 * i, 0]}>
          <torusGeometry args={[r, 0.012, 8, 120]} />
          <meshBasicMaterial color={i === 1 ? "#55b9de" : "#a9cfe5"} />
        </mesh>
      ))}
      {parts.map((p, i) => (
        <mesh key={i} position={[Math.cos(p.a) * p.d, p.y, Math.sin(p.a) * p.d * 0.5]}>
          <sphereGeometry args={[p.s, 8, 8]} />
          <meshBasicMaterial color="#55b9de" transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  );
}
export const ContactScene = () => (
  <LazyCanvas className="h-full w-full" camera={{ position: [0, 0, 8], fov: 40 }}>
    <Anchor fx={0} fy={0.12} size={0.85} natural={4.6}><CoreScene /></Anchor>
  </LazyCanvas>
);

/* ---------- Skills: constellation; hovering a chip lights its node ---------- */
function Constellation({ active }: { active: MutableRefObject<string | null> }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    const r = rng(15);
    const G = skillGroups.length;
    const out: { name: string; group: number; p: THREE.Vector3; c: THREE.Vector3 }[] = [];
    skillGroups.forEach((g, gi) => {
      const y = 1 - (gi / (G - 1)) * 2, rad = Math.sqrt(1 - y * y), th = gi * 2.4;
      const c = new THREE.Vector3(Math.cos(th) * rad, y * 0.8, Math.sin(th) * rad).multiplyScalar(2.5);
      g.skills.forEach((s) => {
        const p = c.clone().add(new THREE.Vector3((r() - 0.5) * 1.5, (r() - 0.5) * 1.5, (r() - 0.5) * 1.5));
        out.push({ name: s.name, group: gi, p, c });
      });
    });
    return out;
  }, []);
  const lines = useMemo(() => {
    const pos: number[] = [];
    nodes.forEach((n) => pos.push(n.c.x, n.c.y, n.c.z, n.p.x, n.p.y, n.p.z));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, [nodes]);
  const centres = useMemo(() => skillGroups.map((_, gi) => nodes.find((n) => n.group === gi)!.c), [nodes]);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((s, dt) => {
    if (group.current) group.current.rotation.y += dt * (active.current ? 0.03 : 0.12);
    meshes.current.forEach((m, i) => {
      if (!m) return;
      const on = active.current === nodes[i].name;
      const target = on ? 2.6 : 1;
      m.scale.setScalar(m.scale.x + (target - m.scale.x) * Math.min(1, dt * 8));
      (m.material as THREE.MeshStandardMaterial).emissiveIntensity = on ? 1.2 : 0.35;
    });
    void s;
  });
  return (
    <group ref={group}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#3aa6d4" transparent opacity={0.35} />
      </lineSegments>
      {centres.map((c, i) => (
        <mesh key={i} position={c}>
          <icosahedronGeometry args={[0.2, 1]} />
          <meshPhysicalMaterial {...glass} emissive={CY} emissiveIntensity={0.3} />
        </mesh>
      ))}
      {nodes.map((n, i) => (
        <mesh key={n.name} position={n.p} ref={(m) => { meshes.current[i] = m; }}>
          <sphereGeometry args={[0.09, 14, 14]} />
          <meshStandardMaterial color="#fff" emissive={CY} emissiveIntensity={0.35} />
        </mesh>
      ))}
    </group>
  );
}
export const SkillsScene = ({ active }: { active: MutableRefObject<string | null> }) => (
  <LazyCanvas className="h-full w-full" camera={{ position: [0, 0, 8], fov: 40 }}>
    <Anchor fx={0} fy={0} size={1.25} natural={7}><Constellation active={active} /></Anchor>
  </LazyCanvas>
);

/* ---------- Experience: a spine of nodes; the one in view glows ---------- */
function Spine({ active, count }: { active: MutableRefObject<number>; count: number }) {
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const pulse = useRef<THREE.Mesh>(null);
  const pts = useMemo(() => Array.from({ length: count }, (_, i) => new THREE.Vector3(Math.sin(i * 1.3) * 0.7, 1.6 - (i * 3.2) / Math.max(1, count - 1), 0)), [count]);
  const line = useMemo(() => new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(60)), [pts]);
  const y = useRef(0);
  useFrame((s, dt) => {
    meshes.current.forEach((m, i) => {
      if (!m) return;
      const on = active.current === i;
      m.scale.setScalar(m.scale.x + ((on ? 1.7 : 1) - m.scale.x) * Math.min(1, dt * 8));
      (m.material as THREE.MeshStandardMaterial).emissiveIntensity = on ? 1.1 : 0.3;
    });
    const target = pts[Math.min(active.current, count - 1)];
    y.current += (target.y - y.current) * Math.min(1, dt * 4);
    if (pulse.current) {
      pulse.current.position.set(target.x, y.current, 0.1);
      pulse.current.rotation.z = s.clock.elapsedTime;
    }
  });
  return (
    <group>
      <line>
        <primitive object={line} attach="geometry" />
        <lineBasicMaterial color="#3aa6d4" />
      </line>
      {pts.map((p, i) => (
        <mesh key={i} position={p} ref={(m) => { meshes.current[i] = m; }}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color="#fff" emissive={CY} emissiveIntensity={0.3} roughness={0.2} />
        </mesh>
      ))}
      <mesh ref={pulse}>
        <torusGeometry args={[0.42, 0.015, 8, 48]} />
        <meshBasicMaterial color="#55b9de" />
      </mesh>
    </group>
  );
}
export const ExperienceScene = ({ active, count }: { active: MutableRefObject<number>; count: number }) => (
  <LazyCanvas className="h-full w-full" camera={{ position: [0, 0, 8], fov: 40 }}>
    <Anchor fx={0.3} fy={0} size={0.75} natural={3.8}><Spine active={active} count={count} /></Anchor>
  </LazyCanvas>
);

export { Anchor };
