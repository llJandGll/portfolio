import { useEffect, useState } from 'react';

export interface TypewriterPhrase {
  text: string;
  pauseMs?: number;
}

interface TypewriterLoopProps {
  phrases: readonly TypewriterPhrase[];
  className?: string;
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  emptyPauseMs?: number;
  initialPauseMs?: number;
}

/**
 * Snappy automatic looping typewriter that writes, pauses briefly, deletes,
 * and alternates phrases without keeping recruiters waiting.
 */
export function TypewriterLoop({
  phrases,
  className = '',
  typingSpeedMs = 42,
  deletingSpeedMs = 24,
  emptyPauseMs = 150,
  initialPauseMs = 800,
}: TypewriterLoopProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(
    () => Array.from(phrases[0]?.text ?? '').length
  );
  const [phase, setPhase] = useState<'pausing' | 'deleting' | 'typing'>(
    'pausing'
  );
  const [hasStartedLoop, setHasStartedLoop] = useState(false);

  const currentPhrase = phrases[phraseIndex] ?? phrases[0];
  const characters = Array.from(currentPhrase?.text ?? '');
  const fullLength = characters.length;

  useEffect(() => {
    if (phrases.length <= 1) return;

    let timer: number;

    if (phase === 'pausing') {
      const waitMs = hasStartedLoop
        ? (currentPhrase?.pauseMs ?? 1200)
        : initialPauseMs;

      timer = window.setTimeout(() => {
        setHasStartedLoop(true);
        setPhase('deleting');
      }, waitMs);
    } else if (phase === 'deleting') {
      if (visibleCount > 0) {
        timer = window.setTimeout(() => {
          setVisibleCount((prev) => prev - 1);
        }, deletingSpeedMs);
      } else {
        timer = window.setTimeout(() => {
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          setPhase('typing');
        }, emptyPauseMs);
      }
    } else {
      if (visibleCount < fullLength) {
        timer = window.setTimeout(() => {
          setVisibleCount((prev) => prev + 1);
        }, typingSpeedMs);
      } else {
        timer = window.setTimeout(() => {
          setPhase('pausing');
        }, 40);
      }
    }

    return () => window.clearTimeout(timer);
  }, [
    phrases.length,
    phase,
    visibleCount,
    fullLength,
    hasStartedLoop,
    initialPauseMs,
    currentPhrase?.pauseMs,
    typingSpeedMs,
    deletingSpeedMs,
    emptyPauseMs,
  ]);

  const displayedText = characters.slice(0, visibleCount).join('');

  return (
    <span className={className} aria-hidden="true">
      <span>{displayedText}</span>
      <span className="typewriter-cursor ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] rounded-sm bg-[var(--accent)] align-baseline" />
    </span>
  );
}
