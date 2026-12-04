/** Réglages globaux du site. */
export const SITE = {
  name: 'Camille Hayot',
  email: 'hayotcamille@gmail.com',
  /**
   * URL publique du site, sans « / » final (ex. 'https://www.mon-domaine.fr').
   * À renseigner une fois le nom de domaine choisi : active les balises canonical
   * et og:url (référencement).
   */
  url: '',
  /**
   * EmailJS (formulaire de contact) : identifiants du compte EmailJS
   * (Email Services → Service ID, Email Templates → Template ID, Account → Public Key).
   * Tant qu'ils sont vides, l'envoi échoue et le modal propose l'adresse mail à la place.
   */
  emailjs: {
    serviceId: 'service_umfgzua',
    templateId: 'template_e3so0h8',
    publicKey: 'bjHfACkMyUFDncpsU',
  },
  /** Liens externes : laisser vide pour les masquer. */
  links: {
    linkedin: 'https://www.linkedin.com/in/camille-hayot-a77589148/',
    malt: 'https://www.malt.fr/profile/camillehayot1',
    github: '',
  },
} as const;

/**
 * Bandeau « Ils m'ont fait confiance ».
 * Déposer les logos dans public/images/logos/ (WebP à fond transparent, ~96 px de haut) et indiquer le chemin
 * dans `logo`, sans « / » initial (l'origine des images est ajoutée, voir environments/).
 * Tant que `logo` est vide, le nom s'affiche en texte.
 * Ne pas ajouter l'employeur actuel sans accord explicite (voir CLAUDE.md).
 */
export const CLIENTS: { name: string; logo: string }[] = [
  { name: 'Free', logo: 'images/logos/free.webp' },
  { name: 'My Simply Agenda', logo: 'images/logos/my-simply-agenda.webp' },
  { name: 'Ziwo', logo: 'images/logos/ziwo.webp' },
];
