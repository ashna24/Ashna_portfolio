import * as THREE from "three";
import { CP_U, getPath, makeFrame } from "./path";

export interface Placement {
  pos: THREE.Vector3;
  /** -1 left, 1 right, 0 centred (the final core) */
  side: number;
}

let cache: Placement[] | null = null;

/** 3D positions of the five checkpoints: alternating sides of the tunnel, with the contact core at the very end. */
export function getPlacements(): Placement[] {
  if (cache) return cache;
  const path = getPath();
  const f = makeFrame();
  cache = CP_U.map((u, i) => {
    if (i === CP_U.length - 1) {
      path.frameAt(1, f);
      return { pos: f.pos.clone().addScaledVector(f.up, -1.4), side: 0 };
    }
    // sit a little ahead of where the camera pauses so the object is in view
    path.frameAt(u + 0.022, f);
    const side = i % 2 === 0 ? -1 : 1;
    return { pos: f.pos.clone().addScaledVector(f.right, side * 2.1).addScaledVector(f.up, -1.2), side };
  });
  return cache;
}
