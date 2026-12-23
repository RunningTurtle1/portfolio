import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'a-propos',
    loadComponent: () => import('./pages/about/about-page').then((m) => m.AboutPage),
  },
  {
    path: 'mentions-legales',
    loadComponent: () => import('./pages/legal/legal-page').then((m) => m.LegalPage),
  },
  // Anciennes adresses /fr et /en, et toute URL inconnue : retour à l'accueil.
  { path: '**', redirectTo: '' },
];
