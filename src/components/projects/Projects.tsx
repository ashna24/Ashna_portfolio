import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/data/projects";
import type { ProjectLink } from "@/types";

function LinkButton({ link }: { link: ProjectLink }) {
  if (!link.url) return null;

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
    >
      <GithubIcon size={15} /> {link.label}
    </a>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Experiments in intelligence."
      pad="pt-8 pb-24 md:pt-10 md:pb-32"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.1}>
            <article className="glass flex h-full flex-col p-7">
              <p className="eyebrow text-[0.68rem]!">
                {p.category}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                {p.name}
              </h3>

              <p className="mt-3 text-navy/85">
                {p.summary}
              </p>

              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label="Technologies"
              >
                {p.technologies.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>

              {p.solution && (
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  {p.solution}
                </p>
              )}

              {p.architecture.length > 0 && (
                <ol
                  className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs"
                  aria-label="Architecture"
                >
                  {p.architecture.map((step, k) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="rounded-lg border border-ice bg-white/70 px-2.5 py-1">
                        {step}
                      </span>

                      {k < p.architecture.length - 1 && (
                        <ArrowRight
                          size={12}
                          className="text-cyan"
                          aria-hidden
                        />
                      )}
                    </li>
                  ))}
                </ol>
              )}

              {(p.implementation.length > 0 ||
                p.results.length > 0) && (
                <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-navy/85">
                  {[...p.implementation, ...p.results].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}

              {/* Project availability note */}
              {p.note && (
                <div className="mt-5 rounded-lg border border-ice bg-white/50 px-4 py-3">
                  <p className="text-xs leading-relaxed text-muted">
                    {p.note}
                  </p>
                </div>
              )}

              {/* GitHub link */}
              {p.github.url && (
                <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
                  <LinkButton link={p.github} />
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}