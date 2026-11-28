"use client";

import { useRef, useState } from "react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { SkillsVisual } from "@/components/visuals/Visuals";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";

export default function Skills() {
  const active = useRef<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const set = (name: string | null) => {
    active.current = name;
    setSelected(name);
  };
  const skill = skillGroups.flatMap((g) => g.skills).find((s) => s.name === selected);
  const usedIn = skill?.usedIn.map((id) => projects.find((p) => p.id === id)?.name).filter(Boolean) as string[] | undefined;

  return (
    <Section id="skills" eyebrow="Skills" title="The technical architecture." bg={<SkillsVisual active={active} />}>
      <div className="grid gap-8">
        <div className="lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((g, i) => (
              <Reveal key={g.id} delay={(i % 2) * 0.08}>
                <div className="glass h-full p-5">
                  <h3 className="eyebrow">{g.label}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <li key={s.name}>
                        <button
                          type="button"
                          className={`chip cursor-pointer transition-colors ${selected === s.name ? "!bg-cyan/40" : ""}`}
                          aria-pressed={selected === s.name}
                          onMouseEnter={() => set(s.name)}
                          onMouseLeave={() => set(null)}
                          onFocus={() => set(s.name)}
                          onBlur={() => set(null)}
                          onClick={() => set(selected === s.name ? null : s.name)}
                        >
                          {s.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="glass mt-4 min-h-[4.5rem] p-4 text-sm text-navy/85" aria-live="polite">
            {skill ? (
              <>
                <span className="font-semibold">{skill.name}.</span> {skill.description}
                {usedIn && usedIn.length > 0 && <span className="mt-1 block text-muted">Used in: {usedIn.join(", ")}</span>}
              </>
            ) : (
              <span className="text-muted">Hover or tap a skill to light it up in the constellation and see where it was used.</span>
            )}
          </p>
        </div>
      </div>
    </Section>
  );
}
