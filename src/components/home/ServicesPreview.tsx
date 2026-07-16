import Link from "next/link";
import { ArrowRight, Globe, Share2, Zap, Target, LucideIcon } from "lucide-react";
import { services } from "@/data/services";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

// Correspondance nom d'icône (texte stocké dans data/services.ts) →
// composant icône réel, même logique que pour les réseaux sociaux du
// Footer (étape 4.4). LucideIcon est le type générique de TOUT composant
// icône lucide-react, ce qui nous permet de typer proprement l'objet.
const icons: Record<string, LucideIcon> = { Globe, Share2, Zap, Target };

export default function ServicesPreview() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 py-24">
      <RevealOnScroll>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Ce que nous faisons
          </div>
          <h2>Trois piliers pour faire grandir votre PME</h2>
          <p className="mx-auto mt-3 text-lg">
            Chaque prestation est pensée pour s&apos;articuler avec les
            autres : un site qui alimente vos réseaux, des réseaux qui
            ramènent du trafic, des outils qui vous font gagner du temps.
          </p>
        </div>
      </RevealOnScroll>

      {/*
        On affiche seulement les 3 premiers services ici (aperçu), le
        4ème ("Stratégie digitale") apparaîtra sur la page /services
        complète créée à l'étape 7. slice(0, 3) coupe le tableau.
      */}
      <div className="grid gap-7 md:grid-cols-3">
        {services.slice(0, 3).map((service, index) => {
          const Icon = icons[service.icon];
          return (
            // delay progressif (0, 0.1, 0.2s) : les 3 cartes apparaissent
            // en cascade légère plutôt que toutes en même temps.
            <RevealOnScroll key={service.slug} delay={index * 0.1}>
              <div className="group h-full rounded-2xl border border-line bg-white p-8 transition-all hover:-translate-y-1.5 hover:shadow-xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-light to-accent/10">
                  <Icon size={22} className="text-primary" />
                </div>
                <h3>{service.title}</h3>
                <p className="text-sm">{service.shortDescription}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  En savoir plus
                  {/* group-hover : la flèche se décale seulement quand on
                      survole TOUTE la carte (grâce à "group" sur le parent),
                      pas seulement le lien lui-même — comportement plus
                      naturel pour l'utilisateur */}
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}