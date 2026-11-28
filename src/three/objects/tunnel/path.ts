import * as THREE from "three";

/** Radius of the hexagonal tunnel cross-section. */
export const R = 4.2;

/** Scroll positions (0..1) where the camera pauses, and the matching positions along the path. */
export const CP_S = [0.1, 0.3, 0.5, 0.7, 0.9];
export const CP_U = [0.14, 0.34, 0.54, 0.74, 0.93];
const KS = [0, ...CP_S, 1];
const KU = [0, ...CP_U, 0.975];

/**
 * Maps scroll progress to path position. Each segment eases in and out, so the camera slows
 * to a stop at every checkpoint instead of sliding past it.
 */
export function sToU(s: number) {
  const x = Math.min(1, Math.max(0, s));
  for (let i = 1; i < KS.length; i++) {
    if (x <= KS[i]) {
      const t = (x - KS[i - 1]) / (KS[i] - KS[i - 1]);
      const e = t * t * (3 - 2 * t);
      return KU[i - 1] + (KU[i] - KU[i - 1]) * e;
    }
  }
  return KU[KU.length - 1];
}

export interface Frame {
  pos: THREE.Vector3;
  tan: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
}
export const makeFrame = (): Frame => ({
  pos: new THREE.Vector3(),
  tan: new THREE.Vector3(),
  right: new THREE.Vector3(),
  up: new THREE.Vector3(),
});

const WORLD_UP = new THREE.Vector3(0, 1, 0);

/** A gently winding path with evenly spaced samples and a stable orientation frame at each point. */
export class TunnelPath {
  readonly length: number;
  readonly S: number;
  private pts: THREE.Vector3[];
  private tans: THREE.Vector3[];

  constructor(S = 500) {
    const ctrl = Array.from({ length: 10 }, (_, k) => new THREE.Vector3(Math.sin(k * 0.85) * 6.5, Math.cos(k * 0.6) * 1.6, -k * 34));
    const curve = new THREE.CatmullRomCurve3(ctrl, false, "centripetal");
    this.S = S;
    this.length = curve.getLength();
    this.pts = curve.getSpacedPoints(S);
    this.tans = this.pts.map((_, i) => curve.getTangentAt(i / S).normalize());
  }

  frameAt(u: number, out: Frame = makeFrame()): Frame {
    const x = Math.min(1, Math.max(0, u)) * this.S;
    const i0 = Math.min(this.S - 1, Math.floor(x));
    const w = x - i0;
    out.pos.lerpVectors(this.pts[i0], this.pts[i0 + 1], w);
    out.tan.lerpVectors(this.tans[i0], this.tans[i0 + 1], w).normalize();
    out.right.crossVectors(out.tan, WORLD_UP).normalize();
    out.up.crossVectors(out.right, out.tan).normalize();
    return out;
  }
}

let cache: TunnelPath | null = null;
export function getPath() {
  if (!cache) cache = new TunnelPath(500);
  return cache;
}

/** Point on the hexagon cross-section for a given angle (0° = right corner, flat floor and ceiling). */
export function crossPoint(f: Frame, angle: number, radius: number, out = new THREE.Vector3()) {
  return out.copy(f.pos).addScaledVector(f.right, Math.cos(angle) * radius).addScaledVector(f.up, Math.sin(angle) * radius);
}
