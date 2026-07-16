/**
 * Extrait les initiales d'un nom complet (ex: "Hillary Togbossi" → "HT").
 * Prend le premier caractère du premier mot et du dernier mot du nom,
 * pour gérer proprement les noms composés (ex: "Freddy Dehotin Adounvo"
 * → "FA", pas "FD" ni les 3 lettres).
 */
export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/); // découpe sur un ou plusieurs espaces
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase(); // nom seul, sans prénom séparé : prend les 2 premières lettres
  const first = parts[0][0];
  const last = parts[parts.length - 1][0];
  return (first + last).toUpperCase();
}