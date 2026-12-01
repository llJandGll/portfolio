import {
  validateContactPayload,
  type ContactApiResponse,
} from '../../shared/contact';
import { getMailConfig, MailConfigError } from '../lib/config';
import { sendContactEmail } from '../lib/resendMailer';

function jsonResponse(
  status: number,
  body: ContactApiResponse,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

async function parseJsonBody(request: Request): Promise<unknown | null> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export default async function contactHandler(
  request: Request
): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse(
      405,
      { ok: false, error: 'Método no permitido.' },
      { Allow: 'POST' }
    );
  }

  const rawBody = await parseJsonBody(request);
  if (rawBody === null) {
    return jsonResponse(400, {
      ok: false,
      error: 'Cuerpo de la solicitud inválido.',
    });
  }

  const validation = validateContactPayload(rawBody);
  if (!validation.ok) {
    return jsonResponse(400, { ok: false, error: validation.error });
  }

  try {
    const config = getMailConfig();
    const delivery = await sendContactEmail(config, validation.data);

    if (!delivery.ok) {
      return jsonResponse(502, { ok: false, error: delivery.error });
    }

    return jsonResponse(200, { ok: true });
  } catch (error) {
    if (error instanceof MailConfigError) {
      console.error('[contact] Configuration error:', error.message);
      return jsonResponse(500, {
        ok: false,
        error: 'El servicio de correo aún no está configurado en el servidor.',
      });
    }

    console.error('[contact] Unexpected error:', error);
    return jsonResponse(500, {
      ok: false,
      error: 'Ocurrió un error inesperado al enviar el mensaje.',
    });
  }
}
