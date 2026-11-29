import { Briefcase, GraduationCap } from 'lucide-react';
import { education, experiences } from '@/data/experience';
import { BentoCard } from '@/components/ui/BentoCard';

export function ExperienceEducation() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <h2
            id="experiencia-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl"
          >
            Experiencia
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Trayectoria profesional y formación técnica superior en orden cronológico inverso.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Experience Column */}
          <BentoCard className="p-6 lg:col-span-6">
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-4">
              <Briefcase
                className="h-4 w-4 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Experiencia Profesional
              </h3>
            </div>

            <ol className="relative mt-6 space-y-6 border-l border-[var(--border-subtle)] pl-5">
              {experiences.map((exp) => (
                <li key={exp.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-surface)] bg-[var(--text-primary)]"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
                      {exp.role}
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                      {exp.period}
                      {exp.durationNote ? ` · ${exp.durationNote}` : ''}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                    {exp.organization}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {exp.description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </BentoCard>

          {/* Education Column */}
          <BentoCard className="p-6 lg:col-span-6">
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-4">
              <GraduationCap
                className="h-4 w-4 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Formación Académica
              </h3>
            </div>

            <ol className="relative mt-6 space-y-6 border-l border-[var(--border-subtle)] pl-5">
              {education.map((edu) => (
                <li key={edu.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={[
                      'absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-surface)]',
                      edu.status === 'in-progress'
                        ? 'bg-emerald-500'
                        : 'bg-[var(--text-primary)]',
                    ].join(' ')}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>
                  {edu.details && (
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {edu.details}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
