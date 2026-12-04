import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../site.config';
import { imageUrl } from './image-url';

/** URL absolue de l'image, ou '' si l'origine des images n'est pas définie (développement). */
function absoluteImageUrl(path: string): string {
  const url = imageUrl(path);
  return /^https?:\/\//.test(url) ? url : '';
}

/** Réglages de l'accueil, utilisés par défaut. */
const HOME = {
  path: '/',
  title: 'Camille Hayot · Développeur full stack indépendant · Automatisation et applications métier',
  description:
    "Développeur full stack indépendant depuis plus de 7 ans. J'automatise vos processus et je crée vos applications métier sur mesure, au forfait. Première version en 2 à 3 semaines.",
};

export interface SeoPage {
  /** Chemin de la page, commençant par « / » (ex. '/a-propos'). */
  path: string;
  title: string;
  description: string;
  /** Ajoute les données structurées « Person » (aide Google à identifier l'auteur du site). */
  person?: boolean;
}

/** Balises de référencement : titre, description, Open Graph, langue, canonical et données structurées. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(page: SeoPage = HOME): void {
    const { title, description } = page;
    this.document.documentElement.lang = 'fr';
    this.title.setTitle(title);

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE.name });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:locale', content: 'fr_FR' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    this.document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
    if (page.person) this.addPersonData();

    // og:image doit être une URL absolue : seulement quand l'origine des images est définie (production).
    const ogImage = absoluteImageUrl('images/camille-hayot-og.jpg');
    if (ogImage) this.meta.updateTag({ property: 'og:image', content: ogImage });

    if (!SITE.url) return;

    const pageUrl = `${SITE.url}${page.path}`;
    this.meta.updateTag({ property: 'og:url', content: pageUrl });
    this.addLink({ rel: 'canonical', href: pageUrl });
  }

  /** Données structurées schema.org « Person » : nom, métier, liens vers les profils. */
  private addPersonData(): void {
    const sameAs = Object.values(SITE.links).filter((url) => !!url);
    const image = absoluteImageUrl('images/camille-hayot.webp');
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE.name,
      jobTitle: 'Développeur full stack indépendant',
      description:
        'Automatisation de processus et applications métier sur mesure pour les PME, au forfait.',
      knowsLanguage: ['fr', 'en'],
      alumniOf: ['Université Paris Nanterre', 'OpenClassrooms'],
      ...(SITE.url ? { url: `${SITE.url}/a-propos` } : {}),
      ...(image ? { image } : {}),
      ...(sameAs.length ? { sameAs } : {}),
    };
    const script = this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-seo', '');
    script.textContent = JSON.stringify(data);
    this.document.head.appendChild(script);
  }

  private addLink(attrs: Record<string, string>): void {
    const link = this.document.createElement('link');
    for (const [key, value] of Object.entries(attrs)) link.setAttribute(key, value);
    link.setAttribute('data-seo', '');
    this.document.head.appendChild(link);
  }
}
