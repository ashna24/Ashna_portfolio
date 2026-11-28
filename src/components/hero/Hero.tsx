"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { personal } from "@/data/personal";
import ScrollLink from "@/components/ui/ScrollLink";
import { useUI } from "@/store/ui";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const setHeroVisible = useUI((s) => s.setHeroVisible);

  // pause the 3D render loop once the hero has scrolled out of view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { threshold: 0.02 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [setHeroVisible]);

  return (
    <section id="top" ref={ref} className="pointer-events-none relative flex min-h-svh items-center pb-24 pt-[46svh] md:pt-24">
      <div className="wrap">
        <div className="intro-hide max-w-[34rem]">
          <p className="eyebrow">{personal.name}</p>
          <h1 className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {personal.headline[0]}
            <br />
            <span className="text-navy/80">{personal.headline[1]}</span>
          </h1>
          <p className="mt-6 text-sm font-medium tracking-[0.12em] text-muted">{personal.positioning}</p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-navy/85">&ldquo;{personal.intro}&rdquo;</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ScrollLink to="tunnel" className="btn btn-primary">Explore my work</ScrollLink>
            <a href={personal.cv} download className="btn btn-ghost">Download CV</a>
          </div>
        </div>
      </div>

      <ScrollLink
        to="tunnel"
        aria-label="Scroll into the tunnel"
        className="intro-hide pointer-events-auto absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-muted sm:flex"
      >
        SCROLL
        <span className="cue-line relative block h-9 w-px overflow-hidden bg-navy/20">
          <span className="absolute inset-0 bg-cyan" style={{ animation: "cue 1.8s ease-in-out infinite" }} />
        </span>
        <ArrowDown size={12} aria-hidden className="sr-only" />
      </ScrollLink>
    </section>
  );
}
