import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  Workflow,
} from 'lucide-react';
import { profile } from '@/data/profile';
import { BentoCard } from '@/components/ui/BentoCard';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import {
  TypewriterLoop,
  type TypewriterPhrase,
} from '@/components/ui/TypewriterText';
import { smoothScrollToId } from '@/utils/smoothScroll';

const HERO_HEADLINE_PHRASES: readonly TypewriterPhrase[] = [
  { text: profile.lastName, pauseMs: 1400 },
  { text: 'Desarrollador Full-Stack', pauseMs: 1100 },
  { text: 'Ingeniero de Sistemas', pauseMs: 1100 },
];

type ArchitectureTabId = 'hexagonal' | 'frontend' | 'automation';

interface ArchitectureSnippet {
  id: ArchitectureTabId;
  fileName: string;
  label: string;
  lines: Array<{
    num: string;
    tokens: Array<{ text: string; tone?: 'keyword' | 'type' | 'string' | 'comment' }>;
  }>;
}

const ARCHITECTURE_TABS: ArchitectureSnippet[] = [
  {
    id: 'hexagonal',
    fileName: 'license.usecase.ts',
    label: 'NestJS',
    lines: [
      {
        num: '01',
        tokens: [
          { text: '// Dominio desacoplado de infraestructura', tone: 'comment' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: 'export class ', tone: 'keyword' },
          { text: 'RenewLicenseUseCase', tone: 'type' },
          { text: ' {' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '  constructor(', tone: 'keyword' },
          { text: 'private repo: ' },
          { text: 'LicensePort', tone: 'type' },
          { text: ') {}' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '  async ', tone: 'keyword' },
          { text: 'execute(id: ' },
          { text: 'string', tone: 'type' },
          { text: ') {' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '    return ', tone: 'keyword' },
          { text: 'this.repo.activate(id);' },
        ],
      },
      {
        num: '06',
        tokens: [{ text: '  }' }],
      },
      {
        num: '07',
        tokens: [{ text: '}' }],
      },
    ],
  },
  {
    id: 'frontend',
    fileName: 'useSubscriptions.ts',
    label: 'React',
    lines: [
      {
        num: '01',
        tokens: [
          { text: '// Caché tipada y sincronización en UI', tone: 'comment' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: 'export function ', tone: 'keyword' },
          { text: 'useSubscriptions', tone: 'type' },
          { text: '(id: ' },
          { text: 'string', tone: 'type' },
          { text: ') {' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '  return ', tone: 'keyword' },
          { text: 'useQuery({' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '    queryKey: [' },
          { text: "'subscriptions'", tone: 'string' },
          { text: ', id],' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '    queryFn: () => ' },
          { text: 'api.listByTenant(id),' },
        ],
      },
      {
        num: '06',
        tokens: [{ text: '  });' }],
      },
      {
        num: '07',
        tokens: [{ text: '}' }],
      },
    ],
  },
  {
    id: 'automation',
    fileName: 'workspace-sync.json',
    label: 'n8n',
    lines: [
      {
        num: '01',
        tokens: [
          { text: '// Orquestación sin tareas manuales', tone: 'comment' },
        ],
      },
      {
        num: '02',
        tokens: [{ text: '{' }],
      },
      {
        num: '03',
        tokens: [
          { text: '  "trigger"', tone: 'keyword' },
          { text: ': ' },
          { text: '"webhook.verified"', tone: 'string' },
          { text: ',' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '  "auth"', tone: 'keyword' },
          { text: ': ' },
          { text: '"OAuth 2.0 · Workspace"', tone: 'string' },
          { text: ',' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '  "pipeline"', tone: 'keyword' },
          { text: ': [' },
          { text: '"Sheets"', tone: 'string' },
          { text: ', ' },
          { text: '"Gmail"', tone: 'string' },
          { text: ', ' },
          { text: '"DB"', tone: 'string' },
          { text: ']' },
        ],
      },
      {
        num: '06',
        tokens: [{ text: '}' }],
      },
    ],
  },
];

const CORE_STACK_TILES = [
  { name: 'TypeScript', icon: Code2 },
  { name: 'React', icon: Layers },
  { name: 'NestJS', icon: Terminal },
  { name: 'PostgreSQL', icon: Database },
  { name: 'n8n / APIs', icon: Workflow },
  { name: 'Docker', icon: Layers },
] as const;

const TONE_CLASSES: Record<
  NonNullable<ArchitectureSnippet['lines'][number]['tokens'][number]['tone']>,
  string
> = {
  keyword: 'text-[var(--code-keyword)]',
  type: 'text-[var(--code-type)]',
  string: 'text-[var(--code-string)]',
  comment: 'text-[var(--code-comment)] italic',
};

