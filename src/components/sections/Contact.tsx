import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '@/data';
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
  const { contact } = profile;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg(
        'Por favor ingresa tu nombre completo para poder responderte.'
      );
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
    <section id="contacto" aria-labelledby="contacto-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <h2
            id="contacto-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {contact.title}
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
            {contact.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <BentoCard className="flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <h3 className="text-base font-semibold text-ink">
                {contact.channelsTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {contact.channelsDescription}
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong hover:bg-subtle"
                >
                  <span>LinkedIn</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-ink-secondary"
                    aria-hidden="true"
                  />
                </a>

                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong hover:bg-subtle"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-line pt-5 text-xs text-ink-secondary">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-ink" aria-hidden="true" />
                <span>
                  {profile.location} · {profile.workMode}
                </span>
              </p>
              <a
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="inline-flex items-center gap-2 font-medium text-ink transition-opacity hover:opacity-80"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{contact.cvLabel}</span>
              </a>
            </div>
          </BentoCard>

          <BentoCard interactive={false} className="p-6 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-ink"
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
                    className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-line-strong"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-ink"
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
                    className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-line-strong"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-ink"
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
                  className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-line-strong"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-ink"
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
                  className="mt-1.5 w-full resize-y rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-line-strong"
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
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    ¡Mensaje recibido, {submittedName}! Gracias por escribirme. Te
                    responderé a la brevedad.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-ink-muted">
                  {contact.responseTimeNote}
                </span>

                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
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
