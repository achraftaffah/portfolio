/** Copy and channels for the Contact section. */

import { PERSON } from './person';

/** Pre-selected and selectable reasons in the contact form. */
export const CONTACT_REASONS: readonly string[] = [
  'Full-time backend role',
  'Contract or freelance',
  'Technical collaboration',
  'Something else',
];

export interface ContactLink {
  label: string;
  /** Human-readable value shown in the UI. */
  value: string;
  href: string;
  /** Text placed on the clipboard by the copy button. */
  copy: string;
  icon: string;
}

/** Contact channels in display order. */
export const CONTACT_LINKS: readonly ContactLink[] = [
  { label: 'Email', value: PERSON.email, href: `mailto:${PERSON.email}`, copy: PERSON.email, icon: 'mail' },
  { label: 'Phone', value: PERSON.phone, href: PERSON.phoneHref, copy: PERSON.phone, icon: 'phone' },
  { label: 'LinkedIn', value: PERSON.linkedinLabel, href: PERSON.linkedin, copy: PERSON.linkedin, icon: 'linkedin' },
  { label: 'GitHub', value: PERSON.githubLabel, href: PERSON.github, copy: PERSON.github, icon: 'github' },
];
