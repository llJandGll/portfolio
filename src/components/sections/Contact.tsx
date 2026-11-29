import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '@/data/profile';
import { BentoCard } from '@/components/ui/BentoCard';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Por favor ingresa tu nombre completo para poder responderte.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Por favor ingresa un correo electrónico válido.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMsg(
        'Cuéntame brevemente en qué proyecto o vacante podemos colaborar (mínimo 10 caracteres).'
      );
      return;
    }

    setErrorMsg(null);
    setSubmittedName(trimmedName);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <h2
            id="contacto-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl"
          >
            Contacto
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Disponible para entrevistas técnicas, posiciones Full-Stack y proyectos de automatización.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <BentoCard className="flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Canales directos
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Para evitar spam automatizado, mi correo no se muestra en texto plano en el HTML. Puedes copiarlo con un clic o escribirme desde el formulario.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <CopyEmailButton
                  emailParts={profile.emailParts}
                  className="rounded-xl px-4 py-2.5"
                />

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[var(--text-secondary)]"
                    aria-hidden="true"
                  />
                </a>

                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-secondary)]">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
                <span>{profile.location} · Trabajo remoto o presencial</span>
              </p>
              <a
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)] transition-opacity hover:opacity-80"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Descargar currículum en PDF (2026)</span>
              </a>
            </div>
          </BentoCard>

          {/* Right Functional Contact Form */}
          <BentoCard interactive={false} className="p-6 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--text-primary)]"
                  >
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (submittedName) setSubmittedName(null);
                    }}
                    placeholder="Tu nombre"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--border-strong)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--text-primary)]"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (submittedName) setSubmittedName(null);
                    }}
                    placeholder="tu@correo.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--border-strong)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[var(--text-primary)]"
                >
                  Asunto (opcional)
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (submittedName) setSubmittedName(null);
                  }}
                  placeholder="Ej. Entrevista Desarrollador Full-Stack"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--border-strong)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--text-primary)]"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (submittedName) setSubmittedName(null);
                  }}
                  placeholder="Cuéntame sobre el puesto, proyecto o consulta..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--border-strong)]"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-500"
                >
                  {errorMsg}
                </p>
              )}

              {submittedName && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-xs text-emerald-500"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p className="leading-relaxed">
                    ¡Mensaje recibido, {submittedName}! Gracias por escribirme. Te responderé a la brevedad.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Respuesta habitual en menos de 24 h
                </span>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-canvas)] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar mensaje</span>
                </button>
              </div>
            </form>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
