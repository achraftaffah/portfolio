import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PERSON } from '@core/data';

/** Site footer: identity, external links, back-to-top and colophon. */
@Component({
  selector: 'app-footer',
  imports: [MatIconModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly person = PERSON;
  protected readonly year = new Date().getFullYear();
  protected readonly links = [
    { label: 'GitHub', href: PERSON.github, external: true },
    { label: 'LinkedIn', href: PERSON.linkedin, external: true },
    { label: 'Email', href: `mailto:${PERSON.email}`, external: false },
    { label: 'CV', href: PERSON.cv, external: true },
  ];
}
