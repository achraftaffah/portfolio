import { MESSAGE_MIN_LENGTH, validateEmail, validateMessage, validateName } from './contact-form';

describe('contact form validation', () => {
  it('requires a name of at least two characters', () => {
    expect(validateName(' ')).toBe('Please enter your name.');
    expect(validateName('A')).toBe('Please enter your name.');
    expect(validateName('Achraf')).toBe('');
  });

  it('checks that an email is present and well formed', () => {
    expect(validateEmail('')).toBe('Please enter your email.');
    expect(validateEmail('not-an-email')).toBe('That email address doesn’t look right.');
    expect(validateEmail('recruiter@example.com')).toBe('');
  });

  it('reports how many characters are missing from the message', () => {
    const short = 'Too short';
    const error = validateMessage(short);
    expect(error).toContain(`at least ${MESSAGE_MIN_LENGTH} characters`);
    expect(error).toContain(`${MESSAGE_MIN_LENGTH - short.length} to go`);
    expect(validateMessage('x'.repeat(MESSAGE_MIN_LENGTH))).toBe('');
  });
});
