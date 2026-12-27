/**
 * Pure validation rules and limits for the contact form.
 * Kept free of Angular so the rules are easy to read, reuse and unit test.
 */

export type ValidatedField = 'name' | 'email' | 'message';

export const MESSAGE_MIN_LENGTH = 20;
export const MESSAGE_MAX_LENGTH = 4000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an error message, or an empty string when the name is valid. */
export function validateName(value: string): string {
  return value.trim().length < 2 ? 'Please enter your name.' : '';
}

/** Returns an error message, or an empty string when the email looks valid. */
export function validateEmail(value: string): string {
  const email = value.trim();
  if (!email) return 'Please enter your email.';
  return EMAIL_PATTERN.test(email) ? '' : 'That email address doesn’t look right.';
}

/** Returns an error message (including how many characters are missing), or an empty string. */
export function validateMessage(value: string): string {
  const length = value.trim().length;
  return length < MESSAGE_MIN_LENGTH
    ? `Please add a little more detail (at least ${MESSAGE_MIN_LENGTH} characters, ${MESSAGE_MIN_LENGTH - length} to go).`
    : '';
}
