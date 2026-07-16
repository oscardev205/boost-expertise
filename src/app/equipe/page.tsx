import type { Metadata } from "next";
import { team } from "@/data/team";
import TeamCard from "@/components/team/TeamCard";
import CtaBand from "@/components/shared/CtaBand";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export const metadata: Metadata = {
  title: "Notre équipe — Boost Expertise",
  description:
    "Découvrez les membres de l'équipe Boost Expertise qui accompagnent votre PME au quotidien.",
};

export default function TeamPage() {
  return (
    <>
      <section className="bg-white/60 px-6 pb-16 pt-20">
        <div className="mx-auto max-w-[1180px]">
          <RevealOnScroll>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Notre équipe
            </div>
            <h1 className="max-w-2xl text-4xl md:text-5xl">
              Les personnes qui construisent avec vous
            </h1>
            <p className="mt-4 max-w-xl text-lg">
              Une petite équipe, mais qui couvre tous les besoins d&apos;une
              PME : site, réseaux sociaux, productivité et stratégie.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-16">
        {/* grid-cols-2 sur mobile déjà (plutôt que 1 seule colonne) :
            les cartes équipe restent lisibles à 2 même sur petit écran,
            et ça évite un scroll interminable sur une longue équipe */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {team.map((member, index) => (
            <TeamCard key={member.id} member={member} delay={index * 0.08} />
          ))}
        </div>
      </section>

      <CtaBand
        title="Envie de rejoindre nos clients satisfaits ?"
        description="Parlons de votre PME et de vos objectifs lors d'un premier échange gratuit."
        buttonLabel="Prendre rendez-vous"
      />
    </>
  );
}