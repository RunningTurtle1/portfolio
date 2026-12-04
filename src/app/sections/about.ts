import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon';
import { SectionHeading } from './section-heading';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RouterLink, Icon, SectionHeading],
  styleUrl: './about.scss',
  template: `
    <section id="a-propos" class="about-bg py-20 sm:py-28" aria-labelledby="about-title">
      <div class="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[320px_1fr]">
        <div class="mx-auto w-full max-w-xs">
          <img
            ngSrc="images/camille-hayot.webp"
            width="640"
            height="640"
            alt="Portrait de Camille Hayot"
            class="aspect-square w-full rounded-[2rem] border-8 border-surface object-cover shadow-card"
          />
        </div>

        <div>
          <app-section-heading
            headingId="about-title"
            eyebrow="À propos"
            title="Un développeur qui parle votre langage"
          />
          <p class="mt-5 max-w-2xl text-lg leading-relaxed text-text">
            Je suis Camille Hayot, développeur full stack indépendant depuis plus de 7 ans. Je
            conçois des applications métier sur mesure et j’automatise les processus qui font perdre
            du temps aux équipes. Je travaille à distance, en français ou en anglais.
          </p>
          <p class="mt-5 max-w-2xl text-lg leading-relaxed text-text">
            Avant le code, j’ai étudié la comptabilité et le contrôle de gestion. Je comprends vos
            enjeux de rentabilité, de trésorerie et de pilotage : chaque projet est pensé pour un
            gain mesurable.
          </p>

          <a
            routerLink="/a-propos"
            class="mt-8 inline-flex items-center gap-2 font-bold text-secondary hover:underline"
          >
            Mon parcours, mon approche et mes technologies
            <app-icon name="arrow-right" [size]="18" />
          </a>
        </div>
      </div>
    </section>
  `,
})
/** Version courte sur l'accueil : le détail est sur la page /a-propos. */
export class About {}
