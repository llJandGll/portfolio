import { Resend } from 'resend';
import type { NormalizedContactPayload } from '../../shared/contact';
import type { MailConfig } from './config';
import { buildContactEmail } from './emailTemplate';

export type MailSendResult =
  | { ok: true }
  | { ok: false; error: string };

/**
 * Resend adapter that isolates SDK details from the HTTP function controller.
 */
export async function sendContactEmail(
  config: MailConfig,
  payload: NormalizedContactPayload
): Promise<MailSendResult> {
  const resend = new Resend(config.apiKey);
  const { subject, html, text } = buildContactEmail(payload);

  const { error } = await resend.emails.send({
    from: config.from,
    to: [config.to],
    replyTo: payload.email,
    subject,
    html,
    text,
  });

  if (error) {
    console.error('[resendMailer] Failed to send email:', error.message);
    return {
      ok: false,
      error: 'No se pudo enviar el mensaje en este momento. Intenta más tarde.',
    };
  }

  return { ok: true };
}
