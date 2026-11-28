"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { CP_S, getPath, makeFrame, sToU } from "./path";
import { getPlacements } from "./placements";
import { sceneState } from "@/store/ui";

/** Drives the camera along the tunnel from the page scroll, with damping, mouse parallax and a gentle lean toward each checkpoint. */
export default function CameraRig({ reduced }: { reduced: boolean }) {
  const path = getPath();
  const places = useMemo(() => getPlacements(), []);
  const stRef = useRef({ s: 0, mx: 0, my: 0, look: new THREE.Vector3(), pos: new THREE.Vector3(), init: false });
  const f = useMemo(() => makeFrame(), []);
  const f2 = useMemo(() => makeFrame(), []);
  const tgt = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const st = stRef.current;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 5);
    st.s += (sceneState.scroll - st.s) * k;
    const u = sToU(st.s);
    sceneState.camU = u;

    st.mx += ((state.pointer.x || 0) - st.mx) * Math.min(1, dt * 3);
    st.my += ((state.pointer.y || 0) - st.my) * Math.min(1, dt * 3);

    path.frameAt(u, f);
    path.frameAt(Math.min(1, u + 0.03), f2);

    // dwell: how close we are to a checkpoint pause (1 at the pause)
    let dwell = 0, near = 0;
    CP_S.forEach((c, i) => {
      const d = Math.max(0, 1 - Math.abs(st.s - c) / 0.05);
      if (d > dwell) { dwell = d; near = i; }
    });
    const side = places[near].side;

    const pos = st.pos.copy(f.pos).addScaledVector(f.up, -2.15);
    pos.addScaledVector(f.right, st.mx * 0.6 - side * dwell * 0.5);
    pos.addScaledVector(f.up, st.my * 0.35);

    tgt.copy(f2.pos).addScaledVector(f2.up, -1.5);
    tgt.addScaledVector(f2.right, st.mx * 0.9);
    tgt.lerp(places[near].pos, dwell * 0.45);
    if (!st.init) { st.look.copy(tgt); st.init = true; }
    st.look.lerp(tgt, reduced ? 1 : Math.min(1, dt * 6));

    state.camera.position.copy(pos);
    state.camera.lookAt(st.look);
  });

  return null;
}
