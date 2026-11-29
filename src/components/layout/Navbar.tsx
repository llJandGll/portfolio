import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '@/data/profile';
import type { Theme } from '@/hooks/useTheme';
import { smoothScrollToId } from '@/utils/smoothScroll';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isDark = theme === 'dark';

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    setMobileMenuOpen(false);
    smoothScrollToId(href, 560);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)]/80 bg-[var(--bg-canvas)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={(event) => handleNavClick(event, '#inicio')}
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 group-hover:border-[var(--border-strong)]">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">Jesús Zeballos</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-1.5 py-1"
        >
          <ul className="flex items-center gap-0.5">
            {profile.navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  className="block rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            }
            title={isDark ? 'Modo claro' : 'Modo oscuro'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] active:scale-[0.96] touch-manipulation cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={profile.cvUrl}
            download={profile.cvFileName}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileMenuOpen
                ? 'Cerrar menú de navegación'
                : 'Abrir menú de navegación'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden"
          >
            <nav
              aria-label="Navegación móvil"
              className="mx-auto max-w-6xl px-4 py-3"
            >
              <ul className="flex flex-col gap-1">
                {profile.navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(event) => handleNavClick(event, item.href)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                <a
                  href={profile.cvUrl}
                  download={profile.cvFileName}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--text-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-canvas)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Descargar CV (PDF)</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
