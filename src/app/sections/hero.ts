import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactDialog } from '../shared/contact-modal';
import { Icon, IconName } from '../shared/icon';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <section class="dot-panel pb-16 pt-32 sm:pb-24 sm:pt-40" aria-labelledby="hero-title">
      <!--
        Mobile : les colonnes s'effacent (display: contents) et l'ordre met les chiffres en avant :
        accroche → exemple chiffré → promesse → boutons → formation → services.
        Ordinateur (lg) : deux colonnes, ordre normal.
      -->
      <div
        class="mx-auto grid max-w-6xl items-center px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-14"
      >
        <div class="contents lg:block">
          <p class="order-1 text-sm font-bold uppercase tracking-[0.14em] text-text-muted lg:order-none">
            Camille Hayot · Développeur full stack indépendant
          </p>
          <h1
            id="hero-title"
            class="order-2 mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:order-none xl:text-[3.5rem]"
          >
            Moins de temps perdu,<br />
            <span class="text-secondary">plus de valeur créée.</span>
          </h1>
          <p class="order-3 mt-6 text-xl text-text-muted sm:text-2xl lg:order-none">
            Le temps est précieux. <strong class="font-bold text-primary">Automatisez-le.</strong>
          </p>
          <p
            class="order-7 mt-10 max-w-xl text-base leading-relaxed text-text sm:text-lg lg:order-none lg:mt-4"
          >
            Formé à la comptabilité et au contrôle de gestion, je conçois des outils pensés pour
            votre rentabilité et votre trésorerie, pas seulement pour la technique.
          </p>
          <p class="order-8 mt-3 text-sm font-semibold text-text-muted lg:order-none">
            <span class="whitespace-nowrap text-primary">Plus de 7 ans d’expérience&nbsp;:</span>{{ ' ' }}
            @for (tech of stack; track tech; let last = $last) {
              <span class="whitespace-nowrap">{{ tech }}</span>@if (!last) { · }
            }
          </p>

          <!-- Services : icône + texte, sans cadre, pour ne pas ressembler à des boutons -->
          <ul class="order-9 mt-8 flex flex-wrap gap-x-7 gap-y-4 lg:order-none">
            @for (pill of pills; track pill.label) {
              <li class="inline-flex items-center gap-2.5 text-sm font-bold text-primary sm:text-base">
                <span
                  class="flex size-8 shrink-0 items-center justify-center rounded-full"
                  [class]="
                    pill.featured
                      ? 'halo-pulse bg-accent text-primary'
                      : 'bg-surface text-secondary shadow-soft'
                  "
                >
                  <app-icon [name]="pill.icon" [size]="16" />
                </span>
                {{ pill.label }}
              </li>
            }
          </ul>

          <div class="order-6 mt-8 flex flex-col gap-3 sm:flex-row lg:order-none lg:mt-10">
            <button
              type="button"
              class="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-surface shadow-soft transition-colors hover:bg-primary-hover"
              (click)="contact.open()"
            >
              <app-icon name="mail" [size]="18" />
              Contactez-moi, on discute
            </button>
            <a
              routerLink="."
              fragment="etudes-de-cas"
              class="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 font-bold text-primary transition-colors hover:border-secondary hover:text-secondary"
            >
              Voir des projets
              <app-icon name="arrow-right" [size]="18" />
            </a>
          </div>
        </div>

        <!-- Exemple chiffré : la douleur → ce qu'on automatise → ce que ça rapporte -->
        <div class="contents lg:flex lg:flex-col lg:gap-4">
          <div class="order-4 mt-8 rounded-3xl bg-surface p-6 shadow-card sm:p-8 lg:order-none lg:mt-0">
            <p class="text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
              Exemple · Relances clients
            </p>
            <ol class="mt-5">
              @for (step of example; track step.label; let last = $last) {
                <li class="flex gap-4">
                  <!-- Colonne des ronds, reliés par des pointillés verticaux -->
                  <span class="flex w-12 shrink-0 flex-col items-center">
                    <span
                      class="flex size-12 shrink-0 items-center justify-center rounded-full"
                      [class]="
                        step.featured
                          ? 'halo-pulse bg-accent text-primary'
                          : 'border-2 border-border bg-surface text-secondary'
                      "
                    >
                      <app-icon [name]="step.icon" [size]="22" />
                    </span>
                    @if (!last) {
                      <span
                        aria-hidden="true"
                        class="my-2 min-h-4 flex-1 border-l-2 border-dashed border-secondary/40"
                      ></span>
                    }
                  </span>
                  <span class="min-w-0 pt-1" [class.pb-4]="!last">
                    <span class="block text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
                      {{ step.label }}
                    </span>
                    <span class="mt-0.5 block font-extrabold text-primary">{{ step.title }}</span>
                    <span class="block text-sm leading-snug text-text-muted">{{ step.text }}</span>
                  </span>
                </li>
              }
            </ol>
            <p class="mt-5 rounded-2xl bg-background-alt p-4 text-center">
              <span class="block text-sm font-semibold text-text-muted">Soit environ</span>
              <span class="block text-2xl font-extrabold text-primary">7 900 € par an</span>
            </p>
          </div>

          <!-- La promesse : une première version en 2 à 3 semaines -->
          <div
            class="order-5 mt-4 flex items-center gap-4 rounded-3xl bg-primary p-5 shadow-card sm:p-6 lg:order-none lg:mt-0"
          >
            <span
              class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary"
            >
              <app-icon name="calendar" [size]="22" />
            </span>
            <p class="min-w-0">
              <span class="block text-2xl font-extrabold text-surface">2 à 3 semaines</span>
              <span class="block text-sm leading-snug text-surface/80">
                pour une première version utilisable par vos équipes
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly contact = inject(ContactDialog);

  protected readonly pills: { icon: IconName; label: string; featured?: boolean }[] = [
    { icon: 'zap', label: 'Automatisation', featured: true },
    { icon: 'monitor', label: 'Refonte de site web' },
    { icon: 'gauge', label: 'Optimisation' },
  ];

  /** Stack principale, en second plan sous l'accroche. */
  protected readonly stack = ['Angular', 'Vue.js', 'TypeScript', 'Node.js', 'PHP / Laravel'];

  /**
   * Exemple chiffré : la douleur, ce qu'on automatise, ce que ça rapporte.
   * Mêmes chiffres que l'exemple de rentabilité de « Vos enjeux » (5 h × 45 sem. × 35 €/h).
   */
  protected readonly example: {
    icon: IconName;
    label: string;
    title: string;
    text: string;
    featured?: boolean;
  }[] = [
    {
      icon: 'clock',
      label: 'Avant',
      title: '5 h par semaine',
      text: 'à écrire et suivre les relances à la main',
    },
    {
      icon: 'zap',
      label: 'Automatisation',
      title: 'Les relances partent seules',
      text: 'au bon moment, et vous voyez qui a payé',
      featured: true,
    },
    {
      icon: 'trending-up',
      label: 'Après',
      title: '5 h gagnées chaque semaine',
      text: 'pour le travail qui compte vraiment',
    },
  ];
}
