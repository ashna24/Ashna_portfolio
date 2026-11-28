"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronsDown } from "lucide-react";
import { checkpoints } from "@/data/checkpoints";
import { scrollToCheckpoint, scrollToId } from "@/lib/scroll";
import ScrollLink from "@/components/ui/ScrollLink";
import { useUI } from "@/store/ui";

const TunnelCanvas = dynamic(() => import("@/three/scenes/TunnelCanvas"), { ssr: false });

/** Scroll-driven 3D data tunnel with five checkpoints. Falls back to a plain list without WebGL or with reduced motion. */
export default function Tunnel() {
  const webgl = useUI((s) => s.webgl);
  const reduced = useUI((s) => s.reducedMotion);
  const near = useUI((s) => s.tunnelNear);
  const active = useUI((s) => s.activeCp);

  if (webgl === null) return <section id="tunnel" aria-hidden className="h-svh" />;

  if (!webgl || reduced) {
    return (
      <section id="tunnel" aria-label="Portfolio sections" className="relative py-20">
        <div className="wrap">
          <p className="eyebrow">Explore</p>
          <ol className="mt-6 grid gap-3 md:grid-cols-5">
            {checkpoints.map((c) => (
              <li key={c.id}>
                <ScrollLink to={c.target} className="glass block h-full p-5 transition-transform hover:-translate-y-1">
                  <span className="text-xs tracking-[0.2em] text-cyan">{c.number}</span>
                  <span className="mt-2 block text-sm font-semibold tracking-[0.12em]">{c.title}</span>
                  <span className="mt-2 block text-xs text-muted">{c.label}</span>
                </ScrollLink>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const cp = active >= 0 ? checkpoints[active] : null;

  return (
    <section id="tunnel" aria-label="Data tunnel: scroll to travel through the portfolio" className="relative h-[700svh] max-md:h-[480svh]">
      <div id="tunnel-stage" className="sticky top-0 h-svh w-full overflow-hidden">
        {near && <TunnelCanvas />}

        {/* UI overlay fades with the tunnel */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: "var(--tun-op, 0)" }}>
          {/* checkpoint rail */}
          <nav aria-label="Tunnel checkpoints" className="pointer-events-auto absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex">
            {checkpoints.map((c, i) => (
              <button
                key={c.id}
                type="button"
                data-ui
                onClick={() => scrollToCheckpoint(i)}
                aria-label={`Go to ${c.title}`}
                aria-current={active === i ? "true" : undefined}
                className="group flex items-center justify-end gap-3"
              >
                <span className={`text-[0.65rem] tracking-[0.22em] transition-opacity ${active === i ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                  {c.title}
                </span>
                <span className={`block h-2.5 w-2.5 rounded-full border transition-all ${active === i ? "scale-125 border-cyan bg-cyan" : "border-navy/40 bg-white"}`} />
              </button>
            ))}
          </nav>

          {/* checkpoint panel */}
          <div className="absolute inset-x-0 bottom-20 flex justify-center px-4 md:bottom-16">
            <AnimatePresence mode="wait">
              {cp && (
                <motion.div
                  key={cp.id}
                  data-ui
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.35 }}
                  className="glass pointer-events-auto w-full max-w-md p-6"
                >
                  <p className="text-xs tracking-[0.24em] text-cyan">CHECKPOINT {cp.number}</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-[0.1em]">{cp.title}</h2>
                  <p className="mt-1 text-[0.7rem] tracking-[0.2em] text-muted">{cp.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-navy/85">{cp.blurb}</p>
                  <button type="button" data-ui onClick={() => scrollToId(cp.target)} className="btn btn-primary mt-5 !px-5 !py-2.5 !text-[0.7rem]">
                    Open section <ArrowRight size={14} aria-hidden />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* utility buttons */}
          <div className="pointer-events-auto absolute left-4 top-20 flex flex-col items-start gap-2 md:left-8">
            <button type="button" data-ui onClick={() => scrollToId("about")} className="btn btn-ghost !px-4 !py-2 !text-[0.65rem]">
              Skip tunnel
            </button>
            <button type="button" data-ui onClick={() => scrollToId("top")} className="btn btn-ghost !px-4 !py-2 !text-[0.65rem]">
              Return to start
            </button>
          </div>

          {!cp && (
            <p className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-2 text-[0.65rem] tracking-[0.3em] text-muted">
              <ChevronsDown size={14} aria-hidden /> SCROLL TO TRAVEL
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
