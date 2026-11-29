import { CheckCircle2, Compass, Globe2, ShieldCheck, Workflow } from 'lucide-react';
import { profile } from '@/data/profile';
import { BentoCard } from '@/components/ui/BentoCard';

const ENGINEERING_PILLARS = [
  {
    title: 'Arquitectura desacoplada',
    detail:
      'Separación clara de dominio, casos de uso e infraestructura bajo arquitectura limpia y hexagonal.',
  },
  {
    title: 'Entregas iterativas con Scrum',
    detail:
      'Priorización orientada a negocio, trazabilidad funcional y código mantenible en equipo.',
  },
  {
    title: 'Seguridad y automatización',
    detail:
      'Gestión de secretos con Infisical, flujos OAuth 2.0 en n8n y despliegues reproducibles con Docker.',
  },
] as const;

export function AboutBento() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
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

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Card 1: Main Engineering Narrative */}
          <BentoCard className="p-6 md:col-span-7">
            <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
              <Compass className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Perfil profesional y enfoque</h3>
            </div>
            <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              Soy {profile.fullName}, Ingeniero de Sistemas titulado en la{' '}
              <span className="font-medium text-[var(--text-primary)]">
                Universidad Privada Domingo Savio (UPDS)
              </span>
              . Mi foco está en diseñar sistemas web completos —desde el modelado en{' '}
              <span className="font-medium text-[var(--text-primary)]">PostgreSQL</span> y la API en{' '}
              <span className="font-medium text-[var(--text-primary)]">NestJS / Node.js</span> hasta la
              interfaz en{' '}
              <span className="font-medium text-[var(--text-primary)]">React + TypeScript</span>— cuidando
              la claridad del código y la experiencia de quien opera el sistema cada día.
            </p>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              Complemento el desarrollo de producto con automatización de flujos en{' '}
              <span className="font-medium text-[var(--text-primary)]">n8n</span> e integraciones OAuth 2.0
              para eliminar trabajo repetitivo en equipos administrativos y comerciales.
            </p>
          </BentoCard>

          {/* Card 2: Quality & Engineering Pillars */}
          <BentoCard className="p-6 md:col-span-5">
            <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
              <ShieldCheck className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Criterio técnico</h3>
            </div>
            <ul className="mt-4 space-y-3.5">
              {ENGINEERING_PILLARS.map((pillar) => (
                <li key={pillar.title} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {pillar.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* Card 3: Languages */}
          <BentoCard className="p-6 md:col-span-6">
            <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
              <Globe2 className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Idiomas</h3>
            </div>
            <dl className="mt-4 space-y-3">
              {profile.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-3.5"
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
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {lang.certification}
                    </p>
                  )}
                </div>
              ))}
            </dl>
          </BentoCard>

          {/* Card 4: Work Style & Automation */}
          <BentoCard className="p-6 md:col-span-6">
            <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
              <Workflow className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Qué aporto al equipo</h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  De negocio a código
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Traduzco requerimientos operativos en modelos de datos, endpoints claros y UI rápida de usar.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Base técnica integral
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Experiencia previa en soporte de redes y hardware que facilita diagnosticar fallos de punta a punta.
                </p>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
