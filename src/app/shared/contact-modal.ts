import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  Injectable,
  signal,
  viewChild,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE } from '../site.config';
import { Icon } from './icon';

/** Types de besoin proposés dans le formulaire (mêmes intitulés que la section Services). */
export const NEEDS = ['Automatisation', 'Refonte de site web', 'Optimisation', 'Autre'] as const;
export type Need = (typeof NEEDS)[number];

/** Ouvre et ferme le modal de contact depuis n'importe quel bouton du site. */
@Injectable({ providedIn: 'root' })
export class ContactDialog {
  readonly isOpen = signal(false);
  /** Besoin présélectionné à l'ouverture (ex. depuis une carte de service). */
  readonly need = signal<Need | ''>('');

  open(need: Need | '' = ''): void {
    this.need.set(need);
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Envoie le message via l'API REST d'EmailJS (aucune bibliothèque, aucun serveur).
 * Les noms des paramètres doivent correspondre aux variables du modèle EmailJS :
 * {{name}}, {{email}}, {{company}}, {{need}}, {{message}}.
 */
async function sendWithEmailJs(params: Record<string, string>): Promise<void> {
  const { serviceId, templateId, publicKey } = SITE.emailjs;
  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJS non configuré : renseigner SITE.emailjs dans site.config.ts');
  }
  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: params,
    }),
  });
  if (!response.ok) {
    throw new Error(`EmailJS : ${response.status} ${await response.text()}`);
  }
}

