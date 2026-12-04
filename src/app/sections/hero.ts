import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../site.config';
import { Icon, IconName } from '../shared/icon';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <section class="dot-panel pb-16 pt-32 sm:pb-24 sm:pt-40" aria-labelledby="hero-title">
      <div class="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.14em] text-text-muted">
            Camille Hayot · Développeur full stack indépendant
          </p>
          <h1
            id="hero-title"
            class="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-primary sm:text-5xl xl:text-6xl"
          >
            Moins de temps perdu,<br />
            <span class="text-secondary">plus de valeur créée.</span>
          </h1>
          <p class="mt-6 text-xl text-text-muted sm:text-2xl">
            Le temps est précieux. <strong class="font-bold text-primary">Automatisez-le.</strong>
          </p>
          <p class="mt-4 max-w-xl text-base leading-relaxed text-text sm:text-lg">
            Formé à la comptabilité et au contrôle de gestion, je conçois des outils pensés pour
            votre rentabilité et votre trésorerie, pas seulement pour la technique.
          </p>
          <p class="mt-3 text-sm font-semibold text-text-muted">
            @for (tech of stack; track tech; let last = $last) {
              <span class="whitespace-nowrap">{{ tech }}</span>@if (!last) { · }
            }
          </p>

          <!-- Services : icône + texte, sans cadre, pour ne pas ressembler à des boutons -->
          <ul class="mt-8 flex flex-wrap gap-x-7 gap-y-4">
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

          <div class="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              [href]="mailto"
              class="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-surface shadow-soft transition-colors hover:bg-primary-hover"
            >
              <app-icon name="mail" [size]="18" />
              Contactez-moi, on discute
            </a>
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

        <!-- Schéma : tâches répétitives → automatisation → temps gagné -->
        <div class="flex flex-col gap-6">
          <ol
            class="flex items-start justify-between rounded-3xl bg-surface p-6 shadow-card sm:p-8"
          >
            @for (step of flow; track step.label; let last = $last) {
              <li class="flex flex-1 flex-col items-center text-center">
                <span
                  class="flex items-center justify-center rounded-full"
                  [class]="
                    step.featured
                      ? 'size-16 bg-accent text-primary halo-pulse halo-pulse-lg'
                      : 'size-14 border-2 border-border bg-surface text-secondary'
                  "
                >
                  <app-icon [name]="step.icon" [size]="step.featured ? 28 : 24" />
                </span>
                <span
                  class="mt-4 text-sm font-semibold leading-snug"
                  [class]="step.featured ? 'text-primary' : 'text-text-muted'"
                >
                  {{ step.label }}
                </span>
              </li>
              @if (!last) {
                <li
                  aria-hidden="true"
                  class="mt-7 h-0 w-6 shrink-0 border-t-2 border-dashed border-secondary/40 sm:w-10"
                ></li>
              }
            }
          </ol>

          <a
            [href]="mailto"
            class="group flex items-center gap-4 rounded-3xl bg-surface p-5 shadow-card transition-transform hover:-translate-y-0.5 sm:p-6"
          >
            <span
              class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-background-alt text-secondary"
            >
              <app-icon name="mail" [size]="22" />
            </span>
            <span class="min-w-0">
              <span class="block font-bold text-primary">Contactez-moi, on discute !</span>
              <span class="block truncate font-semibold text-secondary group-hover:underline">{{
                email
              }}</span>
            </span>
          </a>

          <dl class="grid grid-cols-3 gap-3">
            @for (stat of stats; track stat.label) {
              <div class="rounded-2xl bg-surface/80 p-4 text-center">
                <dt class="sr-only">{{ stat.label }}</dt>
                <dd>
                  <span class="block text-lg font-extrabold text-primary sm:text-xl">{{
                    stat.value
                  }}</span>
                  <span class="mt-1 block text-xs leading-snug text-text-muted">{{
                    stat.label
                  }}</span>
                </dd>
              </div>
            }
          </dl>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly email = SITE.email;
  protected readonly mailto = `mailto:${SITE.email}`;

  protected readonly pills: { icon: IconName; label: string; featured?: boolean }[] = [
    { icon: 'zap', label: 'Automatisation', featured: true },
    { icon: 'monitor', label: 'Refonte de site web' },
    { icon: 'gauge', label: 'Optimisation' },
  ];

  /** Stack principale, en second plan sous l'accroche. */
  protected readonly stack = ['Angular', 'Vue.js', 'TypeScript', 'Node.js', 'PHP / Laravel'];

  /** Schéma : tâches répétitives → automatisation → temps gagné. */
  protected readonly flow: { icon: IconName; label: string; featured?: boolean }[] = [
    { icon: 'clock', label: 'Tâches répétitives' },
    { icon: 'zap', label: 'Automatisation', featured: true },
    { icon: 'trending-up', label: 'Temps gagné' },
  ];

  protected readonly stats = [
    { value: '7+ ans', label: "d'expérience" },
    { value: '2 à 3 sem.', label: 'pour une première version' },
    { value: '100 %', label: 'à distance, au forfait' },
  ];
}
