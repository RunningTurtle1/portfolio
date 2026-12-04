import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../site.config';

const TITLE = 'Camille Hayot · Développeur full stack indépendant · Automatisation et applications métier';
const DESCRIPTION =
  "Développeur full stack indépendant depuis plus de 7 ans. J'automatise vos processus et je crée vos applications métier sur mesure, au forfait et 100 % à distance. Première version en 2 à 3 semaines.";

/** Balises de référencement : titre, description, Open Graph, langue et canonical. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(): void {
    const title = TITLE;
    const description = DESCRIPTION;
    this.document.documentElement.lang = 'fr';
    this.title.setTitle(title);

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE.name });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:locale', content: 'fr_FR' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    if (!SITE.url) return;

    const pageUrl = `${SITE.url}/`;
    this.meta.updateTag({ property: 'og:url', content: pageUrl });
    this.meta.updateTag({
      property: 'og:image',
      content: `${SITE.url}/images/camille-hayot-og.jpg`,
    });

    this.document.head.querySelectorAll('link[data-seo]').forEach((el) => el.remove());
    this.addLink({ rel: 'canonical', href: pageUrl });
  }

  private addLink(attrs: Record<string, string>): void {
    const link = this.document.createElement('link');
    for (const [key, value] of Object.entries(attrs)) link.setAttribute(key, value);
    link.setAttribute('data-seo', '');
    this.document.head.appendChild(link);
  }
}
