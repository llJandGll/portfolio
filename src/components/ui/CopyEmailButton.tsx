import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { EmailParts } from '@/data/profile';

interface CopyEmailButtonProps {
  emailParts: EmailParts;
  className?: string;
  label?: string;
}

/**
 * Reassembles the email only in memory inside the event handler
 * so no plain-text address is ever exposed in static HTML/DOM.
 */
function buildEmail(parts: EmailParts): string {
  const atSymbol = String.fromCharCode(64);
  return `${parts.user}${atSymbol}${parts.domain}.${parts.tld}`;
}

export function CopyEmailButton({
  emailParts,
  className = '',
  label = 'Copiar correo',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const email = buildEmail(emailParts);

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={[
        'inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)]',
        'transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]',
        'active:scale-[0.98] touch-manipulation cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
          <span>Correo copiado</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
