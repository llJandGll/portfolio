export interface ContactFormPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface NormalizedContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactValidationResult =
  | { ok: true; data: NormalizedContactPayload }
  | { ok: false; error: string; field?: keyof ContactFormPayload };

export type ContactApiResponse =
  | { ok: true }
  | { ok: false; error: string };

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMax: 140,
  messageMin: 10,
  messageMax: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function sanitizeMessage(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim();
}

/**
 * Validates and normalizes contact form payloads consistently across
 * the React client and the Netlify serverless function.
 */
export function validateContactPayload(input: unknown): ContactValidationResult {
  if (!input || typeof input !== 'object') {
    return { ok: false, error: 'Solicitud inválida.' };
  }

  const record = input as Record<string, unknown>;
  const name = sanitizeSingleLine(record.name);
  const email = sanitizeSingleLine(record.email);
  const subject = sanitizeSingleLine(record.subject);
  const message = sanitizeMessage(record.message);

  if (name.length < CONTACT_LIMITS.nameMin) {
    return {
      ok: false,
      field: 'name',
      error: 'Por favor ingresa tu nombre completo para poder responderte.',
    };
  }

  if (name.length > CONTACT_LIMITS.nameMax) {
    return {
      ok: false,
      field: 'name',
      error: `El nombre no puede superar los ${CONTACT_LIMITS.nameMax} caracteres.`,
    };
  }

  if (!EMAIL_PATTERN.test(email) || email.length > CONTACT_LIMITS.emailMax) {
    return {
      ok: false,
      field: 'email',
      error: 'Por favor ingresa un correo electrónico válido.',
    };
  }

  if (subject.length > CONTACT_LIMITS.subjectMax) {
    return {
      ok: false,
      field: 'subject',
      error: `El asunto no puede superar los ${CONTACT_LIMITS.subjectMax} caracteres.`,
    };
  }

  if (message.length < CONTACT_LIMITS.messageMin) {
    return {
      ok: false,
      field: 'message',
      error:
        'Cuéntame brevemente en qué proyecto o vacante podemos colaborar (mínimo 10 caracteres).',
    };
  }

  if (message.length > CONTACT_LIMITS.messageMax) {
    return {
      ok: false,
      field: 'message',
      error: `El mensaje no puede superar los ${CONTACT_LIMITS.messageMax} caracteres.`,
    };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}
