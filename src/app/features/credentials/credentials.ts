import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CERTIFICATIONS, EDUCATION, INTERESTS, LANGUAGES } from '@core/data';
import { Reveal } from '@shared/reveal.directive';

/** Background section: education, hackathon award, certifications, languages and interests. */
@Component({
  selector: 'app-credentials',
  imports: [MatIconModule, Reveal],
  templateUrl: './credentials.html',
  styleUrl: './credentials.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Credentials {
  protected readonly education = EDUCATION;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly languages = LANGUAGES;
  protected readonly interests = INTERESTS;
  /** Proficiency scale used to draw the language dots. */
  protected readonly levels = [1, 2, 3, 4];
}
