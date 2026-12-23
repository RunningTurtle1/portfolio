/** Réglages de production (`ng build`), substitués à environment.ts (voir angular.json). */
export const environment = {
  /**
   * Origine des images, terminée par « / ».
   * Vide : les images sont servies par le même domaine que la page. Ne renseigner que pour un
   * hébergement séparé (CDN) : une adresse absolue vers le site casse les images si ce domaine
   * a un souci de DNS ou de certificat.
   */
  imageOrigin: '',
};
