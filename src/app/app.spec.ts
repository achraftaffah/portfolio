import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { appConfig } from './app.config';

describe('App', () => {
  beforeAll(() => {
    // jsdom does not implement the browser observers used by the reveal directive.
    if (!window.matchMedia) {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: () => ({ matches: false, media: '', addEventListener() {}, removeEventListener() {} }),
      });
    }
    if (!('IntersectionObserver' in window)) {
      Object.defineProperty(window, 'IntersectionObserver', {
        writable: true,
        value: class {
          observe() {}
          unobserve() {}
          disconnect() {}
        },
      });
    }
    if (!('ResizeObserver' in window)) {
      Object.defineProperty(window, 'ResizeObserver', {
        writable: true,
        value: class {
          observe() {}
          unobserve() {}
          disconnect() {}
        },
      });
    }
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [...(appConfig.providers ?? [])],
    }).compileComponents();
  });

  it('should create the app and render the portfolio sections', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance).toBeTruthy();
    expect(compiled.querySelector('h1')?.textContent).toContain('Backend engineer');
    expect(compiled.querySelectorAll('main section').length).toBeGreaterThanOrEqual(6);
  });
});
