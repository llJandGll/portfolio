import { profile } from '@/data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-8 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="font-mono">
          © {currentYear} {profile.fullName} · {profile.location}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>
          {profile.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              GitHub
            </a>
          )}
          <a
            href={profile.cvUrl}
            download={profile.cvFileName}
            className="transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            Descargar CV
          </a>
        </div>
      </div>
    </footer>
  );
}
