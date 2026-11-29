import { RenderMode, ServerRoute } from '@angular/ssr';

/** Toutes les pages sont pré-rendues à la compilation (HTML statique). */
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
