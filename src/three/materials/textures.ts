import * as THREE from "three";

/* Seamless-on-a-sphere value noise, used to give the core a soft, pearl-like surface. */
function h3(x: number, y: number, z: number, s: number) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ Math.imul(s, 2147483629);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function vnoise(x: number, y: number, z: number, s: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const u = smooth(x - xi), v = smooth(y - yi), w = smooth(z - zi);
  return lerp(
    lerp(lerp(h3(xi, yi, zi, s), h3(xi + 1, yi, zi, s), u), lerp(h3(xi, yi + 1, zi, s), h3(xi + 1, yi + 1, zi, s), u), v),
    lerp(lerp(h3(xi, yi, zi + 1, s), h3(xi + 1, yi, zi + 1, s), u), lerp(h3(xi, yi + 1, zi + 1, s), h3(xi + 1, yi + 1, zi + 1, s), u), v),
    w,
  );
}

function fbm(x: number, y: number, z: number, s: number, octaves = 5) {
  let a = 0.5, f = 1, sum = 0, n = 0;
  for (let i = 0; i < octaves; i++) {
    sum += a * vnoise(x * f, y * f, z * f, s + i);
    n += a;
    a *= 0.5;
    f *= 2.03;
  }
  return sum / n;
}

/** Colour + bump maps for the pearl core. */
export function makeCoreTextures(width = 512) {
  const height = width / 2;
  const colour = document.createElement("canvas");
  const bump = document.createElement("canvas");
  colour.width = bump.width = width;
  colour.height = bump.height = height;
  const cg = colour.getContext("2d")!, bg = bump.getContext("2d")!;
  const ci = cg.createImageData(width, height), bi = bg.createImageData(width, height);

  for (let py = 0; py < height; py++) {
    const lat = (py / height - 0.5) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for (let px = 0; px < width; px++) {
      const lon = (px / width) * Math.PI * 2, x = cl * Math.cos(lon), z = cl * Math.sin(lon);
      const broad = fbm(x * 2, y * 2, z * 2, 3, 4);
      const fine = fbm(x * 9, y * 9, z * 9, 17, 4);
      const pit = Math.pow(Math.max(0, vnoise(x * 6, y * 6, z * 6, 9) - 0.6) * 2.5, 1.3); // soft crater-like pits
      const height01 = Math.min(1, Math.max(0, 0.55 * broad + 0.45 * fine - pit * 0.5));
      const tone = 232 + (broad - 0.5) * 22 - pit * 18; // pearl white with gentle variation
      const i = (py * width + px) * 4;
      ci.data[i] = tone - 2;
      ci.data[i + 1] = tone + 3;
      ci.data[i + 2] = tone + 10; // slight cool tint
      ci.data[i + 3] = 255;
      const b = height01 * 255;
      bi.data[i] = bi.data[i + 1] = bi.data[i + 2] = b;
      bi.data[i + 3] = 255;
    }
  }
  cg.putImageData(ci, 0, 0);
  bg.putImageData(bi, 0, 0);
  const colourTex = new THREE.CanvasTexture(colour);
  colourTex.colorSpace = THREE.SRGBColorSpace;
  colourTex.anisotropy = 4;
  const bumpTex = new THREE.CanvasTexture(bump);
  return { colourTex, bumpTex };
}

/** Soft round dot used for particles and glow halos. */
export function makeDotTexture(color = "85,185,222", size = 64) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${color},1)`);
  grad.addColorStop(0.3, `rgba(${color},0.55)`);
  grad.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
