// On importe le type Service défini précédemment, pour garantir que chaque
// objet ci-dessous respecte bien la structure attendue.
import { Service } from "@/types";

// "as const" n'est pas utilisé ici volontairement : on veut que ce tableau
// reste modifiable facilement, et Service[] suffit pour la vérification de type.
export const services: Service[] = [
  {
    slug: "creation-sites-web",
    title: "Création de sites web",
    shortDescription:
      "Des sites vitrines et e-commerce rapides, pensés pour convertir vos visiteurs en clients.",
    longDescription:
      "Un site web n'est pas une simple carte de visite en ligne : c'est votre meilleur commercial, disponible 24h/24. Nous concevons des sites rapides, clairs et responsives, où chaque page a un objectif précis. De l'audit de vos besoins jusqu'à la mise en ligne, nous vous accompagnons à chaque étape avec un design qui reflète votre identité et une structure technique solide (référencement, vitesse de chargement, sécurité).",
    icon: "Globe",
    features: [
      "Design sur mesure adapté à votre identité",
      "Site 100% responsive (mobile, tablette, ordinateur)",
      "Référencement naturel (SEO) de base inclus",
      "Formulaires de contact et prise de rendez-vous en ligne",
      "Formation à la mise à jour de votre contenu",
    ],
    color: "blue",
  },
  {
    slug: "visibilite-reseaux-sociaux",
    title: "Visibilité réseaux sociaux",
    shortDescription:
      "Une stratégie de contenu claire pour toucher vos clients là où ils passent leur temps.",
    longDescription:
      "La visibilité sur les réseaux sociaux se construit avec de la régularité, pas des coups d'éclat isolés. Nous définissons avec vous une ligne éditoriale cohérente, créons vos visuels et gérons vos publications selon un calendrier précis. Chaque mois, un rapport clair vous montre ce qui fonctionne, pour ajuster la stratégie en continu.",
    icon: "Share2",
    features: [
      "Audit complet de vos réseaux existants",
      "Calendrier éditorial mensuel",
      "Création de visuels et de contenus",
      "Community management (réponses, interactions)",
      "Rapport mensuel de performance",
    ],
    color: "teal",
  },
  {
    slug: "automatisation-productivite",
    title: "Automatisation & productivité",
    shortDescription:
      "Des outils simples pour automatiser vos tâches répétitives et gagner du temps chaque semaine.",
    longDescription:
      "Beaucoup de PME perdent un temps précieux sur des tâches répétitives : devis, factures, relances clients. Nous identifions ces points de friction et mettons en place des outils no-code adaptés à votre activité, sans jargon technique. Résultat : moins de temps administratif, plus de temps pour votre cœur de métier.",
    icon: "Zap",
    features: [
      "Automatisation des devis et factures",
      "Outils no-code adaptés à votre activité",
      "Synchronisation avec vos outils existants",
      "Formation de votre équipe à ces nouveaux outils",
    ],
    color: "blue",
  },
  {
    slug: "strategie-digitale",
    title: "Stratégie digitale",
    shortDescription:
      "Un audit complet et un plan d'action pour aligner site, réseaux et outils sur les mêmes objectifs.",
    longDescription:
      "Un site performant, des réseaux actifs et des outils efficaces ne suffisent pas s'ils ne racontent pas la même histoire. Notre accompagnement stratégique commence par un audit complet de votre présence digitale, suivi d'un plan d'action priorisé pour que chaque action serve un objectif commun de croissance.",
    icon: "Target",
    features: [
      "Audit de votre présence digitale actuelle",
      "Définition d'objectifs mesurables",
      "Plan d'action priorisé sur 3 à 6 mois",
      "Suivi et ajustements réguliers",
    ],
    color: "teal",
  },
];

// Fonction utilitaire : retrouve un service à partir de son slug (utilisée
// dans la page dynamique src/app/services/[slug]/page.tsx à l'étape 7)
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}