export function Hero() {
  const [avatarError, setAvatarError] = useState(false);
  const [activeTab, setActiveTab] = useState<ArchitectureTabId>('hexagonal');
  const shouldReduceMotion = useReducedMotion();

  const currentSnippet =
    ARCHITECTURE_TABS.find((tab) => tab.id === activeTab) ??
    ARCHITECTURE_TABS[0];

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    smoothScrollToId(href, 560);
  };

  return (
    <section
      id="inicio"
      className="hero-ambient-glow relative flex min-h-[calc(100svh-4rem)] items-center border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            {/* Circular Avatar + Live Status Row */}
            <div className="mb-6 flex items-center gap-4">
              <div className="relative h-24 w-24 shrink-0 rounded-full p-[2.5px] ring-1 ring-[var(--border-strong)] bg-gradient-to-br from-blue-500/45 via-[var(--border-strong)] to-emerald-500/45 sm:h-28 sm:w-28">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                  {!avatarError ? (
                    <img
                      src={profile.avatarPath}
                      alt={`Fotografía profesional de ${profile.fullName}`}
                      onError={() => setAvatarError(true)}
                      className="h-full w-full origin-[50%_24%] scale-[1.95] object-cover object-[50%_24%]"
                    />
                  ) : (
                    <div
                      aria-label={`Espacio circular para foto de ${profile.fullName}`}
                      className="flex h-full w-full flex-col items-center justify-center gap-0.5 bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                    >
                      <span className="font-mono text-lg font-bold tracking-tight">
                        {profile.initials}
                      </span>
                      <Camera
                        className="h-3.5 w-3.5 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-emerald-500"
                  />
                  Disponible para proyectos
                </span>
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                  <MapPin
                    className="h-3.5 w-3.5 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{profile.location} · Remoto / Presencial</span>
                </p>
              </div>
            </div>

            {/* Looping Typewriter Headline (full name preserved for screen readers) */}
            <h1
              aria-label={profile.fullName}
              className="text-3xl font-bold tracking-[-0.04em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem] xl:text-[3.25rem] xl:leading-[1.08]"
            >
              <span className="block">{profile.firstName}</span>
              <span className="block min-h-[2.2em] text-[var(--text-secondary)] sm:min-h-[1.15em]">
                <span className="sr-only">{profile.lastName}</span>
                <TypewriterLoop phrases={HERO_HEADLINE_PHRASES} />
              </span>
            </h1>

            <p className="mt-4 text-base font-semibold text-[var(--text-primary)] sm:text-lg">
              {profile.role}
            </p>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
              {profile.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                id="hero-cv"
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-canvas)] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] touch-manipulation"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Descargar CV</span>
              </a>

              <a
                href="#proyectos"
                onClick={(event) => handleAnchorClick(event, '#proyectos')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] active:scale-[0.98] touch-manipulation"
              >
                <span>Ver proyectos</span>
                <ArrowRight
                  className="h-4 w-4 text-[var(--text-secondary)]"
                  aria-hidden="true"
                />
              </a>

              <CopyEmailButton
                emailParts={profile.emailParts}
                className="rounded-xl px-3.5 py-2.5"
              />
            </div>

            {/* Scannable Engineering Highlights */}
            <dl className="mt-9 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Especialidad
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  Full-Stack TypeScript
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Arquitectura
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  Limpia y Hexagonal
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Idiomas
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  ES Nativo · EN ULI-UAJMS
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Bento Cluster */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
              {/* Interactive Code & Architecture Bento Tile */}
              <BentoCard className="sm:col-span-12">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="flex items-center gap-1.5"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                    </span>
                    <span className="ml-1 font-mono text-xs text-[var(--text-secondary)]">
                      {currentSnippet.fileName}
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Ejemplos de arquitectura"
                    className="flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
                  >
                    {ARCHITECTURE_TABS.map((tab) => {
                      const isActive = tab.id === activeTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveTab(tab.id)}
                          className={[
                            'whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors duration-150 cursor-pointer',
                            isActive
                              ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                          ].join(' ')}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="min-h-[188px] overflow-x-auto px-4 py-4 font-mono text-xs leading-6 sm:px-5 sm:text-[13px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSnippet.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.16,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {currentSnippet.lines.map((line) => (
                        <div key={line.num} className="flex gap-4">
                          <span className="select-none tabular-nums text-[var(--text-muted)]">
                            {line.num}
                          </span>
                          <code className="whitespace-pre text-[var(--text-primary)]">
                            {line.tokens.map((token, idx) => (
                              <span
                                key={idx}
                                className={
                                  token.tone ? TONE_CLASSES[token.tone] : undefined
                                }
                              >
                                {token.text}
                              </span>
                            ))}
                          </code>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </BentoCard>

              {/* Social Links Bento Tile */}
              <BentoCard className="p-4 sm:col-span-5 sm:p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Redes y contacto
                </p>

                <ul className="mt-3 space-y-2">
                  <li>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)]"
                    >
                      <span className="flex items-center gap-2">
                        <Linkedin
                          className="h-3.5 w-3.5 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>LinkedIn</span>
                      </span>
                      <ExternalLink
                        className="h-3 w-3 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>

                  {profile.githubUrl && (
                    <li>
                      <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)]"
                      >
                        <span className="flex items-center gap-2">
                          <Github
                            className="h-3.5 w-3.5 text-[var(--text-primary)]"
                            aria-hidden="true"
                          />
                          <span>GitHub</span>
                        </span>
                        <ExternalLink
                          className="h-3 w-3 text-[var(--text-muted)]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )}

                  <li>
                    <a
                      href="#contacto"
                      onClick={(event) => handleAnchorClick(event, '#contacto')}
                      className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)]"
                    >
                      <span className="flex items-center gap-2">
                        <Mail
                          className="h-3.5 w-3.5 text-emerald-500"
                          aria-hidden="true"
                        />
                        <span>Mensaje directo</span>
                      </span>
                      <ArrowRight
                        className="h-3 w-3 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </BentoCard>

              {/* Core Stack Bento Tile */}
              <BentoCard className="p-4 sm:col-span-7 sm:p-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Tecnologías clave
                  </p>
                  <a
                    href="#habilidades"
                    onClick={(event) => handleAnchorClick(event, '#habilidades')}
                    className="font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    Ver todas →
                  </a>
                </div>

                <ul className="mt-3 grid grid-cols-2 gap-2">
                  {CORE_STACK_TILES.map(({ name, icon: Icon }) => (
                    <li
                      key={name}
                      className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-2.5 py-2 text-xs font-medium text-[var(--text-primary)]"
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]"
                        aria-hidden="true"
                      />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
