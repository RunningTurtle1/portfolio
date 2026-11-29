import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/home/home-page').then((m) => m.HomePage),
  },
  // Anciennes adresses /fr et /en, et toute URL inconnue : retour à l'accueil.
  { path: '**', redirectTo: '' },
];
