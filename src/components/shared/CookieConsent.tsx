"use client";
// Obligatoire : useState (affichage du bandeau) + localStorage (mémoriser
// le choix du visiteur) sont deux fonctionnalités du navigateur,
// impossibles à exécuter côté serveur.

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

// Clé utilisée dans localStorage pour mémoriser le choix. Si vous
// changez un jour la politique de cookies de façon substantielle,
// changez cette clé (ex: "cookie-consent-v2") pour forcer TOUS les
// visiteurs à revalider leur choix, même ceux qui avaient déjà répondu.
const CONSENT_KEY = "boost-expertise-cookie-consent";

export default function CookieConsent() {
  // null = on ne sait pas encore si on doit afficher le bandeau (évite
  // un "flash" du bandeau au chargement avant d'avoir vérifié localStorage)
  const [showBanner, setShowBanner] = useState<boolean | null>(null);

  useEffect(() => {
    // On vérifie UNE FOIS, au montage du composant, si un choix a déjà
    // été enregistré. localStorage persiste entre les visites (contrairement
    // à un simple state React qui se réinitialise à chaque rechargement).
    const consent = localStorage.getItem(CONSENT_KEY);
    setShowBanner(consent === null); // affiche le bandeau seulement si AUCUN choix n'a encore été fait
  }, []);

  function handleChoice(accepted: boolean) {
    // On stocke soit "accepted", soit "declined" — jamais juste true/false
    // brut, pour que le code reste lisible si vous relisez cette valeur
    // ailleurs dans le site plus tard (ex: avant de charger Google Analytics).
    localStorage.setItem(CONSENT_KEY, accepted ? "accepted" : "declined");
    setShowBanner(false);

    // Si l'utilisateur accepte, on recharge la page : c'est ce qui
    // permettra au composant Analytics (créé à l'étape suivante) de
    // détecter le nouveau consentement et de charger le script de suivi
    // sans que le visiteur ait besoin de rafraîchir manuellement.
    if (accepted) {
      window.location.reload();
    }
  }

  // Tant qu'on ne sait pas encore (null) ou que le bandeau ne doit pas
  // s'afficher (false), on ne rend RIEN — évite un bandeau qui clignote
  // à chaque navigation entre les pages du site.
  if (!showBanner) return null;

  return (
    // fixed bottom-0 : reste collé en bas de l'écran, au-dessus de tout
    // le reste du contenu (z-[100] > navbar qui est à z-50).
    <div className="fixed inset-x-0 bottom-0 z-[100] border-t border-line bg-white p-5 shadow-lg">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <Cookie size={20} className="mt-0.5 shrink-0 text-primary" />
          <p className="text-sm text-ink">
            Nous utilisons des cookies essentiels au fonctionnement du
            site, et des cookies de mesure d&apos;audience uniquement
            avec votre accord. Consultez notre{" "}
            <Link href="/politique-confidentialite" className="font-medium text-primary underline">
              politique de confidentialité
            </Link>{" "}
            pour en savoir plus.
          </p>
        </div>

        {/* shrink-0 : empêche les boutons de rétrécir si le texte à
            gauche prend beaucoup de place sur un écran étroit */}
       {/* flex-wrap : si "Refuser" et "Accepter" ne tiennent pas côte à
            côte sur un très petit écran, ils passent à la ligne
            suivante proprement plutôt que de déborder du bandeau. */}
        <div className="flex w-full shrink-0 flex-wrap gap-3 sm:w-auto">
          <button
            onClick={() => handleChoice(false)}
            className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-mist"
          >
            Refuser
          </button>
          <button
            onClick={() => handleChoice(true)}
            className="rounded-lg bg-gradient-to-br from-primary to-primary-dark px-5 py-2.5 text-sm font-semibold text-white shadow-md"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}