// Ce fichier centralise les liens de navigation du site.
// Avantage : la Navbar ET le Footer utilisent la même source de vérité,
// donc si vous ajoutez une page, vous ne modifiez qu'un seul endroit.

// Type "as const" : force TypeScript à considérer ce tableau comme figé
// (les valeurs exactes sont retenues, pas juste "string[]"), ce qui donne
// une meilleure auto-complétion dans les composants qui l'utilisent.
export const mainNav = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Équipe", href: "/equipe" },
  { label: "À propos", href: "/apropos" },
  { label: "Contact", href: "/contact" },
] as const;

// Liens du footer, séparés en catégories pour l'affichage en colonnes
export const footerLegalLinks = [
  { label: "Politique de confidentialité", href: "/politique-confidentialite" },
  // Vous pourrez ajouter ici : { label: "Mentions légales", href: "/mentions-legales" },
  // { label: "CGV", href: "/cgv" }, etc. quand vous serez prêt.
] as const;