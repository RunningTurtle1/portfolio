import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Icon } from './icon';

/** Bouton flottant « Retour en haut » : visible après un écran de défilement. */
@Component({
  selector: 'app-back-to-top',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <button
      type="button"
      aria-label="Retour en haut de la page"
      title="Retour en haut"
      class="fixed bottom-5 right-5 z-30 inline-flex size-12 items-center justify-center rounded-full bg-primary text-surface shadow-card ring-2 ring-surface transition-all duration-300 hover:bg-primary-hover sm:bottom-8 sm:right-8"
      [class]="visible() ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'"
      [attr.tabindex]="visible() ? null : -1"
      [attr.aria-hidden]="visible() ? null : 'true'"
      (click)="scrollToTop()"
    >
      <app-icon name="arrow-right" [size]="22" class="-rotate-90" />
    </button>
  `,
})
export class BackToTop {
  protected readonly visible = signal(false);

  protected onScroll(): void {
    this.visible.set(window.scrollY > window.innerHeight);
  }

  protected scrollToTop(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
