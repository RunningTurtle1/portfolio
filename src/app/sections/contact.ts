import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../site.config';
import { ContactDialog } from '../shared/contact-modal';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <section id="contact" class="py-20 sm:py-28" aria-labelledby="contact-title">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          class="dot-panel relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <div
            class="mx-auto flex size-16 items-center justify-center rounded-full bg-accent text-primary halo-pulse halo-pulse-lg"
          >
            <app-icon name="mail" [size]="28" />
          </div>
          <p class="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-secondary-dark">
            Contact
          </p>
          <h2
            id="contact-title"
            class="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-5xl"
          >
            Parlons de votre projet
          </h2>
          <p class="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-text-muted">
            Décrivez-moi en quelques lignes la tâche qui vous fait perdre du temps. Je vous réponds
            sous 48 h avec une première idée de solution.
          </p>

          <button
            type="button"
            class="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-surface shadow-card transition-colors hover:bg-primary-hover"
            (click)="contact.open()"
          >
            <app-icon name="mail" [size]="20" />
            Contactez-moi, on discute
          </button>
          <p class="mt-5 text-text-muted">
            ou écrivez-moi directement à
            <a
              [href]="mailto"
              class="font-semibold text-secondary-dark underline-offset-4 hover:underline"
              >{{ email }}</a
            >
          </p>
          @if (links.length) {
            <p class="mt-3 text-text-muted">
              Retrouvez-moi aussi sur
              @for (link of links; track link.label; let last = $last) {
                <a
                  [href]="link.url"
                  target="_blank"
                  rel="noopener"
                  class="font-semibold text-secondary-dark underline-offset-4 hover:underline"
                  >{{ link.label }}</a>{{ last ? '' : ' · ' }}
              }
            </p>
          }

          <ul class="mt-10 flex flex-wrap justify-center gap-3">
            @for (item of reassurance; track item) {
              <li
                class="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-primary shadow-soft"
              >
                <app-icon name="check" [size]="16" [strokeWidth]="3" class="text-accent-dark" />
                {{ item }}
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly contact = inject(ContactDialog);
  protected readonly email = SITE.email;
  protected readonly mailto = `mailto:${SITE.email}`;
  protected readonly reassurance = [
    'Premier échange offert (30 min)',
    'Devis au forfait',
    'Français ou anglais',
  ];
  protected readonly links = [
    { label: 'LinkedIn', url: SITE.links.linkedin },
    { label: 'Malt', url: SITE.links.malt },
  ].filter((link) => !!link.url);
}
