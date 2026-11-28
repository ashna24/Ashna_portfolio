"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { rng } from "@/lib/rng";
import { allSkillNames } from "@/data/skills";
import { sceneState } from "@/store/ui";
import { makeCoreTextures, makeDotTexture } from "@/three/materials/textures";

const CYAN = new THREE.Color("#55B9DE");
const SEG = 40; // segments per filament
const ALWAYS_GLOW = new Set([3, 11, 19, 27, 33]);

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const FIL_VERT = /* glsl */ `
          attribute float aT; attribute float aId;
          uniform float uBuild; uniform float uTime; uniform float uHover; uniform float uCount;
          varying float vA;
          void main(){
            float n = aId / uCount;
            float prog = clamp(uBuild * 1.7 - n * 0.7, 0.0, 1.0);
            float vis = step(aT, prog);
            float pulse = smoothstep(0.0, 1.0, 1.0 - abs(fract(uTime * 0.22 + n * 7.0) - aT) * 7.0);
            float hov = 1.0 - step(0.5, abs(aId - uHover));
            vA = vis * (0.30 + 0.25 * (1.0 - aT) + 0.55 * pulse + hov * 0.55);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`;
const FIL_FRAG = /* glsl */ `
          varying float vA;
          void main(){ gl_FragColor = vec4(0.25, 0.62, 0.82, clamp(vA, 0.0, 1.0)); }`;

interface Props {
  count: number;
  particles: number;
  reduced: boolean;
}

/**
 * Pearl neural sphere: a textured core, filaments that grow out to glossy beads,
 * pulses travelling along the filaments, and drifting particles.
 * Beads are labelled with technologies from data/skills.ts and light up on hover.
 */
