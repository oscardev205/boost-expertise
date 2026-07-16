// Pas de "use client" ici : le Footer n'a besoin d'aucune interactivité
// (pas de useState, pas de hook navigateur) → il reste un composant
// serveur, ce qui est plus performant (rendu une fois, jamais recalculé
// côté navigateur).

import Link from "next/link";
import {Mail, Phone, MapPin } from "lucide-react";
import { mainNav, footerLegalLinks } from "@/data/navigation";
import { socialLinks } from "@/data/social";
import { services } from "@/data/services";
import {FaFacebook, FaLinkedin} from "react-icons/fa";
import Image from "next/image";
import LogoMarquee from "@/components/shared/LogoMarquee";

// Correspondance "nom d'icône" (texte, stocké dans data/social.ts) →
// composant icône réel. Nécessaire car un fichier de données (.ts pur)
// ne peut pas contenir de JSX, on fait donc la conversion ici, dans le
// composant qui, lui, a le droit d'utiliser du JSX.
const socialIcons = {
  Facebook: FaFacebook,
  Linkedin: FaLinkedin,
};

export default function Footer() {
  return (
    <footer className="bg-ink text-[#b7c3d9]">
      <div className="mx-auto max-w-[1180px] px-6 pb-8 pt-16">

        {/*
          Grille 4 colonnes sur desktop, qui passe automatiquement à 2
          colonnes sur mobile (grid-cols-2) puis 1 seule sur très petit
          écran serait possible aussi, mais 2 colonnes reste lisible même
          sur mobile pour un footer (contenu court par bloc).
        */}
        <div className="grid grid-cols-2 gap-10 pb-12 md:grid-cols-4">

          {/* Colonne 1 : à propos + réseaux sociaux (plus large que les autres) */}
          <div className="col-span-2 md:col-span-1">
           <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo-icon.png"
                alt="Boost Expertise"
                width={44}
                height={44}
                className="h-11 w-11 shrink-0"
              />
              <LogoMarquee variant="dark" />
            </Link>
            <p className="mt-4 text-sm text-[#8ea0bc]">
              Nous aidons les PME à construire une présence digitale solide :
              sites web, réseaux sociaux et outils de productivité.
            </p>

            {/*
              Réseaux sociaux : générés dynamiquement depuis data/social.ts.
              Avantage concret pour vous : ajouter Instagram plus tard = une
              seule ligne dans social.ts, zéro ligne à toucher ici.
            */}
            <div className="mt-5 flex gap-3">
              {socialLinks.map((social) => {
                // On récupère le BON composant icône à partir du nom stocké
                // en texte dans social.ts (ex: "Facebook" → composant Facebook)
                const Icon = socialIcons[social.icon as keyof typeof socialIcons];
            return (
                <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#b7c3d9] transition-colors hover:border-accent hover:text-accent"
                >
                <Icon size={16} />
                </a>
            );
            })}
            </div>
          </div>

          {/* Colonne 2 : navigation principale, réutilise mainNav de l'étape 4.1 */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Navigation</h4>
            <ul className="grid gap-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/*
            Colonne 3 : liste des services, générée depuis data/services.ts
            (créé à l'étape 2). Chaque lien pointe vers /services/[slug],
            la page dynamique qu'on construira à l'étape 7.
          */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Services</h4>
            <ul className="grid gap-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm transition-colors hover:text-accent"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : coordonnées de contact directes */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Contact</h4>
            <ul className="grid gap-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={14} className="shrink-0" />
                <a href="mailto:boostexpertise27@gmail.com" className="hover:text-accent">
                  boostexpertise27@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="shrink-0" />
                <a href="tel:+2290167170694" className="hover:text-accent">
                  +229 01 67 17 06 94
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="shrink-0" />
                Cotonou, Bénin
              </li>
            </ul>
          </div>
        </div>

        {/*
          Barre du bas : copyright + liens légaux (politique de
          confidentialité). border-t crée la ligne de séparation.
          flex-wrap : si l'écran est trop étroit pour tout mettre sur une
          ligne, le contenu passe à la ligne suivante proprement.
        */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#7789a6]">
          <span>© {new Date().getFullYear()} Boost Expertise. Tous droits réservés.</span>
          <ul className="flex gap-5">
            {footerLegalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}