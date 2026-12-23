import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactModal } from '../../shared/contact-modal';
import { Seo } from '../../shared/seo';
import { SiteFooter } from '../../sections/site-footer';
import { SiteHeader } from '../../sections/site-header';
import { SITE } from '../../site.config';

/**
 * Mentions légales (article 1-1 de la LCEN) et information sur les données personnelles
 * (article 13 du RGPD). L'identité de l'entreprise se règle dans SITE.legal (site.config.ts).
 * À tenir à jour si un prestataire change (hébergeur, formulaire, polices, messagerie)
 * ou si un outil de mesure d'audience est ajouté.
 */
@Component({
  selector: 'app-legal-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, SiteHeader, SiteFooter, ContactModal],
  template: `
    <a
      routerLink="/mentions-legales"
      fragment="contenu"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:text-primary focus:shadow-card"
      >Aller au contenu</a
    >
    <app-site-header />
    <main id="contenu" class="font-sans">
      <section class="dot-panel pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div class="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 class="text-4xl font-extrabold leading-[1.1] tracking-tight text-primary sm:text-5xl">
            Mentions légales
          </h1>
          <p class="mt-4 text-text-muted">Dernière mise à jour : {{ legal.updatedAt }}</p>
        </div>
      </section>

      <div class="legal mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <section aria-labelledby="editeur">
          <h2 id="editeur">Éditeur du site</h2>
          <dl>
            @for (item of publisher; track item.label) {
              <div>
                <dt>{{ item.label }}</dt>
                <dd>
                  @if (!item.value) {
                    <strong class="text-error">À compléter</strong>
                  } @else if (item.href) {
                    <a [href]="item.href">{{ item.value }}</a>
                  } @else {
                    {{ item.value }}
                  }
                </dd>
              </div>
            }
          </dl>
        </section>

        <section aria-labelledby="hebergeur">
          <h2 id="hebergeur">Hébergeur</h2>
          <dl>
            <div>
              <dt>Société</dt>
              <dd>GitHub, Inc. (service GitHub Pages)</dd>
            </div>
            <div>
              <dt>Adresse</dt>
              <dd>88 Colin P. Kelly Jr. St., San Francisco, CA 94107, États-Unis</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <a href="https://support.github.com/contact" target="_blank" rel="noopener"
                  >support.github.com/contact</a
                >
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="donnees-personnelles">
          <h2 id="donnees-personnelles">Données personnelles</h2>
          <p>
            Camille Hayot, éditeur du site, est responsable du traitement de vos données. Elles ne
            sont ni vendues, ni utilisées à des fins publicitaires.
          </p>

          <h3>Quand vous m’écrivez</h3>
          <ul>
            <li>
              <strong>Données :</strong> nom, adresse email, type de besoin et message. Sans elles,
              je ne peux pas traiter votre demande. Le nom de l’entreprise est facultatif.
            </li>
            <li>
              <strong>Utilisation :</strong> répondre à votre demande et, si vous le souhaitez,
              préparer un devis.
            </li>
            <li>
              <strong>Base légale :</strong> les démarches précontractuelles effectuées à votre
              demande (article 6.1.b du RGPD).
            </li>
            <li>
              <strong>Durée de conservation :</strong> 3 ans au maximum après notre dernier échange.
              Si nous travaillons ensemble, les factures sont conservées 10 ans, comme la loi
              l’exige.
            </li>
            <li>
              <strong>Destinataires :</strong> moi seul, ainsi que les prestataires techniques qui
              acheminent et hébergent les messages : EmailJS Pte. Ltd. (envoi du formulaire) et
              Google (messagerie Gmail).
            </li>
          </ul>

          <h3>Quand vous consultez le site</h3>
          <p>Votre adresse IP est transmise à deux prestataires, pour que la page s’affiche :</p>
          <ul>
            <li>
              <strong>GitHub</strong>, l’hébergeur, qui l’enregistre pour des raisons de sécurité
              (<a
                href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noopener"
                >politique de confidentialité de GitHub</a
              >) ;
            </li>
            <li>
              <strong>Google Fonts</strong>, qui fournit la police de caractères (<a
                href="https://policies.google.com/privacy?hl=fr"
                target="_blank"
                rel="noopener"
                >politique de confidentialité de Google</a
              >).
            </li>
          </ul>
          <p>
            Ces traitements reposent sur l’intérêt légitime à proposer un site sécurisé et lisible
            (article 6.1.f du RGPD).
          </p>

          <h3>Transferts hors de l’Union européenne</h3>
          <p>
            Ces prestataires peuvent traiter des données aux États-Unis. EmailJS s’appuie sur les
            clauses contractuelles types de la Commission européenne (<a
              href="https://www.emailjs.com/legal/privacy-policy/"
              target="_blank"
              rel="noopener"
              >politique de confidentialité d’EmailJS</a
            >) et GitHub adhère au cadre de protection des données UE–États-Unis. Les garanties
            appliquées par Google sont décrites dans sa politique de confidentialité.
          </p>

          <h3>Vos droits</h3>
          <p>
            Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, leur
            portabilité ou la limitation de leur traitement, et vous opposer aux traitements fondés
            sur l’intérêt légitime. Il suffit d’écrire à
            <a [href]="'mailto:' + email">{{ email }}</a> : je vous réponds sous un mois.
          </p>
          <p>
            Si la réponse ne vous convient pas, vous pouvez adresser une réclamation à la
            <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener">CNIL</a>.
          </p>
        </section>

        <section aria-labelledby="cookies">
          <h2 id="cookies">Cookies</h2>
          <p>
            Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience ni traceur
            publicitaire. C’est pourquoi aucun bandeau ne vous demande votre accord.
          </p>
        </section>

        <section aria-labelledby="propriete-intellectuelle">
          <h2 id="propriete-intellectuelle">Propriété intellectuelle</h2>
          <p>
            Les textes, les visuels et le code de ce site appartiennent à Camille Hayot, sauf
            mention contraire. Toute reproduction nécessite un accord écrit préalable. Les marques
            et logos cités restent la propriété de leurs détenteurs.
          </p>
        </section>
      </div>
    </main>
    <app-site-footer />
    <app-contact-modal />
  `,
  styles: `
    .legal section + section {
      margin-top: 3.5rem;
    }
    .legal h2 {
      color: var(--color-primary);
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: -0.025em;
    }
    .legal h3 {
      margin-top: 2rem;
      color: var(--color-primary);
      font-size: 1.125rem;
      font-weight: 800;
    }
    .legal p,
    .legal ul {
      margin-top: 0.75rem;
      line-height: 1.7;
    }
    .legal ul {
      list-style: disc;
      padding-left: 1.25rem;
    }
    .legal li + li {
      margin-top: 0.5rem;
    }
    .legal dl {
      margin-top: 1rem;
      border-top: 1px solid var(--color-border);
    }
    .legal dl > div {
      display: grid;
      gap: 0.125rem 1.5rem;
      border-bottom: 1px solid var(--color-border);
      padding: 0.75rem 0;
    }
    .legal dt {
      color: var(--color-text-muted);
    }
    .legal dd {
      overflow-wrap: anywhere;
      font-weight: 600;
    }
    .legal a {
      color: var(--color-secondary-dark);
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 2px;
    }
    @media (min-width: 40rem) {
      .legal dl > div {
        grid-template-columns: 14rem 1fr;
      }
    }
  `,
})
export class LegalPage {
  protected readonly legal = SITE.legal;
  protected readonly email = SITE.email;

  /** Une valeur vide s'affiche « À compléter » en rouge : ces mentions sont obligatoires. */
  protected readonly publisher: { label: string; value: string; href?: string }[] = [
    { label: 'Nom', value: SITE.legal.name },
    { label: 'Statut', value: 'Entrepreneur individuel' },
    { label: 'Adresse', value: SITE.legal.address },
    { label: 'SIRET', value: SITE.legal.siret },
    { label: 'Immatriculation', value: 'Registre national des entreprises (RNE)' },
    { label: 'TVA', value: SITE.legal.vat },
    {
      label: 'Téléphone',
      value: SITE.legal.phone,
      href: `tel:${SITE.legal.phone.replace(/\s/g, '').replace(/^0/, '+33')}`,
    },
    { label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { label: 'Directeur de la publication', value: SITE.name },
  ];

  constructor() {
    inject(Seo).apply({
      path: '/mentions-legales',
      title: 'Mentions légales · Camille Hayot',
      description:
        'Éditeur, hébergeur, données personnelles et cookies : les informations légales du site de Camille Hayot, développeur full stack indépendant.',
    });
  }
}
