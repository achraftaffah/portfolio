import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CONTACT_LINKS, CONTACT_REASONS, PERSON } from '@core/data';
import { Reveal } from '@shared/reveal.directive';
import { copyText } from '@shared/utils';
import {
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
  ValidatedField,
  validateEmail,
  validateMessage,
  validateName,
} from './contact-form';
import { ContactService } from './contact.service';

type TextField = 'name' | 'email' | 'company' | 'message' | 'honeypot';
type ContactLink = (typeof CONTACT_LINKS)[number];

/** Contact row plus a break-friendly split of email addresses (local part + `@domain`). */
type ContactLinkView = ContactLink & {
  emailLocal: string;
  emailDomain: string;
};

/**
 * Contact section: copyable contact details and the validated message form.
 * Validation lives in `contact-form.ts`, delivery in `ContactService`; this
 * component only owns the UI state, focus handling and copy feedback.
 */
@Component({
  selector: 'app-contact',
  imports: [MatIconModule, Reveal],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css', './contact-form.css', './contact-states.css', './contact-responsive.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly snack = inject(MatSnackBar);
  private readonly contact = inject(ContactService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly nameInput = viewChild<ElementRef<HTMLInputElement>>('nameInput');
  private readonly emailInput = viewChild<ElementRef<HTMLInputElement>>('emailInput');
  private readonly messageInput = viewChild<ElementRef<HTMLTextAreaElement>>('messageInput');
  private readonly successEl = viewChild<ElementRef<HTMLElement>>('successEl');
  private readonly errorEl = viewChild<ElementRef<HTMLElement>>('errorEl');

  private copyTimer: ReturnType<typeof setTimeout> | undefined;
  private readonly focusTimers: ReturnType<typeof setTimeout>[] = [];

  protected readonly person = PERSON;
  protected readonly links: ContactLinkView[] = CONTACT_LINKS.map((link) => {
    const at = link.value.indexOf('@');
    return at > 0
      ? { ...link, emailLocal: link.value.slice(0, at), emailDomain: link.value.slice(at) }
      : { ...link, emailLocal: link.value, emailDomain: '' };
  });
  protected readonly reasons = CONTACT_REASONS;
  protected readonly minMessage = MESSAGE_MIN_LENGTH;
  protected readonly maxMessage = MESSAGE_MAX_LENGTH;

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly company = signal('');
  protected readonly reason = signal<string>(CONTACT_REASONS[0]);
  protected readonly message = signal('');
  protected readonly honeypot = signal('');

  protected readonly nameError = signal('');
  protected readonly emailError = signal('');
  protected readonly messageError = signal('');

  protected readonly sending = signal(false);
  protected readonly done = signal(false);
  protected readonly failed = signal(false);
  protected readonly firstName = signal('');
  protected readonly copied = signal('');

  constructor() {
    this.destroyRef.onDestroy(() => {
      clearTimeout(this.copyTimer);
      this.focusTimers.forEach((timer) => clearTimeout(timer));
    });
  }

  protected onText(field: TextField, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this[field].set(value);

    // Re-validate live only after a field has already shown an error.
    if (field === 'name' && this.nameError()) this.nameError.set(this.checkName());
    if (field === 'email' && this.emailError()) this.emailError.set(this.checkEmail());
    if (field === 'message' && this.messageError()) this.messageError.set(this.checkMessage());
  }

  protected onReason(event: Event): void {
    this.reason.set((event.target as HTMLSelectElement).value);
  }

  protected onBlur(field: ValidatedField): void {
    if (!this[field]().trim()) return;
    if (field === 'name') this.nameError.set(this.checkName());
    if (field === 'email') this.emailError.set(this.checkEmail());
    if (field === 'message') this.messageError.set(this.checkMessage());
  }

  protected async submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (this.sending() || this.done()) return;

    this.failed.set(false);
    this.nameError.set(this.checkName());
    this.emailError.set(this.checkEmail());
    this.messageError.set(this.checkMessage());

    if (this.nameError() || this.emailError() || this.messageError()) {
      if (this.nameError()) this.nameInput()?.nativeElement.focus();
      else if (this.emailError()) this.emailInput()?.nativeElement.focus();
      else this.messageInput()?.nativeElement.focus();
      return;
    }

    const name = this.name().trim();
    const first = name.split(/\s+/)[0];
    this.sending.set(true);

    try {
      await this.contact.send({
        name,
        email: this.email().trim(),
        company: this.company().trim(),
        reason: this.reason(),
        message: this.message().trim(),
        honeypot: this.honeypot(),
      });
      this.resetFields();
      this.firstName.set(first);
      this.done.set(true);
      this.later(() => this.successEl()?.nativeElement.focus({ preventScroll: true }));
    } catch {
      this.failed.set(true);
      this.later(() => this.errorEl()?.nativeElement.focus({ preventScroll: true }));
    } finally {
      this.sending.set(false);
    }
  }

  protected again(): void {
    this.done.set(false);
    this.failed.set(false);
    this.later(() => this.nameInput()?.nativeElement.focus({ preventScroll: true }));
  }

  protected async copy(link: ContactLinkView): Promise<void> {
    const ok = await copyText(link.copy);
    this.snack.open(ok ? 'Copied to clipboard' : 'Copy failed — select the text instead', undefined, {
      duration: 2200,
      panelClass: 'toast-snack',
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
    });

    if (!ok) return;
    this.copied.set(link.label);
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copied.set(''), 1600);
  }

  protected copyLabel(link: ContactLinkView): string {
    const noun =
      link.label === 'Email' ? 'email address' : link.label === 'Phone' ? 'phone number' : `${link.label} URL`;
    return `Copy ${noun}`;
  }

  private checkName(): string {
    return validateName(this.name());
  }

  private checkEmail(): string {
    return validateEmail(this.email());
  }

  private checkMessage(): string {
    return validateMessage(this.message());
  }

  /** Clears the form after a successful send, keeping the success state on screen. */
  private resetFields(): void {
    this.name.set('');
    this.email.set('');
    this.company.set('');
    this.reason.set(CONTACT_REASONS[0]);
    this.message.set('');
    this.honeypot.set('');
    this.nameError.set('');
    this.emailError.set('');
    this.messageError.set('');
  }

  /** Defers focus until Angular has rendered the success/error panel. */
  private later(fn: () => void): void {
    this.focusTimers.push(setTimeout(fn, 0));
  }
}
