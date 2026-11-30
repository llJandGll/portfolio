import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  architectureSnippets,
  heroCopy,
  heroCoreStack,
  heroHeadlinePhrases,
  profile,
  type ArchitectureTabId,
  type CodeTokenTone,
} from '@/data';
import { BentoCard } from '@/components/ui/BentoCard';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { SkillIcon } from '@/components/ui/SkillIcon';
import { TypewriterLoop } from '@/components/ui/TypewriterText';
import { handleAnchorScroll } from '@/utils/smoothScroll';

const TONE_CLASSES: Record<CodeTokenTone, string> = {
  keyword: 'text-code-keyword',
  type: 'text-code-type',
  string: 'text-code-string',
  comment: 'text-code-comment italic',
};

export function Hero() {
  const [avatarError, setAvatarError] = useState(false);
  const [activeTab, setActiveTab] = useState<ArchitectureTabId>('hexagonal');
  const shouldReduceMotion = useReducedMotion();

  const currentSnippet =
    architectureSnippets.find((tab) => tab.id === activeTab) ??
    architectureSnippets[0];

  return (
    <section
      id="inicio"
      className="relative flex min-h-[calc(100svh-4rem)] items-center border-b border-line/70"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center gap-4">
              <div className="relative h-24 w-24 shrink-0 rounded-full bg-linear-to-br from-blue-500/45 via-line-strong to-emerald-500/45 p-0.75 ring-1 ring-line-strong sm:h-28 sm:w-28">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-surface">
                  {!avatarError ? (
                    <img
                      src={profile.avatarPath}
                      alt={`Fotografía profesional de ${profile.fullName}`}
                      onError={() => setAvatarError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div
                      aria-label={`Espacio circular para foto de ${profile.fullName}`}
                      className="flex h-full w-full flex-col items-center justify-center gap-0.5 bg-subtle text-ink"
                    >
                      <span className="font-mono text-lg font-bold tracking-tight">
                        {profile.initials}
                      </span>
                      <Camera
                        className="h-3.5 w-3.5 text-ink-muted"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3 py-1 font-mono text-xs text-ink-secondary">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-emerald-500"
                  />
                  {profile.availabilityLabel}
                </span>
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                  <MapPin
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    {profile.location} · {profile.workMode}
                  </span>
                </p>
              </div>
            </div>

            <h1
              aria-label={profile.fullName}
              className="text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl lg:text-[2.65rem] xl:text-[3.25rem] xl:leading-[1.08]"
            >
              <span className="block">{profile.firstName}</span>
              <span className="block min-h-[2.2em] text-ink-secondary sm:min-h-[1.15em]">
                <span className="sr-only">{profile.lastName}</span>
                <TypewriterLoop phrases={heroHeadlinePhrases} />
              </span>
            </h1>

            <p className="mt-4 text-base font-semibold text-ink sm:text-lg">
              {profile.role}
            </p>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {profile.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                id="hero-cv"
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-canvas transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] touch-manipulation"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{heroCopy.downloadCvLabel}</span>
              </a>

              <a
                href="#proyectos"
                onClick={(event) => handleAnchorScroll(event, '#proyectos')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong hover:bg-subtle active:scale-[0.98] touch-manipulation"
              >
                <span>{heroCopy.viewProjectsLabel}</span>
                <ArrowRight
                  className="h-4 w-4 text-ink-secondary"
                  aria-hidden="true"
                />
              </a>

              <CopyEmailButton
                emailParts={profile.emailParts}
                className="rounded-xl px-3.5 py-2.5"
              />
            </div>
          </div>

          {/* Right Bento Cluster */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
              <BentoCard className="sm:col-span-12">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-subtle/60 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="flex items-center gap-1.5"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                    </span>
                    <span className="ml-1 font-mono text-xs text-ink-secondary">
                      {currentSnippet.fileName}
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label={heroCopy.codeTabsAriaLabel}
                    className="flex items-center gap-1 rounded-lg border border-line bg-surface p-0.5"
                  >
                    {architectureSnippets.map((tab) => {
                      const isActive = tab.id === activeTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveTab(tab.id)}
                          className={[
                            'cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors duration-150',
                            isActive
                              ? 'bg-subtle text-ink'
                              : 'text-ink-secondary hover:text-ink',
                          ].join(' ')}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="min-h-47 overflow-x-auto px-4 py-4 font-mono text-xs leading-6 sm:px-5 sm:text-[13px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSnippet.id}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion ? undefined : { opacity: 0, y: -4 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.16,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {currentSnippet.lines.map((line) => (
                        <div key={line.num} className="flex gap-4">
                          <span className="select-none tabular-nums text-ink-muted">
                            {line.num}
                          </span>
                          <code className="whitespace-pre text-ink">
                            {line.tokens.map((token, idx) => (
                              <span
                                key={idx}
                                className={
                                  token.tone
                                    ? TONE_CLASSES[token.tone]
                                    : undefined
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

              <BentoCard className="p-4 sm:col-span-5 sm:p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  {heroCopy.socialHeading}
                </p>

                <ul className="mt-3 space-y-2">
                  <li>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-line bg-subtle/70 px-3 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-line-strong"
                    >
                      <span className="flex items-center gap-2">
                        <Linkedin
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        <span>LinkedIn</span>
                      </span>
                      <ExternalLink
                        className="h-3 w-3 text-ink-muted"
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
                        className="flex items-center justify-between rounded-lg border border-line bg-subtle/70 px-3 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-line-strong"
                      >
                        <span className="flex items-center gap-2">
                          <Github
                            className="h-3.5 w-3.5 text-ink"
                            aria-hidden="true"
                          />
                          <span>GitHub</span>
                        </span>
                        <ExternalLink
                          className="h-3 w-3 text-ink-muted"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )}

                  <li>
                    <a
                      href="#contacto"
                      onClick={(event) => handleAnchorScroll(event, '#contacto')}
                      className="flex items-center justify-between rounded-lg border border-line bg-subtle/70 px-3 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-line-strong"
                    >
                      <span className="flex items-center gap-2">
                        <Mail
                          className="h-3.5 w-3.5 text-emerald-500"
                          aria-hidden="true"
                        />
                        <span>{heroCopy.emailChannelLabel}</span>
                      </span>
                      <ArrowRight
                        className="h-3 w-3 text-ink-muted"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </BentoCard>

              <BentoCard className="p-4 sm:col-span-7 sm:p-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {heroCopy.stackHeading}
                  </p>
                  <a
                    href="#habilidades"
                    onClick={(event) =>
                      handleAnchorScroll(event, '#habilidades')
                    }
                    className="font-mono text-[11px] text-ink-secondary transition-colors hover:text-ink"
                  >
                    {heroCopy.viewAllStackLabel}
                  </a>
                </div>

                <ul className="mt-3 grid grid-cols-2 gap-2">
                  {heroCoreStack.map(({ name, icon }) => (
                    <li
                      key={name}
                      className="flex items-center gap-2 rounded-lg border border-line bg-subtle/70 px-2.5 py-2 text-xs font-medium text-ink"
                    >
                      <SkillIcon icon={icon} className="h-4 w-4 shrink-0" />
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
