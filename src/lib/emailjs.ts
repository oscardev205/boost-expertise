// On centralise ici la lecture des variables d'environnement, plutôt que
// de les lire directement dans le composant ContactForm. Avantage :
// si un jour vous changez de service d'envoi de mail, un seul fichier
// à modifier, pas besoin de fouiller dans le JSX du formulaire.
export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
  autoReplyTemplateId: process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID!,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,

  // Le "!" dit à TypeScript "je te garantis que cette valeur n'est
  // jamais undefined" — c'est vrai UNIQUEMENT si vous avez bien rempli
  // .env.local. Si une variable manque, EmailJS renverra une erreur
  // claire au moment de l'envoi plutôt qu'un plantage silencieux.
};