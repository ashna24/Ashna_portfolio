"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { R, crossPoint, getPath, makeFrame } from "./path";
import { STRIP_FRAG, STRIP_VERT } from "./shaders";
import { sceneState } from "@/store/ui";

const hexPoints = (r: number) => Array.from({ length: 6 }, (_, i) => new THREE.Vector2(Math.cos((i * Math.PI) / 3) * r, Math.sin((i * Math.PI) / 3) * r));

/** The architecture of the tunnel: silver hexagonal frames, frosted glass walls, a tiled glossy floor and light strips. */
export default function TunnelShell({ mobile }: { mobile: boolean }) {
  const path = getPath();
  const strip = useRef<THREE.ShaderMaterial>(null);
  const spacing = mobile ? 5.2 : 3.4;
  const N = Math.floor(path.length / spacing);

  const frameGeo = useMemo(() => {
    const shape = new THREE.Shape(hexPoints(R + 0.02));
    shape.holes.push(new THREE.Path(hexPoints(R - 0.42)));
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.5, bevelEnabled: false });
    g.translate(0, 0, -0.25);
    return g;
  }, []);

  // frosted glass walls (all faces except the floor) and the floor ribbon
  const { wallGeo, floorGeo, stripGeo } = useMemo(() => {
    const f = makeFrame();
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    const S = path.S;

    const wallPos: number[] = [], wallIdx: number[] = [];
    const floorPos: number[] = [], floorUv: number[] = [], floorIdx: number[] = [];
    const faces = [0, 1, 2, 3, 4, 5];
    faces.forEach((k) => {
      const a0 = (k * Math.PI) / 3, a1 = ((k + 1) * Math.PI) / 3;
      const isFloor = k === 4;
      const pos = isFloor ? floorPos : wallPos, idx = isFloor ? floorIdx : wallIdx;
      const base = pos.length / 3;
      for (let i = 0; i <= S; i++) {
        path.frameAt(i / S, f);
        crossPoint(f, a0, R, a);
        crossPoint(f, a1, R, b);
        pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
        if (isFloor) floorUv.push(0, (i / S) * (path.length / R), 1, (i / S) * (path.length / R));
        if (i < S) {
          const j = base + i * 2;
          idx.push(j, j + 1, j + 2, j + 1, j + 3, j + 2);
        }
      }
    });
    const mk = (pos: number[], idx: number[], uv?: number[]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      if (uv) g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };

    // four light strips: both mid-height corners and both ceiling corners
    const sp: number[] = [], st: number[] = [], si: number[] = [];
    [0, Math.PI, Math.PI / 3, (2 * Math.PI) / 3].forEach((ang) => {
      const base = sp.length / 3;
      for (let i = 0; i <= S; i++) {
        path.frameAt(i / S, f);
        const p = crossPoint(f, ang, R * 0.985);
        const dir = new THREE.Vector3().addScaledVector(f.right, -Math.sin(ang)).addScaledVector(f.up, Math.cos(ang));
        a.copy(p).addScaledVector(dir, -0.09);
        b.copy(p).addScaledVector(dir, 0.09);
        sp.push(a.x, a.y, a.z, b.x, b.y, b.z);
        st.push(i / S, i / S);
        if (i < S) {
          const j = base + i * 2;
          si.push(j, j + 1, j + 2, j + 1, j + 3, j + 2);
        }
      }
    });
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
    sg.setAttribute("aT", new THREE.Float32BufferAttribute(st, 1));
    sg.setIndex(si);

    return { wallGeo: mk(wallPos, wallIdx), floorGeo: mk(floorPos, floorIdx, floorUv), stripGeo: sg };
  }, [path]);

  // tiled floor texture: pale squares with fine joints, like the reference
  const floorTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = "#cfdceb";
    g.fillRect(0, 0, 512, 512);
    const cells = 8, cs = 512 / cells;
    for (let y = 0; y < cells; y++)
      for (let x = 0; x < cells; x++) {
        const v = 238 + ((x * 7 + y * 13) % 5) * 3;
        g.fillStyle = `rgb(${v - 8},${v - 2},${v + 3})`;
        g.fillRect(x * cs + 4, y * cs + 4, cs - 8, cs - 8);
      }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uProg: { value: 0 } }), []);

  useEffect(() => () => { floorTex.dispose(); frameGeo.dispose(); wallGeo.dispose(); floorGeo.dispose(); stripGeo.dispose(); }, [floorTex, frameGeo, wallGeo, floorGeo, stripGeo]);

  // end of the tunnel: a bright hexagonal wall behind the contact core
  const endCap = useMemo(() => {
    const f = path.frameAt(1);
    const back = new THREE.Vector3().crossVectors(f.right, f.up);
    const m = new THREE.Matrix4().makeBasis(f.right, f.up, back).setPosition(f.pos.clone().addScaledVector(f.tan, 4));
    return { geo: new THREE.ShapeGeometry(new THREE.Shape(hexPoints(R * 1.3))), m };
  }, [path]);

  useFrame((s) => {
    const m = strip.current;
    if (!m) return;
    m.uniforms.uTime.value = s.clock.elapsedTime;
    m.uniforms.uProg.value = sceneState.camU;
  });

  return (
    <group>
      {/* silver hexagonal frames */}
      <instancedMesh
        args={[frameGeo, undefined, N]}
        frustumCulled={false}
        ref={(mesh) => {
          if (!mesh) return;
          const f = makeFrame(), m = new THREE.Matrix4(), back = new THREE.Vector3();
          for (let i = 0; i < N; i++) {
            path.frameAt((i + 0.5) / N, f);
            back.crossVectors(f.right, f.up);
            m.makeBasis(f.right, f.up, back).setPosition(f.pos);
            mesh.setMatrixAt(i, m);
          }
          mesh.instanceMatrix.needsUpdate = true;
        }}
      >
        <meshStandardMaterial color="#e9f0f8" metalness={0.8} roughness={0.26} envMapIntensity={1.5} />
      </instancedMesh>

      {/* frosted glass walls */}
      <mesh geometry={wallGeo} raycast={() => null}>
        <meshStandardMaterial color="#f6fafe" transparent opacity={0.2} side={THREE.DoubleSide} depthWrite={false} roughness={0.12} envMapIntensity={1.2} />
      </mesh>

      {/* glossy tiled floor */}
      <mesh geometry={floorGeo} raycast={() => null}>
        <meshStandardMaterial map={floorTex} color="#ffffff" roughness={0.16} metalness={0.25} envMapIntensity={1.4} side={THREE.DoubleSide} />
      </mesh>

      {/* light strips */}
      <mesh geometry={stripGeo} frustumCulled={false} raycast={() => null}>
        <shaderMaterial ref={strip} uniforms={uniforms} vertexShader={STRIP_VERT} fragmentShader={STRIP_FRAG} side={THREE.DoubleSide} />
      </mesh>

      <mesh geometry={endCap.geo} matrixAutoUpdate={false} matrix={endCap.m} raycast={() => null}>
        <meshBasicMaterial color="#f7fcff" fog={false} />
      </mesh>
    </group>
  );
}
