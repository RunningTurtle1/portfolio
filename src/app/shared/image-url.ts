import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Provider } from '@angular/core';
import { environment } from '../../environments/environment';

/** URL d'une image de public/ (ex. 'images/logos/free.webp'), préfixée par l'origine de l'environnement. */
export function imageUrl(path: string): string {
  return environment.imageOrigin + path.replace(/^\/+/, '');
}

/** Applique la même origine aux images affichées avec NgOptimizedImage (`ngSrc`). */
export function provideImageOrigin(): Provider {
  return { provide: IMAGE_LOADER, useValue: (config: ImageLoaderConfig) => imageUrl(config.src) };
}
