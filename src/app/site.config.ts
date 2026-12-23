/** Réglages globaux du site. */
export const SITE = {
  name: 'Camille Hayot',
  email: 'hayotcamille@gmail.com',
  /**
   * URL publique du site, sans « / » final.
   * Active les balises canonical, og:url et og:image (référencement).
   * Doit être le domaine réglé dans GitHub → Settings → Pages (l'autre variante y redirige).
   */
  url: 'https://www.camillehayot.fr',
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
  /**
   * Identité de l'entreprise, affichée sur la page « Mentions légales » (obligatoire : LCEN, article 1-1).
   * Une valeur vide s'y affiche « À compléter » en rouge : ne pas publier le site dans cet état.
   */
  legal: {
    /** Le nom doit être suivi de « EI » ou « Entrepreneur individuel ». */
    name: 'Camille Hayot EI',
    /** Adresse déclarée de l'entreprise (domicile ou domiciliation). */
    address: '34 rue Poulain, 95300 Pontoise, France',
    /** 14 chiffres. */
    siret: '898 557 996 00029',
    vat: 'TVA non applicable, article 293 B du CGI',
    phone: '06 95 69 82 74',
    /** À changer à chaque modification de la page. */
    updatedAt: '14 décembre 2026',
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
