import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers, ShieldCheck, X } from 'lucide-react';
import type { ProjectItem } from '@/data';
import { ProjectPreviewFrame } from '@/components/ui/ProjectPreviewFrame';

interface VideoDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function VideoDemoModal({ project, onClose }: VideoDemoModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const gallery = project?.gallery ?? [];
  const totalSlides = gallery.length;

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && totalSlides > 1) {
        setActiveSlide((prev) => (prev + 1) % totalSlides);
      } else if (event.key === 'ArrowLeft' && totalSlides > 1) {
        setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, totalSlides]);

  const currentSlide = gallery[activeSlide];

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 10 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
              <div>
                <h3
                  id="demo-modal-title"
                  className="text-base font-semibold text-ink sm:text-lg"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                  {project.subtitle}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del proyecto"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line text-ink-secondary transition-colors duration-150 hover:border-line-strong hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              {currentSlide ? (
                <div className="space-y-3">
                  <div className="relative overflow-hidden rounded-xl border border-line bg-canvas">
                    <img
                      src={currentSlide.src}
                      alt={currentSlide.caption}
                      className="max-h-110 w-full bg-canvas object-contain"
                    />

                    {totalSlides > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide(
                              (prev) => (prev - 1 + totalSlides) % totalSlides
                            )
                          }
                          aria-label="Captura anterior"
                          className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-sm transition-colors hover:border-line-strong"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide((prev) => (prev + 1) % totalSlides)
                          }
                          aria-label="Siguiente captura"
                          className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-sm transition-colors hover:border-line-strong"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
                    <p>{currentSlide.caption}</p>
                    <span className="font-mono tabular-nums text-ink-muted">
                      {activeSlide + 1} / {totalSlides}
                    </span>
                  </div>

                  {totalSlides > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {gallery.map((item, idx) => {
                        const isSelected = idx === activeSlide;
                        return (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => setActiveSlide(idx)}
                            aria-label={`Ver captura ${idx + 1}: ${item.caption}`}
                            className={[
                              'h-14 w-24 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-opacity',
                              isSelected
                                ? 'border-accent opacity-100 ring-1 ring-accent'
                                : 'border-line opacity-65 hover:opacity-100',
                            ].join(' ')}
                          >
                            <img
                              src={item.src}
                              alt=""
                              className="h-full w-full object-cover object-top"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <ProjectPreviewFrame
                  posterUrl={project.demoPosterUrl}
                  workflowPreview={project.workflowPreview}
                  title={project.title}
                />
              )}

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-line bg-subtle/50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <ShieldCheck
                      className="h-4 w-4 text-emerald-500"
                      aria-hidden="true"
                    />
                    <h4>¿Qué problema resuelve?</h4>
                  </div>
                  <ul className="mt-3 space-y-3">
                    {project.problemDetails.map((point) => (
                      <li key={point.title} className="text-xs leading-relaxed">
                        <p className="font-semibold text-ink">{point.title}</p>
                        <p className="mt-0.5 text-ink-secondary">
                          {point.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-line bg-subtle/50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
                    <h4>Arquitectura y funcionalidades clave</h4>
                  </div>
                  <ul className="mt-3 space-y-3">
                    {project.architectureDetails.map((point) => (
                      <li key={point.title} className="text-xs leading-relaxed">
                        <p className="font-semibold text-ink">{point.title}</p>
                        <p className="mt-0.5 text-ink-secondary">
                          {point.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-line bg-canvas p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Stack completo por capas
                </p>
                <dl className="mt-3 space-y-2 text-xs">
                  {project.layerStack.map((entry) => (
                    <div
                      key={entry.layer}
                      className="flex flex-col gap-1 sm:flex-row sm:gap-3"
                    >
                      <dt className="min-w-47.5 shrink-0 font-semibold text-ink">
                        {entry.layer}:
                      </dt>
                      <dd className="leading-relaxed text-ink-secondary">
                        {entry.items}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
