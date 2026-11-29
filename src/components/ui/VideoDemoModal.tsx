import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { ProjectPreviewFrame } from '@/components/ui/ProjectPreviewFrame';

interface VideoDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function VideoDemoModal({ project, onClose }: VideoDemoModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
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
            className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
          />

          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4">
              <div>
                <h3
                  id="demo-modal-title"
                  className="text-base font-semibold text-[var(--text-primary)]"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar vista previa"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {project.demoVideoUrl ? (
                <video
                  src={project.demoVideoUrl}
                  poster={project.demoPosterUrl}
                  controls
                  playsInline
                  className="aspect-video w-full rounded-xl border border-[var(--border-subtle)] bg-black"
                />
              ) : (
                <ProjectPreviewFrame
                  variant={project.previewVariant}
                  posterUrl={project.demoPosterUrl}
                  title={project.title}
                />
              )}

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                <p className="font-medium text-[var(--text-primary)]">
                  {project.problemSolved}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {project.demoNotes}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
