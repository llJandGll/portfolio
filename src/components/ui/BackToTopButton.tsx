import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { smoothScrollToId } from '@/utils/smoothScroll';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 380);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => smoothScrollToId('#inicio', 560)}
      aria-label="Volver arriba"
      title="Volver arriba"
      className="fixed bottom-6 right-6 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/95 text-ink backdrop-blur-md transition-colors duration-150 hover:border-line-strong hover:bg-subtle active:scale-[0.96]"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
