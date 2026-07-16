"use client";
// On isole ce composant du CookieConsent : sa SEULE responsabilité est
// de décider s'il faut charger Google Analytics, en fonction (1) du
// consentement enregistré et (2) de la présence d'un ID Analytics
// configuré. Séparer les responsabilités rend chaque fichier plus
// simple à comprendre et à modifier indépendamment.

import Script from "next/script"; // composant Next.js optimisé pour charger des scripts tiers sans ralentir le chargement de la page
import { useEffect, useState } from "react";

const CONSENT_KEY = "boost-expertise-cookie-consent";

export default function Analytics() {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    setHasConsent(localStorage.getItem(CONSENT_KEY) === "accepted");
  }, []);

  // NEXT_PUBLIC_GA_ID : variable d'environnement à ajouter dans
  // .env.local UNIQUEMENT le jour où vous créez un compte Google
  // Analytics (format "G-XXXXXXXXXX"). Tant qu'elle est absente, ce
  // composant ne charge rien du tout, silencieusement.
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  // Double condition : il faut À LA FOIS un ID configuré ET le
  // consentement du visiteur pour charger le script. L'un sans l'autre,
  // rien ne se passe — c'est ce qui rend le site conforme par défaut.
  if (!gaId || !hasConsent) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}