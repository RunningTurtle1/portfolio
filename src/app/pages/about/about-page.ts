import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../shared/seo';
import { STACK } from '../../shared/stack';
import { ContactDialog, ContactModal } from '../../shared/contact-modal';
import { Icon, IconName } from '../../shared/icon';
import { SectionHeading } from '../../sections/section-heading';
import { SiteHeader } from '../../sections/site-header';
import { SiteFooter } from '../../sections/site-footer';

/** Page « À propos » : parcours, approche, façon de travailler et technologies. */
@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RouterLink, Icon, SectionHeading, SiteHeader, SiteFooter, ContactModal],
  styleUrl: '../../sections/about.scss',
  template: `
    <a
      routerLink="/a-propos"
      fragment="contenu"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:text-primary focus:shadow-card"
      >Aller au contenu</a
    >
    <app-site-header />
    <main id="contenu" class="font-sans">
      <!-- Présentation -->
      <section class="about-bg pb-16 pt-32 sm:pb-24 sm:pt-40" aria-labelledby="about-page-title">
        <div
          class="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_320px]"
        >
          <div>
            <p class="text-sm font-bold uppercase tracking-[0.14em] text-secondary-dark">
              À propos
            </p>
            <h1
              id="about-page-title"
              class="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-primary sm:text-5xl"
            >
              Un développeur qui parle votre langage
            </h1>
            <p class="mt-6 max-w-2xl text-lg leading-relaxed text-text">
              Je suis Camille Hayot, développeur full stack indépendant depuis plus de 7 ans.
              J’aide les PME à gagner du temps : j’automatise leurs processus et je crée les
              applications métier dont leurs équipes ont besoin.
            </p>
            <p class="mt-4 max-w-2xl text-lg leading-relaxed text-text">
              Avant le code, j’ai étudié la comptabilité et le contrôle de gestion. Chaque projet
              part donc d’une question simple : combien ce processus vous coûte-t-il, et combien
              allez-vous gagner ?
            </p>
          </div>
          <div class="mx-auto w-full max-w-xs lg:order-last">
            <img
              ngSrc="images/camille-hayot.webp"
              width="640"
              height="640"
              priority
              alt="Portrait de Camille Hayot"
              class="aspect-square w-full rounded-[2rem] border-8 border-surface object-cover shadow-card"
            />
          </div>
        </div>
      </section>

      <!-- Parcours -->
      <section class="py-20 sm:py-28" aria-labelledby="parcours-title">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <app-section-heading
            headingId="parcours-title"
            eyebrow="Parcours"
            title="De la gestion au développement"
            intro="Une formation en gestion, puis plus de 7 ans à construire des outils pour des équipes métier."
          />
          <ol class="mt-12 max-w-3xl">
            @for (step of journey; track step.period; let last = $last) {
              <li class="flex gap-5">
                <!-- Ligne de temps : un point par étape, reliés par des pointillés -->
                <span class="flex w-4 shrink-0 flex-col items-center pt-1.5">
                  <span
                    class="size-4 shrink-0 rounded-full border-4"
                    [class]="last ? 'border-accent bg-accent' : 'border-secondary bg-surface'"
                  ></span>
                  @if (!last) {
                    <span
                      aria-hidden="true"
                      class="my-2 flex-1 border-l-2 border-dashed border-secondary/40"
                    ></span>
                  }
                </span>
                <div [class.pb-10]="!last">
                  <p class="text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
                    {{ step.period }} · {{ step.place }}
                  </p>
                  <h3 class="mt-1 text-lg font-extrabold text-primary">{{ step.title }}</h3>
                  <p class="mt-2 leading-relaxed text-text-muted">{{ step.text }}</p>
                </div>
              </li>
            }
          </ol>

          <!-- Expérience : un professionnel qui codait avant l'IA -->
          <div class="mt-12 flex max-w-3xl flex-col gap-5 rounded-3xl bg-primary p-7 shadow-card sm:flex-row sm:p-8">
            <span
              class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary"
            >
              <app-icon name="wrench" [size]="24" />
            </span>
            <div>
              <h3 class="text-xl font-extrabold text-surface">Un développeur formé avant l’IA</h3>
              <p class="mt-3 leading-relaxed text-surface/80">
                J’ai appris à développer avant l’arrivée des assistants IA. Aujourd’hui, je m’en
                sers comme d’un outil, pas comme d’un pilote automatique : chaque ligne livrée est
                relue, comprise et testée. Vos outils sont sécurisés, robustes et faciles à faire
                évoluer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Approche -->
      <section class="bg-background-alt py-20 sm:py-28" aria-labelledby="approche-title">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <app-section-heading
            headingId="approche-title"
            eyebrow="Mon approche"
            title="Pourquoi une formation en gestion change tout"
          />
          <ul class="mt-12 grid gap-6 md:grid-cols-3">
            @for (item of approach; track item.title) {
              <li class="rounded-3xl bg-surface p-7 shadow-card">
                <span
                  class="flex size-12 items-center justify-center rounded-2xl bg-background-alt text-secondary"
                >
                  <app-icon [name]="item.icon" [size]="24" />
                </span>
                <h3 class="mt-6 text-xl font-extrabold text-primary">{{ item.title }}</h3>
                <p class="mt-3 leading-relaxed text-text-muted">{{ item.text }}</p>
              </li>
            }
          </ul>
        </div>
      </section>

      <!-- Façon de travailler + technologies -->
      <section class="py-20 sm:py-28" aria-labelledby="travail-title">
        <div class="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <app-section-heading
              headingId="travail-title"
              eyebrow="Ma façon de travailler"
              title="Simple, cadré, sans surprise"
            />
            <ul class="mt-8 space-y-5">
              @for (item of workingWay; track item.title) {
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

          <div class="self-start rounded-3xl bg-surface p-7 shadow-card sm:p-8">
            <h2 class="text-xl font-extrabold text-primary">Technologies</h2>
            @for (group of stack; track group.label; let first = $first) {
              <p class="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
                {{ group.label }}
              </p>
              <ul class="mt-2 flex flex-wrap gap-2">
                @for (tech of group.items; track tech) {
                  <li
                    class="rounded-full px-3 py-1 text-sm font-semibold"
                    [class]="
                      first
                        ? 'bg-background-alt text-secondary-dark'
                        : 'border border-border text-text-muted'
                    "
                  >
                    {{ tech }}
                  </li>
                }
              </ul>
            }
          </div>
        </div>
      </section>

      <!-- Appel à l'action -->
      <section class="pb-20 sm:pb-28" aria-labelledby="about-cta-title">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <div class="dot-panel rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-16">
            <h2
              id="about-cta-title"
              class="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl"
            >
              Un processus vous fait perdre du temps ?
            </h2>
            <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-text-muted">
              Parlons-en lors d’un premier échange offert de 30 minutes.
            </p>
            <button
              type="button"
              class="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-surface shadow-card transition-colors hover:bg-primary-hover"
              (click)="contact.open()"
            >
              <app-icon name="mail" [size]="20" />
              Contactez-moi, on discute
            </button>
          </div>
        </div>
      </section>
    </main>
    <app-site-footer />
    <app-contact-modal />
  `,
})
export class AboutPage {
  protected readonly contact = inject(ContactDialog);
  protected readonly stack = STACK;

