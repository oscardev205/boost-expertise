// Pas de "use client" nécessaire : l'animation est 100% CSS (@keyframes
// marquee défini dans globals.css à l'étape 3), donc aucune interactivité
// JavaScript n'est requise. Un composant serveur suffit et est plus léger.

import { marqueeItems } from "@/data/brand";

export default function MarqueeBand() {
  return (
    // overflow-hidden : cache tout ce qui dépasse horizontalement du
    // bandeau (le contenu défilant est bien plus large que l'écran)
    // bg-ink : fond sombre pour contraster avec la navbar blanche juste
    // au-dessus, ça crée une séparation visuelle claire
    <div className="overflow-hidden border-b border-white/10 bg-ink py-2.5">
      {/*
        flex + w-max : la div interne prend exactement la largeur de son
        contenu (pas 100% de l'écran), ce qui est indispensable pour que
        l'animation translateX(-50%) du keyframe "marquee" fonctionne
        correctement (elle déplace exactement la moitié du contenu total).
        animate-marquee : classe définie dans globals.css à l'étape 3.
      */}
      <div className="flex w-max animate-marquee gap-10">
        {/*
          On génère le contenu DEUX FOIS d'affilée (Array(2)) : c'est la
          technique standard pour un marquee infini fluide. Quand la
          première copie a fini de défiler (translateX(-50%) = elle a
          reculé exactement de sa propre largeur), la deuxième copie est
          exactement à la position de départ → l'œil ne voit aucune
          coupure, la boucle est invisible.
        */}
        {Array.from({ length: 2 }).map((_, loopIndex) => (
          <div key={loopIndex} className="flex shrink-0 items-center gap-10">
            {marqueeItems.map((item, i) => (
              // shrink-0 : empêche flexbox de compresser les éléments
              // pour les faire tenir dans l'écran (on veut leur largeur
              // naturelle, le débordement est voulu et géré par le scroll)
              <span
                key={`${loopIndex}-${i}`}
                className="flex shrink-0 items-center gap-10 whitespace-nowrap text-[13px] font-medium text-[#b7c3d9]"
              >
                {item}
                {/* Petit point teal entre chaque item, sauf après le tout dernier
                    de la boucle (évite un point orphelin en fin de ligne) */}
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}