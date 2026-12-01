import { useCallback, useState, type FormEvent } from 'react';
import {
  validateContactPayload,
  type ContactFormPayload,
} from '@shared/contact';
import { ContactApiError, sendContactMessage } from '@/services/contactApi';

export interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Encapsulates contact form state, shared validation, and async submission lifecycle.
 */
export function useContactForm() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const updateField = useCallback(
    (field: keyof ContactFormPayload, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      setErrorMsg(null);
      setSubmittedName(null);
    },
    []
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isSubmitting) return;

      const validation = validateContactPayload(form);
      if (!validation.ok) {
        setErrorMsg(validation.error);
        setSubmittedName(null);
        return;
      }

      setIsSubmitting(true);
      setErrorMsg(null);
      setSubmittedName(null);

      try {
        await sendContactMessage(validation.data);
        setSubmittedName(validation.data.name);
        setForm(INITIAL_FORM);
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setErrorMsg(
          error instanceof ContactApiError
            ? error.message
            : 'No se pudo enviar el mensaje en este momento. Intenta más tarde.'
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [form, isSubmitting]
  );

  return {
    form,
    isSubmitting,
    errorMsg,
    submittedName,
    updateField,
    handleSubmit,
  };
}
