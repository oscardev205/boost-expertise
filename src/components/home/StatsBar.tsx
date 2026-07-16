"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

// Type des données de chaque statistique. Défini ici (et pas dans
// src/types/index.ts) car c'est une structure très spécifique à ce SEUL
// composant, pas réutilisée ailleurs — pas besoin de la centraliser.
interface Stat {
  value: number;
  suffix: string;
  label: string;
  accent?: boolean; // si true, le chiffre s'affiche en teal plutôt qu'en blanc
}

const stats: Stat[] = [
  { value: 150, suffix: "+", label: "PME accompagnées" },
  { value: 80, suffix: "%", label: "Visibilité moyenne gagnée", accent: true },
  { value: 40, suffix: "h", label: "Économisées par mois" },
  { value: 98, suffix: "%", label: "Clients satisfaits", accent: true },
]

// Sous-composant dédié à UN SEUL chiffre animé. On l'isole du composant
// StatsBar principal car chaque chiffre a besoin de son propre état
// "valeur actuelle affichée" (useState) — les regrouper dans un seul
// composant compliquerait inutilement la gestion des 4 animations.
function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  // useInView : hook Framer Motion, équivalent de l'IntersectionObserver
  // qu'on utilisait en JS pur, mais directement utilisable en React.
  // once: true : l'animation de comptage ne se relance pas si on
  // rescrolle plusieurs fois sur la même section.
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return; // tant que l'élément n'est pas visible, on ne fait rien

    const duration = 1400; // durée totale de l'animation en millisecondes
    const startTime = performance.now();

    // requestAnimationFrame : demande au navigateur d'exécuter cette
    // fonction juste avant le prochain rafraîchissement d'écran (~60
    // fois/seconde), plus fluide et plus performant qu'un setInterval.
    function step(now: number) {
      const progress = Math.min((now - startTime) / duration, 1); // 0 → 1
      // Fonction d'accélération "ease-out cubic" : démarre vite, ralentit
      // en fin de course — donne un rendu plus naturel qu'une progression
      // linéaire constante.
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));

      if (progress < 1) {
        requestAnimationFrame(step); // continue tant que l'animation n'est pas finie
      }
    }

    requestAnimationFrame(step);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    // -mt-16 : chevauche légèrement la section précédente (le Hero) vers
    // le haut, effet "carte flottante" qui casse la ligne stricte entre
    // les sections — détail qui rend la mise en page moins "template".
    // relative z-10 : garantit que la barre reste AU-DESSUS du hero
    // visuellement malgré ce chevauchement négatif.
    <div className="relative z-10 mx-auto -mt-16 max-w-[1180px] px-6">
      <div className="grid grid-cols-2 gap-6 rounded-2xl bg-ink p-8 shadow-xl md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div
              className={`font-heading text-3xl font-extrabold ${
                stat.accent ? "text-accent" : "text-white"
              }`}
            >
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-1 text-sm text-[#b7c3d9]">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}