import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ContactMessage, ContactService } from './contact.service';

const MESSAGE: ContactMessage = {
  name: 'Achraf Test',
  email: 'recruiter@example.com',
  company: 'Acme',
  reason: 'Full-time backend role',
  message: 'Hello, I would like to talk about a backend role on your team.',
  honeypot: '',
};

/** Minimal Response stand-in: the service only reads ok, status and json(). */
const jsonResponse = (body: unknown, status = 200): Response =>
  ({ ok: status >= 200 && status < 300, status, json: async () => body }) as Response;

describe('ContactService', () => {
  let service: ContactService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContactService);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('posts the FormSubmit JSON payload and resolves on success', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ success: 'true' }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(service.send(MESSAGE)).resolves.toBeUndefined();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://formsubmit.co/ajax/taffahachraf184@gmail.com');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'Achraf Test',
      email: 'recruiter@example.com',
      _replyto: 'recruiter@example.com',
      company: 'Acme',
      reason: 'Full-time backend role',
      message: MESSAGE.message,
      _subject: 'Portfolio contact — Full-time backend role from Achraf Test',
      _template: 'table',
      _captcha: 'false',
      _url: 'https://achraf-taffah-portfolio.netlify.app/',
      _honey: '',
    });
  });

  it('rejects when FormSubmit answers HTTP 200 with success=false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ success: 'false', message: 'This form needs Activation.' })),
    );

    await expect(service.send(MESSAGE)).rejects.toThrow('Contact form failed with 200');
  });

  it('rejects on a network failure so the form can show its fallback', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(service.send(MESSAGE)).rejects.toThrow('Failed to fetch');
  });
});
