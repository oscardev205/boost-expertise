// On sépare les réseaux sociaux dans leur propre fichier (plutôt que de les
// mélanger à navigation.ts) car ce sont des liens EXTERNES avec des icônes,
// une logique d'affichage différente (Footer + éventuellement Navbar mobile).

// "icon" contient le NOM de l'icône lucide-react (pas le composant lui-même).
// Pourquoi : un fichier .ts de données ne doit pas importer de JSX/React,
// ça garde data/ 100% "texte pur", réutilisable même hors composant React.
// C'est le composant Footer qui fera la correspondance nom → icône réelle.
export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61591485674600", // à remplacer par votre vraie page
    icon: "Facebook",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/boost-expertise-391489422?utm_source=share_via&utm_content=profile&utm_medium=member_android", // à remplacer par votre vraie page
    icon: "Linkedin",
  },
] as const;