import type { ProjectWorkflowPreview } from '@/data';

interface ProjectPreviewFrameProps {
  posterUrl?: string;
  workflowPreview?: ProjectWorkflowPreview;
  title: string;
}

export function ProjectPreviewFrame({
  posterUrl,
  workflowPreview,
  title,
}: ProjectPreviewFrameProps) {
  if (posterUrl) {
    return (
      <div className="aspect-16/10 w-full overflow-hidden rounded-xl border border-line bg-subtle">
        <img
          src={posterUrl}
          alt={`Captura de pantalla de ${title}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  if (workflowPreview) {
    return (
      <div
        aria-label={`Diagrama de ${title}`}
        className="flex h-full min-h-42 w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas p-4"
      >
        <div className="flex w-full flex-col gap-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted">
            <span>{workflowPreview.label}</span>
            <span className="text-emerald-500">{workflowPreview.status}</span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {workflowPreview.steps.map((node) => (
              <div
                key={node.step}
                className="rounded-lg border border-line bg-surface p-2.5"
              >
                <span className="font-mono text-[10px] text-ink-muted">
                  {node.step}
                </span>
                <p className="mt-0.5 text-xs font-semibold text-ink">
                  {node.name}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-ink-secondary">
                  {node.meta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
