import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactDialog } from '../shared/contact-modal';
import { Icon, IconName } from '../shared/icon';
import { SectionHeading } from './section-heading';

/**
 * Section « Vos enjeux » : la réalité des TPE/PME, chiffres sourcés à l'appui.
 * Chiffres vérifiés le 29/11/2026 sur les pages des sources : à revoir chaque année.
 */
@Component({
  selector: 'app-needs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, SectionHeading],
  template: `
    <section id="vos-enjeux" class="bg-background-alt py-20 sm:py-28" aria-labelledby="needs-title">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <app-section-heading
          headingId="needs-title"
          eyebrow="Vos enjeux"
          title="Les tâches manuelles coûtent encore des heures chaque mois"
          intro="Relances, ressaisies, copier-coller entre deux logiciels : dans la plupart des entreprises, ce travail se fait toujours à la main. Il prend du temps à vos équipes et laisse passer des erreurs."
        />

        <!-- Chiffres clés : sur mobile, chiffre à gauche et texte à droite pour tout voir d'un coup -->
        <ul class="mt-10 grid gap-3 md:mt-12 md:grid-cols-3 md:gap-6">
          @for (stat of stats; track stat.value) {
            <li
              class="flex items-center gap-4 rounded-3xl bg-surface p-5 shadow-card md:block md:p-7"
            >
              <p
                class="w-24 shrink-0 text-4xl font-extrabold tracking-tight text-primary md:w-auto md:text-5xl"
              >
                {{ stat.value }}
              </p>
              <p class="text-sm leading-snug text-text md:mt-3 md:text-base md:leading-relaxed">
                {{ stat.label
                }}<sup class="ml-0.5"
                  ><a
                    routerLink="."
                    [fragment]="'source-' + stat.source"
                    class="font-semibold text-secondary hover:underline"
                    [attr.aria-label]="'Source ' + stat.source"
                    >{{ stat.source }}</a
                  ></sup
                >
              </p>
            </li>
          }
        </ul>

        <div class="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <!-- Exemples concrets -->
          <div class="rounded-3xl bg-surface p-7 shadow-card sm:p-8">
            <h3 class="text-xl font-extrabold text-primary">Concrètement, ce qu’on peut automatiser</h3>
            <ul class="mt-6 space-y-6">
              @for (example of examples; track example.title) {
                <li class="flex gap-4">
                  <span
                    class="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-background-alt text-secondary"
                  >
                    <app-icon [name]="example.icon" [size]="22" />
                  </span>
                  <div>
                    <p class="font-bold text-primary">{{ example.title }}</p>
                    <p class="mt-1 text-sm leading-relaxed text-text-muted">{{ example.before }}</p>
                    <p class="mt-2 flex gap-2 text-sm font-medium text-text">
                      <span
                        class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent-dark"
                      >
                        <app-icon name="check" [size]="13" [strokeWidth]="3" />
                      </span>
                      {{ example.after }}
                    </p>
                  </div>
                </li>
              }
            </ul>
          </div>

          <!-- Exemple de rentabilité -->
          <div class="flex flex-col rounded-3xl border border-accent bg-surface p-7 shadow-card sm:p-8">
            <span
              class="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary halo-pulse"
            >
              <app-icon name="trending-up" [size]="24" />
            </span>
            <h3 class="mt-6 text-xl font-extrabold text-primary">Combien ça vous rapporte ?</h3>
            <p class="mt-3 leading-relaxed text-text-muted">
              Un exemple : une automatisation qui fait gagner 5 heures par semaine à un collaborateur.
            </p>
            <p class="mt-5 rounded-2xl bg-background-alt p-4 text-sm font-semibold text-primary">
              5 h × 45 semaines × 35 €/h
              <span class="mt-1 block text-2xl font-extrabold">≈ 7 900 € par an</span>
            </p>
            <p class="mt-4 text-sm leading-relaxed text-text-muted">
              Exemple indicatif (35 €/h : coût chargé d’un poste administratif). Pour votre projet,
              le forfait est fixé avant de commencer, et vous savez dès le départ en combien de
              temps il est rentabilisé.
            </p>
            <button
              type="button"
              class="mt-auto inline-flex items-center gap-2 self-start pt-6 font-bold text-secondary hover:underline"
              (click)="contact.open('Automatisation')"
            >
              Estimons votre cas ensemble
              <app-icon name="arrow-right" [size]="18" />
            </button>
          </div>
        </div>

        <!-- Sources -->
        <div class="mt-12 border-t border-secondary/20 pt-6">
          <h3 class="text-xs font-bold uppercase tracking-[0.14em] text-text-muted">Sources</h3>
          <ol class="mt-3 space-y-1.5 text-xs leading-relaxed text-text-muted">
            @for (source of sources; track source.id) {
              <li [id]="'source-' + source.id">
                {{ source.id }}.
                <a
                  [href]="source.url"
                  target="_blank"
                  rel="noopener"
                  class="font-semibold text-secondary-dark underline-offset-2 hover:underline"
                  >{{ source.title }}</a
                >, {{ source.detail }}
              </li>
            }
          </ol>
        </div>
      </div>
    </section>
  `,
})
export class Needs {
  protected readonly contact = inject(ContactDialog);

  protected readonly stats: { value: string; label: string; source: number }[] = [
    {
      value: '89 %',
      label:
        'des entreprises gardent une forte part de traitement manuel dans le suivi de leurs factures clients et de leurs relances.',
      source: 1,
    },
    {
      value: '71 %',
      label: 'des entreprises consacrent au moins 20 heures par mois à des relances clients faites à la main.',
      source: 1,
    },
    {
      value: '11 %',
      label:
        'des entreprises seulement utilisent l’IA pour automatiser des tâches, alors que 40 % des TPE et PME s’en servent déjà.',
      source: 2,
    },
  ];

  protected readonly examples: { icon: IconName; title: string; before: string; after: string }[] = [
    {
      icon: 'clock',
      title: 'Relances clients',
      before: 'Aujourd’hui : un tableur à surveiller et des e-mails de relance écrits un par un.',
      after: 'Les relances partent toutes seules au bon moment, et vous voyez qui a payé.',
    },
    {
      icon: 'clipboard-check',
      title: 'Du devis à la facture',
      before: 'Aujourd’hui : les mêmes informations ressaisies dans le devis, la facture et la comptabilité.',
      after: 'Le devis accepté devient une facture, puis une écriture comptable, sans ressaisie.',
    },
    {
      icon: 'zap',
      title: 'Vos outils connectés',
      before: 'Aujourd’hui : des exports et des copier-coller entre CRM, facturation, paiement et agenda.',
      after: 'Vos logiciels s’échangent les données entre eux, à jour et sans erreur.',
    },
  ];

  protected readonly sources = [
    {
      id: 1,
      title: 'Observatoire 2026 du poste clients et du recouvrement',
      detail:
        'sondage OpinionWay pour Quadient, août 2026, 304 entreprises françaises de plus de 100 salariés',
      url: 'https://www.quadient.com/fr/resources/infographie-pratiques-o2c-recouvrement-2026',
    },
    {
      id: 2,
      title: 'Baromètre France Num 2026',
      detail:
        'Direction générale des Entreprises, septembre 2026, plus de 9 000 TPE et PME interrogées',
      url: 'https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence',
    },
  ];
}
