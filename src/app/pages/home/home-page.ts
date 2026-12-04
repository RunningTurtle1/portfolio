import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../shared/seo';
import { SiteHeader } from '../../sections/site-header';
import { Hero } from '../../sections/hero';
import { Trust } from '../../sections/trust';
import { Needs } from '../../sections/needs';
import { Services } from '../../sections/services';
import { CaseStudies } from '../../sections/case-studies';
import { Method } from '../../sections/method';
import { About } from '../../sections/about';
import { Contact } from '../../sections/contact';
import { SiteFooter } from '../../sections/site-footer';
import { ContactModal } from '../../shared/contact-modal';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    SiteHeader,
    Hero,
    Trust,
    Needs,
    Services,
    CaseStudies,
    Method,
    About,
    Contact,
    SiteFooter,
    ContactModal,
  ],
  template: `
    <a
      routerLink="/"
      fragment="contenu"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:text-primary focus:shadow-card"
      >Aller au contenu</a
    >
    <app-site-header />
    <main id="contenu" class="font-sans">
      <app-hero />
      <app-trust />
      <app-needs />
      <app-services />
      <app-case-studies />
      <app-method />
      <app-about />
      <app-contact />
    </main>
    <app-site-footer />
    <app-contact-modal />
  `,
})
export class HomePage {
  constructor() {
    inject(Seo).apply();
    // Le routeur ignore scroll-padding-top : décaler les ancres sous l'en-tête fixe (5rem).
    inject(ViewportScroller).setOffset([0, 80]);
  }
}
