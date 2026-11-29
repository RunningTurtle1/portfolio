import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../shared/icon';
import { SectionHeading } from './section-heading';

@Component({
  selector: 'app-case-studies',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, SectionHeading],
  template: `
    <section id="etudes-de-cas" class="dot-panel py-20 sm:py-28" aria-labelledby="cases-title">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <app-section-heading
          headingId="cases-title"
          eyebrow="Études de cas"
          title="Des résultats concrets"
          intro="Ces projets sont internes à mes clients : pas de captures d’écran, mais le problème, la solution et ce que cela a changé."
        />

        <div class="mt-12 space-y-8">
          @for (item of cases; track item.title; let i = $index) {
            <article class="rounded-3xl bg-surface p-6 shadow-card sm:p-10">
              <header>
                <span class="text-sm font-bold uppercase tracking-[0.12em] text-text-muted">{{
                  item.context
                }}</span>
              </header>
              <h3 class="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                {{ item.title }}
              </h3>

              <div class="mt-8 grid gap-8 lg:grid-cols-3">
                <div>
                  <h4 class="text-sm font-bold uppercase tracking-[0.12em] text-secondary-dark">
                    Le problème
                  </h4>
                  <p class="mt-2 leading-relaxed text-text">{{ item.problem }}</p>
                </div>
                <div>
                  <h4 class="text-sm font-bold uppercase tracking-[0.12em] text-secondary-dark">
                    La solution
                  </h4>
                  <p class="mt-2 leading-relaxed text-text">{{ item.solution }}</p>
                </div>
                <div class="rounded-2xl bg-background-alt p-5">
                  <h4 class="text-sm font-bold uppercase tracking-[0.12em] text-secondary-dark">
                    L’impact
                  </h4>
                  <ul class="mt-3 space-y-2.5">
                    @for (impact of item.impact; track impact) {
                      <li class="flex gap-2.5 font-semibold text-primary">
                        <span
                          class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary"
                        >
                          <app-icon name="check" [size]="13" [strokeWidth]="3" />
                        </span>
                        {{ impact }}
                      </li>
                    }
                  </ul>
                </div>
              </div>

              <!-- Schéma d'architecture simplifié -->
              <div class="mt-8 border-t border-border pt-6">
                <p class="text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
                  Comment ça fonctionne
                </p>
                <ol class="mt-4 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                  @for (node of item.flow; track node; let n = $index; let last = $last) {
                    <li
                      class="rounded-xl border px-4 py-2.5 text-center text-sm font-semibold"
                      [class]="
                        n === 1
                          ? 'border-accent bg-accent text-primary'
                          : 'border-border bg-surface text-primary'
                      "
                    >
                      {{ node }}
                    </li>
                    @if (!last) {
                      <li aria-hidden="true" class="flex justify-center text-secondary">
                        <app-icon name="arrow-right" [size]="18" class="rotate-90 sm:rotate-0" />
                      </li>
                    }
                  }
                </ol>
                <p class="mt-5 text-sm text-text-muted">
                  <span class="font-semibold">Technologies :</span>
                  {{ item.stack.join(' · ') }}
                </p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class CaseStudies {
  protected readonly cases: {
    title: string;
    context: string;
    problem: string;
    solution: string;
    impact: string[];
    /** Schéma d'architecture simplifié, lu de gauche à droite (le 2e bloc est mis en avant). */
    flow: string[];
    stack: string[];
  }[] = [
    {
      title: 'Paiements clients : 1 à 2 jours de travail libérés chaque semaine',
      context: 'Plateforme SaaS de communication',
      problem:
        'Les clients payaient par virement. À chaque paiement, un comptable devait créditer leur compte, marquer la facture payée dans Odoo, l’envoyer par mail et relancer les retardataires. Avec plus d’une centaine de paiements par mois, cela lui prenait 1 à 2 jours par semaine.',
      solution:
        'J’ai travaillé sur un module de paiement en ligne : quand le client paie par carte, son compte est crédité via l’API de l’opérateur télécom, la facture est mise à jour dans Odoo et envoyée par mail, sans intervention humaine. Le virement reste possible pour les cas exceptionnels.',
      impact: [
        '1 à 2 jours de travail libérés chaque semaine pour le comptable',
        'Crédit disponible instantanément pour le client, sans attendre une intervention manuelle',
        'Plus de 100 paiements par mois traités automatiquement',
      ],
      flow: [
        'Paiement par carte',
        'Module de paiement',
        'Crédit opérateur',
        'Odoo + facture par mail',
      ],
      stack: ['Node.js', 'TypeScript', 'AWS Lambda', 'API Odoo', 'API opérateur télécom'],
    },
    {
      title:
        'Une plateforme de rendez-vous relancée : plus rapide, en temps réel, de nouveau livrable',
      context: 'My Simply Agenda',
      problem:
        'Une plateforme SaaS de prise de rendez-vous vieillissante : technologies obsolètes, design dépassé, et un calendrier qui chargeait tous les rendez-vous d’un coup, parfois des centaines de milliers de lignes. Le code était si difficile à prendre en main que les mises en production étaient quasiment à l’arrêt.',
      solution:
        'Au sein d’une équipe de deux développeurs, j’ai modernisé la plateforme : plusieurs versions de retard rattrapées, code repris pour être lisible et maintenable, design refait en collaboration avec une designeuse. Le calendrier ne charge plus que la période affichée et se met à jour en temps réel, au lieu d’interroger le serveur toutes les 30 secondes.',
      impact: [
        'Des mises en production relancées, alors qu’elles étaient quasiment à l’arrêt',
        'Un calendrier qui s’affiche vite, même avec des centaines de milliers de rendez-vous en base',
        'Des agendas à jour instantanément, au lieu de toutes les 30 secondes',
        'Des coûts d’hébergement réduits',
      ],
      flow: ['Professionnels et clients', 'Mise à jour en temps réel', 'Agendas synchronisés'],
      stack: ['PHP', 'Laravel', 'Vue.js', 'MySQL', 'WebSocket'],
    },
    {
      title: 'Des audits terrain menés sur téléphone, sans plus aucune ressaisie',
      context: 'Free · Pôle sécurité',
      problem:
        'Les audits de sécurité au travail des techniciens se faisaient sur une grille papier, qu’il fallait ensuite ressaisir entièrement dans Excel. Résultat : du temps perdu, des risques d’erreur et un suivi difficile des points à corriger.',
      solution:
        'Seul développeur sur le projet, j’ai conçu et construit l’application de zéro. L’auditeur mène l’audit directement sur son téléphone, le rapport s’exporte en PDF et chaque point défaillant est suivi jusqu’à sa mise en conformité.',
      impact: [
        'Fin de la ressaisie : l’audit est saisi une seule fois, sur le terrain',
        'Des rapports PDF générés automatiquement',
        'Un tableau de bord pour suivre les statistiques des audits',
        'Une trentaine d’utilisateurs équipés',
      ],
      flow: ['Audit sur téléphone', 'Application d’audit', 'Tableau de bord + rapports PDF'],
      stack: ['Node.js', 'Vue.js', 'PHP', 'MariaDB'],
    },
  ];
}