export default function NeuralSphere({ count, particles, reduced }: Props) {
  const { viewport, size } = useThree();
  const wide = size.width > 900;

  const root = useRef<THREE.Group>(null);
  const spinner = useRef<THREE.Group>(null);
  const floor = useRef<THREE.Group>(null);
  const arcMat = useRef<THREE.LineBasicMaterial>(null);
  const pulses = useRef<THREE.InstancedMesh>(null);
  const hoverRef = useRef(-1);
  const [hovered, setHovered] = useState(-1);

  const dot = useMemo(() => makeDotTexture(), []);
  const { colourTex, bumpTex } = useMemo(() => makeCoreTextures(size.width < 760 ? 256 : 512), [size.width]);

  /* ---- network geometry (built once per bead count) ---- */
  const net = useMemo(() => {
    const rand = rng(7);
    const GOLD = Math.PI * (3 - Math.sqrt(5));
    const beads = Array.from({ length: count }, (_, i) => {
      const y = 1 - ((i + 0.5) / count) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = GOLD * i;
      const dir = new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r);
      const dist = 2.15 + rand() * 1.35;
      const size = 0.075 + Math.pow(rand(), 2) * 0.2;
      return { id: i, dir, dist, size, pos: dir.clone().multiplyScalar(dist) };
    });

    // filaments: core → bead (cubic curves), packed into one LineSegments geometry
    const fp: number[] = [], ft: number[] = [], fid: number[] = [];
    const pulsePts: Float32Array[] = [];
    beads.forEach((b) => {
      const tangent = b.dir.clone().cross(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5)).normalize();
      const bulge = 0.35 + rand() * 0.7;
      const start = b.dir.clone().multiplyScalar(1.12);
      const end = b.pos.clone().sub(b.dir.clone().multiplyScalar(b.size));
      const c1 = start.clone().add(b.dir.clone().multiplyScalar(b.dist * 0.35)).add(tangent.clone().multiplyScalar(bulge));
      const c2 = start.clone().add(b.dir.clone().multiplyScalar(b.dist * 0.7)).sub(tangent.clone().multiplyScalar(bulge * 0.6));
      const pts = new THREE.CubicBezierCurve3(start, c1, c2, end).getPoints(SEG);
      for (let s = 0; s < SEG; s++) {
        fp.push(pts[s].x, pts[s].y, pts[s].z, pts[s + 1].x, pts[s + 1].y, pts[s + 1].z);
        ft.push(s / SEG, (s + 1) / SEG);
        fid.push(b.id, b.id);
      }
      const flat = new Float32Array((SEG + 1) * 3);
      pts.forEach((p, i) => flat.set([p.x, p.y, p.z], i * 3));
      pulsePts.push(flat);
    });
    const filaments = new THREE.BufferGeometry();
    filaments.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3));
    filaments.setAttribute("aT", new THREE.Float32BufferAttribute(ft, 1));
    filaments.setAttribute("aId", new THREE.Float32BufferAttribute(fid, 1));

    // faint arcs linking each bead to its two nearest neighbours
    const seen = new Set<string>();
    const ap: number[] = [];
    beads.forEach((a) => {
      const near = beads
        .filter((o) => o.id !== a.id)
        .sort((p, q) => p.pos.distanceTo(a.pos) - q.pos.distanceTo(a.pos))
        .slice(0, 2);
      near.forEach((o) => {
        const key = a.id < o.id ? `${a.id}-${o.id}` : `${o.id}-${a.id}`;
        if (seen.has(key)) return;
        seen.add(key);
        const mid = a.pos.clone().add(o.pos).multiplyScalar(0.5);
        mid.setLength(mid.length() + 0.35);
        const pts = new THREE.QuadraticBezierCurve3(a.pos, mid, o.pos).getPoints(12);
        for (let s = 0; s < 12; s++) ap.push(pts[s].x, pts[s].y, pts[s].z, pts[s + 1].x, pts[s + 1].y, pts[s + 1].z);
      });
    });
    const arcs = new THREE.BufferGeometry();
    arcs.setAttribute("position", new THREE.Float32BufferAttribute(ap, 3));

    // sockets on the core where filaments attach
    const socketMats: THREE.Matrix4[] = [];
    const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 0, 1), m = new THREE.Matrix4();
    beads.forEach((b) => {
      q.setFromUnitVectors(up, b.dir);
      m.compose(b.dir.clone().multiplyScalar(1.15), q, new THREE.Vector3(1, 1, 1));
      socketMats.push(m.clone());
    });

    // labels: most beads carry a technology name from the skills data
    const labels = new Map<number, string>();
    let k = 0;
    beads.forEach((b) => {
      if (b.id % 3 !== 2 && k < allSkillNames.length) labels.set(b.id, allSkillNames[k++]);
    });

    // drifting particles in a shell around the sphere
    const pr = rng(21);
    const particlePos = new Float32Array(particles * 3);
    for (let i = 0; i < particles; i++) {
      const v = new THREE.Vector3(pr() - 0.5, pr() - 0.5, pr() - 0.5).normalize().multiplyScalar(2.6 + pr() * 3.4);
      particlePos.set([v.x, v.y, v.z], i * 3);
    }
    return { beads, filaments, pulsePts, arcs, socketMats, labels, particlePos };
  }, [count, particles]);

  /* ---- filament shader uniforms (material is declared in JSX and updated through a ref) ---- */
  const filRef = useRef<THREE.ShaderMaterial>(null);
  const filUniforms = useMemo(
    () => ({ uBuild: { value: 0 }, uTime: { value: 0 }, uHover: { value: -1 }, uCount: { value: count } }),
    [count],
  );

  useEffect(() => () => { document.body.style.cursor = ""; }, []);

  /* ---- animation ---- */
  const tmp = useMemo(() => new THREE.Object3D(), []);
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const { build, layout } = sceneState;
    const p = state.pointer;
    const scrollProg = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
    const L = smoothstep(0, 1, layout);

    // layout: centred during the intro, then to the right (desktop) or top (mobile)
    const homeX = wide ? viewport.width * 0.235 : 0;
    const homeY = wide ? 0 : viewport.height * 0.255;
    const introS = wide ? 0.82 : 0.6;
    const homeS = wide ? 0.97 : 0.6;
    const g = root.current!;
    g.position.x = THREE.MathUtils.lerp(0, homeX, L);
    g.position.y = THREE.MathUtils.lerp(wide ? 0.4 : viewport.height * 0.12, homeY, L) + scrollProg * 4.5;
    g.scale.setScalar(THREE.MathUtils.lerp(introS, homeS, L) * (1 - scrollProg * 0.35) * (0.6 + 0.4 * smoothstep(0, 0.35, build)));

    // slow spin + mouse response
    const sp = spinner.current!;
    if (!reduced) {
      sp.rotation.y += dt * 0.07;
      sp.rotation.x = THREE.MathUtils.damp(sp.rotation.x, -p.y * 0.22, 3, dt);
      sp.rotation.z = THREE.MathUtils.damp(sp.rotation.z, p.x * 0.06, 3, dt);
      state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, p.x * 0.55, 2.5, dt);
      state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, p.y * 0.35, 2.5, dt);
      state.camera.lookAt(0, 0, 0);
    }

    // filaments + arcs
    const fm = filRef.current;
    if (fm) {
      fm.uniforms.uBuild.value = build;
      fm.uniforms.uTime.value = reduced ? 0.4 : t;
      fm.uniforms.uHover.value = hoverRef.current;
    }
    if (arcMat.current) arcMat.current.opacity = 0.32 * smoothstep(0.55, 1, build);

    // pulses travelling along the filaments
    const pm = pulses.current;
    if (pm) {
      net.beads.forEach((b, i) => {
        const f = net.pulsePts[i];
        const u = reduced ? 0.5 : (t * 0.22 + (i / count) * 7) % 1;
        const idx = Math.min(SEG - 1, Math.floor(u * SEG));
        const w = u * SEG - idx;
        tmp.position.set(
          f[idx * 3] + (f[(idx + 1) * 3] - f[idx * 3]) * w,
          f[idx * 3 + 1] + (f[(idx + 1) * 3 + 1] - f[idx * 3 + 1]) * w,
          f[idx * 3 + 2] + (f[(idx + 1) * 3 + 2] - f[idx * 3 + 2]) * w,
        );
        const vis = smoothstep(0.75, 1, build);
        tmp.scale.setScalar((hoverRef.current === b.id ? 1.9 : 1) * 0.045 * vis);
        tmp.updateMatrix();
        pm.setMatrixAt(i, tmp.matrix);
      });
      pm.instanceMatrix.needsUpdate = true;
    }

    // floor rings
    if (floor.current) {
      floor.current.position.x = g.position.x;
      floor.current.position.y = g.position.y - 3.6 * g.scale.x;
      floor.current.scale.setScalar(g.scale.x);
      floor.current.visible = wide && scrollProg < 0.9;
    }
  });

  const onOver = (id: number) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hoverRef.current = id;
    setHovered(id);
    document.body.style.cursor = "pointer";
  };
  const onOut = () => {
    hoverRef.current = -1;
    setHovered(-1);
    document.body.style.cursor = "";
  };

  return (
    <>
      <group ref={root}>
        <group ref={spinner}>
          {/* pearl core */}
          <mesh>
            <sphereGeometry args={[1.15, 96, 64]} />
            <meshStandardMaterial map={colourTex} bumpMap={bumpTex} bumpScale={2.2} roughness={0.55} metalness={0.05} envMapIntensity={0.9} />
          </mesh>

          {/* attachment sockets */}
          <instancedMesh
            args={[undefined, undefined, count]}
            ref={(m) => {
              if (!m) return;
              net.socketMats.forEach((mat, i) => m.setMatrixAt(i, mat));
              m.instanceMatrix.needsUpdate = true;
            }}
          >
            <torusGeometry args={[0.075, 0.014, 10, 24]} />
            <meshStandardMaterial color="#cfd9e6" roughness={0.3} metalness={0.7} />
          </instancedMesh>

          {/* filaments */}
          <lineSegments geometry={net.filaments} frustumCulled={false}>
            <shaderMaterial ref={filRef} transparent depthWrite={false} uniforms={filUniforms} vertexShader={FIL_VERT} fragmentShader={FIL_FRAG} />
          </lineSegments>
          <lineSegments geometry={net.arcs} frustumCulled={false}>
            <lineBasicMaterial ref={arcMat} color="#8fbfe0" transparent opacity={0} depthWrite={false} />
          </lineSegments>

          {/* pulses */}
          <instancedMesh ref={pulses} args={[undefined, undefined, count]} frustumCulled={false}>
            <sphereGeometry args={[1, 10, 10]} />
            <meshBasicMaterial color="#55B9DE" />
          </instancedMesh>

          {/* beads */}
          {net.beads.map((b) => (
            <Bead
              key={b.id}
              id={b.id}
              position={b.pos}
              radius={b.size}
              active={hovered === b.id}
              idle={ALWAYS_GLOW.has(b.id)}
              n={b.id / count}
              reduced={reduced}
              halo={dot}
              label={net.labels.get(b.id)}
              onOver={onOver(b.id)}
              onOut={onOut}
            />
          ))}

          {/* particles */}
          <points frustumCulled={false}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[net.particlePos, 3]} />
            </bufferGeometry>
            <pointsMaterial map={dot} size={0.11} sizeAttenuation transparent opacity={0.7} depthWrite={false} color="#55B9DE" />
          </points>
        </group>
      </group>

      {/* soft ripple rings on an imagined floor */}
      <group ref={floor} rotation={[-Math.PI / 2.1, 0, 0]}>
        {[1.9, 2.8, 3.8, 4.9].map((r, i) => (
          <mesh key={r}>
            <ringGeometry args={[r, r + 0.012, 160]} />
            <meshBasicMaterial color="#55B9DE" transparent opacity={0.28 - i * 0.05} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </>
  );
}

/* ------------------------------------------------------------------ */

interface BeadProps {
  id: number;
  position: THREE.Vector3;
  radius: number;
  active: boolean;
  idle: boolean;
  n: number;
  reduced: boolean;
  halo: THREE.Texture;
  label?: string;
  onOver: (e: ThreeEvent<PointerEvent>) => void;
  onOut: () => void;
}

function Bead({ position, radius, active, idle, n, reduced, halo, label, onOver, onOut }: BeadProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null);
  const sprite = useRef<THREE.Sprite>(null);
  const glow = useRef(0);

  useFrame((state, dt) => {
    const build = sceneState.build;
    const s = smoothstep(0.1 + n * 0.55, 0.3 + n * 0.55, build);
    const idleGlow = idle && !reduced ? 0.45 + 0.35 * Math.sin(state.clock.elapsedTime * 1.4 + n * 20) : idle ? 0.5 : 0;
    const target = active ? 1 : idleGlow;
    glow.current = THREE.MathUtils.damp(glow.current, target, 8, dt);
    if (mesh.current) mesh.current.scale.setScalar(Math.max(0.0001, s) * (1 + (active ? 0.28 : 0)));
    if (mat.current) mat.current.emissiveIntensity = glow.current * 1.5;
    if (sprite.current) {
      const sc = radius * (3.6 + glow.current * 7) * s;
      sprite.current.scale.set(sc, sc, 1);
      sprite.current.material.opacity = glow.current * 0.85;
    }
  });

  return (
    <group position={position}>
      <mesh ref={mesh} onPointerOver={onOver} onPointerOut={onOut}>
        <sphereGeometry args={[radius, 32, 24]} />
        <meshPhysicalMaterial
          ref={mat}
          color="#f6f9fc"
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive={CYAN}
          emissiveIntensity={0}
          envMapIntensity={1.2}
        />
      </mesh>
      <sprite ref={sprite}>
        <spriteMaterial map={halo} transparent opacity={0} depthWrite={false} />
      </sprite>
      {active && label && (
        <Html center zIndexRange={[20, 0]} position={[0, radius + 0.32, 0]} style={{ pointerEvents: "none" }}>
          <span className="node-label">{label}</span>
        </Html>
      )}
    </group>
  );
}
