import { useRef, type MouseEvent, type ReactNode } from 'react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function BentoCard({
  children,
  className = '',
  interactive = true,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handlePointerMove}
      className={[
        'group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90',
        'transition-colors duration-200 hover:border-[var(--border-strong)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 0%), var(--spotlight-surface), transparent 65%)',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
