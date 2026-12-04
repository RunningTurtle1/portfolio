import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeading } from './section-heading';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, SectionHeading],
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

          <div class="mt-10 max-w-2xl">
            <div class="rounded-3xl bg-surface p-6 shadow-card">
              <h3 class="font-extrabold text-primary">Technologies</h3>
              @for (group of stack; track group.label; let first = $first) {
                <p class="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-text-muted">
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
        </div>
      </div>
    </section>
  `,
})
export class About {
  /** Le premier groupe (stack confirmée) est mis en avant. */
  protected readonly stack = [
    {
      label: 'Au quotidien',
      items: ['Angular', 'TypeScript', 'Node.js', 'Vue.js', 'PHP', 'Laravel', 'MySQL / MariaDB'],
    },
    { label: 'Également', items: ['NestJS', 'Express', 'Docker', 'PostgreSQL'] },
  ];
}
