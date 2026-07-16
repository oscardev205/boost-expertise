import type { Metadata } from "next";
import CtaBand from "@/components/shared/CtaBand";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export const metadata: Metadata = {
  title: "À propos — Boost Expertise",
  description:
    "Boost Expertise, l'agence digitale qui aide les PME à construire une présence en ligne solide et durable.",
};

// Défini directement dans ce fichier (et pas dans data/) car ce contenu
// n'est utilisé QUE sur cette page, contrairement à services/team qui
// sont réutilisés ailleurs (footer, accueil...).
const processSteps = [
  {
    num: "01",
    title: "Audit & objectifs",
    text: "On analyse votre présence actuelle (site, réseaux, outils) et on fixe des objectifs mesurables ensemble.",
  },
  {
    num: "02",
    title: "Plan de structure",
    text: "On vous propose un plan clair : ce qu'on construit, dans quel ordre, et pourquoi.",
  },
  {
    num: "03",
    title: "Construction",
    text: "Site, contenus, automatisations : chaque brique est livrée et validée avec vous.",
  },
  {
    num: "04",
    title: "Suivi & ajustements",
    text: "On suit les résultats dans la durée et on ajuste la stratégie selon ce qui fonctionne vraiment.",
  },
];

const values = [
  {
    title: "Exigence",
    text: "Chaque livrable est pensé pour durer, pas juste pour impressionner au lancement.",
  },
  {
    title: "Simplicité",
    text: "Pas de jargon technique : on explique et on forme vos équipes à chaque étape.",
  },
  {
    title: "Transparence",
    text: "Vous savez toujours où en est votre projet et pourquoi chaque choix a été fait.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-white/60 px-6 pb-16 pt-20">
        <div className="mx-auto max-w-[820px]">
          <RevealOnScroll>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              À propos de nous
            </div>
            <h1 className="text-4xl md:text-5xl">
              Une équipe qui construit, pas qui décore
            </h1>
            <p className="mt-4 text-lg leading-relaxed">
              Boost Expertise est née d&apos;un constat simple : trop de PME
              ont un site ou une page sociale, mais pas de vraie structure
              derrière. Notre mission est de donner aux petites et moyennes
              entreprises les mêmes fondations digitales que les grandes
              structures.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-16">
        <RevealOnScroll>
          <h2 className="mb-8">Notre méthode</h2>
        </RevealOnScroll>
        <div className="grid gap-5 md:grid-cols-2">
          {processSteps.map((step, index) => (
            <RevealOnScroll key={step.num} delay={index * 0.08}>
              <div className="flex gap-5 rounded-2xl border border-line bg-white p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent font-heading text-base font-extrabold text-white">
                  {step.num}
                </div>
                <div>
                  <h4>{step.title}</h4>
                  <p className="mt-1 text-sm">{step.text}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="bg-white/60 px-6 py-16">
        <div className="mx-auto max-w-[1180px]">
          <RevealOnScroll>
            <h2 className="mb-8">Nos valeurs</h2>
          </RevealOnScroll>
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <RevealOnScroll key={value.title} delay={index * 0.08}>
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h4>{value.title}</h4>
                  <p className="mt-1 text-sm">{value.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Envie de construire quelque chose de solide ?"
        description="Parlons de votre PME et de vos objectifs lors d'un premier échange gratuit."
        buttonLabel="Prendre rendez-vous"
      />
    </>
  );
}