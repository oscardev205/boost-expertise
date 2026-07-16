/**
 * Nettoie une valeur saisie par l'utilisateur avant de l'envoyer par
 * email, en deux temps :
 * 1) Retire complètement toute balise HTML (ex: <script>, <img>, <a>)
 * 2) Échappe les caractères spéciaux restants (&, <, >, ", ') en leur
 *    équivalent HTML inoffensif, au cas où une balise mal formée aurait
 *    échappé à l'étape 1 (ex: un "<" isolé sans balise complète)
 *
 * Résultat : même si quelqu'un tente d'injecter du HTML/JS, le texte
 * final est purement du texte brut, affiché tel quel dans l'email,
 * jamais interprété comme du code.
 */
export function sanitizeText(
  value: FormDataEntryValue | null,
  maxLength = 800
): string {
  if (typeof value !== "string") return "";

  const withoutTags = value.replace(/<[^>]*>/g, "");

  const escaped = withoutTags
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  // .trim() retire les espaces inutiles en début/fin ; .slice(0, maxLength)
  // empêche un champ démesurément long (ex: 50 000 caractères envoyés
  // volontairement pour saturer votre boîte mail ou le service EmailJS)
  return escaped.trim().slice(0, maxLength);
}

/**
 * Validation stricte du format email. Un email invalide ne doit jamais
 * partir vers EmailJS : ça évite des erreurs d'envoi silencieuses et
 * empêche un champ "email" détourné pour y glisser autre chose qu'une
 * vraie adresse.
 */
export function isValidEmail(value: FormDataEntryValue | null): boolean {
  if (typeof value !== "string") return false;
  // Regex volontairement simple (pas une validation RFC5322 complète,
  // inutilement complexe) : suffisant pour rejeter les cas absurdes
  // sans bloquer des adresses email légitimes mais atypiques.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}