import type { Metadata } from "next";
import { services } from "@/data/services";
import ServiceCard from "@/components/services/ServiceCard";
import CtaBand from "@/components/shared/CtaBand";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export const metadata: Metadata = {
  title: "Nos services — Boost Expertise",
  description:
    "Découvrez nos services : création de sites web, visibilité réseaux sociaux, automatisation et stratégie digitale pour PME.",
};

export default function ServicesPage() {
  return (
    <>
      {/* bg-white/60 : léger voile blanc sur le fond teinté du body,
          pour distinguer visuellement l'en-tête de page du reste */}
      <section className="bg-white/60 px-6 pb-16 pt-20">
        <div className="mx-auto max-w-[1180px]">
          <RevealOnScroll>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Nos services
            </div>
            <h1 className="max-w-2xl text-4xl md:text-5xl">
              Quatre leviers, une seule structure cohérente
            </h1>
            <p className="mt-4 max-w-xl text-lg">
              Chaque service peut être pris séparément, mais c&apos;est leur
              combinaison qui fait vraiment décoller une PME. Cliquez sur
              un service pour voir le détail complet.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-16">
        {/* grid-cols-1 md:grid-cols-2 : 1 colonne sur mobile, 2 sur
            tablette/desktop (4 services = grille 2x2 propre) */}
        <div className="grid gap-7 md:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} delay={index * 0.08} />
          ))}
        </div>
      </section>

      <CtaBand
        title="Un besoin qui touche plusieurs services ?"
        description="C'est justement notre spécialité : combiner site, réseaux et productivité dans une seule stratégie cohérente."
        buttonLabel="Parlons de votre projet"
      />
    </>
  );
}