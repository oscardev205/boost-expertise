"use client";
// "use client" est obligatoire ici car ce composant utilise useState (menu
// mobile ouvert/fermé) et usePathname (savoir sur quelle page on est pour
// surligner le lien actif). Ce sont des fonctionnalités qui s'exécutent
// dans le NAVIGATEUR, pas sur le serveur (comportement par défaut de
// Next.js App Router : tout composant est "serveur" sauf mention contraire).

import { useState } from "react";
import Link from "next/link"; // Link Next.js : navigation sans rechargement complet de page (plus rapide qu'un <a> classique)
import { usePathname } from "next/navigation"; // hook qui donne l'URL actuelle
import { Menu, X } from "lucide-react"; // icônes hamburger (Menu) et fermeture (X)
import { mainNav } from "@/data/navigation";
import Image from "next/image";
import LogoMarquee from "@/components/shared/LogoMarquee";

export default function Navbar() {
  // isOpen : contrôle l'affichage du menu mobile (fermé par défaut)
  const [isOpen, setIsOpen] = useState(false);

  // pathname : ex "/services" — sert à comparer avec chaque lien pour
  // savoir lequel est "actif" et lui appliquer un style différent
  const pathname = usePathname();

  return (
    // sticky top-0 : la navbar reste visible en haut même quand on scrolle
    // z-50 : s'affiche au-dessus de tout le reste du contenu
    // backdrop-blur : effet de flou translucide moderne sur le fond
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-6">

        {/*
          ============================================================
          EMPLACEMENT DU LOGO
          ============================================================
          Vous avez dit vouloir insérer votre propre logo animé (bandeau
          défilant mission/valeurs) — ce composant sera créé à l'étape 5
          et remplacera ce bloc. En attendant, voici un repère temporaire
          simple pour que la navbar ne soit pas vide :

          Quand votre fichier logo sera prêt (SVG de préférence), remplacez
          ce bloc par :
          import Image from "next/image";
          <Image src="/images/logo.svg" alt="Boost Expertise" width={140} height={32} />
        */}
        <Link href="/" className="flex items-center gap-3">
          {/*
            Icône seule (sans texte gravé dedans) — remplacez ce nom de
            fichier par votre icône recadrée une fois prête. En
            attendant, ça fonctionne avec le logo complet, juste avec un
            effet de doublon temporaire texte/image le temps du recadrage.
          */}
          <Image
            src="/images/logo-icon.png"
            alt="Boost Expertise"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0"
            priority
          />
          {/* Le texte défilant remplace le texte statique qui était
              gravé dans l'ancien logo complet */}
          <LogoMarquee />
        </Link>
        {/*
          Navigation desktop : cachée sur mobile (hidden), visible à
          partir du breakpoint "md" (768px). C'est l'approche Tailwind
          "mobile-first" : on définit le style mobile par défaut, puis
          on ajoute des variantes pour les écrans plus grands.
        */}
        <ul className="hidden items-center gap-9 md:flex">
          {mainNav.map((item) => {
            // On considère un lien "actif" si l'URL actuelle commence par
            // son href (permet à /services de rester actif même sur
            // /services/creation-sites-web grâce au routing dynamique).
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  // Classes conditionnelles : template literal qui ajoute
                  // "text-primary font-medium" seulement si le lien est actif.
                  className={`relative text-[15px] transition-colors hover:text-primary ${
                    isActive ? "font-medium text-primary" : "text-ink"
                  }`}
                >
                  {item.label}
                  {/* Petit trait sous le lien actif, seul indicateur visuel nécessaire */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-gradient-to-r from-primary to-accent" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bouton CTA desktop uniquement (caché sur mobile, la place manque) */}
        <Link
          href="/contact"
          className="hidden rounded-lg border-[1.5px] border-primary px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-mist md:block"
        >
          Discuter de mon projet
        </Link>

        {/*
          Bouton hamburger : visible UNIQUEMENT sur mobile (md:hidden),
          inverse exact de la navigation desktop ci-dessus.
        */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 md:hidden"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"} // accessibilité : lu par les lecteurs d'écran
        >
          {/* Affiche l'icône X si le menu est ouvert, Menu (hamburger) sinon */}
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/*
        Panneau du menu mobile : affiché seulement si isOpen est vrai.
        Rendu conditionnel avec "&&" : si isOpen est false, React n'affiche
        rien du tout (pas de div vide dans le DOM).
      */}
      {isOpen && (
        <div className="border-t border-line bg-white px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)} // referme le menu après un clic, sinon il reste ouvert en changeant de page
                  className={`text-base ${
                    pathname.startsWith(item.href) ? "font-medium text-primary" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}