import { Compass, Globe2 } from 'lucide-react';
import { profile } from '@/data/profile';
import { BentoCard } from '@/components/ui/BentoCard';

export function AboutBento() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-heading"
      className="border-b border-[var(--border-subtle)]/70"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <h2
            id="sobre-mi-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl"
          >
            Sobre mí
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Cómo enfoco el desarrollo de software para resolver problemas operativos reales.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Natural Recruiter-Friendly Professional Profile */}
          <BentoCard className="p-6 sm:p-7 md:col-span-7">
            <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
              <Compass className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Perfil profesional y enfoque</h3>
            </div>
            <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              Soy Ingeniero de Sistemas titulado de la{' '}
              <span className="font-medium text-[var(--text-primary)]">
                Universidad Privada Domingo Savio (UPDS)
              </span>
              , especializado en el desarrollo web Full-Stack con{' '}
              <span className="font-medium text-[var(--text-primary)]">
                TypeScript, React, NestJS y PostgreSQL
              </span>
              . Me motiva transformar procesos complejos del día a día en herramientas digitales claras, rápidas y fáciles de operar.
            </p>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              Además de construir sistemas comerciales y SaaS desde cero hasta producción, complemento mi trabajo con{' '}
              <span className="font-medium text-[var(--text-primary)]">
                automatización de flujos en n8n
              </span>{' '}
              para conectar servicios, eliminar tareas repetitivas y dar trazabilidad real a cada operación del negocio.
            </p>
          </BentoCard>

          {/* Card 2: Languages */}
          <BentoCard className="p-6 sm:p-7 md:col-span-5">
            <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
              <Globe2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              <h3 className="text-base font-semibold">Idiomas</h3>
            </div>
            <dl className="mt-4 space-y-3">
              {profile.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-sm font-semibold text-[var(--text-primary)]">
                      {lang.name}
                    </dt>
                    <dd className="font-mono text-xs text-[var(--text-secondary)]">
                      {lang.level}
                    </dd>
                  </div>
                  {lang.certification && (
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {lang.certification}
                    </p>
                  )}
                </div>
              ))}
            </dl>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
