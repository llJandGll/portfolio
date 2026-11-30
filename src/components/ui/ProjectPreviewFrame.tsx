import type { ProjectPreviewVariant } from '@/data/projects';

interface ProjectPreviewFrameProps {
  variant: ProjectPreviewVariant;
  posterUrl?: string;
  title: string;
}

export function ProjectPreviewFrame({
  variant,
  posterUrl,
  title,
}: ProjectPreviewFrameProps) {
  if (posterUrl) {
    return (
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <img
          src={posterUrl}
          alt={`Captura de pantalla de ${title}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  if (variant === 'saas-admin') {
    return (
      <div
        aria-label="Vista previa ilustrativa de MultiServices360"
        className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
      >
        <div className="flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-mono text-[11px] font-medium text-[var(--text-primary)]">
                Panel · Suscripciones y licencias
              </span>
            </div>
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
              API Limpia
            </span>
          </div>

          <div className="my-2 grid grid-cols-3 gap-2">
            {[
              { label: 'Licencias activas', value: '148' },
              { label: 'Renovaciones hoy', value: '12' },
              { label: 'Disponibilidad', value: '99.9%' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-2"
              >
                <p className="font-mono text-[10px] text-[var(--text-muted)]">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[var(--text-primary)]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            {[
              { name: 'Plan Corporativo', status: 'Activa', code: 'LIC-804' },
              { name: 'Suscripción Equipos', status: 'Por renovar', code: 'LIC-819' },
            ].map((row) => (
              <div
                key={row.code}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] px-2.5 py-1.5 font-mono text-[11px]"
              >
                <span className="truncate text-[var(--text-primary)]">
                  {row.name}
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-[var(--text-muted)]">{row.code}</span>
                  <span
                    className={
                      row.status === 'Activa'
                        ? 'text-emerald-500'
                        : 'text-amber-500'
                    }
                  >
                    {row.status}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'erp-inventory') {
    return (
      <div
        aria-label="Vista previa ilustrativa de Sistema de Gestión Comercial"
        className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
      >
        <div className="flex h-full flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
            <span className="font-mono text-[11px] font-medium text-[var(--text-primary)]">
              Gestión · Producción e inventario
            </span>
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
              PostgreSQL · Docker
            </span>
          </div>

          <div className="my-2 space-y-1.5">
            {[
              {
                batch: 'Lote #204 · Producción',
                qty: '320 kg',
                state: 'Despachado',
              },
              {
                batch: 'Lote #205 · Cámara Fría',
                qty: '185 kg',
                state: 'En inventario',
              },
              {
                batch: 'Lote #206 · Mayorista',
                qty: '95 kg',
                state: 'Validado',
              },
            ].map((item) => (
              <div
                key={item.batch}
                className="flex items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 px-2.5 py-2 font-mono text-[11px]"
              >
                <span className="truncate text-[var(--text-primary)]">
                  {item.batch}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="tabular-nums text-[var(--text-secondary)]">
                    {item.qty}
                  </span>
                  <span className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] text-emerald-500">
                    {item.state}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
            <span>Trazabilidad en tiempo real</span>
            <span>Ejemplo ilustrativo</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="Diagrama ilustrativo de flujo automatizado n8n"
      className="flex h-full min-h-[168px] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
    >
      <div className="flex w-full flex-col gap-3">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
          <span>FLUJO AUTOMATIZADO · N8N</span>
          <span className="text-emerald-500">OAuth 2.0 activo</span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { step: '01', name: 'Disparador Webhook', meta: 'Petición HTTP' },
            { step: '02', name: 'Google Workspace', meta: 'OAuth 2.0' },
            { step: '03', name: 'Sincronización', meta: 'Hojas y correo' },
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5"
            >
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                {node.step}
              </span>
              <p className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                {node.name}
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                {node.meta}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
