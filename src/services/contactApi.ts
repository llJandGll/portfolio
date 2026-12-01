import type { ContactApiResponse, ContactFormPayload } from '@shared/contact';

const CONTACT_ENDPOINT = '/.netlify/functions/contact';

export class ContactApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ContactApiError';
  }
}

/**
 * Dispatches a validated contact form payload to the Netlify serverless endpoint.
 */
export async function sendContactMessage(
  payload: ContactFormPayload,
  signal?: AbortSignal
): Promise<void> {
  let response: Response;

  try {
    response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    throw new ContactApiError(
      'No se pudo conectar con el servidor. Verifica tu conexión e intenta nuevamente.'
    );
  }

  let data: ContactApiResponse | null = null;
  try {
    data = (await response.json()) as ContactApiResponse;
  } catch {
    data = null;
  }

  if (!response.ok || !data?.ok) {
    throw new ContactApiError(
      data && !data.ok && data.error
        ? data.error
        : 'No se pudo enviar el mensaje en este momento. Intenta más tarde.'
    );
  }
}
