import type { NormalizedContactPayload } from '../../shared/contact';

export interface RenderedContactEmail {
  subject: string;
  html: string;
  text: string;
}

const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

/**
 * Builds sanitized HTML and plain-text representations for incoming contact messages.
 */
export function buildContactEmail(
  payload: NormalizedContactPayload
): RenderedContactEmail {
  const subjectLabel = payload.subject || `Mensaje de ${payload.name}`;
  const subject = `[Portafolio] ${subjectLabel}`;

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject || 'Sin asunto');
  const safeMessageHtml = escapeHtml(payload.message).replace(/\n/g, '<br />');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #18181b; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7; border-radius: 12px;">
      <h2 style="margin: 0 0 16px; font-size: 18px; color: #09090b;">
        Nuevo mensaje desde jezedev.pro
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tr>
          <td style="padding: 6px 0; color: #71717a; width: 90px;"><strong>Nombre:</strong></td>
          <td style="padding: 6px 0; color: #09090b;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #71717a;"><strong>Correo:</strong></td>
          <td style="padding: 6px 0; color: #09090b;">${safeEmail}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #71717a;"><strong>Asunto:</strong></td>
          <td style="padding: 6px 0; color: #09090b;">${safeSubject}</td>
        </tr>
      </table>
      <div style="padding: 16px; background-color: #f4f4f5; border-radius: 8px; font-size: 14px; line-height: 1.6; color: #18181b;">
        ${safeMessageHtml}
      </div>
    </div>
  `.trim();

  const text = [
    'Nuevo mensaje desde jezedev.pro',
    '',
    `Nombre: ${payload.name}`,
    `Correo: ${payload.email}`,
    `Asunto: ${payload.subject || 'Sin asunto'}`,
    '',
    'Mensaje:',
    payload.message,
  ].join('\n');

  return { subject, html, text };
}
