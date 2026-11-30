import { useState } from 'react';
import { Code2, ExternalLink, Images, Lock, Play } from 'lucide-react';
import { projects, projectsSection, type ProjectItem } from '@/data';
import { BentoCard } from '@/components/ui/BentoCard';
import { ProjectPreviewFrame } from '@/components/ui/ProjectPreviewFrame';
import { VideoDemoModal } from '@/components/ui/VideoDemoModal';
import { handleAnchorScroll } from '@/utils/smoothScroll';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const featuredProjects = projects.filter((project) => project.featured);
  const secondaryProjects = projects.filter((project) => !project.featured);

  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-heading"
      className="border-b border-line/70"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <h2
            id="proyectos-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {projectsSection.title}
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
            {projectsSection.subtitle}
          </p>
        </div>

        {/* Featured 2-column Bento cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {featuredProjects.map((project) => {
            const hasGallery = (project.gallery?.length ?? 0) > 0;

            return (
              <BentoCard
                key={project.id}
                className="flex flex-col justify-between p-5 sm:p-6"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Ampliar vistas previas de ${project.title}`}
                    className="block w-full cursor-pointer text-left"
                  >
                    <ProjectPreviewFrame
                      posterUrl={project.demoPosterUrl}
                      workflowPreview={project.workflowPreview}
                      title={project.title}
                    />
                  </button>

                  <div className="mt-5">
                    {project.badge && (
                      <span className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-500">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                        />
                        {project.badge}
                      </span>
                    )}
                    <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {project.problemSolved}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-subtle/70 px-2.5 py-1 font-mono text-[11px] text-ink"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
                    >
                      {hasGallery ? (
                        <Images className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{hasGallery ? 'Ver capturas' : 'Ver detalles'}</span>
                    </button>

                    {project.repoLinks && project.repoLinks.length > 0 ? (
                      project.repoLinks.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-line-strong hover:bg-subtle"
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{repo.label}</span>
                          <ExternalLink
                            className="h-3 w-3 text-ink-secondary"
                            aria-hidden="true"
                          />
                        </a>
                      ))
                    ) : (
                      <a
                        href="#contacto"
                        onClick={(event) =>
                          handleAnchorScroll(event, '#contacto')
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-subtle/60 px-4 py-2 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-line-strong hover:text-ink"
                      >
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Código privado · Solicitar demostración</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer font-mono text-xs font-medium text-accent underline-offset-4 hover:underline"
                  >
                    Ver más →
                  </button>
                </div>
              </BentoCard>
            );
          })}
        </div>

        {/* Wide secondary Bento project */}
        {secondaryProjects.map((project) => (
          <BentoCard key={project.id} className="mt-5 p-5 sm:p-6">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  {project.subtitle}
                </p>
                <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-ink-secondary">
                  {project.problemSolved}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-line bg-subtle/70 px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ver detalles y flujo</span>
                  </button>

                  {project.repoLinks && project.repoLinks.length > 0 ? (
                    project.repoLinks.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-line-strong hover:bg-subtle"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{repo.label}</span>
                      </a>
                    ))
                  ) : (
                    <a
                      href="#contacto"
                      onClick={(event) => handleAnchorScroll(event, '#contacto')}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-subtle/60 px-4 py-2 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-line-strong hover:text-ink"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Código privado · Solicitar demostración</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer font-mono text-xs font-medium text-accent underline-offset-4 hover:underline"
                  >
                    Ver más →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Ampliar detalles de ${project.title}`}
                  className="block w-full cursor-pointer text-left"
                >
                  <ProjectPreviewFrame
                    posterUrl={project.demoPosterUrl}
                    workflowPreview={project.workflowPreview}
                    title={project.title}
                  />
                </button>
              </div>
            </div>
          </BentoCard>
        ))}
      </div>

      <VideoDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
