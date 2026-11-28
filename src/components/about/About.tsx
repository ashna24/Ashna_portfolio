import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { AboutVisual } from "@/components/visuals/Visuals";
import { about, education } from "@/data/personal";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="The human behind the intelligence." bg={<AboutVisual />} pad="pt-24 pb-8 md:pt-32 md:pb-10">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-navy/90">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.1}>
            <div className="glass p-6">
              <p className="eyebrow">Education</p>
              <p className="mt-3 text-xl font-semibold">{education.degree}</p>
              <p className="mt-1 text-navy/85">{education.institution}</p>
              <p className="text-sm text-muted">{education.delivery}</p>
              <p className="mt-3 inline-block rounded-full bg-ice/40 px-3 py-1 text-xs font-medium">{education.status}</p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <ol className="glass relative space-y-5 p-6" aria-label="Learning path">
              {about.timeline.map((t, i) => (
                <li key={t.label} className="relative pl-8">
                  <span className="absolute left-0 top-1.5 grid h-3 w-3 place-items-center rounded-full bg-cyan ring-4 ring-cyan/20" />
                  {i < about.timeline.length - 1 && <span className="absolute left-[5px] top-5 h-[calc(100%+0.75rem)] w-px bg-cyan/40" aria-hidden />}
                  <p className="font-semibold">{t.label}</p>
                  <p className="text-sm text-muted">{t.detail}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
