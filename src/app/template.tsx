"use client";
// template.tsx est un fichier spécial Next.js : contrairement à
// layout.tsx (qui persiste et ne se recharge jamais entre les pages),
// template.tsx se RECRÉE à chaque changement de page. C'est justement
// ce qu'on veut ici : rejouer l'animation d'entrée à chaque navigation.

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}