@Component({
  selector: 'app-contact-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, Icon],
  template: `
    <dialog
      #dialog
      aria-labelledby="contact-modal-title"
      class="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl bg-surface p-0 font-sans text-text shadow-card backdrop:bg-primary/60"
      (close)="onClosed()"
      (click)="onBackdropClick($event)"
    >
      <div class="relative p-6 sm:p-8">
        <button
          type="button"
          class="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-background-alt hover:text-primary"
          aria-label="Fermer"
          (click)="dialog.close()"
        >
          <app-icon name="x" [size]="20" />
        </button>

        @if (status() === 'sent') {
          <div class="py-6 text-center" role="status">
            <span
              class="halo-pulse mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-primary"
            >
              <app-icon name="check" [size]="26" [strokeWidth]="3" />
            </span>
            <h2 id="contact-modal-title" class="mt-6 text-2xl font-extrabold text-primary">
              Merci, votre message est bien parti
            </h2>
            <p class="mt-3 leading-relaxed text-text-muted">
              Je vous réponds sous 48 h avec une première idée de solution.
            </p>
            <button
              type="button"
              class="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-bold text-surface transition-colors hover:bg-primary-hover"
              (click)="dialog.close()"
            >
              Fermer
            </button>
          </div>
        } @else {
          <h2 id="contact-modal-title" class="pr-10 text-2xl font-extrabold text-primary">
            Parlons de votre projet
          </h2>
          <p class="mt-2 text-text-muted">
            Quelques lignes suffisent. Je vous réponds sous 48 h.
          </p>

          <form class="mt-6 space-y-4" [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="block text-sm font-bold text-primary">Nom</label>
                <input
                  id="contact-name"
                  type="text"
                  formControlName="name"
                  autocomplete="name"
                  autofocus
                  class="field"
                  [class.field-invalid]="showError('name')"
                  [attr.aria-invalid]="showError('name')"
                  [attr.aria-describedby]="showError('name') ? 'contact-name-error' : null"
                />
                @if (showError('name')) {
                  <p id="contact-name-error" class="mt-1 text-sm text-error">Indiquez votre nom.</p>
                }
              </div>
              <div>
                <label for="contact-company" class="block text-sm font-bold text-primary">
                  Entreprise <span class="font-normal text-text-muted">(facultatif)</span>
                </label>
                <input
                  id="contact-company"
                  type="text"
                  formControlName="company"
                  autocomplete="organization"
                  class="field"
                />
              </div>
            </div>

            <div>
              <label for="contact-email" class="block text-sm font-bold text-primary">Email</label>
              <input
                id="contact-email"
                type="email"
                formControlName="email"
                autocomplete="email"
                class="field"
                [class.field-invalid]="showError('email')"
                [attr.aria-invalid]="showError('email')"
                [attr.aria-describedby]="showError('email') ? 'contact-email-error' : null"
              />
              @if (showError('email')) {
                <p id="contact-email-error" class="mt-1 text-sm text-error">
                  Indiquez une adresse email valide.
                </p>
              }
            </div>

            <div>
              <label for="contact-need" class="block text-sm font-bold text-primary">
                Votre besoin
              </label>
              <select
                id="contact-need"
                formControlName="need"
                class="field"
                [class.field-invalid]="showError('need')"
                [attr.aria-invalid]="showError('need')"
                [attr.aria-describedby]="showError('need') ? 'contact-need-error' : null"
              >
                <option value="" disabled>Choisissez…</option>
                @for (need of needs; track need) {
                  <option [value]="need">{{ need }}</option>
                }
              </select>
              @if (showError('need')) {
                <p id="contact-need-error" class="mt-1 text-sm text-error">
                  Choisissez le type de besoin.
                </p>
              }
            </div>

            <div>
              <label for="contact-message" class="block text-sm font-bold text-primary">
                Votre message
              </label>
              <textarea
                id="contact-message"
                formControlName="message"
                rows="5"
                placeholder="La tâche qui vous fait perdre du temps, l’outil à refaire…"
                class="field resize-y"
                [class.field-invalid]="showError('message')"
                [attr.aria-invalid]="showError('message')"
                [attr.aria-describedby]="showError('message') ? 'contact-message-error' : null"
              ></textarea>
              @if (showError('message')) {
                <p id="contact-message-error" class="mt-1 text-sm text-error">
                  Décrivez votre besoin en quelques mots.
                </p>
              }
            </div>

            <!-- Champ piège anti-spam : invisible pour les visiteurs, rempli par les robots -->
            <div class="hidden" aria-hidden="true">
              <label for="contact-website">Site web</label>
              <input id="contact-website" type="text" formControlName="website" tabindex="-1" autocomplete="off" />
            </div>

            @if (status() === 'error') {
              <p class="rounded-2xl border border-error p-4 text-sm text-error" role="alert">
                L’envoi n’a pas fonctionné. Réessayez dans un instant, ou écrivez-moi à
                <a [href]="'mailto:' + email" class="font-bold underline">{{ email }}</a>.
              </p>
            }

            <button
              type="submit"
              class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-surface shadow-soft transition-colors hover:bg-primary-hover disabled:cursor-wait disabled:opacity-70"
              [disabled]="status() === 'sending'"
            >
              <app-icon name="mail" [size]="18" />
              {{ status() === 'sending' ? 'Envoi en cours…' : 'Envoyer mon message' }}
            </button>

            <!-- Information RGPD au moment de la collecte. Nouvel onglet : le message en cours est conservé. -->
            <p class="text-sm text-text-muted">
              Vos données servent uniquement à répondre à votre demande.
              <a
                href="/mentions-legales#donnees-personnelles"
                target="_blank"
                class="font-semibold text-secondary-dark underline"
                >En savoir plus<span class="sr-only"> sur vos données (nouvel onglet)</span></a
              >
            </p>
          </form>
        }
      </div>
    </dialog>
  `,
  styles: `
    .field {
      display: block;
      width: 100%;
      margin-top: 0.375rem;
      border: 1px solid var(--color-border);
      border-radius: 0.75rem;
      background-color: var(--color-surface);
      padding: 0.75rem 1rem;
      color: var(--color-text);
    }
    .field:focus {
      border-color: var(--color-secondary);
    }
    .field-invalid {
      border-color: var(--color-error);
    }
  `,
})
export class ContactModal {
  private readonly contact = inject(ContactDialog);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly email = SITE.email;
  protected readonly needs = NEEDS;
  protected readonly status = signal<Status>('idle');
  private readonly submitted = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    need: ['', Validators.required],
    message: ['', Validators.required],
    website: [''],
  });

  constructor() {
    // Synchronise l'élément <dialog> avec l'état du service (navigateur uniquement).
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.contact.isOpen() && !dialog.open) {
        this.reset(this.contact.need());
        dialog.showModal();
      } else if (!this.contact.isOpen() && dialog.open) {
        dialog.close();
      }
    });
  }

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid || this.status() === 'sending') return;

    const { website, ...params } = this.form.getRawValue();
    // Un robot a rempli le champ piège : on fait comme si tout s'était bien passé.
    if (website) {
      this.status.set('sent');
      return;
    }

    this.status.set('sending');
    try {
      await sendWithEmailJs(params);
      this.status.set('sent');
    } catch (error) {
      console.error(error);
      this.status.set('error');
    }
  }

  /** Fermeture (bouton, Échap ou clic à côté) : on prévient le service. */
  protected onClosed(): void {
    this.contact.close();
  }

  /** Un clic sur le fond assombri (en dehors du contenu) ferme le modal. */
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.dialog().nativeElement.close();
    }
  }

  private reset(need: Need | ''): void {
    this.form.reset({ need });
    this.submitted.set(false);
    this.status.set('idle');
  }
}
