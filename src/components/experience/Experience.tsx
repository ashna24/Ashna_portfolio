"use client";

import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { ExperienceVisual } from "@/components/visuals/Visuals";
import { experience } from "@/data/experience";

export default function Experience() {
  const active = useRef(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) =>
            e.isIntersecting &&
            (active.current = items.current.indexOf(
              e.target as HTMLLIElement
            ))
        ),
      { rootMargin: "-40% 0px -40% 0px" }
    );

    items.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Engineering in practice."
      bg={
        <ExperienceVisual
          active={active}
          count={experience.length}
        />
      }
    >
      <div className="max-w-3xl">
        <ol className="relative space-y-6 border-l border-cyan/40 pl-8">
          {experience.map((e, i) => (
            <li
              key={e.id}
              ref={(el) => {
                items.current[i] = el;
              }}
              className="relative"
            >
              <span
                className="absolute left-[-2.6rem] top-7 h-3 w-3 rounded-full bg-cyan ring-4 ring-cyan/20"
                aria-hidden
              />

              <Reveal delay={i * 0.08}>
                <div className="glass p-6">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {e.role}
                  </h3>

                  <p className="text-sm font-medium text-muted">
                    {e.organisation}
                  </p>

                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-navy/90">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>

                  {/* Optional website link */}
                  {e.website && (
                    <a
                      href={e.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      <ExternalLink size={15} />
                      Visit live website
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}