"use client";
// "use client" obligatoire : Framer Motion s'exécute dans le navigateur
// (il observe le scroll réel de l'utilisateur), impossible côté serveur.

import { motion } from "framer-motion";
import { ReactNode } from "react";

// Props : ce composant est un "wrapper" générique — il enveloppe
// n'importe quel contenu (children) et lui applique l'animation.
// delay optionnel : permet de décaler plusieurs éléments dans le temps
// pour un effet de cascade (ex: 3 cartes qui apparaissent l'une après
// l'autre plutôt que toutes en même temps).
interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function RevealOnScroll({
  children,
  delay = 0,
  className = "",
}: RevealOnScrollProps) {
  return (
    <motion.div
      className={className}
      // État initial : invisible et légèrement décalé vers le bas
      initial={{ opacity: 0, y: 24 }}
      // whileInView : Framer Motion observe automatiquement quand cet
      // élément entre dans la zone visible de l'écran (remplace le
      // IntersectionObserver qu'on écrivait à la main en HTML/CSS pur)
      whileInView={{ opacity: 1, y: 0 }}
      // viewport once: true : l'animation ne se joue qu'UNE SEULE FOIS,
      // même si l'utilisateur remonte puis rescrolle vers le même élément
      // (évite un effet "clignotant" agaçant en scrollant de haut en bas)
      viewport={{ once: true, margin: "-80px" }}
      // margin: "-80px" : déclenche l'animation un peu AVANT que
      // l'élément soit pile au bord de l'écran, pour un rendu plus fluide
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      // ease personnalisé (courbe "expo-out") : donne un mouvement qui
      // ralentit en douceur à la fin, plus premium qu'un easing linéaire
    >
      {children}
    </motion.div>
  );
}