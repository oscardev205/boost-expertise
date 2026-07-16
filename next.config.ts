import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // poweredByHeader: false retire l'en-tête "X-Powered-By: Next.js" que
  // Next.js ajoute par défaut à chaque réponse. Cet en-tête ne sert à
  // rien pour vos visiteurs, mais révèle à un attaquant la technologie
  // exacte utilisée (utile pour lui cibler des failles connues) — autant
  // ne pas donner cette information gratuitement.
  poweredByHeader: false,

  // async headers() : Next.js permet de définir des règles d'en-têtes
  // HTTP appliquées à CHAQUE page du site, sans avoir à les répéter
  // fichier par fichier.
  async headers() {
    return [
      {
        source: "/:path*", // s'applique à TOUTES les routes du site
        headers: [
          {
            // Empêche votre site d'être affiché dans un <iframe> sur un
            // autre site (protection contre le "clickjacking" : une
            // technique où un site malveillant superpose des éléments
            // invisibles au-dessus du vôtre pour piéger les clics).
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            // Empêche le navigateur de "deviner" le type d'un fichier
            // différemment de ce qu'indique le serveur (protection
            // contre certaines attaques qui exploitent cette confusion
            // pour faire exécuter un fichier comme du code).
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            // Contrôle les informations envoyées au site de destination
            // quand un visiteur clique sur un lien sortant depuis chez
            // vous. "strict-origin-when-cross-origin" est la valeur
            // recommandée : elle protège la vie privée sans casser les
            // fonctionnalités normales du web.
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            // Désactive explicitement l'accès à la caméra, au micro et
            // à la géolocalisation pour ce site. Votre site n'utilise
            // aucune de ces fonctionnalités, donc autant les bloquer
            // par défaut plutôt que de laisser la porte ouverte.
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;