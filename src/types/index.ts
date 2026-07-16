// Ce fichier centralise la "forme" de chaque donnée du site.
// Avantage : si un composant attend un objet Service et qu'il manque un champ,
// TypeScript vous prévient tout de suite dans votre éditeur, avant même d'exécuter le code.

// Représente un service proposé par l'agence (ex: "Création de sites web")
export interface Service {
  slug: string;          // identifiant utilisé dans l'URL, ex: "creation-sites-web"
  title: string;         // titre affiché, ex: "Création de sites web"
  shortDescription: string; // résumé court, utilisé sur les cartes (accueil, liste services)
  longDescription: string;  // texte complet, utilisé sur la page dédiée du service
  icon: string;           // nom de l'icône lucide-react à utiliser (ex: "Globe")
  features: string[];     // liste de points clés (affichés en bullet points)
  color: "blue" | "teal"; // couleur d'accent du service, pour varier visuellement les cartes
}

// Représente un membre de l'équipe affiché sur la page /equipe
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  linkedin?: string;
  // "photo" supprimé : on utilise désormais un avatar généré (initiales)
  // plutôt qu'une vraie image, pas besoin de gérer de fichier par membre.
}
// Représente un témoignage client affiché sur l'accueil
export interface Testimonial {
  id: string;
  quote: string;        // citation du client
  name: string;         // nom du client
  company: string;       // nom ou secteur de son entreprise
  initials: string;      // initiales affichées dans l'avatar rond (ex: "SM")
}