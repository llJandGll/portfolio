export interface MailConfig {
  apiKey: string;
  from: string;
  to: string;
}

const DEFAULT_FROM_EMAIL = 'Portafolio <contacto@jezedev.pro>';

export class MailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MailConfigError';
  }
}

/**
 * Loads and validates server-side mail environment variables.
 * Fails fast so misconfigured deployments surface clearly in logs.
 */
export function getMailConfig(): MailConfig {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  if (!apiKey) {
    throw new MailConfigError('Missing RESEND_API_KEY environment variable.');
  }

  if (!to) {
    throw new MailConfigError(
      'Missing CONTACT_TO_EMAIL environment variable.'
    );
  }

  return { apiKey, from, to };
}
