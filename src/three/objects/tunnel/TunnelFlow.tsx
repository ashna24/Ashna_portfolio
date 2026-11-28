"use client";
/* eslint-disable react-hooks/immutability -- typed arrays are animated in place every frame on purpose (no React state involved) */

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { R, crossPoint, getPath, makeFrame } from "./path";
import { PATH_FRAG, PATH_VERT } from "./shaders";
import { rng } from "@/lib/rng";
import { makeDotTexture } from "@/three/materials/textures";
import { sceneState } from "@/store/ui";

/** Moving life inside the tunnel: particles streaming past, neural pathways along the walls, and floating data cubes. */
export default function TunnelFlow({ mobile }: { mobile: boolean }) {
  const path = getPath();
  const dot = useMemo(() => makeDotTexture("58,166,212"), []);

  /* ---------- particles streaming toward the camera ---------- */
  const P = mobile ? 220 : 520;
  const pInit = useMemo(() => {
    const r = rng(5);
    const d = {
      off: Float32Array.from({ length: P }, () => -0.02 + r() * 0.3),
      ang: Float32Array.from({ length: P }, () => r() * Math.PI * 2),
      rad: Float32Array.from({ length: P }, () => 0.5 + Math.sqrt(r()) * 2.9),
      spd: Float32Array.from({ length: P }, () => 0.05 + r() * 0.08),
      pos: new Float32Array(P * 3),
    };
    return d;
  }, [P]);
  const pData = pInit;
  const points = useRef<THREE.Points>(null);
  const f = useMemo(() => makeFrame(), []);

  /* ---------- neural pathways along the walls ---------- */
  const K = mobile ? 8 : 16;
  const pathGeo = useMemo(() => {
    const r = rng(11);
    const S2 = 320, fr = makeFrame();
    const pos: number[] = [], aT: number[] = [], aPh: number[] = [];
    for (let k = 0; k < K; k++) {
      const a0 = r() * Math.PI * 2, rho = 2.3 + r() * 1.0, ph = r(), w = 0.04 + r() * 0.05, wob = 0.25 + r() * 0.35;
      let prev: THREE.Vector3 | null = null;
      for (let i = 0; i <= S2; i++) {
        const u = i / S2;
        path.frameAt(u, fr);
        const ang = a0 + Math.sin(i * w + ph * 10) * wob;
        const p = crossPoint(fr, ang, rho + Math.sin(i * w * 1.7 + k) * 0.25);
        if (prev) {
          pos.push(prev.x, prev.y, prev.z, p.x, p.y, p.z);
          aT.push((i - 1) / S2, u);
          aPh.push(ph, ph);
        }
        prev = p;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aT", new THREE.Float32BufferAttribute(aT, 1));
    g.setAttribute("aPh", new THREE.Float32BufferAttribute(aPh, 1));
    return g;
  }, [K, path]);
  const pUniforms = useMemo(() => ({ uTime: { value: 0 }, uProg: { value: 0 } }), []);
  const pathMat = useRef<THREE.ShaderMaterial>(null);

  /* ---------- floating data cubes ---------- */
  const C = mobile ? 14 : 36;
  const cubes = useMemo(() => {
    const r = rng(33);
    return Array.from({ length: C }, () => ({ u: 0.03 + r() * 0.92, ang: r() * Math.PI * 2, rad: 2 + r() * 1.2, s: 0.16 + r() * 0.36, rx: r() * 6, ry: r() * 6, v: 0.2 + r() * 0.5 }));
  }, [C]);
  const cubeMesh = useRef<THREE.InstancedMesh>(null);
  const tmp = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, dt) => {
    const cu = sceneState.camU, t = state.clock.elapsedTime;

    for (let i = 0; i < P; i++) {
      pData.off[i] -= dt * pData.spd[i];
      if (pData.off[i] < -0.02) pData.off[i] += 0.3;
      pData.ang[i] += dt * 0.1;
      path.frameAt(Math.min(1, Math.max(0, cu + pData.off[i])), f);
      const a = pData.ang[i], r = pData.rad[i];
      pData.pos[i * 3] = f.pos.x + f.right.x * Math.cos(a) * r + f.up.x * Math.sin(a) * r;
      pData.pos[i * 3 + 1] = f.pos.y + f.right.y * Math.cos(a) * r + f.up.y * Math.sin(a) * r;
      pData.pos[i * 3 + 2] = f.pos.z + f.right.z * Math.cos(a) * r + f.up.z * Math.sin(a) * r;
    }
    const attr = points.current?.geometry.attributes.position;
    if (attr) attr.needsUpdate = true;

    if (pathMat.current) {
      pathMat.current.uniforms.uTime.value = t;
      pathMat.current.uniforms.uProg.value = cu;
    }

    const cm = cubeMesh.current;
    if (cm) {
      cubes.forEach((c, i) => {
        path.frameAt(c.u, f);
        const a = c.ang + t * 0.05 * c.v;
        tmp.position.copy(crossPoint(f, a, c.rad));
        tmp.rotation.set(c.rx + t * c.v, c.ry + t * c.v * 0.7, 0);
        tmp.scale.setScalar(c.s);
        tmp.updateMatrix();
        cm.setMatrixAt(i, tmp.matrix);
      });
      cm.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <points ref={points} frustumCulled={false} raycast={() => null}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pData.pos, 3]} usage={THREE.DynamicDrawUsage} />
        </bufferGeometry>
        <pointsMaterial map={dot} size={0.2} sizeAttenuation transparent opacity={0.85} depthWrite={false} color="#3aa6d4" />
      </points>

      <lineSegments geometry={pathGeo} frustumCulled={false} raycast={() => null}>
        <shaderMaterial ref={pathMat} transparent depthWrite={false} uniforms={pUniforms} vertexShader={PATH_VERT} fragmentShader={PATH_FRAG} />
      </lineSegments>

      <instancedMesh ref={cubeMesh} args={[undefined, undefined, C]} frustumCulled={false} raycast={() => null}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.5} roughness={0.08} clearcoat={1} envMapIntensity={1.3} />
      </instancedMesh>
    </group>
  );
}

export { R };
