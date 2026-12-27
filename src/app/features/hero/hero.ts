import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MARQUEE_STACK, PERSON } from '@core/data';
import { HeroScene } from './hero-scene';

/**
 * Hero section: positioning, quick stats, CV link, interactive 3D
 * microservices architecture scene, and a core-technology index strip.
 */
@Component({
  selector: 'app-hero',
  imports: [MatIconModule, HeroScene],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css', './hero-marquee.css', './hero-responsive.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly person = PERSON;
  protected readonly stack = MARQUEE_STACK;
}
