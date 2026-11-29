import { useState } from 'react';
import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { certifications } from '@/data/certifications';
import { BentoCard } from '@/components/ui/BentoCard';

export function Certifications() {
  const [noticeId, setNoticeId] = useState<string | null>(null);

  return (
    <section
      id="certificaciones"
      aria-labelledby="certificaciones-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <h2
            id="certificaciones-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl"
          >
            Certificaciones
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Cursos y especializaciones complementarias verificables.
          </p>
        </div>

        <BentoCard interactive={false} className="mt-8 overflow-hidden">
          <ul className="divide-y divide-[var(--border-subtle)]">
            {certifications.map((cert) => {
              const isNoticeOpen = noticeId === cert.id;

              return (
                <li
                  key={cert.id}
                  className="flex flex-col justify-between gap-3 px-5 py-4 transition-colors duration-150 hover:bg-[var(--bg-subtle)]/40 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex items-start gap-3">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-secondary)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {cert.issuer}
                        <span className="mx-1.5 text-[var(--border-strong)]">·</span>
                        <span className="font-mono tabular-nums">
                          {cert.dateOrHours}
                        </span>
                      </p>
                      {isNoticeOpen && (
                        <p
                          role="status"
                          className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-emerald-500"
                            aria-hidden="true"
                          />
                          Certificado digital verificado — enlace público pendiente de adjuntar.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 pl-7 sm:pl-0">
                    {cert.certificateUrl ? (
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <span>Ver certificado</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setNoticeId((prev) => (prev === cert.id ? null : cert.id))
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <span>Ver certificado</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </BentoCard>
      </div>
    </section>
  );
}
