import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactDialog } from '../shared/contact-modal';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <header
      class="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/90 font-sans backdrop-blur"
    >
      <!-- Liseré bleu / vert de la bannière -->
      <div class="flex h-1" aria-hidden="true">
        <span class="w-2/3 bg-secondary"></span>
        <span class="w-1/3 bg-accent"></span>
      </div>
      <nav
        class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
        [attr.aria-label]="'Navigation'"
      >
        <a
          routerLink="/"
          class="text-lg font-extrabold tracking-tight text-primary"
          (click)="open.set(false)"
        >
          Camille Hayot<span class="text-accent">.</span>
        </a>

        <ul class="hidden items-center gap-8 md:flex">
          @for (item of navItems; track item.id) {
            <li>
              <a
                [routerLink]="item.path ?? '/'"
                [fragment]="item.path ? undefined : item.id"
                class="text-sm font-semibold text-text-muted transition-colors hover:text-primary"
              >
                {{ item.label }}
              </a>
            </li>
          }
        </ul>

        <div class="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            class="inline-flex whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-bold text-surface transition-colors hover:bg-primary-hover"
            (click)="contact.open()"
          >
            Me contacter
          </button>
          <button
            type="button"
            class="inline-flex size-10 items-center justify-center rounded-full text-primary md:hidden"
            [attr.aria-expanded]="open()"
            aria-controls="menu-mobile"
            [attr.aria-label]="open() ? 'Fermer le menu' : 'Ouvrir le menu'"
            (click)="open.set(!open())"
          >
            <app-icon [name]="open() ? 'x' : 'menu'" [size]="22" />
          </button>
        </div>
      </nav>

      @if (open()) {
        <div id="menu-mobile" class="border-t border-border bg-surface px-4 pb-6 pt-2 md:hidden">
          <ul class="flex flex-col">
            @for (item of navItems; track item.id) {
              <li>
                <a
                  [routerLink]="item.path ?? '/'"
                  [fragment]="item.path ? undefined : item.id"
                  class="block py-3 text-base font-semibold text-primary"
                  (click)="open.set(false)"
                >
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
          <button
            type="button"
            class="mt-3 flex w-full justify-center rounded-full bg-primary px-4 py-3 text-sm font-bold text-surface"
            (click)="open.set(false); contact.open()"
          >
            Me contacter
          </button>
        </div>
      }
    </header>
  `,
})
export class SiteHeader {
  protected readonly contact = inject(ContactDialog);
  protected readonly open = signal(false);
  protected readonly navItems: { id: string; label: string; path?: string }[] = [
    { id: 'services', label: 'Services' },
    { id: 'etudes-de-cas', label: 'Études de cas' },
    { id: 'methode', label: 'Méthode' },
    // Page dédiée plutôt qu'une ancre de l'accueil
    { id: 'a-propos', label: 'À propos', path: '/a-propos' },
  ];
}
