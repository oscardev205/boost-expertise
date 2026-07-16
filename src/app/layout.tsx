// next/font/google : système officiel Next.js pour charger des polices Google Fonts.
// Pourquoi next/font plutôt qu'un <link> classique dans le <head> :
// - la police est téléchargée au moment du build (pas à chaque visite du site)
// - aucune requête vers les serveurs Google au chargement de la page (RGPD-friendly)
// - Next.js évite le "flash de texte non stylé" (FOUT) automatiquement
import { Sora, Inter } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css"; // notre design system créé à l'étape 3

// On importe le Navbar et le Footer qu'on va créer juste après.
// Ils sont "globaux" : affichés sur TOUTES les pages, donc placés ici
// dans le layout racine plutôt que répétés dans chaque page.tsx.
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
// Ajoutez cet import en haut, avec les autres imports de composants
import MarqueeBand from "@/components/shared/MarqueeBand";
import CookieConsent from "@/components/shared/CookieConsent";
import Analytics from "@/components/shared/Analytics";

 

// Configuration de la police Sora (titres h1-h4, logo).
// subsets: ["latin"] : on ne charge que les caractères latins (accents FR
// inclus), pas le cyrillique/grec/etc. → fichier de police plus léger.
// weight : on ne charge QUE les graisses réellement utilisées dans le CSS
// (600, 700, 800 — voir globals.css), pas les 9 graisses disponibles.
// variable : "--font-sora" doit correspondre EXACTEMENT au nom utilisé
// dans globals.css (var(--font-sora)) à l'étape 3.
const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap", // affiche un texte de repli pendant le chargement, jamais de texte invisible
});

// Configuration de la police Inter (corps de texte, paragraphes, boutons).
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Metadata : gère le <title> et la balise <meta description> de TOUT le
// site par défaut. Chaque page pourra la surcharger individuellement
// (on le fera pour /services/[slug] à l'étape 7, pour un titre par service).
export const metadata: Metadata = {
  title: "Boost Expertise — Sites web, visibilité réseaux & productivité pour PME",
  description:
    "Boost Expertise aide les PME à créer un site web professionnel, gagner en visibilité sur les réseaux sociaux et augmenter leur productivité.",
};

// RootLayout : composant qui enveloppe TOUTES les pages du site.
// "children" représente le contenu de la page actuellement affichée
// (page.tsx du dossier correspondant à l'URL visitée).
export default function RootLayout({
  children,
}: {
  children: React.ReactNode; // type générique React pour "n'importe quel contenu affichable"
}) {
  return (
    // lang="fr" : indique aux lecteurs d'écran et aux moteurs de recherche
    // que le contenu est en français (accessibilité + SEO).
    <html lang="fr">
      {/*
        On applique les classes .variable des deux polices sur le <body>.
        Cela injecte les variables CSS --font-sora et --font-inter
        disponibles PARTOUT dans l'app (globals.css les utilise déjà).
        antialiased : classe Tailwind qui lisse le rendu des polices.
      */}
      <body className={`${sora.variable} ${inter.variable} antialiased`}>
        <Navbar />
        <MarqueeBand />
        {/*
          "flex-1" pousse le Footer en bas de l'écran même si le contenu
          de la page est très court (ex: page vide en développement) —
          évite un footer "collé" juste sous le contenu sur un écran vide.
          On enveloppe donc body en flex-col min-h-screen ci-dessous.
        */}
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}