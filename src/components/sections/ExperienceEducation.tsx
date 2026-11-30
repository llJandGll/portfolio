import { useEffect, useRef } from 'react';
import { Briefcase } from 'lucide-react';
import { experiences } from '@/data/experience';
import { BentoCard } from '@/components/ui/BentoCard';

export function ExperienceEducation() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let current = 0;
    let target = 0;
    let rafId: number | null = null;

    const computeTarget = () => {
      const container = timelineRef.current;
      if (!container) return 0;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const startTrigger = viewportHeight * 0.72;
      const totalTravel = Math.max(1, rect.height + viewportHeight * 0.15);
      const elapsed = startTrigger - rect.top;

      return Math.min(1, Math.max(0, elapsed / totalTravel));
    };

    const tick = () => {
      const bar = progressBarRef.current;
      if (!bar) {
        rafId = null;
        return;
      }

      const diff = target - current;
      if (Math.abs(diff) < 0.0005) {
        current = target;
        bar.style.transform = `scaleY(${current})`;
        rafId = null;
        return;
      }

      // Smooth exponential damping so mouse-wheel steps glide fluidly
      current += diff * 0.085;
      bar.style.transform = `scaleY(${current})`;
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      target = computeTarget();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Initialize immediately at resting position without initial jump
    target = computeTarget();
    current = target;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleY(${current})`;
    }

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', scheduleTick, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', scheduleTick);
    };
  }, []);

  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-heading"
      className="border-b border-[var(--border-subtle)]/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="experiencia-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl"
          >
            Experiencia
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Trayectoria laboral en desarrollo de software y soporte técnico en orden cronológico inverso.
          </p>
        </div>

        <div ref={timelineRef} className="relative mt-12">
          {/* Base central vertical track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] rounded-full bg-[var(--border-subtle)] md:left-1/2 md:-translate-x-1/2"
          />

          {/* Smoothly interpolated scroll-painted progress line */}
          <div
            ref={progressBarRef}
            aria-hidden="true"
            style={{ transform: 'scaleY(0)' }}
            className="absolute bottom-0 left-4 top-0 w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-500 via-emerald-500 to-blue-500 will-change-transform md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-8 md:space-y-10">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <li
                  key={exp.id}
                  className="relative pl-11 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
                >
                  {/* Central timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[9px] top-6 z-20 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-canvas)] md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>

                  <div
                    className={
                      isLeft
                        ? 'md:col-start-1 md:pr-4'
                        : 'md:col-start-2 md:pl-4'
                    }
                  >
                    <BentoCard className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                          <Briefcase
                            className="h-3.5 w-3.5 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{exp.organization}</span>
                        </span>

                        <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
                          {exp.period}
                          {exp.durationNote ? ` · ${exp.durationNote}` : ''}
                        </span>
                      </div>

                      <h3 className="mt-4 text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                        {exp.role}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {exp.description}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </BentoCard>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
