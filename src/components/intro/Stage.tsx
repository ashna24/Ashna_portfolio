"use client";

import dynamic from "next/dynamic";
import { useUI } from "@/store/ui";

// The 3D scene is code-split and only loaded in the browser
const HeroCanvas = dynamic(() => import("@/three/scenes/HeroCanvas"), { ssr: false });

/** Hosts the persistent 3D canvas, or a static illustration if WebGL isn't available. */
export default function Stage() {
  const webgl = useUI((s) => s.webgl);
  if (webgl === null) return null;
  if (!webgl) return <StaticFallback />;
  return <HeroCanvas />;
}

/** Simple SVG stand-in used only when WebGL is unavailable. */
function StaticFallback() {
  const pts = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const r = 120 + ((i * 37) % 70);
    return { x: 250 + Math.cos(a) * r, y: 250 + Math.sin(a) * r, s: 5 + (i % 4) * 2 };
  });
  return (
    <svg
      aria-hidden
      viewBox="0 0 500 500"
      className="pointer-events-none fixed right-[-6%] top-[12%] -z-0 hidden h-[75vh] w-auto opacity-80 md:block"
    >
      <circle cx="250" cy="250" r="62" fill="#e9eff6" stroke="#cfd9e6" />
      {pts.map((p, i) => (
        <g key={i}>
          <path d={`M250 250 Q ${(250 + p.x) / 2 + 20} ${(250 + p.y) / 2 - 20} ${p.x} ${p.y}`} stroke="#55B9DE" strokeOpacity=".5" fill="none" />
          <circle cx={p.x} cy={p.y} r={p.s} fill="#f6f9fc" stroke="#b9d9ed" />
        </g>
      ))}
    </svg>
  );
}
