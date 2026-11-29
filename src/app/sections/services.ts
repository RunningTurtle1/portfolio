import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon, IconName } from '../shared/icon';
import { SectionHeading } from './section-heading';

@Component({
  selector: 'app-services',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, SectionHeading],
  template: `
    <section id="services" class="py-20 sm:py-28" aria-labelledby="services-title">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <app-section-heading
          headingId="services-title"
          eyebrow="Services"
          title="Ce que je peux faire pour vous"
          intro="Je pars de vos problèmes du quotidien et je raisonne comme un gestionnaire : combien de temps et d’argent ce processus vous coûte-t-il ? Puis je livre un outil qui en fait gagner à vos équipes, dès les premières semaines."
        />

        <div class="mt-12 grid gap-6 lg:grid-cols-3">
          @for (service of services; track service.title) {
            <article
              class="relative flex flex-col rounded-3xl border bg-surface p-7 shadow-card"
              [class]="service.featured ? 'border-accent lg:-mt-4 lg:mb-4' : 'border-border'"
            >
              @if (service.featured) {
                <span
                  class="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary"
                >
                  Service principal
                </span>
              }
              <span
                class="flex size-12 items-center justify-center rounded-2xl"
                [class]="
                  service.featured
                    ? 'bg-accent text-primary ring-4 ring-accent-light'
                    : 'bg-background-alt text-secondary'
                "
              >
                <app-icon [name]="service.icon" [size]="24" />
              </span>
              <h3 class="mt-6 text-xl font-extrabold text-primary">{{ service.title }}</h3>
              <p class="mt-3 leading-relaxed text-text-muted">{{ service.pitch }}</p>
              <ul class="mt-6 space-y-3 border-t border-border pt-6">
                @for (benefit of service.benefits; track benefit) {
                  <li class="flex gap-3 text-sm font-medium text-text">
                    <span
                      class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent-dark"
                    >
                      <app-icon name="check" [size]="13" [strokeWidth]="3" />
                    </span>
                    {{ benefit }}
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Services {
  protected readonly services: {
    icon: IconName;
    title: string;
    pitch: string;
    benefits: string[];
    featured?: boolean;
  }[] = [
    {
      icon: 'zap',
      title: 'Automatisation de processus',
      pitch:
        'Vos équipes ressaisissent, copient et vérifient à la main ? Je relie vos outils entre eux et je crée les applications métier qui font le travail à leur place.',
      benefits: [
        'Moins de saisies manuelles et moins d’erreurs',
        'Vos outils (CRM, facturation, paiement…) connectés',
        'Tableaux Excel et papier remplacés par une application',
      ],
      featured: true,
    },
    {
      icon: 'monitor',
      title: 'Refonte de site web',
      pitch:
        'Un site daté, lent ou difficile à mettre à jour freine votre activité. Je le reconstruis rapide, clair et adapté au mobile.',
      benefits: [
        'Un site rapide sur mobile, conçu pour bien se classer sur Google',
        'Vos textes et vos pages modifiables par vous-même, sans développeur',
        'Vos contenus et votre référencement actuel conservés lors de la migration',
      ],
    },
    {
      icon: 'gauge',
      title: 'Optimisation',
      pitch:
        'Votre application existante est lente, instable ou coûteuse à maintenir ? Je commence par un audit : je mesure, j’identifie les causes et je vous remets un plan d’action chiffré avant de corriger.',
      benefits: [
        'Un diagnostic écrit : ce qui ralentit, ce qui casse, ce qui coûte',
        'Des corrections priorisées selon leur impact sur votre activité',
        'Des gains mesurés avant / après (temps de réponse, incidents)',
      ],
    },
  ];
}
