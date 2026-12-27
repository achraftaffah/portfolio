import { DestroyRef, Injectable, inject } from '@angular/core';

/** Contact form values collected in the UI; the transport adds FormSubmit's control fields. */
export interface ContactMessage {
  name: string;
  email: string;
  company: string;
  reason: string;
  message: string;
  /** Honeypot value — must stay empty for a human sender. */
  honeypot: string;
}

/**
 * FormSubmit relays the contact form to Achraf's inbox without a backend or API key.
 * AJAX guide: https://formsubmit.co/ajax-documentation
 */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/taffahachraf184@gmail.com';
/**
 * Sent as FormSubmit's `_url` control field so submissions are accepted even when a
 * browser or privacy setting strips the Referer header. Update if the site moves domains.
 */
const FORM_PAGE_URL = 'https://achraf-taffah-portfolio.netlify.app/';
/** Abort a hanging request so the visitor sees the direct-email fallback instead of a stuck spinner. */
const SEND_TIMEOUT_MS = 15_000;

/**
 * Transport layer for the contact form: turns a validated form value into the
 * FormSubmit payload, posts it as JSON, and rejects on network errors, timeouts
 * or FormSubmit-side rejections. An in-flight request is aborted on destroy.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly destroyRef = inject(DestroyRef);
  private inFlight: AbortController | undefined;

  constructor() {
    this.destroyRef.onDestroy(() => this.inFlight?.abort());
  }

  async send(input: ContactMessage): Promise<void> {
    const controller = new AbortController();
    this.inFlight = controller;
    const timeout = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);

    // FormSubmit control fields (`_...`) shape the email; the rest become its table rows.
    const payload = {
      name: input.name,
      email: input.email,
      _replyto: input.email,
      company: input.company,
      reason: input.reason,
      message: input.message,
      _subject: `Portfolio contact — ${input.reason} from ${input.name}`,
      _template: 'table',
      _captcha: 'false',
      _url: FORM_PAGE_URL,
      _honey: input.honeypot,
    };

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      // FormSubmit replies HTTP 200 even when it rejects a submission, so check `success` explicitly.
      const result = (await response.json().catch(() => null)) as { success?: string | boolean } | null;
      if (!response.ok || String(result?.success) !== 'true') {
        throw new Error(`Contact form failed with ${response.status}`);
      }
    } finally {
      clearTimeout(timeout);
      if (this.inFlight === controller) this.inFlight = undefined;
    }
  }
}