  /**
   * Parcours, du plus ancien au plus récent : les études mettent en valeur, l'expérience reste
   * générale pour ne pas faire CV (le détail des projets est dans les études de cas).
   */
  protected readonly journey = [
    {
      period: '2013 – 2016',
      place: 'Université Paris Nanterre',
      title: 'Licence AES, parcours comptabilité et contrôle de gestion',
      text: 'Les bases de la comptabilité, du contrôle de gestion et du pilotage d’une activité. C’est ce qui me fait raisonner en coûts, en marges et en trésorerie avant de raisonner en code.',
    },
    {
      period: '2018 – 2019',
      place: 'OpenClassrooms',
      title: 'Titre RNCP niveau III « Développeur web junior »',
      text: 'Formation au développement web : interfaces, serveurs et bases de données.',
    },
    {
      period: 'Depuis 2019',
      place: 'Développeur full stack',
      title: 'Des applications sur mesure pour les équipes métier',
      text: 'Applications métier construites de zéro, plateformes SaaS modernisées, outils connectés entre eux (CRM, téléphonie, paiement) : des projets qui remplacent le papier et les tableurs, et font gagner des jours de travail.',
    },
  ];

  protected readonly approach: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'tag',
      title: 'Je chiffre avant de coder',
      text: 'Combien d’heures ce processus coûte-t-il chaque mois ? On part de là pour décider ce qui vaut la peine d’être automatisé.',
    },
    {
      icon: 'graduation-cap',
      title: 'Je parle votre langage',
      text: 'Trésorerie, marges, encaissements, relances : je comprends vos enjeux sans avoir besoin de traduction.',
    },
    {
      icon: 'trending-up',
      title: 'Je mesure le résultat',
      text: 'Après la mise en ligne, on regarde le temps réellement gagné, pas seulement les fonctionnalités livrées.',
    },
  ];

  protected readonly workingWay: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'clipboard-check',
      title: 'Au forfait',
      text: 'Périmètre, délai et prix fixés avant de démarrer, après un premier échange offert.',
    },
    {
      icon: 'globe',
      title: 'À distance, en français ou en anglais',
      text: 'Avec des points réguliers pour suivre l’avancement à chaque étape.',
    },
    {
      icon: 'key',
      title: 'Vous êtes propriétaire de votre outil',
      text: 'Le code source et la solution vous appartiennent, avec ou sans maintenance de ma part.',
    },
    {
      icon: 'calendar',
      title: 'De quelques jours à quelques mois',
      text: 'Une mission adaptée à la taille de votre besoin.',
    },
  ];

  constructor() {
    inject(Seo).apply({
      path: '/a-propos',
      title: 'À propos · Camille Hayot, développeur full stack indépendant',
      description:
        'Développeur full stack indépendant depuis plus de 7 ans, formé à la comptabilité et au contrôle de gestion. Mon parcours, mon approche et ma façon de travailler.',
      person: true,
    });
  }
}
