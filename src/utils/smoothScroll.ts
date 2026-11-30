import type { MouseEvent } from 'react';

/**
 * Smoothly scrolls to a section by hash (e.g. "#proyectos") with a controlled
 * cubic easing curve, accounting for the sticky 64px navbar height.
 */
export function smoothScrollToId(hash: string, durationMs = 560) {
  const id = hash.replace(/^#/, '');
  if (!id) return;

  const target = document.getElementById(id);
  if (!target) return;

  const headerOffset = 68;
  const startY = window.scrollY;
  const targetY =
    id === 'inicio'
      ? 0
      : Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - headerOffset
        );
  const distance = targetY - startY;

  if (Math.abs(distance) < 2) return;

  let startTime: number | null = null;
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / durationMs, 1);

    window.scrollTo(0, startY + distance * easeInOutCubic(progress));

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.history.replaceState(null, '', `#${id}`);
  window.requestAnimationFrame(step);
}

/**
 * Prevents default jump navigation for local hash links and delegates to smoothScrollToId.
 */
export function handleAnchorScroll(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
  onNavigate?: () => void
) {
  if (!href.startsWith('#')) return;
  event.preventDefault();
  onNavigate?.();
  smoothScrollToId(href, 560);
}
