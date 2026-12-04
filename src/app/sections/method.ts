import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon, IconName } from '../shared/icon';
import { SectionHeading } from './section-heading';

@Component({
  selector: 'app-method',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, SectionHeading],
  template: `
    <section id="methode" class="py-20 sm:py-28" aria-labelledby="method-title">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <app-section-heading
          headingId="method-title"
          eyebrow="Méthode de travail"
          title="Comment se déroule un projet"
          intro="Du premier échange à la mise en ligne : un cadre simple, un budget fixé à l’avance et une première version utilisable en 2 à 3 semaines."
        />

        <ol class="relative mt-12 grid gap-6 lg:grid-cols-3">
          <!-- Ligne pointillée reliant les étapes -->
          <li
            aria-hidden="true"
            class="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-secondary/30 lg:block"
          ></li>
          @for (step of steps; track step.title; let i = $index) {
            <li
              class="relative flex flex-col items-center rounded-3xl border border-border bg-surface p-7 text-center shadow-card"
            >
              <span
                class="flex items-center justify-center rounded-full"
                [class]="
                  i === 1
                    ? 'size-16 bg-accent text-primary halo-pulse halo-pulse-lg'
                    : 'size-14 border-2 border-border bg-surface text-secondary'
                "
              >
                <app-icon [name]="step.icon" [size]="i === 1 ? 28 : 24" />
              </span>
              <span class="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
                {{ i + 1 }} · {{ step.duration }}
              </span>
              <h3 class="mt-2 text-xl font-extrabold text-primary">{{ step.title }}</h3>
              <p class="mt-3 leading-relaxed text-text-muted">{{ step.text }}</p>
            </li>
          }
        </ol>

        <div class="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div class="dot-panel rounded-3xl p-7 sm:p-9">
            <h3 class="text-xl font-extrabold text-primary">
              Ce que contient une première version
            </h3>
            <ul class="mt-5 space-y-3">
              @for (item of firstVersion; track item) {
                <li
                  class="flex gap-3 rounded-2xl bg-surface px-4 py-3 font-semibold text-primary shadow-soft"
                >
                  <span
                    class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary"
                  >
                    <app-icon name="check" [size]="13" [strokeWidth]="3" />
                  </span>
                  {{ item }}
                </li>
              }
            </ul>
          </div>

          <ul class="grid gap-4">
            @for (item of commitments; track item.title) {
              <li class="flex items-start gap-4 rounded-3xl border border-border bg-surface p-6">
                <span
                  class="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-background-alt text-secondary"
                >
                  <app-icon [name]="item.icon" [size]="22" />
                </span>
                <span>
                  <span class="block font-extrabold text-primary">{{ item.title }}</span>
                  <span class="mt-1 block text-text-muted">{{ item.text }}</span>
                </span>
              </li>
            }
          </ul>
        </div>

        <div class="mt-10 rounded-3xl border border-border bg-surface p-7 shadow-card sm:p-9">
          <h3 class="text-xl font-extrabold text-primary">Après la mise en ligne</h3>
          <ul class="mt-6 grid gap-6 md:grid-cols-2">
            @for (item of afterDelivery; track item.title) {
              <li class="flex items-start gap-4">
                <span
                  class="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-background-alt text-secondary"
                >
                  <app-icon [name]="item.icon" [size]="22" />
                </span>
                <span>
                  <span class="block font-extrabold text-primary">{{ item.title }}</span>
                  <span class="mt-1 block leading-relaxed text-text-muted">{{ item.text }}</span>
                </span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class Method {
  protected readonly steps: { icon: IconName; duration: string; title: string; text: string }[] = [
    {
      icon: 'clipboard-check',
      duration: 'Quelques jours',
      title: 'Cadrage',
      text: 'On identifie ensemble le processus qui vous coûte le plus de temps. Je vous remets un périmètre, un planning et un prix fixe.',
    },
    {
      icon: 'zap',
      duration: '2 à 3 semaines',
      title: 'Première version',
      text: 'Vous recevez un outil utilisable sur le cœur de votre besoin, que vos équipes peuvent tester dans des conditions réelles.',
    },
    {
      icon: 'trending-up',
      duration: 'Selon vos besoins',
      title: 'Itérations',
      text: 'On l’améliore à partir des retours de vos équipes, par étapes courtes, chacune avec son périmètre et son budget.',
    },
  ];

  protected readonly firstVersion = [
    'Les écrans essentiels de votre processus principal',
    'Les tâches répétitives clés déjà automatisées',
    'Une mise en ligne accessible à vos équipes',
    'Une courte prise en main pour démarrer',
  ];

  protected readonly commitments: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'tag',
      title: 'Au forfait',
      text: 'Périmètre et budget fixés avant de démarrer. Sans surprise.',
    },
    {
      icon: 'clock',
      title: 'Des points réguliers',
      text: 'Vous suivez l’avancement à chaque étape, en français ou en anglais.',
    },
    {
      icon: 'calendar',
      title: 'De quelques jours à quelques mois',
      text: 'Une mission adaptée à la taille de votre besoin.',
    },
  ];

  protected readonly afterDelivery: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'key',
      title: 'Vous êtes propriétaire de votre outil',
      text: 'Le code source et la solution vous appartiennent. Vous pouvez la faire évoluer comme vous le souhaitez, avec ou sans moi.',
    },
    {
      icon: 'wrench',
      title: 'Une maintenance si vous le souhaitez',
      text: 'Un forfait de maintenance optionnel pour les corrections, les mises à jour et les petites évolutions.',
    },
  ];
}
